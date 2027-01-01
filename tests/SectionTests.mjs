// Run with node --test tests/SectionTests.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {isClosedMesh,sliceMesh} from '../Assets/section-geometry.js';

function cut(mesh,normal=new THREE.Vector3(0,0,1),offset=0,fill=true) {
  mesh.updateMatrixWorld();
  const plane = new THREE.Plane(normal,-offset);
  const output={lines:[],faces:[],count:0,uncapped:0,limited:false};
  for (const _ of sliceMesh(mesh,plane,output,true,fill)) { /* drain yielded batches */ }
  for (const data of [output.lines,output.faces]) {
    for (let i=0;i<data.length;i+=3) {
      const d=plane.distanceToPoint(new THREE.Vector3().fromArray(data,i));
      assert(Math.abs(d-1e-6)<1e-8,'displaced past clipping plane');
    }
  }
  return output;
}

function area(data) {
  let a=0;
  for(let i=0;i<data.length;i+=9) {
    const triangle=new THREE.Triangle(...[0,3,6].map(j=>new THREE.Vector3().fromArray(data,i+j)));
    a+=triangle.getArea();
  }
  return a;
}

test('welds split face normals and caps a translated, scaled and rotated box',()=>{
  const box=new THREE.Mesh(new THREE.BoxGeometry(2,3,4));
  box.position.set(11,22,-6);
  box.rotation.z=.534;
  box.scale.set(2,.5,1.1);
  assert(isClosedMesh(box.geometry));
  for (const sign of [1,-1]) {
    const output=cut(box,new THREE.Vector3(0,0,sign),sign*-6.5);
    assert.equal(output.uncapped,0);
    assert.equal(output.count,8);
    assert(Math.abs(area(output.faces)-6)<1e-6);
  }
});

test('box supports all six faces, symmetric with negative scale',()=>{
  const box=new THREE.Mesh(new THREE.BoxGeometry(2,3,4).toNonIndexed());
  box.scale.z=-1;
  for (let i=0;i<3;i++) for (const sign of [1,-1]) {
    const output=cut(box,new THREE.Vector3().setComponent(i,sign),.4);
    assert(Math.abs(area(output.faces)-[12,8,6][i])<1e-6);
  }
});

test('nested closed rings preserve a courtyard instead of filling the hole',()=>{
  const geo=new THREE.BufferGeometry();
  const outer=new THREE.BoxGeometry(4,4,3).toNonIndexed();
  const inner=new THREE.BoxGeometry(2,2,3).toNonIndexed();
  geo.setAttribute('position',new THREE.Float32BufferAttribute([
    ...outer.attributes.position.array,...inner.attributes.position.array],3));
  const output=cut(new THREE.Mesh(geo));
  assert(Math.abs(area(output.faces)-12)<1e-6);
});

test('an open mesh with closed-looking cut lines stays unfilled',()=>{
  const g=new THREE.BoxGeometry();
  g.setIndex(Array.from(g.index.array).slice(0,-6));
  const output=cut(new THREE.Mesh(g));
  assert(output.lines.length>0);
  assert.equal(output.uncapped,1);
  assert.equal(output.faces.length,0);
});

test('outside cuts, disabled fills and open sheets',()=>{
  const cube=new THREE.Mesh(new THREE.BoxGeometry());
  assert.equal(cut(cube,undefined,5).count,0);
  assert.equal(cut(cube,undefined,0,false).faces.length,0);
  const sheet=cut(new THREE.Mesh(new THREE.PlaneGeometry()),new THREE.Vector3(1,0,0));
  assert.equal(sheet.count,2);
  assert.equal(sheet.faces.length,0);
});
