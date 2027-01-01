// SPDX-License-Identifier: GPL-3.0-or-later
// Default to a local build. Pass --live to check the deployed Pages copy.
const path=require('node:path');
const assert=require('node:assert/strict');
const {chromium}=require('playwright-core');
const {version}=require('../package.json');
const checkExports=require('./DemoExports.cjs');

const displayModes=['flat','shaded','wire','ghosted','pen','concept',
  'arctic','technical','xray','artistic','clay','color','original'];
const settle=frame=>frame.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))));

async function checkTools(frame,canvas,kind) {
  const command=async name=>{
    const input=frame.locator('#commandInput');
    await input.fill(name);
    await input.press('Enter');
    assert.equal(await input.inputValue(),'','Unknown command '+name);
  };
  const state=key=>frame.evaluate(key=>__rhinoViewer.state[key],key);

  // Both starting views have visible geometry around the middle of the site.
  await frame.click('#toolPages [data-page="analyze"]');
  await frame.click('#tools [data-tool="distance"]');
  assert.equal(await state('tool'),'distance');
  await frame.selectOption('.measure-snap','nearest');
  const rect=await canvas.boundingBox();
  for (const fraction of [.46,.54])
    await canvas.click({position:{x:rect.width*fraction,y:rect.height*.5}});
  assert.equal(await state('tool'),'pointer');
  const value=await frame.innerText('.measure-value');
  assert.match(value,kind==='victoria'?/^≈ [\d.,]+ m$/:/^≈ [\d.,]+ mm$/);
  await command('ClearMeasurements');
  assert(!await frame.isVisible('.measure-layer'));

  await frame.click('#sectionToggle');
  assert(await state('section'));
  await frame.click('#sectionBox');
  assert.equal(await frame.locator('#sectionList option').count(),6);
  await frame.click('#sectionMore');
  await frame.check('#sectionScope');
  await frame.click('#sectionToggle');
  assert(!await state('section'));

  await command('4View');
  await frame.waitForFunction(()=>__rhinoViewer.state.four &&
    document.querySelectorAll('.aux-view canvas').length===3);
  await frame.click('.aux-view.top .aux-title');
  assert.equal(await state('activeViewport'),'top');
  await frame.selectOption('#displayMode','shaded');
  await frame.click('.aux-view.iso .aux-title');
  assert.equal(await state('activeViewport'),'iso');
  assert.equal(await state('mode'),'original');
  assert.equal((await state('modes')).top,'shaded');
  await command('MaxViewport');
  assert(!await state('four'));
  console.log('PASS',kind,'distance',value,'section box and independent viewports');
}

