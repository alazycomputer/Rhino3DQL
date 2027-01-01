// SPDX-License-Identifier: GPL-3.0-or-later
import * as THREE from 'three';

// Point at a given forward depth, accounting for lens shift and parallel views.
function atDepth(camera, ndc, depth) {
  const ray = new THREE.Raycaster();
  ray.setFromCamera(ndc, camera);
  const normal = camera.getWorldDirection(new THREE.Vector3());
  const origin = camera.position.clone().addScaledVector(normal, depth);
  const plane = new THREE.Plane().setFromNormalAndCoplanarPoint(normal, origin);
  return ray.ray.intersectPlane(plane, new THREE.Vector3());
}

function frame(camera, controls, center, scale, point, targetMode) {
  const forward = camera.getWorldDirection(new THREE.Vector3());
  const distance = camera.position.distanceTo(controls.target);
  const depth = point ? point.clone().sub(camera.position).dot(forward) : distance;
  // For Window, use the surface only to choose depth. A near miss on a line
  // or point should not displace the center of the drawn rectangle.
  const focus = targetMode && point ? point : atDepth(camera, center, depth);
  if (!focus || !(depth > 0)) return;
  // Zoom Target explicitly places the new orbit pivot on the optical axis.
  // Keep the camera direction, including the horizontal axis in two-point.
  if (targetMode) camera.clearViewOffset();
  let nextDistance = distance;
  if (camera.isOrthographicCamera) {
    camera.zoom = THREE.MathUtils.clamp(camera.zoom / scale,
      Math.max(.0001, controls.minZoom), Math.min(100000, controls.maxZoom));
  } else {
    nextDistance = THREE.MathUtils.clamp(depth * scale, controls.minDistance, controls.maxDistance);
    camera.near = Math.min(camera.near, Math.max(.00001, nextDistance / 5000));
  }
  camera.updateProjectionMatrix();
  // Translate both eye and target to center the selected region. With an
  // asymmetric saved frustum the center ray differs from the optical axis.
  const oldCenter = atDepth(camera, new THREE.Vector2(), nextDistance);
  camera.position.add(focus.sub(oldCenter));
  controls.target.copy(camera.position).addScaledVector(forward, nextDistance);
  controls.update();
}

export function createZoomTools({canvas, viewport, getCamera, getControls, pick, begin, finish, prompt}) {
  const events = new AbortController();
  const overlay = document.createElement('div');
  overlay.className = 'zoom-overlay';
  overlay.style.cssText = 'position:absolute;inset:0;pointer-events:none;overflow:hidden';
  const box = document.createElement('div');
  box.style.cssText = 'position:absolute;border:1px dashed #164c84;background:#4684cc21;box-shadow:0 0 0 1px #ffffffa8';
  const cross = document.createElement('div');
  cross.style.cssText = 'position:absolute;width:17px;height:17px;transform:translate(-50%,-50%);filter:drop-shadow(0 0 1px white);background:linear-gradient(#164c84,#164c84) center/1px 100% no-repeat,linear-gradient(#164c84,#164c84) center/100% 1px no-repeat';
  overlay.append(box, cross);
  let tool = null, anchor = null, pointer = null, hit = null, oldCursor;
  const targeting = () => tool === 'zoomTarget';

  function release() {
    const id = pointer;
    pointer = null;
    if (id != null && canvas.hasPointerCapture(id)) canvas.releasePointerCapture(id);
  }
  function stop() {
    release();
    overlay.remove();
    canvas.style.cursor = oldCursor;
    tool = anchor = hit = null;
  }
  function cancel() {
    if (!tool) return;
    stop();
    finish();
  }
  function start(name) {
    if (tool) stop();
    tool = name;
    oldCursor = canvas.style.cursor;
    canvas.style.cursor = 'crosshair';
    cross.hidden = box.hidden = true;
    viewport.append(overlay);
    canvas.focus({preventScroll:true});
    if (targeting()) prompt('Zoom Target · Pick the new orbit center', '缩放目标 · 选择新的旋转中心');
    else prompt('Zoom Window · Pick first corner or drag a window', '窗口缩放 · 选择第一个角点或拖动窗口');
  }
  function draw(e) {
    const rect = canvas.getBoundingClientRect();
    const x = THREE.MathUtils.clamp(e.clientX - rect.left, 0, rect.width);
    const y = THREE.MathUtils.clamp(e.clientY - rect.top, 0, rect.height);
    if (!anchor) {
      anchor = {x, y};
      hit = targeting() ? pick(e)?.point?.clone() : null;
    }
    const dx = Math.abs(x - anchor.x), dy = Math.abs(y - anchor.y);
    const left = targeting() ? anchor.x - dx : Math.min(anchor.x, x);
    const top = targeting() ? anchor.y - dy : Math.min(anchor.y, y);
    const width = targeting() ? 2 * dx : dx, height = targeting() ? 2 * dy : dy;
    const cx = left + width/2, cy = top + height/2;
    box.hidden = !dx && !dy;
    cross.hidden = false;
    Object.assign(box.style, {left:left+'px',top:top+'px',width:width+'px',height:height+'px'});
    Object.assign(cross.style, {left:cx+'px',top:cy+'px'});
    return {rect, cx, cy, width, height};
  }

  // Capture only canvas input. Menus, panels and viewport titles retain
  // normal pointer handling while the command awaits a corner.
  function listen(type, action) {
    viewport.addEventListener(type, e => {
      if (!tool || e.target !== canvas) return;
      e.stopImmediatePropagation();
      if (e.cancelable) e.preventDefault();
      action?.(e);
    }, {capture:true, passive:false, signal:events.signal});
  }
  listen('wheel');
  listen('pointerdown', e => {
    if (e.button === 2) return cancel();
    if (pointer != null || e.button !== 0 || !e.isPrimary) return;
    pointer = e.pointerId;
    canvas.setPointerCapture(pointer);
    draw(e);
    if (targeting()) prompt('Zoom Target · Pick a corner', '缩放目标 · 选择角点');
    else prompt('Zoom Window · Pick opposite corner', '窗口缩放 · 选择对角点');
  });
  listen('pointermove', e => {
    if (anchor && e.isPrimary && (pointer == null || pointer === e.pointerId)) draw(e);
  });
  listen('pointerup', e => {
    if (pointer !== e.pointerId) return;
    release();
    const {rect, cx, cy, width, height} = draw(e);
    if (Math.max(width, height) < 5 || !rect.width || !rect.height) return;
    if (!targeting()) hit = pick({clientX:rect.left + cx, clientY:rect.top + cy})?.point?.clone();
    const center = new THREE.Vector2(2*cx/rect.width-1, 1-2*cy/rect.height);
    begin();
    frame(getCamera(), getControls(), center, Math.max(width/rect.width,height/rect.height), hit, targeting());
    cancel();
  });
  for (const type of ['pointercancel','lostpointercapture'])
    listen(type, e => { if (pointer === e.pointerId) cancel(); });
  return {start, cancel, get active() { return !!tool; }, dispose() {
    if (tool) stop();
    events.abort();
  }};
}
