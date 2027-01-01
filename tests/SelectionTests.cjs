// npm ci && npm run build:demo && node tests/SelectionTests.cjs
// Requires local Chrome. All HTTP requests resolve to repository assets.
const path = require('node:path');
const {chromium}=require('playwright-core');
const assert = require('node:assert/strict');

async function geometry(page) {
  await page.goto('https://localhost/unit');
  await page.evaluate(async()=>{
    const THREE=await import('three');
    const {windowTest,createSelection}=await import('/Assets/selection.js');
    function check(ok,message) {if (!ok) throw new Error(message);}
    const camera=new THREE.OrthographicCamera(-5,5,5,-5,.1,100);
    camera.position.z=10;
    camera.updateMatrixWorld();
    const vec=(x,y)=>new THREE.Vector2(x,y);
    const contains=windowTest(camera,vec(-.2,.2),vec(.2,-.2));
    const crossing=windowTest(camera,vec(.2,.2),vec(-.2,-.2));
    const line=(x1,y1,x2,y2)=>new THREE.Line(new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(x1,y1,0),new THREE.Vector3(x2,y2,0)]));
    const half=windowTest(camera,vec(-.2,.2),vec(.2,-.2),[new THREE.Plane(new THREE.Vector3(1,0,0),0)]);
    const l=line(-3,0,.5,0);
    check(!contains(l) && crossing(l) && half(l),'line clipped by selection and section planes');
    check(!crossing(line(-1.5,3,3,-.25)),'bounding box false positive');
    const slab=new THREE.Mesh(new THREE.PlaneGeometry(6,6));
    check(!contains(slab) && crossing(slab),'crossing inside a triangle');
    slab.position.z=20; slab.updateMatrixWorld();
    check(!crossing(slab),'near plane culling');
    const cube=new THREE.Mesh(new THREE.BoxGeometry(.5,.5,.5));
    check(contains(cube)&&crossing(cube),'fully enclosed mesh');
    const state={loaded:true,tool:'pointer',selection:new Set(),layers:[{index:0}],
      records:[cube,line(-3,0,.5,0),line(0,2,2,2)].map((object,i)=>({object,name:'Part '+i,type:'mesh',layerIndex:0}))};
    const scene=new THREE.Scene(), canvas=document.querySelector('canvas');
    window.testState=state;
    window.selection=createSelection({state,canvas,viewport:canvas.parentElement,scene,getCamera:()=>camera,
      isLocked:r=>r.locked,visibleInHierarchy:o=>o.visible,changed(){},invalidate(){},getPlanes:()=>[],
      pickAll:()=>state.records.map(r=>({object:r.object}))});
    window.scene=scene;
  });
  const drag=async(x,y)=>{
    await page.mouse.move(x,200);await page.mouse.down();
    await page.mouse.move(y,300);await page.mouse.up();
  };
  const count=()=>page.evaluate(()=>testState.selection.size);
  await drag(195,305);
  assert.equal(await count(),1,'window selection');
  await drag(305,195);
  assert.equal(await count(),2,'crossing selection');
  await page.evaluate(()=>{testState.records[1].locked=true;testState.records[2].object.visible=false;selection.all()});
  assert.equal(await count(),1,'hidden and locked items excluded');
  await page.evaluate(()=>{testState.records[1].locked=false;selection.invert()});
  assert.equal(await page.evaluate(()=>testState.selected===testState.records[1]),true);
  await page.mouse.click(240,240);
  const picker=page.locator('#selectionMenu button[data-action=pick]');
  assert.equal(await picker.count(),2,'overlap picker');
  await picker.first().click();
  assert.equal(await page.evaluate(()=>testState.selected===testState.records[0]),true);
  await page.mouse.move(100,100);
  await page.evaluate(()=>selection.clear());
  const groupSize=()=>page.evaluate(()=>scene.children[0].children[1].children.length);
  await page.mouse.move(240,240);
  await page.waitForFunction(()=>scene.children[0].children[1].children.length===1);
  await page.mouse.move(550,550);
  assert.equal(await groupSize(),0,'hover cleared');
  await page.evaluate(()=>selection.dispose());
  assert.equal(await page.evaluate(()=>scene.children.length),0,'no highlight scene leak');
  console.log('PASS containment, crossing, clipping, overlap picker, visibility, hover and cleanup');
}

async function viewer(page) {
  await page.goto('https://localhost/docs/preview/index.html');
  await page.waitForFunction(()=>window.__rhinoViewer?.state.loaded,null,{timeout:45000});
  const count=()=>page.evaluate(()=>__rhinoViewer.state.selection.size);
  const visible=()=>page.evaluate(()=>__rhinoViewer.state.records.filter(r=>r.object.visible).length);
  const total=await visible();
  await page.click('#objectsTab');
  const names=page.locator('#tree .tree-name');
  await names.first().click();
  await names.nth(1).click({modifiers:['Shift']});
  assert.equal(await count(),2);
  await page.click('#isolate');
  assert.equal(await visible(),2,'multi-isolate');
  await page.click('#isolate');
  await names.first().click({modifiers:['Control']});
  assert.equal(await count(),1,'subtract from selection');
  await page.click('#layersTab');
  const layer=page.locator('#tree .tree-name').filter({hasText:'House - Dark timber'}).first();
  const action=async name=>{
    await layer.click({button:'right'});
    await page.locator('#selectionMenu [data-action="'+name+'"]').click();
  };
  await action('selectLayer');
  const n=await count();
  assert(n>1&&n<total);
  await action('soloLayer');
  assert.equal(await visible(),n);
  await action('invertLayers');
  assert.equal(await visible(),total-n);
  await action('resetVisibility');
  assert.equal(await visible(),total);
  console.log('PASS live village multi-select, isolate, layer menu, visibility and reset');
}

(async()=>{
  const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
  try {
    const page=await browser.newPage({viewport:{width:1300,height:900},locale:'en-US'});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.setDefaultTimeout(10000);
    await page.route('https://localhost/**',route=>{
      const url=new URL(route.request().url());
      if (url.pathname==='/unit') return route.fulfill({contentType:'text/html',body:
        '<script type="importmap">{"imports":{"three":"/node_modules/three/build/three.module.js"}}</script>'+
        '<style>body{margin:0}#selectionMenu{position:fixed}</style>'+
        '<div><canvas width="500" height="500"></canvas></div><div id="tree"></div>'});
      return route.fulfill({path:path.join(__dirname,'..',url.pathname)});
    });
    await geometry(page);
    if (!process.argv.includes('--unit')) await viewer(page);
    assert.deepEqual(errors,[]);
  } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1;});
