import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {buildPickIndex, createBatches} from '../Assets/scene-index.js';

const v=(...xyz)=>new THREE.Vector3(...xyz);
const ray=(x=0,y=0)=>new THREE.Raycaster(v(x,y,20),v(0,0,-1));
const all=()=>true;

test('Index matches brute-force picking under nested, rotated and scaled transforms', () => {
  const root=new THREE.Group(),group=new THREE.Group();
  root.add(group);
  root.rotation.z=.27;
  root.scale.set(.47,.47,.47);
  group.position.set(7,-4,1);
  const shape=new THREE.BoxGeometry(1,1,1);
  const mat=new THREE.MeshBasicMaterial({side:THREE.DoubleSide});
  for(let i=0;i<72;i++) {
    const o=new THREE.Mesh(shape,mat);
    o.position.set(i%9,Math.floor(i/9),Math.sin(i));
    o.scale.set(.82,.77,.73);
    o.rotation.set(i*.43,i*.59,i*.12);
    group.add(o);
  }
  root.updateMatrixWorld(true);
  const rows=group.children.map(object=>({object}));
  const pick=buildPickIndex(rows);
  for (let i=0;i<rows.length;i++) {
    const p=rows[i].object.getWorldPosition(v());
    const caster=ray(p.x+.07,p.y-.08);
    caster.params.Line.threshold=caster.params.Points.threshold=.0001;
    const expected=caster.intersectObjects(group.children,false)[0];
    const actual=pick(caster,all,all,true);
    assert.equal(actual.length,expected?1:0);
    if (expected) {
      assert.equal(actual[0].object,expected.object);
      assert(Math.abs(actual[0].distance-expected.distance)<1e-10);
    }
  }
  assert.deepEqual(pick(ray(400),all,all,false),[]);
  assert.deepEqual(buildPickIndex([])(ray(),all,all,false),[]);
});

test('Picking skips hidden/locked records and finds the nearest surviving face beyond a cut',()=>{
  const material=new THREE.MeshBasicMaterial({side:THREE.DoubleSide});
  const rows=Array.from({length:18},(_,i)=>{
    const object=new THREE.Mesh(new THREE.BoxGeometry(1,1,1),material);
    object.position.z=i;
    object.visible=i!==16;
    object.updateMatrixWorld();
    return {object,locked:i===17};
  });
  const pick=buildPickIndex(rows),allow=r=>!r.locked&&r.object.visible;
  assert.equal(pick(ray(),allow,all,true)[0].object,rows[15].object);
  const cut=p=>p.z<4;
  const matches=pick(ray(),allow,cut,false);
  assert.equal(matches.length,5);
  assert.equal(matches[0].object,rows[4].object);
  assert(Math.abs(matches[0].point.z-3.5)<1e-8);
  assert(matches.every((m,i)=>i===0||m.distance>=matches[i-1].distance));
  assert.equal(pick(ray(),allow,cut,true)[0].object,matches[0].object);
  const shortRay=ray();
  shortRay.far=4;
  assert.deepEqual(pick(shortRay,allow,all,true),[]);
});

test('Broad phase includes lines and points within the viewport pick tolerance',()=>{
  const points=new THREE.Points(new THREE.BufferGeometry().setFromPoints([v(.049,0,2)]));
  const line=new THREE.Line(new THREE.BufferGeometry().setFromPoints([v(-1,.029,0),v(1,.029,0)]));
  const pick=buildPickIndex([{object:line},{object:points}]);
  const caster=ray();
  caster.params.Points.threshold=.05;
  caster.params.Line.threshold=.03;
  assert.deepEqual(pick(caster,all,all,false).map(h=>h.object.uuid),[points.uuid,line.uuid]);
  caster.params.Points.threshold=.048;
  caster.params.Line.threshold=.028;
  assert.deepEqual(pick(caster,all,all,false),[]);
});

test('Batches preserve world transforms, original visibility and resources over repeated frames',()=>{
  const scene=new THREE.Scene(),group=new THREE.Group(),hidden=new THREE.Group();
  scene.add(group,hidden);
  hidden.visible=false;
  group.position.set(3,4,-2);
  group.scale.setScalar(1.7);
  group.rotation.y=.32;
  const source=new THREE.Mesh(new THREE.BoxGeometry(2,3,1),new THREE.MeshStandardMaterial());
  const records=Array.from({length:10},(_,i)=>{
    const object=source.clone();
    object.position.set(i,-i,2*i);
    object.rotation.x=i*.3;
    if(i===7) object.visible=false;
    if(i===8) object.scale.z=-1;
    (i===9?hidden:group).add(object);
    return {object};
  });
  scene.updateMatrixWorld(true);
  const initial=records.map(r=>r.object.visible);
  const batch=createBatches(scene,records);
  const instance=scene.children.find(o=>o.isInstancedMesh);
  assert(instance);
  let releases=0,sharedDisposals=0;
  instance.addEventListener('dispose',()=>releases++);
  for(const asset of [source.geometry,source.material]) asset.addEventListener('dispose',()=>sharedDisposals++);
  const actual=new THREE.Matrix4();
  for (let frame=0;frame<30;frame++) {
    assert.equal(batch.start(),7);
    assert(instance.visible);
    assert.equal(instance.count,7);
    for (let j=0;j<instance.count;j++) {
      instance.getMatrixAt(j,actual);
      const object=records[j].object;
      assert(!object.visible);
      assert(actual.elements.every((n,k)=>Math.abs(n-object.matrixWorld.elements[k])<1e-5));
    }
    assert(!records[7].object.visible);
    assert(records[8].object.visible);
    assert(records[9].object.visible);
    batch.end();
    assert(!instance.visible);
    assert.deepEqual(records.map(r=>r.object.visible),initial);
  }
  source.material.transparent=true;
  assert.equal(batch.start(),0);
  batch.end();
  source.material.transparent=false;
  records[2].object.material=source.material.clone();
  assert.equal(batch.start(),0);
  batch.end();
  records[2].object.material=source.material;
  assert.equal(batch.start(),7);
  batch.dispose();
  batch.dispose();
  assert.deepEqual(records.map(r=>r.object.visible),initial);
  assert.equal(scene.children.length,2);
  assert.equal(releases,1);
  assert.equal(sharedDisposals,0);
});

test('Normalized 3DM points and polylines respect world tolerance, draw range and depth',()=>{
  for (const scale of [0.0001,50]) {
    const group=new THREE.Group();
    group.scale.set(scale,scale,scale*2);
    const line=new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints([
      v(0,0,0),v(1,0,0),v(-1/scale,.03/scale,0),v(1/scale,.03/scale,0)]));
    line.geometry.setDrawRange(2,2);
    const point=new THREE.Points(new THREE.BufferGeometry().setFromPoints([v(.04/scale,0,3/scale)]));
    group.add(line,point);group.updateMatrixWorld();
    const query=buildPickIndex([{object:line},{object:point}]);
    const caster=ray();
    caster.params.Line.threshold=caster.params.Points.threshold=.05;
    const hits=query(caster,all,all,false);
    assert.equal(hits.length,2);
    assert(Math.abs(hits[0].point.x-.04)<1e-6);
    assert.equal(hits[1].index,2);
    caster.near=15;
    assert.equal(query(caster,all,all,true)[0].object,line);
    caster.params.Line.threshold=.02;
    assert.deepEqual(query(caster,all,all,false),[]);
  }
});
