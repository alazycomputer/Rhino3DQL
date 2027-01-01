// Run with node tests/SectionTests.cjs after npm ci. Requires Chrome.
const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
const path=require('node:path');
const source=`<!doctype html>
<link rel="stylesheet" href="Assets/viewer.css"><link rel="stylesheet" href="Assets/sections.css">
<style>#viewport {width:700px;height:500px}</style>
<script type="importmap">{"imports":{"three":"/node_modules/three/build/three.module.js"}}</script>
<body class="light"><section id="viewport"><div class="viewport-bottom"><div id="sectionPanel">
<select id="sectionAxis"><option>X</option><option>Y</option><option>Z</option></select>
<input type="range" min="-100" max="100" id="sectionSlider"></div></div></section>
<button id="sectionToggle">Clip</button>
<script type="module">
  import * as THREE from 'three';
  import {createSections} from './Assets/sections.js';
  const viewport=document.getElementById('viewport'), scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(42,1.4,.01,200);
  camera.position.set(0,0,5);
  camera.lookAt(0,0,0);
  const cube=new THREE.Mesh(new THREE.BoxGeometry(2,2,2),new THREE.MeshBasicMaterial({color:0x00ff00,side:THREE.DoubleSide}));
  scene.add(cube);
  const renderer=new THREE.WebGLRenderer({preserveDrawingBuffer:true});
  renderer.setSize(700,500);viewport.prepend(renderer.domElement);
  const state={section:false,activeViewport:'iso',loaded:true,scale:.01,tool:'pointer',unit:'mm',records:[{object:cube}]};
  const bounds=()=>new THREE.Box3().setFromObject(cube);
  const sections=createSections({scene,renderer,viewport,state,bounds,getCamera:()=>camera,
    getNormalizer:()=>({position:new THREE.Vector3(-10,-20,-30)}),
    visibleInHierarchy:()=>cube.visible,sceneChanged:()=>draw()});
  function draw(slot) {
    sections.beforeRender(slot);
    renderer.render(scene,camera);
    const gl=renderer.getContext(), rgba=new Uint8Array(4);
    gl.readPixels(350,250,1,1,gl.RGBA,gl.UNSIGNED_BYTE,rgba);
    return Array.from(rgba);
  }
  Object.assign(window,{draw,sections,state,cube,scene});
  sections.setEnabled(true);
</script>`;

(async()=>{
  const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
  try {
    const page=await browser.newPage({viewport:{width:800,height:600},locale:'en-US'});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('console',m=>{if(m.type()==='error') errors.push(m.text());});
    page.setDefaultTimeout(8000);
    await page.route('https://localhost/**',route=>{
      const file=new URL(route.request().url()).pathname.slice(1);
      return file ? route.fulfill({path:path.join(__dirname,'..',file)}) : route.fulfill({contentType:'text/html',body:source});
    });
    await page.goto('https://localhost/');
    assert.deepEqual(errors,[]);
    assert.equal(await page.inputValue('#sectionValue'),'1000');
    const handle=await page.locator('#sectionHandle').boundingBox();
    await page.mouse.move(handle.x+10,handle.y+10);
    await page.mouse.down();
    await page.mouse.move(handle.x+60,handle.y+10);
    await page.mouse.up();
    assert(+(await page.inputValue('#sectionValue'))>1000,'drag must move plane');
    await page.selectOption('#sectionAxis','Z');
    await page.fill('#sectionValue','3010');
    await page.press('#sectionValue','Enter');
    assert(Math.abs(await page.evaluate(()=>sections.getPlanes()[0].constant)+.1)<1e-8);
    await page.click('#sectionFlip');
    await page.click('#sectionMore');
    await page.check('#sectionFill');
    await page.waitForFunction(()=>scene.getObjectByName('Section fills').visible);
    assert.deepEqual(await page.evaluate(()=>draw()),[231,173,115,255],'section fill covers the cut');
    await page.check('#sectionScope');
    assert.deepEqual(await page.evaluate(()=>draw('front')),[0,255,0,255],'inactive viewport unclipped');
    await page.click('#sectionAdd');
    assert.equal(await page.evaluate(()=>sections.getPlanes().length),2);
    await page.click('#sectionRemove');
    await page.click('#sectionBox');
    assert.equal(await page.evaluate(()=>sections.getPlanes().length),6);
    assert.deepEqual(await page.evaluate(()=>[sections.contains({x:0,y:0,z:0}),sections.contains({x:0,y:0,z:1})]),[true,false]);
    await page.evaluate(()=>{cube.visible=false;sections.update();});
    await page.waitForTimeout(150);
    assert(!await page.evaluate(()=>scene.getObjectByName('Section fills').visible));
    assert(await page.evaluate(()=>{sections.reset();sections.dispose();return scene.children.length===1 && !document.getElementById('sectionHandle');}));
    assert.deepEqual(errors,[]);
    console.log('PASS section controls, model coordinate, drag, flip, rendered fill pixel, per-view clipping, box, visibility, cleanup');
  } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1;});
