// With Chrome installed, run npm ci, npm run build:demo and node tests/OrbitNavigationTests.cjs.
const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const path = require('node:path');

async function test(page) {
  // Keep all assets local, including the village geometry.
  await page.route('https://localhost/**', route => route.fulfill({
    path: path.join(__dirname, '..', 'docs', new URL(route.request().url()).pathname)
  }));
  await page.goto('https://localhost/preview/index.html');
  await page.waitForFunction(() => window.__rhinoViewer?.state.loaded);
  const box = await page.locator('#viewport canvas').first().boundingBox();
  const pose = () => page.evaluate(() => {
    const c = __rhinoViewer.camera;
    const v = c.position.clone();
    return {
      position: c.position.toArray(),
      direction: c.getWorldDirection(v).toArray(),
      rightZ: v.set(1, 0, 0).applyQuaternion(c.quaternion).z,
      upZ: v.set(0, 1, 0).applyQuaternion(c.quaternion).z
    };
  });
  async function drag(dx, dy, pan = false, pivot = false) {
    const x = Math.round(box.x + box.width * (pivot ? .62 : .15));
    const y = Math.round(box.y + box.height * (pivot ? .55 : .17));
    if (pivot) await page.keyboard.down('Control');
    if (pan) await page.keyboard.down('Shift');
    await page.mouse.move(x, y);
    await page.mouse.down({ button: 'right' });
    await page.mouse.move(x + dx, y + dy, { steps: 4 });
    await page.mouse.up({ button: 'right' });
    if (pan) await page.keyboard.up('Shift');
    if (pivot) await page.keyboard.up('Control');
    // Wait for damping to settle before the next independent gesture.
    await page.evaluate(() => {
      window.lastPose = null;
      window.stillFrames = 0;
    });
    await page.waitForFunction(() => {
      const c = __rhinoViewer.camera;
      const key = [...c.position.toArray(), ...c.quaternion.toArray()].join(',');
      stillFrames = lastPose === key ? stillFrames + 1 : 0;
      lastPose = key;
      return stillFrames >= 3;
    });
    return pose();
  }
  const distance = (a, b) => Math.hypot(...a.map((n, i) => n - b[i]));
  function upright(p) {
    assert(Math.abs(p.rightZ) < 1e-6, 'screen right must remain parallel to world XY');
    assert(p.upZ >= 0, 'camera must not invert at the poles');
  }
  for (const parallel of [false, true]) {
    // Simulate an authored view with a rolled up vector, without changing the GLB.
    await page.evaluate(parallel => {
      let data;
      __rhinoViewer.scene.traverse(o => { if (o.userData.namedViews?.length) data = o.userData; });
      Object.assign(data.namedViews[0], { parallel, up: [.5, .25, 1] });
      document.querySelector('[data-saved-view="' + data.views.length + '"]').click();
    }, parallel);
    const initial = await pose();
    assert(Math.abs(initial.rightZ) > .1, 'fixture must restore the authored roll');
    const yaw = await drag(80, 0);
    upright(yaw);
    assert(distance(initial.direction, yaw.direction) > .05, 'horizontal drag must orbit');
    assert(Math.abs(initial.direction[2] - yaw.direction[2]) < 1e-5, 'yaw must preserve elevation');
    const pan = await drag(44, 23, true);
    assert(distance(pan.position, yaw.position) > .01, 'Shift+right drag must translate');
    assert(distance(pan.direction, yaw.direction) < 1e-5, 'pan must not rotate');
    // Restore a known unrolled camera and observe the first pick independently
    // of the controls, so the test measures screen drift of the actual mesh hit.
    await page.evaluate(() => {
      let data;
      __rhinoViewer.scene.traverse(o => { if (o.userData.namedViews?.length) data = o.userData; });
      data.namedViews[0].up = [0, 0, 1];
      document.querySelector('[data-saved-view="' + data.views.length + '"]').click();
      window.hits = [];
      for (const {object} of __rhinoViewer.state.records) {
        const original = object.raycast;
        object.raycast = function(ray, hits) {
          const start = hits.length;
          original.call(this, ray, hits);
          window.hits.push(...hits.slice(start));
          this.raycast = original;
        };
      }
    });
    const pivoted = await drag(65, 22, true, true);
    assert(distance(initial.direction, pivoted.direction) > .01, 'Ctrl+Shift+right drag must orbit');
    const drift = await page.evaluate(() => {
      const hit = hits.sort((a, b) => a.distance - b.distance)[0];
      if (!hit) throw new Error('No mesh picked at orbit origin');
      const q = hit.point.clone().project(__rhinoViewer.camera);
      const r = document.querySelector('#viewport canvas').getBoundingClientRect();
      return Math.hypot((q.x + 1) * r.width / 2 - Math.round(.62 * r.width),
        (1 - q.y) * r.height / 2 - Math.round(.55 * r.height));
    });
    assert(drift < 1.5, 'cursor pivot drifted ' + drift + ' px');
    const pitch = await drag(0, 46);
    upright(pitch);
    assert(Math.abs(pitch.direction[2] - pivoted.direction[2]) > .01, 'vertical drag must change elevation');
    for (let i = 0; i < 3; i++) upright(await drag(0, box.height * .64));
    console.log('PASS restored ' + (parallel ? 'parallel' : 'perspective') + ' view, yaw, pan, pitch and pole clamp');
  }
}

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] });
  try { await test(await browser.newPage({ viewport: { width: 1000, height: 700 } })); }
  finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
