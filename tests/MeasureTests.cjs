// With Chrome installed, run npm ci, npm run build:demo, node tests/MeasureTests.cjs.
const {chromium}=require('playwright-core');
const path=require('node:path');
const assert=require('node:assert/strict');

async function run(page) {
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.setDefaultTimeout(8000);
  await page.route('https://localhost/**',route=>route.fulfill({
    path:path.join(__dirname,'..','docs',new URL(route.request().url()).pathname)
  }));
  await page.goto('https://localhost/preview/index.html');
  await page.waitForFunction(()=>window.__rhinoViewer?.state.loaded,null,{timeout:45000});
  const command=async name=>{
    const input=page.locator('#commandInput');
    await input.fill(name);
    await input.press('Enter');
    assert.equal(await input.inputValue(),'','Command did not run: '+name);
  };
  const canvas=page.locator('#viewport canvas').first();
  const measure=page.locator('.measure-layer'), value=page.locator('.measure-value');
  const settle=()=>page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))));
  const move=async(x,y)=>{
    const box=await canvas.boundingBox();
    await page.mouse.move(box.x+box.width*x,box.y+box.height*y);
  };
  const click=async(x,y)=>{await move(x,y);await page.mouse.down();await page.mouse.up();};
  const tool=()=>page.evaluate(()=>__rhinoViewer.state.tool);
  const pose=()=>page.evaluate(()=>__rhinoViewer.camera.position.toArray());
  const initial=await pose();
  await page.locator('#toolPages [data-page="analyze"]').click();
  await page.locator('#tools [data-tool="distance"]').click();
  assert.equal(await tool(),'distance');
  assert(await measure.isVisible());
  const options=await page.locator('.measure-snap option').evaluateAll(nodes=>nodes.map(o=>o.value));
  assert.deepEqual(options,['auto','end','mid','nearest']);
  await page.selectOption('.measure-snap','nearest');
  await click(.42,.5); await move(.55,.54);
  await page.waitForFunction(()=>document.querySelector('.measure-value').textContent.startsWith('≈'));
  await click(.55,.54);
  const measured=await value.innerText();
  assert.match(measured,/^≈ [\d.,]+ mm$/);
  assert.equal(await tool(),'pointer');
  assert(await page.locator('.measure-copy').isVisible());
  await page.locator('.measure-copy').click();
  await page.waitForFunction(()=>document.querySelector('#commandHistory').textContent.startsWith('Copied'));
  assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),measured);
  console.log('PASS distance, hover, units, snap options and copy');
  await command('Angle');
  await click(.45,.52);await click(.54,.44);await click(.55,.61);
  assert.match(await value.innerText(),/^≈ [\d.,]+°$/);
  assert.equal(await tool(),'pointer');
  await command('BoundingBox');await click(.5,.5);
  assert.match(await value.innerText(),/^≈ X .+ × Y .+ × Z .+ mm$/);
  assert.equal(await tool(),'pointer');
  assert((await pose()).every((n,i)=>Math.abs(n-initial[i])<1e-6),'Camera moved while measuring');
  assert.equal(await page.evaluate(()=>__rhinoViewer.state.selected),null);
  console.log('PASS angle and world bounds, camera and selection unchanged');
  await command('Distance');await click(.45,.49);await page.keyboard.press('Escape');
  assert.equal(await tool(),'pointer');
  assert.match(await value.innerText(),/^≈ X /);
  await command('4View');
  await page.locator('.aux-view.top .aux-title').click();
  await settle();
  assert.equal(await page.evaluate(()=>__rhinoViewer.state.activeViewport),'top');
  assert(!await measure.isVisible(),'Measurement leaked into a different slot');
  await page.locator('.aux-view.iso .aux-title').click();
  await settle();
  assert(await measure.isVisible());
  await command('ClearMeasurements');
  assert(!await measure.isVisible());
  assert.deepEqual(errors,[]);
  console.log('PASS Escape, per-viewport overlays, clear all');
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
  try {
    const page=await browser.newPage({viewport:{width:1280,height:850},locale:'en-US',
      permissions:['clipboard-read','clipboard-write']});
    await run(page);
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
