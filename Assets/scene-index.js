// SPDX-License-Identifier: GPL-3.0-or-later
import * as THREE from 'three';

// Line and Points raycasts in Three use only the leaf scale to translate a
// tolerance into local coordinates. 3DM normalization and block transforms
// live above the leaf, so compare against the actual world-space primitives.
function primitiveHit(caster,object,include) {
  const geometry=object.geometry, pos=geometry.attributes.position, index=geometry.index;
  const at=i=>index?index.getX(i):i;
  const start=geometry.drawRange.start, end=Math.min(index?.count??pos.count,start+geometry.drawRange.count);
  const step=object.isLineSegments?2:1;
  const limit=object.isPoints||object.isLineLoop?end:end-1;
  const tolerance=caster.params[object.isPoints?'Points':'Line'].threshold;
  const a=new THREE.Vector3(), b=a.clone(), point=a.clone(), closest=a.clone();
  let hit;
  for(let i=start;i<limit;i+=step) {
    a.fromBufferAttribute(pos,at(i)).applyMatrix4(object.matrixWorld);
    let distSq;
    if (object.isPoints) {
      point.copy(a);
      caster.ray.closestPointToPoint(a,closest);
      distSq=a.distanceToSquared(closest);
    } else {
      b.fromBufferAttribute(pos,at(i+1===end?start:i+1)).applyMatrix4(object.matrixWorld);
      distSq=caster.ray.distanceSqToSegment(a,b,closest,point);
    }
    if (distSq>tolerance*tolerance) continue;
    const distance=caster.ray.origin.distanceTo(closest);
    if (distance<caster.near || distance>caster.far || distance>= (hit?.distance??Infinity) || !include(point)) continue;
    hit={object,point:point.clone(),distance,index:object.isPoints?at(i):i};
  }
  return hit;
}

// Model transforms are fixed during a preview. Build a broad-phase index once,
// keeping record identity for visibility, layer locks and block selection.
export function buildPickIndex(records) {
  const dynamic = [], entries = [];
  for (const record of records) {
    const object = record.object;
    if (object.isSprite) { dynamic.push(record); continue; }
    if (!object.geometry.boundingBox) object.geometry.computeBoundingBox();
    const box=object.geometry.boundingBox.clone().applyMatrix4(object.matrixWorld);
    if (box.isEmpty() || !Number.isFinite(box.min.lengthSq()+box.max.lengthSq())) continue;
    entries.push({record,box,center:box.getCenter(new THREE.Vector3())});
  }
  const extent=new THREE.Vector3();
  function split(items) {
    const box=new THREE.Box3();
    for (const item of items) box.union(item.box);
    if (items.length<=12) return {box,items};
    box.getSize(extent);
    const axis=extent.x>extent.y ? extent.x>extent.z?'x':'z' : extent.y>extent.z?'y':'z';
    items.sort((a,b)=>a.center[axis]-b.center[axis]);
    const mid=items.length>>1;
    return {box,left:split(items.slice(0,mid)),right:split(items.slice(mid))};
  }
  const root=split(entries);
  const scratch=new THREE.Box3(), point=new THREE.Vector3();
  return (caster,eligible,include,firstOnly)=>{
    const pad=Math.max(caster.params.Line.threshold,caster.params.Points.threshold);
    const candidates=[];
    function distance(box) {
      scratch.copy(box).expandByScalar(pad);
      if (scratch.containsPoint(caster.ray.origin)) return 0;
      return caster.ray.intersectBox(scratch,point) ? point.distanceTo(caster.ray.origin) : Infinity;
    }
    function visit(node) {
      if (!Number.isFinite(distance(node.box))) return;
      if (!node.items) { visit(node.left); visit(node.right); return; }
      for (const item of node.items) {
        const d=distance(item.box);
        if (Number.isFinite(d) && eligible(item.record)) candidates.push({d,record:item.record});
      }
    }
    visit(root);
    for (const record of dynamic) if (eligible(record)) candidates.push({d:0,record});
    candidates.sort((a,b)=>a.d-b.d);
    const hits=[], tmp=[];
    let best=Infinity;
    for (const {d,record} of candidates) {
      if (firstOnly && d>best) break;
      tmp.length=0;
      const object=record.object;
      let hit;
      if (object.isLine || object.isPoints) hit=primitiveHit(caster,object,include);
      else {
        caster.intersectObject(object,false,tmp);
        hit=tmp.find(h=>include(h.point));
      }
      if (hit) { hits.push(hit); best=Math.min(best,hit.distance); }
    }
    hits.sort((a,b)=>a.distance-b.distance);
    return firstOnly?hits.slice(0,1):hits;
  };
}

// The Rhino loader clones repeated instance members with shared geometry.
// Keep the real model intact for queries and batch only opaque, static draws.
export function createBatches(scene,records) {
  const groups=new Map(), batches=[];
  for (const {object:o} of records) {
    if (!o.isMesh || o.isSkinnedMesh || o.isInstancedMesh || o.morphTargetInfluences ||
        o.matrixWorld.determinant()<=0 || Array.isArray(o.material)) continue;
    if (!groups.has(o.geometry)) groups.set(o.geometry,[]);
    groups.get(o.geometry).push(o);
  }
  for (const [geometry,items] of groups) {
    if (items.length<4) continue;
    const mesh=new THREE.InstancedMesh(geometry,items[0].material,items.length);
    mesh.matrixAutoUpdate=false;
    mesh.visible=false;
    scene.add(mesh);
    batches.push({items,mesh});
  }
  const hidden=[];
  return {
    start() {
      for (const {items,mesh} of batches) {
        const first=items[0];
        if (first.material.transparent || items.some(o=>o.material!==first.material ||
           o.castShadow!==first.castShadow || o.receiveShadow!==first.receiveShadow)) continue;
        mesh.count=0;
        mesh.material=first.material;
        mesh.castShadow=first.castShadow;
        mesh.receiveShadow=first.receiveShadow;
        for (const object of items) {
          if (!object.visible) continue;
          let parent=object.parent;
          while (parent?.visible) parent=parent.parent;
          if (parent) continue;
          mesh.setMatrixAt(mesh.count++,object.matrixWorld);
          object.visible=false;
          hidden.push(object);
        }
        if (mesh.count) {
          mesh.instanceMatrix.needsUpdate=true;
          mesh.computeBoundingSphere();
          mesh.visible=true;
        }
      }
      return hidden.length;
    },
    end() {
      for (const o of hidden) o.visible=true;
      hidden.length=0;
      for (const {mesh} of batches) mesh.visible=false;
    },
    dispose() {
      this.end();
      for (const {mesh} of batches) {scene.remove(mesh); mesh.dispose();}
      batches.length=0;
    }
  };
}
