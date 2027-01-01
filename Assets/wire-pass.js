// SPDX-License-Identifier: GPL-3.0-or-later
import * as THREE from 'three';

const MAX_FACES=125000, MAX_EDGES=245000, TOTAL_FACES=1500000;
const crease=Math.cos(27*Math.PI/180);
const triangleCount=g=>Math.floor(Math.min(g.drawRange.count,
  (g.index||g.attributes.position).count-g.drawRange.start)/3);

// Return real mesh edges, never synthesized triangles or bounding boxes.
// Sparse fallback for oversized surfaces keeps CPU and buffer use bounded.
function sampleEdges(g,count,limit) {
  const step=Math.max(1,Math.ceil(count/limit));
  const out=new Float32Array(Math.ceil(count/step)*6);
  const pos=g.attributes.position,v=new THREE.Vector3();
  let n=0;
  for (let i=0;i<count;i+=step) {
    const start=g.drawRange.start+3*i;
    for(let end=0;end<2;end++) {
      const j=start+(n+end)%3;
      v.fromBufferAttribute(pos,g.index?g.index.getX(j):j).toArray(out,6*n+3*end);
    }
    n++;
  }
  return out;
}

export function featureEdges(g,budget=MAX_FACES) {
  const pos=g.attributes.position, count=triangleCount(g);
  if (!count) return new Float32Array();
  if (count>Math.min(MAX_FACES,budget) || pos.count>350000)
    return sampleEdges(g,count,Math.min(5500,Math.max(16,Math.floor(count/24))));

  // Weld split normals and UV seams for adjacency without changing the model.
  if (!g.boundingBox) g.computeBoundingBox();
  const bb=g.boundingBox, size=bb.getSize(new THREE.Vector3());
  const s=131070/Math.max(size.x,size.y,size.z,1e-20);
  const ids=new Uint32Array(pos.count), seen=new Map();
  for(let i=0;i<pos.count;i++) {
    const key=(Math.round((pos.getX(i)-bb.min.x)*s)*131072+
      Math.round((pos.getY(i)-bb.min.y)*s))*131072+Math.round((pos.getZ(i)-bb.min.z)*s);
    const id=seen.get(key);
    if (id===undefined) {seen.set(key,i);ids[i]=i;}
    else ids[i]=id;
  }
  const normals=new Float32Array(count*3);
  const a=new THREE.Vector3(),b=a.clone(),c=a.clone(),normal=a.clone(),prev=a.clone();
  const pairs=[], contours=[], open=new Map();
  function edge(i,j,t) {
    if (i>j) {const k=i;i=j;j=k;}
    const key=i*pos.count+j;
    const neighbor=open.get(key);
    if (neighbor===undefined) {open.set(key,t);return;}
    open.delete(key);
    prev.fromArray(normals,3*neighbor);
    const dot=prev.dot(normal);
    if (dot<crease) pairs.push(i,j);
    // Closed smooth shells have no naked edges. Retain their principal
    // profile lines instead of revealing the original dense triangulation.
    else if (dot<.999999 && ((prev.x>0)!==(normal.x>0) ||
      (prev.y>0)!==(normal.y>0) || (prev.z>0)!==(normal.z>0))) contours.push(i,j);
  }
  const index=i=>ids[g.index?g.index.getX(i):i];
  for(let t=0;t<count;t++) {
    const first=g.drawRange.start+3*t;
    const i=index(first),j=index(first+1),k=index(first+2);
    if (i===j || j===k || i===k) continue;
    a.fromBufferAttribute(pos,i);b.fromBufferAttribute(pos,j);c.fromBufferAttribute(pos,k);
    normal.crossVectors(b.sub(a),c.sub(a)).normalize().toArray(normals,3*t);
    edge(i,j,t);edge(j,k,t);edge(k,i,t);
  }
  for (const key of open.keys()) pairs.push(Math.floor(key/pos.count),key%pos.count);
  const result=pairs.length ? pairs : contours;
  const out=new Float32Array(result.length*3);
  for (let i=0;i<result.length;i++) a.fromBufferAttribute(pos,result[i]).toArray(out,3*i);
  return out;
}

function isVisible(o) {
  for(;o;o=o.parent) if (!o.visible) return false;
  return true;
}

