// SPDX-License-Identifier: GPL-3.0-or-later
// Default to a local build. Pass --live to check the deployed Pages copy.
const path=require('node:path');
const assert=require('node:assert/strict');
const {chromium}=require('playwright-core');

(async()=>{
  const live=process.argv.includes('--live');
  const url=live?'https://alazycomputer.github.io/Rhino3DQL/':'https://localhost/';
  const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
  try {
    const page=await browser.newPage({viewport:{width:1240,height:900},locale:'en-US',colorScheme:'light'});
    const errors=[],loads=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('console',m=>{if (m.type()==='error') errors.push(m.text().slice(0,190));});
    page.on('request',r=>{if (/\.(glb|3dm)$/.test(r.url())) loads.push(r.url().split('/').pop());});
    page.setDefaultTimeout(30000);
    if (!live) await page.route('https://localhost/**',route=>{
      const name=new URL(route.request().url()).pathname;
      if(name==='/favicon.ico')return route.fulfill({status:204});
      return route.fulfill({path:path.join(__dirname,'..','docs',name==='/'?'index.html':name)});
    });
    await page.goto(url+'?model=victoria#demo');
    async function verify(kind) {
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
        await frame.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))));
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
      await canvas.scrollIntoViewIfNeeded();
      const b=await canvas.boundingBox(),x=b.x+b.width*.5,y=b.y+b.height*.5;
      const eye=()=>frame.evaluate(()=>__rhinoViewer.camera.position.toArray());
      const before=await eye();
      await page.mouse.move(x,y);await page.mouse.down({button:'right'});
      await page.mouse.move(x+52,y-20,{steps:3});await page.mouse.up({button:'right'});
      assert.notDeepEqual(await eye(),before);
      await frame.selectOption('#displayMode','pen');
      assert.equal(await frame.evaluate(()=>__rhinoViewer.state.mode),'pen');
      await frame.selectOption('#displayMode','original');
      console.log('PASS',kind,result.items,'objects, orbit, Pen, Rendered and direct preview');
    }
    await verify('victoria');
    assert.deepEqual(loads,['codex_victoria.3dm']);
    assert.equal(await page.getAttribute('.model-download','href'),'media/codex_victoria.3dm');
    await page.click('[data-model=village]');
    await verify('village');
    assert.deepEqual(loads,['codex_victoria.3dm','village.glb']);
    await page.click('[data-model=victoria]');
    await verify('victoria');
    assert.deepEqual(errors,[]);
    console.log('PASS one model at a time, switch both directions, no renderer errors');
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
