// SPDX-License-Identifier: GPL-3.0-or-later
// No real releases are opened. A stub WebView2 bridge runs the production UI.
const assert=require('node:assert/strict');
const path=require('node:path');
const {chromium}=require('playwright-core');

(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader']});
  try {
    const page=await browser.newPage({viewport:{width:1040,height:740},locale:'en-US'});
    page.setDefaultTimeout(15000);
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.route('**/*',route=>{
      const url=new URL(route.request().url());
      if (url.origin!=='https://localhost') {errors.push(url.origin);return route.abort();}
      return route.fulfill({path:path.join(__dirname,'..',url.pathname)});
    });
    await page.addInitScript(()=>{
      const host=new EventTarget();
      window.chrome.webview=host;
      window.calls=[];
      window.reply=data=>host.dispatchEvent(new MessageEvent('message',{data}));
      host.postMessage=message=>{
        calls.push(message);
        if (message.type==='ready') setTimeout(()=>reply({type:'load',filename:'fixture.3dm',
          url:'/Samples/Rhino-Preview-Demo.3dm'}),0);
      };
    });
    const button=page.locator('#pluginUpdate');
    const send=(status,version)=>page.evaluate(({status,version})=>
      reply({type:'pluginUpdate',status,version}),{status,version});
    const calls=()=>page.evaluate(()=>window.calls.filter(m=>['openRelease','checkUpdates'].includes(m.type)));
    const ready=()=>page.waitForFunction(()=>window.__rhinoViewer?.state.loaded);
    await page.goto('https://localhost/Assets/viewer.html?v=1.2.3');
    await ready();
    assert.equal(await page.innerText('#pluginVersion'),'Rhino3DQL v1.2.3','Shows the host assembly version');
    assert.deepEqual(await calls(),[{type:'checkUpdates',manual:false}]);
    await send('current');
    assert.equal(await button.innerText(),'Check for updates');
    await button.click();
    assert(await button.isDisabled());
    assert.deepEqual((await calls()).at(-1),{type:'checkUpdates',manual:true});
    await send('unavailable');
    assert.match(await button.innerText(),/Retry/);
    await button.click();await send('current');
    assert.equal(await button.innerText(),'Up to date');
    await button.click();await send('available','2.1.0');
    assert.equal(await button.innerText(),'Plugin update available');
    assert((await button.getAttribute('title')).includes('2.1.0'));
    for (const width of [1300,840,480]) {
      await page.setViewportSize({width,height:560});
      const r=await button.boundingBox();
      assert(r&&r.width>40&&r.x>=0&&r.x+r.width<=width);
    }
    await button.click();
    assert.deepEqual((await calls()).at(-1),{type:'openRelease'});
    await page.setViewportSize({width:1040,height:740});
    await page.click('#displaySettingsTab');
    await page.uncheck('#autoUpdates');
    await page.reload();await ready();
    assert.deepEqual(await calls(),[],'Disabled automatic check');
    await button.click();await send('available','not-a-version');
    assert.match(await button.innerText(),/Retry/);
    assert.deepEqual(errors,[]);
    console.log('PASS version, automatic and manual checks, retry, update notice, fixed host action and opt-out');
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