export class WirePass {
  constructor() {
    const material=new THREE.ShaderMaterial({
      transparent:true,depthWrite:false,toneMapped:false,clipping:true,
      uniforms:{resolution:{value:new THREE.Vector2()}},
      vertexShader:`
        #include <clipping_planes_pars_vertex>
        attribute vec3 other;
        attribute vec3 ink;
        uniform vec2 resolution;
        varying vec4 edge;
        void main() {
          vec4 mvPosition=modelViewMatrix*vec4(position,1.);
          gl_Position=projectionMatrix*mvPosition;
          vec4 q=projectionMatrix*modelViewMatrix*vec4(other,1.);
          float pixels=length((q.xy/q.w-gl_Position.xy/gl_Position.w)*resolution*.5);
          // Suppress subpixel clutter in overview panes. Details recover on zoom.
          edge=vec4(ink,mix(.025,.84,smoothstep(.22,2.5,pixels)));
          #include <clipping_planes_vertex>
        }`,
      fragmentShader:`
        #include <clipping_planes_pars_fragment>
        varying vec4 edge;
        void main() {
          #include <clipping_planes_fragment>
          gl_FragColor=edge;
        }`
    });
    this.lines=new THREE.LineSegments(new THREE.BufferGeometry(),material);
    this.lines.frustumCulled=false;
    this.lines.onBeforeRender=renderer=>renderer.getSize(material.uniforms.resolution.value);
    this.skipSurface=new THREE.MeshBasicMaterial({visible:false});
    this.sources=[];
    this.hidden=[];
  }

  load(scene,records,layers) {
    this.records=records;
    if (!this.lines.parent) scene.add(this.lines);
    const cache=new Map();
    let budget=TOTAL_FACES,total=0;
    for (const record of records) {
      const o=record.object,g=o.geometry;
      if (!o.isMesh || !g?.attributes.position || o.isSkinnedMesh) continue;
      let source=cache.get(g);
      if (!source) {
        source=featureEdges(g,budget);
        cache.set(g,source);
        budget-=Math.min(budget,MAX_FACES,triangleCount(g));
      }
      if (!source.length) continue;
      const c=record.color||layers?.[record.layerIndex]?.color||{r:24,g:38,b:48};
      const ink=[c.r,c.g,c.b].map(v=>Math.round(18+.45*v));
      total+=(source.length/6)*(o.isInstancedMesh?o.count:1);
      this.sources.push({o,source,ink,shown:false});
    }
    const geom=this.lines.geometry;
    const length=Math.min(total,MAX_EDGES)*6;
    for (const key of ['position','other']) geom.setAttribute(key,new THREE.BufferAttribute(new Float32Array(length),3));
    geom.setAttribute('ink',new THREE.BufferAttribute(new Uint8Array(length),3,true));
    geom.setDrawRange(0,0);
  }

  start(scene,records,layers) {
    if (records!==this.records) {
      if (this.records) this.dispose();
      this.load(scene,records,layers);
    }
    const geom=this.lines.geometry;
    if (this.sources.some(item=>item.shown!==isVisible(item.o))) {
      const {position,other,ink}=geom.attributes;
      let total=0;
      for (const item of this.sources) {
        item.shown=isVisible(item.o);
        if (item.shown) total+=item.source.length/6*(item.o.isInstancedMesh?item.o.count:1);
      }
      // Evenly allocate a finite edge budget across visible instances.
      const step=Math.max(1,total/MAX_EDGES);
      const v=new THREE.Vector3(),instance=new THREE.Matrix4();
      let dst=0,next=0;
      for (const item of this.sources) {
        if (!item.shown) continue;
        const {o,source}=item;
        for (let n=0;n<(o.isInstancedMesh?o.count:1);n++) {
          let matrix=o.matrixWorld;
          if (o.isInstancedMesh) {
            o.getMatrixAt(n,instance);
            matrix=instance.premultiply(o.matrixWorld);
          }
          const edges=source.length/6;
          for (;next<edges && dst<position.array.length;next+=step) {
            const i=6*Math.floor(next);
            v.fromArray(source,i).applyMatrix4(matrix);
            v.toArray(position.array,dst);v.toArray(other.array,dst+3);
            v.fromArray(source,i+3).applyMatrix4(matrix);
            v.toArray(position.array,dst+3);v.toArray(other.array,dst);
            ink.array.set(item.ink,dst);ink.array.set(item.ink,dst+3);dst+=6;
          }
          next-=edges;
        }
      }
      position.needsUpdate=other.needsUpdate=ink.needsUpdate=true;
      geom.setDrawRange(0,dst/3);
    }
    // Suppress only the triangle material. Setting object.visible=false
    // would also suppress nested curves, points or annotation children.
    for (const item of this.sources) if (item.shown) {
      item.saved=item.o.material;
      item.o.material=this.skipSurface;
      this.hidden.push(item);
    }
    this.lines.visible=!!geom.drawRange.count;
    return this.hidden.length;
  }

  end() {
    for (const item of this.hidden) {
      item.o.material=item.saved;
      item.saved=null;
    }
    this.hidden.length=0;
    this.lines.visible=false;
  }

  dispose() {
    this.end();
    this.lines.removeFromParent();
    this.lines.geometry.dispose();
    this.lines.material.dispose();
    this.skipSurface.dispose();
    this.sources.length=0;
    this.records=null;
  }
}
