// npm ci then node tests/TechnicalTests.cjs with Chrome installed.
const {chromium}=require('playwright-core');
const path=require('node:path');
const assert=require('node:assert/strict');

async function run(page) {
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',e=>{ if(e.type()==='error') errors.push(e.text()); });
  await page.route('https://localhost/**',route=>{
    const name=new URL(route.request().url()).pathname;
    if (name==='/') return route.fulfill({contentType:'text/html',body:`
      <!doctype html><script type="importmap">{"imports":{"three":"/node_modules/three/build/three.module.js"}}</script>
      <script type="module">
      import * as THREE from 'three';
      import {PenPass} from './Assets/pen-pass.js';
      import {TechnicalPass} from './Assets/technical-pass.js';
      window.check=()=>{
        const renderer=new THREE.WebGLRenderer({antialias:true});
        renderer.setSize(300,300);
        const scene=new THREE.Scene(),pen=new PenPass(),technical=new TechnicalPass();
        const front=new THREE.Mesh(new THREE.PlaneGeometry(3,3),new THREE.MeshNormalMaterial());
        const back=new THREE.Mesh(new THREE.BoxGeometry(1,1,.5),new THREE.MeshNormalMaterial());
        front.position.z=1;
        scene.add(front,back);
        const records=[{object:front},{object:back}];
        function render(camera,smooth) {
          pen.render(renderer,scene,camera,1,smooth,true);
          technical.render(renderer,camera,records,pen.target.depthTexture);
          const gl=renderer.getContext(), bytes=new Uint8Array(300*300*4);
          gl.readPixels(0,0,300,300,gl.RGBA,gl.UNSIGNED_BYTE,bytes);
          let left=0,right=0;
          for (let y=75;y<225;y++) for(let x=75;x<225;x++) {
            const i=(300*y+x)*4;
            if(bytes[i]>110 && bytes[i]<251 && bytes[i+2]-bytes[i]>4) x<150?left++:right++;
          }
          return [left,right];
        }
        const results=[];
        for (const camera of [new THREE.OrthographicCamera(-2,2,2,-2,.01,100),
              new THREE.PerspectiveCamera(42,1,.01,100)]) {
          camera.position.z=6; camera.lookAt(0,0,0);
          for (const smooth of [true,false]) {
            renderer.clippingPlanes=[];
            back.visible=true;
            const full=render(camera,smooth);
            back.visible=false;
            const empty=render(camera,smooth);
            back.visible=true;
            renderer.clippingPlanes=[new THREE.Plane(new THREE.Vector3(1,0,0),0)];
            const clipped=render(camera,smooth);
            results.push({full,empty,clipped,autoClear:renderer.autoClear});
          }
        }
        technical.dispose();pen.dispose(); renderer.dispose();
        return results;
      };
      </script>`});
    return route.fulfill({path:path.join(__dirname,'..',name)});
  });
  await page.goto('https://localhost/');
  await page.waitForFunction(()=>window.check);
  const results=await page.evaluate(()=>check());
  console.log(results);
  assert.deepEqual(errors,[]);
  for (const {full,empty,clipped,autoClear} of results) {
    assert(full[0]>30 && full[1]>30,'Missing hidden dashes');
    assert.deepEqual(empty,[0,0],'Hidden object still drawn');
    assert(clipped[0]<5 && clipped[1]>30,'Clipping mismatch');
    assert(autoClear,'Renderer left dirty');
  }
  console.log('PASS Technical hidden edges, visibility, global clip and renderer restoration');
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
  try {await run(await browser.newPage());} finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
