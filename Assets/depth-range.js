// SPDX-License-Identifier: GPL-3.0-or-later
import * as THREE from 'three';

// Static, normalized model coordinates. Reuse the geometry bounds instead of
// scanning triangles as the eye moves. The site's horizontal extents can be
// hundreds of metres even when the pond and its bed are millimetres apart.
export function createDepthRange(records) {
  const items=[], planes={x:[],y:[],z:[]};
  const axes=['x','y','z'];
  for (const record of records) {
    const object=record.object;
    const geometry=object.geometry;
    if (!geometry.boundingBox) geometry.computeBoundingBox();
    const box=geometry.boundingBox.clone().applyMatrix4(object.matrixWorld);
    if (box.isEmpty() || !Number.isFinite(box.min.lengthSq()+box.max.lengthSq())) continue;
    const center=box.getCenter(new THREE.Vector3()), half=box.getSize(new THREE.Vector3()).multiplyScalar(.5);
    items.push({object,center,half});
    if (!object.isMesh) continue;
    // Truly coplanar sheet details have no geometric winner. Use a bounded
    // depth-buffer bias for smaller details, without displacing geometry.
    for (const axis of axes) if (half[axis]<1e-10) {
      const area=half.x*half.y+half.x*half.z+half.y*half.z;
      if (area>0) planes[axis].push({record,area,box,center,z:center[axis]});
      break;
    }
  }
  // Match flat patches within one millionth of the normalized model span.
  // The GPU can otherwise interpolate different depths across differently
  // triangulated copies, even with a tight near/far interval.
  for (const axis of axes) {
    const sheets=planes[axis].sort((a,b)=>a.z-b.z);
    for (let i=0;i<sheets.length;) {
      let stop=i+1,base=sheets[i];
      while (stop<sheets.length && sheets[stop].z-sheets[i].z<=8e-6) {
        if (sheets[stop].area>base.area) base=sheets[stop];
        stop++;
      }
      for (;i<stop;i++) {
        const patch=sheets[i];
        if (patch===base || !axes.every(a=>a===axis ||
            (base.box.min[a]<=patch.box.min[a] && base.box.max[a]>=patch.box.max[a]))) continue;
        const side=Math.sign(patch.z-base.z);
        patch.record.sheet={axis,side,level:base.z,id:[axis,side,base.z].join('/')};
      }
    }
  }

  const direction=new THREE.Vector3(), delta=new THREE.Vector3(), spread=new THREE.Vector3();
  const centerRay=new THREE.Vector3(), abs=new THREE.Vector3();
  return camera=>{
    if (!items.length) return;
    camera.getWorldDirection(direction);
    const perspective=camera.isPerspectiveCamera;
    const m=camera.matrixWorld.elements,p=camera.projectionMatrix.elements;
    for(let i=0;i<3;i++) {
      const key=axes[i];
      abs[key]=Math.abs(direction[key]);
      // Include off-axis lenses such as two-point perspective. Express the
      // cone as a min/max slope along each world axis per unit eye depth.
      centerRay[key]=direction[key]+m[i]*p[8]/p[0]+m[i+4]*p[9]/p[5];
      spread[key]=Math.abs(m[i]/p[0])+Math.abs(m[i+4]/p[5]);
    }
    let closest=Infinity,farthest=0;
    for (const {object,center,half} of items) {
      if (!object.visible) continue;
      delta.subVectors(center,camera.position);
      const z=direction.dot(delta), extent=abs.dot(half);
      if (z+extent<=0) continue;
      let first=z-extent;
      if (perspective) {
        // A large horizontal surface may extend behind the camera. Its
        // first visible point is still bounded by the bottom of the cone.
        for (let i=0;i<3;i++) {
          const a=axes[i], gap=Math.abs(delta[a])-half[a];
          if (gap<=0) continue;
          const speed=spread[a]+Math.sign(delta[a])*centerRay[a];
          if (speed>0) first=Math.max(first,gap/speed);
          else {first=Infinity;break;}
        }
        if (first>z+extent+1e-6) continue;
      }
      closest=Math.min(closest,first);
      farthest=Math.max(farthest,z+extent);
    }
    if (!Number.isFinite(closest) || !farthest) return;
    const span=Math.max(.01,farthest-closest);
    const near=perspective ? Math.max(1e-6,Math.min(.0001,farthest*1e-5),closest*.9) : Math.max(0,closest-.03*span);
    const far=farthest+Math.max(.04,span*(perspective?.2:.03));
    if (!(far>near) || (camera.near===near && camera.far===far)) return;
    camera.near=near; camera.far=far;
    camera.updateProjectionMatrix();
  };
}
