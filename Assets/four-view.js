// SPDX-License-Identifier: GPL-3.0-or-later
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { locale, t } from './language.js';

// Camera position relative to the target, then the screen's horizontal and vertical axes.
const planes = [
  ['top',   [0, 0, 1],  'X', 'Y'],
  ['front', [0, -1, 0], 'X', 'Z'],
  ['right', [1, 0, 0],  'Y', 'Z']
];
const colors = { X: '#a53129', Y: '#216d41', Z: '#205f9a' };

function axes(ctx, horizontal, vertical, dpr) {
  const depth = Object.keys(colors).find(a => a !== horizontal && a !== vertical);
  ctx.save();
  ctx.scale(dpr, dpr);
  ctx.translate(20, ctx.canvas.height / dpr - 19);
  ctx.font = 'bold 11px "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (const [axis, x, y] of [[horizontal, 1, 0], [vertical, 0, -1], [depth, 0, 0]]) {
    ctx.strokeStyle = ctx.fillStyle = colors[axis];
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(x * 19, y * 19);
    ctx.stroke();
    const tx = x * 26 - (axis === depth ? 6 : 0);
    const ty = y * 26 + (axis === depth ? 6 : 0);
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#e9edeb';
    ctx.strokeText(axis, tx, ty);
    ctx.fillText(axis, tx, ty);
  }
  ctx.restore();
}

// Reuse the main WebGL drawing buffer. Call render() just before drawing the main
// camera so the WebGL canvas is always left showing the active viewport.
export function createFourView({ container, renderer, drawCamera, invalidate, bounds, maximize }) {
  const panes = [];
  let disposed = false;

  function createPane([name, offset, horizontal, vertical]) {
    const section = document.createElement('section');
    section.className = 'aux-view ' + name;
    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-label', t(name));
    const title = document.createElement('button');
    title.type = 'button';
    title.className = 'aux-title';
    title.textContent = t(name);
    title.title = locale === 'zh-CN' ? '双击最大化视图' : 'Double-click to maximize viewport';
    title.ondblclick = () => maximize(name, camera, controls.target);
    title.onclick = event => { if (!event.detail) maximize(name, camera, controls.target); };
    section.append(canvas, title);
    container.append(section);

    const direction = new THREE.Vector3(...offset);
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, .001, 200);
    camera.up.set(0, vertical === 'Y' ? 1 : 0, vertical === 'Z' ? 1 : 0);
    camera.position.copy(direction).multiplyScalar(20);
    const controls = new OrbitControls(camera, canvas);
    controls.enableRotate = false;
    controls.mouseButtons.LEFT = controls.mouseButtons.RIGHT = THREE.MOUSE.PAN;
    controls.touches.ONE = THREE.TOUCH.PAN;
    controls.zoomToCursor = true;
    controls.minZoom = .02;
    controls.maxZoom = 2000;
    const pane = { section, canvas, ctx: canvas.getContext('2d'), camera, controls,
      direction, horizontal, vertical, dirty: true, fit: true, width: 10, height: 10 };
    controls.addEventListener('change', () => {
      if (pane.dirty) return;
      pane.dirty = true;
      invalidate();
    });
    return pane;
  }

  function setEnabled(enabled) {
    if (disposed || Boolean(panes.length) === enabled) return;
    if (enabled) {
      for (const plane of planes) panes.push(createPane(plane));
    } else {
      for (const pane of panes) {
        pane.controls.dispose();
        pane.canvas.width = pane.canvas.height = 0;
        pane.section.remove();
      }
      panes.length = 0;
    }
    invalidate();
  }

  function dirty() {
    if (!panes.length) return;
    for (const pane of panes) pane.dirty = true;
    invalidate();
  }

  function fit() {
    for (const pane of panes) pane.fit = true;
    dirty();
  }

  function render() {
    const source = renderer.domElement;
    if (!panes.length || !source.width || !source.height) return;
    const aspect = source.width / source.height;
    let box;
    for (const pane of panes) {
      const { section, canvas, camera, controls, horizontal, vertical, ctx } = pane;
      if (!pane.dirty && canvas.width === source.width && canvas.height === source.height) continue;
      if (!section.clientWidth || !section.clientHeight) continue;
      if (pane.fit) {
        box ??= bounds();
        if (!box.isEmpty()) {
          const size = box.getSize(new THREE.Vector3());
          pane.width = size[horizontal.toLowerCase()];
          pane.height = size[vertical.toLowerCase()];
          box.getCenter(controls.target);
          camera.position.copy(controls.target).addScaledVector(pane.direction, 10 + size.length());
          camera.far = Math.max(200, 20 + 3 * size.length());
          camera.zoom = 1;
          controls.update();
          pane.fit = false;
        }
      }
      camera.top = Math.max(.01, pane.height / 2, pane.width / (2 * aspect)) * 1.09;
      camera.bottom = -camera.top;
      camera.right = camera.top * aspect;
      camera.left = -camera.right;
      camera.updateProjectionMatrix();
      drawCamera(camera);
      if (canvas.width !== source.width) canvas.width = source.width;
      if (canvas.height !== source.height) canvas.height = source.height;
      ctx.globalCompositeOperation = 'copy';
      ctx.drawImage(source, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      axes(ctx, horizontal, vertical, renderer.getPixelRatio());
      pane.dirty = false;
    }
  }

  return { setEnabled, dirty, fit, render, dispose() { setEnabled(false); disposed = true; } };
}
