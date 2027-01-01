// SPDX-License-Identifier: GPL-3.0-or-later
import * as THREE from 'three';

const closed = new WeakMap();
const key = v => v.x + ',' + v.y + ',' + v.z;

// Rhino often duplicates vertices along hard edges. Weld exact positions,
// then require two triangles per edge. A loop through an open tube is not
// evidence of a closed solid. Limit the topology map on very large meshes.
export function isClosedMesh(geometry) {
  if (closed.has(geometry)) return closed.get(geometry);
  const p = geometry.attributes.position, index = geometry.index;
  const n = index?.count ?? p.count;
  if (n < 12 || n % 3 || n > 300000 || p.count > 300000) return false;
  const vertices = new Map(), ids = new Uint32Array(p.count), v = new THREE.Vector3();
  for (let i=0; i<p.count; i++) {
    const k = key(v.fromBufferAttribute(p,i));
    if (!vertices.has(k)) vertices.set(k,vertices.size);
    ids[i] = vertices.get(k);
  }
  const edges = new Map();
  const id = i => ids[index ? index.getX(i) : i];
  for (let i=0; i<n; i+=3) {
    for (let j=0; j<3; j++) {
      const a=id(i+j), b=id(i+(j+1)%3);
      if (a===b) { closed.set(geometry,false); return false; }
      const edge = Math.min(a,b)*vertices.size + Math.max(a,b);
      edges.set(edge,(edges.get(edge)||0)+1);
    }
  }
  for (const count of edges.values()) if (count!==2) {
    closed.set(geometry,false);
    return false;
  }
  closed.set(geometry,true);
  return true;
}

function inside(point,ring) {
  let result=false;
  for (let i=0,j=ring.length-1;i<ring.length;j=i++) {
    const a=ring[i], b=ring[j];
    if ((a.y>point.y)!==(b.y>point.y) &&
        point.x < a.x+(b.x-a.x)*(point.y-a.y)/(b.y-a.y)) result=!result;
  }
  return result;
}

// Recover section rings in a 2D coordinate system on the cut plane. Reject
// branched contours. Classify holes by containment rather than mesh winding.
function cap(segments,plane,out) {
  if (segments.length>32768 || segments.length<6) return false;
  const normal=plane.normal;
  const u=new THREE.Vector3().set(Math.abs(normal.x)<.5?1:0,Math.abs(normal.x)<.5?0:1,0).cross(normal).normalize();
  const v=new THREE.Vector3().crossVectors(normal,u);
  const origin=normal.clone().multiplyScalar(-plane.constant+1e-6);
  const points=new Map();
  const node = p => {
    const x=u.dot(p), y=v.dot(p);
    const k=Math.round(x*1e7)+','+Math.round(y*1e7);
    if (!points.has(k)) points.set(k,{xy:new THREE.Vector2(x,y),adj:[],seen:false});
    return points.get(k);
  };
  for (let i=0;i<segments.length;i+=2) {
    const a=node(segments[i]),b=node(segments[i+1]);
    if (a===b) continue;
    a.adj.push(b); b.adj.push(a);
  }
  const rings=[];
  for (const p of points.values()) {
    if (p.seen) continue;
    const ring=[];
    let prev=null, current=p;
    do {
      if (current.seen || current.adj.length!==2) return false;
      ring.push(current.xy);
      current.seen=true;
      const next=current.adj[0]===prev ? current.adj[1] : current.adj[0];
      prev=current; current=next;
    } while(current!==p);
    if (ring.length<3 || rings.length>256) return false;
    rings.push({poly:ring,area:Math.abs(THREE.ShapeUtils.area(ring)),depth:0,holes:[]});
  }
  rings.sort((a,b)=>b.area-a.area);
  for (let i=0;i<rings.length;i++) {
    const child=rings[i];
    for (let j=i-1;j>=0;j--) {
      const parent=rings[j];
      if (inside(child.poly[0],parent.poly)) {
        child.depth=parent.depth+1;
        if (child.depth%2) parent.holes.push(child.poly);
        break;
      }
    }
  }
  const xyz=new THREE.Vector3();
  for (const {poly,holes,depth} of rings) {
    if (depth%2) continue;
    const faces=THREE.ShapeUtils.triangulateShape(poly,holes);
    const vertices=poly.concat(...holes);
    for (const face of faces) for (const i of face) {
      const pt=vertices[i];
      xyz.copy(origin).addScaledVector(u,pt.x).addScaledVector(v,pt.y);
      out.push(xyz.x,xyz.y,xyz.z);
    }
  }
  return true;
}

// The clipping shader updates immediately. Slice visible triangle meshes
// separately in batches, yielding during long scans for responsive dragging.
export function* sliceMesh(mesh, plane, output, outlines=true, fills=false) {
  const g=mesh.geometry, p=g.attributes.position, index=g.index;
  if (!p) return;
  if (!g.boundingBox) g.computeBoundingBox();
  if (!g.boundingBox.clone().applyMatrix4(mesh.matrixWorld).intersectsPlane(plane)) return;
  const local=plane.clone().applyMatrix4(mesh.matrixWorld.clone().invert());
  const vertices=[new THREE.Vector3(),new THREE.Vector3(),new THREE.Vector3()];
  const d=[0,0,0], hit=[new THREE.Vector3(),new THREE.Vector3()], segments=[];
  const count=index?.count??p.count;
  for (let i=0;i+2<count;i+=3) {
    if (i && i%24576===0) yield;
    for (let j=0;j<3;j++) {
      vertices[j].fromBufferAttribute(p,index?index.getX(i+j):i+j);
      d[j]=local.distanceToPoint(vertices[j]);
    }
    if ((d[0]>=0)===(d[1]>=0) && (d[1]>=0)===(d[2]>=0)) continue;
    let found=0;
    for (let j=0;j<3;j++) {
      const k=(j+1)%3;
      if ((d[j]>=0)===(d[k]>=0)) continue;
      hit[found++].lerpVectors(vertices[j],vertices[k],d[j]/(d[j]-d[k])).applyMatrix4(mesh.matrixWorld);
    }
    if (found!==2 || hit[0].distanceToSquared(hit[1])<1e-18) continue;
    if (++output.count>180000) {output.limited=true;return;}
    for (const point of hit) {
      if (fills && segments.length<=32768) segments.push(point.clone());
      if (outlines) {
        point.addScaledVector(plane.normal,1e-6);
        output.lines.push(point.x,point.y,point.z);
      }
    }
  }
  if (segments.length && (!isClosedMesh(g) || !cap(segments,plane,output.faces))) output.uncapped++;
}
