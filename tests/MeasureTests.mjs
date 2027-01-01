// node --test tests/MeasureTests.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { angleAt, snapHit } from '../Assets/measure.js';

const V=(...args)=>new THREE.Vector3(...args);
const framed={left:10,top:20,width:400,height:400};
const camera=new THREE.OrthographicCamera(-2,2,2,-2,.01,50);
camera.position.set(0,0,10); camera.lookAt(0,0,0);camera.updateMatrixWorld();
const at=(x,y)=>({clientX:210+x*100,clientY:220-y*100});
const geom=new THREE.BufferGeometry().setFromPoints([V(0,0,0),V(2,0,0),V(0,2,0)]);
const mesh=new THREE.Mesh(geom);
mesh.position.set(-1,-1,0);mesh.updateMatrixWorld();
const hit={object:mesh,face:{a:0,b:1,c:2},point:V(.12,-.67,0)};
test('Snap to transformed mesh vertices and edge midpoints',()=>{
  const end=snapHit(hit,'end',camera,framed,at(-.96,-.91));
  assert.deepEqual(end.point.toArray(),[-1,-1,0]);
  assert.equal(end.kind,'end');
  const mid=snapHit(hit,'mid',camera,framed,at(.11,-.91));
  assert.deepEqual(mid.point.toArray(),[0,-1,0]);
  assert.equal(mid.kind,'mid');
  assert.equal(snapHit(hit,'auto',camera,framed,at(.05,-.99)).kind,'mid');
  assert.equal(snapHit(hit,'auto',camera,framed,at(.12,-.67)).kind,'nearest');
  assert.equal(snapHit(hit,'nearest',camera,framed,at(-1,-1)).point.distanceTo(hit.point),0);
  assert.deepEqual(hit.point.toArray(),[.12,-.67,0]);
});
test('Snap excludes clipped candidates, handles miss and points',()=>{
  const clipped=new THREE.Plane(V(1,0,0),0);
  assert.deepEqual(snapHit(hit,'end',camera,framed,at(-1,-1),[clipped]).point.toArray(),[1,-1,0]);
  const points={object:new THREE.Points(geom),index:0,point:V()};
  assert.equal(snapHit(points,'mid',camera,framed,at(0,0)),null);
  assert.deepEqual(snapHit(points,'end',camera,framed,at(0,0)).point.toArray(),[0,0,0]);
  assert.equal(snapHit(null,'end',camera,framed,at(0,0)),null);
});
test('Indexed polyline midpoint follows the picked segment',()=>{
  const line=new THREE.Line(geom.clone().setIndex([0,2,1]));
  line.position.copy(mesh.position);line.updateMatrixWorld();
  assert.deepEqual(snapHit({object:line,index:0},'mid',camera,framed,at(0,0)).point.toArray(),[-1,0,0]);
  assert.deepEqual(snapHit({object:line,index:1},'mid',camera,framed,at(0,0)).point.toArray(),[0,0,0]);
});
test('3D included angles and degenerate arms',()=>{
  assert.equal(angleAt(V(),V(0,0,1),V(1,0,0)),90);
  assert.equal(angleAt(V(),V(1,0,0),V(-1,0,0)),180);
  assert(Math.abs(angleAt(V(1,0,0),V(1,3,0),V(1,3,3))-45)<1e-8);
  assert.equal(angleAt(V(),V(),V(1,0,0)),null);
});
