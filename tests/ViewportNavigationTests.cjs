// With Chrome installed, run npm ci, npm run build:demo and node tests/ViewportNavigationTests.cjs.
const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const path = require('node:path');

async function test(page) {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.setDefaultTimeout(8000);
  await page.route('https://localhost/**', route => route.fulfill({
    path: path.join(__dirname, '..', 'docs', new URL(route.request().url()).pathname)
  }));
  await page.goto('https://localhost/preview/index.html');
  await page.waitForFunction(() => window.__rhinoViewer?.state.loaded, null, {timeout: 30000});
  const title = page.locator('#viewMenu > summary');
  const canvas = page.locator('#viewport canvas').first();
  const prompt = page.locator('#commandInput');
  const settle = () => page.evaluate(() => new Promise(done =>
    requestAnimationFrame(() => requestAnimationFrame(() => done()))));
  const state = key => page.evaluate(key => __rhinoViewer.state[key], key);
  async function command(text) {
    await prompt.fill(text);
    await prompt.press('Enter');
    assert.equal(await prompt.inputValue(), '', 'Unknown command ' + text);
    await settle();
  }
  const frame = () => page.evaluate(() => {
    const c = __rhinoViewer.camera;
    const direction = c.getWorldDirection(c.position.clone());
    // The village is normalized about the origin. Measure its projected scale.
    const depth = c.isPerspectiveCamera ? -c.position.dot(direction) : 1;
    return {
      pose: [...c.position.toArray(), ...direction.toArray(), ...c.projectionMatrix.elements],
      scale: c.projectionMatrix.elements[5] / depth,
      tilt: direction.z,
      roll: c.position.clone().set(1, 0, 0).applyQuaternion(c.quaternion).z
    };
  });
  function same(a, b, message) {
    const delta = Math.max(...a.pose.map((x, i) => Math.abs(x - b.pose[i])));
    assert(delta < 1e-5, message + ' (camera delta ' + delta + ')');
  }
  async function drag(x, y, endX, endY, button = 'left') {
    const box = await canvas.boundingBox();
    const move = (u, v, steps) => page.mouse.move(box.x + u * box.width, box.y + v * box.height, {steps});
    await move(x, y, 1);
    await page.mouse.down({button});
    await move(endX, endY, 4);
    await page.mouse.up({button});
    await settle();
  }

  // The village starts in a saved parallel camera whose near plane would
  // cut through the buildings if copied verbatim to a perspective camera.
  await command('TwoPointPerspective');
  assert(await page.evaluate(() => {
    const c = __rhinoViewer.camera;
    const forward=c.getWorldDirection(c.position.clone());
    if (Math.abs(forward.z)>=1e-6) return false;
    // Dynamic scene depth no longer requires a fixed near or far value.
    // Check the visible footprint against actual foreground and background vertices.
    const p=c.position.clone(), screen=p.clone();
    let count=0;
    for (const {object:o} of __rhinoViewer.state.records) {
      if (!o.isMesh || !o.visible) continue;
      const pos=o.geometry.attributes.position;
      for (let i=0;i<pos.count;i++) {
        p.fromBufferAttribute(pos,i).applyMatrix4(o.matrixWorld);
        screen.copy(p).project(c);
        if (Math.max(Math.abs(screen.x),Math.abs(screen.y))>1 || p.sub(c.position).dot(forward)<=0) continue;
        if (!Number.isFinite(screen.z) || screen.z < -1.00001 || screen.z > 1.00001) return false;
        count++;
      }
    }
    return count>1000;
  }), 'Saved parallel camera clipped the foreground in two-point perspective');
  await command('UndoView');
  assert.equal(await state('view'), 'saved');
  await command('Perspective');
  const initial = await frame();
  await page.locator('#layersTab').click();
  await page.locator('#tree .tree-name').filter({hasText:'House - Dark timber'}).click();
  await settle();
  same(initial, await frame(), 'Browsing a populated layer moved the camera');
  console.log('PASS layer inspection preserves framing');

  await title.click({button:'right'});
  for (const tool of ['zoomWindow','zoomTarget','undoView','redoView'])
    assert(await page.locator('#viewMenu [data-tool="' + tool + '"]').count(), 'Missing ' + tool);
  await page.locator('#menuModes > summary').click();
  await page.locator('#menuModes [data-mode="concept"]').click();
  assert.equal(await state('mode'), 'concept');
  await page.keyboard.press('Escape');
  await command('Rendered');
  console.log('PASS viewport title menu and display mode');

  await command('Z');
  await drag(.32, .32, .68, .68);
  const zoomed = await frame();
  assert(zoomed.scale > initial.scale * 1.4, 'Zoom Window did not enlarge the central area');
  await command('UndoView');
  same(initial, await frame(), 'UndoView');
  await command('RedoView');
  same(zoomed, await frame(), 'RedoView');
  await command('UndoView');
  await command('Z');
  await page.keyboard.press('Escape');
  await settle();
  assert.notEqual(await state('tool'), 'zoomWindow');
  same(initial, await frame(), 'Cancelled Zoom Window');
  await command('ZT');
  const box = await canvas.boundingBox();
  await page.mouse.click(box.x + box.width * .5, box.y + box.height * .5);
  await drag(.5, .5, .7, .7);
  assert((await frame()).scale > initial.scale * 1.2, 'Zoom Target did not zoom');
  await command('UndoView');
  same(initial, await frame(), 'Zoom Target should undo in one step');
  console.log('PASS Zoom Window, Zoom Target and camera history');

  await command('TwoPointPerspective');
  const verticals = async () => {
    const pose = await frame();
    assert(await state('twoPoint'));
    assert(Math.abs(pose.tilt) < 1e-6 && Math.abs(pose.roll) < 1e-6, 'Vertical edges must remain vertical');
  };
  await verticals();
  await drag(.5, .45, .62, .57, 'right');
  await verticals();
  const beforeWheel = await frame();
  await page.mouse.wheel(0, -140);
  await settle();
  await verticals();
  assert((await frame()).scale > beforeWheel.scale, 'Wheel zoom needs to stay available');
  await command('Perspective');
  assert(!await state('twoPoint'));
  console.log('PASS two-point perspective during orbit and wheel zoom');

  await command('4View');
  const perspectives = await frame();
  const activate = async name => {
    const aux = page.locator('.aux-title').filter({hasText: name}).first();
    const slot = await aux.boundingBox();
    await aux.click();
    await settle();
    const active = await canvas.boundingBox();
    assert.equal(await state('activeViewport'), name === 'Perspective' ? 'iso' : name.toLowerCase());
    assert(slot.x >= active.x && slot.x < active.x + active.width &&
      slot.y >= active.y && slot.y < active.y + active.height, 'Active camera must move to ' + name);
    assert((await title.innerText()).includes(name));
    assert.notEqual(await title.evaluate(el => getComputedStyle(el).backgroundColor),
      await page.locator('.aux-title').first().evaluate(el => getComputedStyle(el).backgroundColor),
      'Active title needs a distinct background');
  };
  await activate('Top');
  const topInitial = await frame();
  await drag(.5, .5, .57, .54, 'right');
  const top = await frame();
  assert(Math.hypot(...top.pose.slice(0,3).map((x,i) => x - topInitial.pose[i])) > .01,
    'Pan should change the active camera');
  await activate('Front');
  await title.dblclick();
  await settle();
  assert.equal(await state('four'), false);
  await drag(.5, .5, .45, .46, 'right');
  const maximized = await frame();
  await title.dblclick();
  await settle();
  assert.equal(await state('four'), true);
  const front = await frame();
  // Restoring the grid changes the viewport aspect but should preserve camera position.
  assert(front.pose.slice(0, 3).every((x, i) => Math.abs(x - maximized.pose[i]) < 1e-5));
  await activate('Top');
  same(top, await frame(), 'Top reset on restore');
  await command('UndoView');
  same(topInitial, await frame(), 'UndoView must only reverse the active viewport pan');
  await command('RedoView');
  same(top, await frame(), 'RedoView must only restore the active viewport pan');
  await activate('Perspective');
  same(perspectives, await frame(), 'Perspective reset on restore');
  await activate('Front');
  same(front, await frame(), 'Front reset on activation');
  const right = await page.locator('.aux-view.right canvas').boundingBox();
  await page.mouse.click(right.x + right.width / 2, right.y + right.height / 2);
  await settle();
  assert.equal(await state('activeViewport'), 'right', 'Clicking an inactive canvas should activate it');
  const rightInitial = await frame();
  await activate('Front');
  await page.mouse.move(right.x + right.width * .5, right.y + right.height * .5);
  await page.mouse.wheel(0, -160);
  await page.waitForFunction(() => __rhinoViewer.state.activeViewport === 'right');
  await settle();
  assert((await frame()).scale > rightInitial.scale, 'First wheel on an inactive pane must zoom it');
  await command('UndoView');
  same(rightInitial, await frame(), 'UndoView must restore initial orthographic zoom');
  await page.locator('.aux-view.front .aux-title').dblclick();
  await settle();
  assert.equal(await state('activeViewport'), 'front');
  assert.equal(await state('four'), false, 'An inactive title must maximize on double-click');
  console.log('PASS viewport activation, highlighting and preserved frames on maximize / restore');
  assert.deepEqual(errors, []);
}

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] });
  try { await test(await browser.newPage({viewport: {width: 1300, height: 870}, locale:'en-US'})); }
  finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
