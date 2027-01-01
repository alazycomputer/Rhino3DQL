// SPDX-License-Identifier: GPL-3.0-or-later
// After npm run build:web and node tests/create-block-fixture.cjs.
// Uses the offline 3DM decoder and a generated model. No hosted resources.
const assert=require('node:assert/strict');
const path=require('node:path');
const { chromium }=require('playwright-core');

async function run(browser) {
  const page=await browser.newPage({viewport:{width:1220,height:780},locale:'en-US',
    permissions:['clipboard-read','clipboard-write']});
  page.setDefaultTimeout(12000);
  const errors=[];
  const blocked=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',msg=>{
    if (msg.type()==='error' || /GL_INVALID|WebGLProgram: Shader Error/.test(msg.text())) errors.push(msg.text().slice(0,600));
  });
  await page.route('**/*',async route=>{
    const url=new URL(route.request().url());
    if (url.origin==='https://localhost') {
      if (url.pathname==='/bad.3dm') return route.fulfill({body:'Broken geometry'});
      if (url.pathname==='/favicon.ico') return route.fulfill({status:204});
      if (/^\/Assets\/[A-Za-z0-9_/.\-]+$/.test(url.pathname) ||
          ['/dist/qa-blocks.3dm','/Samples/Rhino-Preview-Demo.3dm'].includes(url.pathname)) {
        return route.fulfill({path:path.join(__dirname,'..',url.pathname)});
      }
    }
    blocked.push(url.origin); await route.abort();
  });
  const url='https://localhost/Assets/viewer.html?model=/dist/qa-blocks.3dm';
  const ready=async()=>{
    await page.waitForFunction(()=>window.__rhinoViewer?.state.loaded || !document.querySelector('#error')?.hidden,
      null,{timeout:30000});
    assert(await page.evaluate(()=>__rhinoViewer.state.loaded),await page.innerText('#errorDetail'));
    await settle();
  };
  const settle=()=>page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
  const mode=async id=>{await page.selectOption('#displayMode',id);await settle();};
  const state=key=>page.evaluate(key=>__rhinoViewer.state[key],key);
  const canvas=page.locator('#viewport > canvas').first();
  const frame=async()=>require('node:crypto').createHash('sha256').update(await canvas.screenshot()).digest('hex');
  await page.goto(url);
  await ready();
  const model=await page.evaluate(()=>{
    const s=__rhinoViewer.state,r=s.records[0];
    return {count:s.records.length,triangles:s.triangles,block:r.object.parent.userData.block?.name,
      texture:r.originalMaterial.map?.image?.width,material:r.originalMaterial.name,instances:s.batched};
  });
  console.log('3DM',model);
  assert.equal(await page.evaluate(()=>new Set(__rhinoViewer.state.records.map(r=>r.object.parent.userData.block.instanceId)).size),24);
  assert.deepEqual(model,{count:24,triangles:288,block:'Module',texture:4,material:'Generated checker',instances:24});
  await page.click('#objectsTab');
  const rows=page.locator('#tree .tree-name');
  await rows.first().click();
  await page.click('#propertiesTab');
  const info=await page.innerText('#propertiesPanel');
  for (const name of ['Generated checker','Module','Object ID','Instance ID','Definition ID','Center','1 × 1 × 1'])
    assert(info.includes(name),'Missing value '+name+' in '+info);
  await page.click('#copyProperties');
  await page.waitForFunction(()=>document.getElementById('copyProperties')?.textContent==='Copied');
  assert((await page.evaluate(()=>navigator.clipboard.readText())).includes('Generated checker'));
  await page.click('#objectsTab');
  await rows.nth(1).click({modifiers:['Shift']});
  await page.click('#propertiesTab');
  assert.match(await page.innerText('#propertiesPanel'),/2\.5 × 1 × 1/);
  await page.click('#isolate');
  await settle();
  assert.equal(await page.evaluate(()=>__rhinoViewer.state.records.filter(r=>r.object.visible).length),2);
  await page.click('#isolate');
  await page.keyboard.press('Escape');
  console.log('PASS single and multiple properties, clipboard and isolated block instances');

  await page.click('#displaySettingsTab');
  const textured=await frame();
  await page.uncheck('#textures'); await settle();
  assert.equal(await page.evaluate(()=>__rhinoViewer.state.records[0].object.material.map),null);
  assert.notEqual(textured,await frame(),'Texture toggle should change the bitmap');
  await page.check('#textures');
  await page.locator('#exposure').focus();
  await page.keyboard.press('Home'); await settle();
  assert.notEqual(textured,await frame(),'Exposure should change the bitmap');
  const modes=await page.locator('#displayMode option').evaluateAll(items=>items.map(o=>o.value));
  assert.equal(modes.length,13);
  const frames=new Set();
  for (const id of modes) {
    await mode(id);
    assert.equal(await state('mode'),id);
    assert.equal(await page.inputValue('#panelMode'),id);
    frames.add(await frame());
    assert.deepEqual(errors,[],id+': '+errors.join('\n'));
  }
  assert(frames.size>=11,'Display modes should have distinct imagery, found '+frames.size);
  console.log('PASS 13 modes, '+frames.size+' distinct frames, embedded texture and exposure');
  await mode('technical');
  assert(!await page.isVisible('#exposure'));
  assert(await page.isVisible('#hiddenStrength'));
  await page.press('#panelPenWeight','End');
  assert.equal(await state('penWeight'),2.5);
  await page.press('#hiddenStrength','Home');
  const simple=await frame();
  await page.press('#hiddenStrength','End');
  await settle();
  assert.notEqual(await frame(),simple,'Hidden intensity must change Technical linework');
  await mode('xray');
  await page.reload();await ready();
  assert.equal(await state('mode'),'xray');
  assert.equal(await page.inputValue('#exposure'),'50');
  await page.click('#displaySettingsTab');
  await page.click('#resetDisplay'); await settle();
  assert.equal(await state('mode'),'original');
  assert.equal(await page.inputValue('#exposure'),'100');
  assert.equal(await state('penWeight'),1);

  const command=async text=>{
    await page.fill('#commandInput',text);
    await page.press('#commandInput','Enter'); await settle();
  };
  await command('4View');
  assert.equal(await state('four'),true);
  assert.deepEqual(await state('modes'),{iso:'original',top:'wire',front:'shaded',right:'shaded'});
  await page.click('.aux-view.top .aux-title');
  await mode('pen');
  await page.click('.aux-view.iso .aux-title');
  assert.equal(await state('mode'),'original');
  await settle(); assert.equal(await page.getAttribute('.aux-view.top','data-mode'),'pen');
  for (const [side,dx,dy,dim] of [['down',65,0,'width'],['across',0,55,'height']]) {
    const split=page.locator('.view-divider.'+side);
    const b=await split.boundingBox(),x=b.x+b.width*.32,y=b.y+b.height*.32;
    const initial=(await canvas.boundingBox())[dim];
    await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(x+dx,y+dy,{steps:4});await page.mouse.up();
    await settle();
    assert(Math.abs((await canvas.boundingBox())[dim]-initial)>35,side+' splitter');
    await split.dblclick({position:{x:b.width*.33,y:b.height*.33}});
    await settle();
    assert(Math.abs((await canvas.boundingBox())[dim]-initial)<2,'double-click split reset');
  }
  await page.locator('#syncModes').click();await settle();
  assert(Object.values(await state('modes')).every(v=>v==='original'));
  console.log('PASS saved graphics preferences, splitters, independent viewport modes and sync');
  const topFrame=()=>page.locator('.aux-view.top canvas').evaluate(canvas=>canvas.toDataURL());
  const uncut=await topFrame();
  await page.click('#sectionToggle');
  await page.fill('#sectionValue','0.5'); await page.press('#sectionValue','Enter');
  await page.click('#sectionMore');await page.check('#sectionFill');
  await page.waitForFunction(()=>__rhinoViewer.scene.getObjectByName('Section fills').visible);
  await settle();
  assert(uncut!==await topFrame(),'Section should be applied to every pane');
  await page.check('#sectionScope'); await settle();
  assert(uncut===await topFrame(),'Inactive Top preview must return to the uncut frame');
  await page.click('#sectionBox');await settle();
  assert.equal(await page.locator('#sectionList option').count(),6);
  await page.click('#sectionToggle');
  await command('MaxViewport');
  console.log('PASS offline viewer section fills, per-view scope and section box');
  await settle();
  assert.equal(await state('four'),false);
  const restored=await canvas.evaluate(async canvas=>{
    const gl=canvas.getContext('webgl2'), ext=gl.getExtension('WEBGL_lose_context');
    if (!ext) return false;
    return new Promise(resolve=>{
      canvas.addEventListener('webglcontextlost',()=>setTimeout(()=>ext.restoreContext(),110),{once:true});
      canvas.addEventListener('webglcontextrestored',()=>resolve(true),{once:true});
      ext.loseContext(); setTimeout(()=>resolve(false),5000);
    });
  });
  assert(restored,'WebGL context should be restored');
  await settle();assert.equal(await state('loaded'),true);
  assert.equal(await state('batched'),24);
  assert.equal(await page.isVisible('#error'),false);
  console.log('PASS WebGL context loss and recovery');
  const load=path=>page.evaluate(url=>__rhinoViewer.loadModel({url,filename:url.split('/').pop()}),path);
  await load('/bad.3dm');
  assert.equal(await state('loaded'),false);
  assert(await page.isVisible('#error'));
  for (let i=0;i<3;i++) {
    await load('/Samples/Rhino-Preview-Demo.3dm'); await ready();
    assert((await state('triangles'))>0);
    assert.equal(await page.evaluate(()=>__rhinoViewer.state.selection.size),0);
    await load('/dist/qa-blocks.3dm');await ready();
    assert.equal(await state('batched'),24);
  }
  await page.click('#layersTab');
  await page.click('#layerStates');
  await page.fill('#layerStateName','Baseline');
  await page.click('#layerStateSave');await page.click('#layerStates');
  await page.locator('#tree .lock').first().click();
  await page.locator('#tree input').first().evaluate(el=>el.click());
  assert(await page.evaluate(()=>__rhinoViewer.state.layers.some(l=>l.locked&&!l.on)));
  await page.click('#layerStates');await page.click('[data-restore="Baseline"]');
  assert(await page.evaluate(()=>__rhinoViewer.state.layers.every(l=>!l.locked&&l.on)));
  assert.equal(await page.locator('.column-grip').count(),5);
  await page.selectOption('#language','zh-CN');
  await page.waitForSelector('html[lang="zh-CN"]');
  await ready();
  assert.equal(await page.innerText('#displayMode option[value=technical]'),'技术');
  await page.click('#sectionToggle');
  assert.equal(await page.innerText('#sectionBox'),'剖切框');
  await page.click('#sectionToggle');
  await page.click('#layerStates');
  assert.equal(await page.locator('[data-restore]').count(),0,'Session states must be cleared on reload');
  console.log('PASS layer snapshots, session cleanup and Simplified Chinese UI');
  assert.deepEqual(errors,[]);
  assert.deepEqual(blocked,[]);
  console.log('PASS malformed input, six model reloads, no external requests or shader errors');
}

(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']});
  try {await run(browser);} finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