(async()=>{
  const live=process.argv.includes('--live');
  const url=live?'https://alazycomputer.github.io/Rhino3DQL/':'https://localhost/';
  const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
  try {
    const page=await browser.newPage({viewport:{width:1240,height:900},locale:'en-US',colorScheme:'light'});
    const errors=[],loads=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('console',m=>{
      if (m.type()==='error' || /GL_INVALID|WebGLProgram: Shader Error/.test(m.text()))
        errors.push(m.text().slice(0,190));
    });
    page.on('request',r=>{if (/\.(glb|3dm)$/.test(r.url())) loads.push(r.url().split('/').pop());});
    page.setDefaultTimeout(30000);
    if (!live) await page.route('https://localhost/**',route=>{
      const name=new URL(route.request().url()).pathname;
      if(name==='/favicon.ico')return route.fulfill({status:204});
      return route.fulfill({path:path.join(__dirname,'..','docs',name==='/'?'index.html':name)});
    });
    await page.goto(url+'?model=victoria#demo');
    async function verify(kind,checkInteractions=true) {
      const iframe=page.locator('#village-stage iframe');
      await iframe.waitFor();
      const frame=await (await iframe.elementHandle()).contentFrame();
      await frame.waitForFunction(()=>window.__rhinoViewer?.state.loaded ||
        document.querySelector('#error')?.hidden===false,null,{timeout:100000});
      const result=await frame.evaluate(()=>{
        const s=window.__rhinoViewer?.state;
        return {loaded:s?.loaded,items:s?.records.length,layers:s?.layers.length,
          maps:s?.records.filter(r=>r.originalMaterial?.map?.image?.width).length,
          name:document.getElementById('viewTitle')?.textContent,
          error:document.getElementById('errorDetail')?.textContent};
      });
      assert(result.loaded,result.error);
      assert.equal(result.items,kind==='victoria'?2688:845);
      assert.equal(await frame.textContent('#pluginVersion'),'Rhino3DQL v'+version);
      assert(!await frame.isVisible('#pluginUpdate'),'Desktop update control in web viewer');
      const modes=await frame.locator('#displayMode option').evaluateAll(items=>items.map(o=>o.value));
      assert.deepEqual(modes.sort(),[...displayModes].sort());
      if (kind==='victoria') {
        assert.equal(result.layers,20);
        assert.equal(result.name,'Victoria Memorial estate');
        await frame.waitForFunction(()=>__rhinoViewer.state.records.filter(r=>r.originalMaterial?.map?.image?.width).length>=2);
      }
      assert.equal(await iframe.count(),1);
      assert((await page.getAttribute('#open-demo','href')).includes('model='+kind));
      const canvas=frame.locator('#viewport > canvas').first();
      if (kind==='victoria') {
        // Image decoding can finish after the initial frame. Check visible pixels
        // before a mouse event, scroll or layout change can trigger a redraw.
        await settle(frame);
        const rect=await canvas.boundingBox();
        const image=await page.screenshot({clip:rect});
        const dark=await page.evaluate(async data=>{
          const bitmap=await createImageBitmap(new Blob([Uint8Array.from(atob(data),c=>c.charCodeAt(0))],{type:'image/png'}));
          const {width,height}=bitmap;
          const ctx=new OffscreenCanvas(width,height).getContext('2d');
          ctx.drawImage(bitmap,0,0);
          bitmap.close();
          const pixels=ctx.getImageData(0,0,width,height).data;
          let black=0;
          for (let i=0;i<pixels.length;i+=4)
            if (Math.max(pixels[i],pixels[i+1],pixels[i+2])<16) black++;
          return black/(width*height);
        },image.toString('base64'));
        assert(dark<.01,'Black terrain before first interaction: '+(100*dark).toFixed(2)+'% of viewport');
      }
      if (checkInteractions) {
        await checkExports(frame,kind);
        await checkTools(frame,canvas,kind);
      }
      await canvas.scrollIntoViewIfNeeded();
      const b=await canvas.boundingBox(),x=b.x+b.width*.5,y=b.y+b.height*.5;
      const eye=()=>frame.evaluate(()=>__rhinoViewer.camera.position.toArray());
      const before=await eye();
      await page.mouse.move(x,y);await page.mouse.down({button:'right'});
      await page.mouse.move(x+52,y-20,{steps:3});await page.mouse.up({button:'right'});
      assert.notDeepEqual(await eye(),before);
      const requested=checkInteractions?displayModes:['pen','original'];
      for (const mode of requested) {
        await frame.selectOption('#displayMode',mode);
        await settle(frame);
        assert.equal(await frame.evaluate(()=>__rhinoViewer.state.mode),mode);
        assert.equal(await frame.inputValue('#panelMode'),mode);
        assert.deepEqual(errors,[],kind+' '+mode+': '+errors.join('\n'));
      }
      console.log('PASS',kind,'v'+version,result.items,'objects, orbit and',requested.length,'display mode changes');
    }
    await verify('victoria');
    assert.deepEqual(loads,['codex_victoria.3dm']);
    assert.equal(await page.getAttribute('.model-download','href'),'media/codex_victoria.3dm');
    await page.click('[data-model=village]');
    await verify('village');
    assert.deepEqual(loads,['codex_victoria.3dm','village.glb']);
    await page.click('[data-model=victoria]');
    await verify('victoria',false);
    assert.deepEqual(errors,[]);
    console.log('PASS one model at a time, switch both directions, no renderer errors');
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
