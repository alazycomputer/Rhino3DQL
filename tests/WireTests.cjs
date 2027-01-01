// npm ci, then node tests/WireTests.cjs with Chrome installed.
const {chromium}=require('playwright-core');
const path=require('node:path');
const assert=require('node:assert/strict');

async function test(page) {
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',e=>{if(e.type()==='error') errors.push(e.text());});
  await page.route('https://localhost/**',route=>{
    const name=new URL(route.request().url()).pathname;
    if (name==='/') return route.fulfill({contentType:'text/html',body:`
      <!doctype html><script type="importmap">{"imports":{"three":"/node_modules/three/build/three.module.js"}}</script>
      <script type="module">
      import * as THREE from 'three';
      import {WirePass,featureEdges} from './Assets/wire-pass.js';
      window.check=()=>{
        const renderer=new THREE.WebGLRenderer();
        renderer.setSize(260,260);
        const scene=new THREE.Scene(), wire=new WirePass();
        const plane=new THREE.PlaneGeometry(1.5,2,100,100);
        const left=new THREE.Mesh(plane),right=new THREE.Mesh(plane);
        left.position.x=-1;right.position.x=1;
        const curve=new THREE.Line(new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(0,-.5,0),new THREE.Vector3(0,.5,0)
        ]),new THREE.LineBasicMaterial({color:0x00ff00}));
        const dot=new THREE.Points(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0,.8,0)]));
        const group=new THREE.Group();
        scene.add(left,group,dot);
        curve.position.x=1;
        left.add(curve);
        group.add(right);
        scene.updateMatrixWorld(true);
        const records=[{object:left,color:{r:255,g:0,b:0}},{object:right,layerIndex:0},{object:curve},{object:dot}];
        const camera=new THREE.OrthographicCamera(-2,2,2,-2,.01,50);
        camera.position.z=6;
        const original=left.material;
        function draw() {
          const meshes=wire.start(scene,records,[{color:{r:0,g:0,b:255}}]);
          renderer.render(scene,camera);
          wire.end();
          if (!left.visible || !curve.visible || !dot.visible || left.material!==original) throw Error('State leak');
          const gl=renderer.getContext(),bytes=new Uint8Array(260*260*4);
          gl.readPixels(0,0,260,260,gl.RGBA,gl.UNSIGNED_BYTE,bytes);
          let red=0,blue=0,green=0;
          for(let i=0;i<bytes.length;i+=4) {
            if (bytes[i]-bytes[i+2]>1) red++;
            if (bytes[i+2]-bytes[i]>1) blue++;
            if (bytes[i+1]>200) green++;
          }
          return {red,blue,green,meshes};
        }
        const full=draw();group.visible=false;const hidden=draw();group.visible=true;
        renderer.clippingPlanes=[new THREE.Plane(new THREE.Vector3(1,0,0),0)];
        const clipped=draw();
        const edges=wire.lines.geometry.drawRange.count/2;
        wire.dispose();renderer.dispose();
        const cube=featureEdges(new THREE.BoxGeometry()).length/6;
        const smooth=featureEdges(new THREE.SphereGeometry(1,64,32)).length/6;
        const huge=featureEdges(new THREE.PlaneGeometry(1,1,350,350)).length/6;
        return {full,hidden,clipped,edges,cube,smooth,huge,children:scene.children.length};
      };
      </script>`});
    return route.fulfill({path:path.join(__dirname,'..',name)});
  });
  await page.goto('https://localhost/');
  await page.waitForFunction(()=>window.check);
  const report=await page.evaluate(()=>check());
  console.log(report);
  assert.deepEqual(errors,[]);
  const {full,hidden,clipped,edges,cube,smooth,huge,children}=report;
  assert.equal(cube,12);
  assert.equal(edges,800,'Only naked edges of planar mesh should remain');
  assert(smooth>0 && smooth<1000);
  assert(huge>0 && huge<=5500);
  assert.equal(children,3);
  assert(full.red>100 && full.blue>100 && full.green>20 && full.meshes===2);
  assert(hidden.red>100 && hidden.blue===0 && hidden.meshes===1);
  assert(clipped.red===0 && clipped.blue>100);
  console.log('PASS wire features, dense surfaces, shared transforms, layer color, clipping, visibility, curves and cleanup');
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
  try {await test(await browser.newPage());} finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
