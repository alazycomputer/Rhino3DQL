// SPDX-License-Identifier: GPL-3.0-or-later
import { initializeLanguagePicker, locale, t } from './language.js';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Rhino3dmLoader } from 'three/addons/loaders/3DMLoader.js';
import { activeViewId, usableView } from './saved-views.js';
import { PenPass } from './pen-pass.js';
import { wireSnippetExport } from './snippet-export.js';
import { prepareRhinoColors, displayMaterial } from './display-materials.js';
import { readHostModel, acceptHostTransfer } from './host-transfer.js';

import { wirePluginUpdates } from './plugin-updates.js';
import { createWorkspace, drawSun } from './workspace.js';
import { createViewHistory } from './view-history.js';
import { createZoomTools } from './zoom-tools.js';
import { createFourView, sizeCamera } from './four-view.js';
import { ConceptPass } from './concept-pass.js';
import { icon } from './tool-icons.js';
import { createDisplaySettings } from './display-settings.js';
import { createDepthRange } from './depth-range.js';
import { WirePass } from './wire-pass.js';
import { TechnicalPass } from './technical-pass.js';
import { wireLayerTools } from './layer-tools.js';
import { createSelection } from './selection.js';
import { createSections } from './sections.js';
import { createMeasure } from './measure.js';
import { buildPickIndex,createBatches } from './scene-index.js';
import { demo } from './demo.js';

const $ = id => document.getElementById(id);
const post = data => window.chrome?.webview?.postMessage(data);
const state = { four:false, activeViewport:'iso', twoPoint:false, canUndoView:false, canRedoView:false, tool:'pointer', classic:false, records: [], layers: [], selected: null, mode: 'original', tab: 'layers', isolated: false,
  section: false, sectionAxis: 'X', scale: 1, unit: '', loading: false, loaded: false, warnings: [],
  filename: '', bytes: 0, disposed: false, grid: true, penWeight: 1, savedViewIndex: -1, ortho: false, view: 'iso' };
let checkUpdates;
let savedViews = [], penPass, conceptPass, four, workspace;
const zUp = new THREE.Vector3(0,0,1);
function sceneChanged() { four?.dirty(); invalidate(); }
let zoomTools, previousTool, lastTitleClick;
function captureCamera() {
  const {view,ortho,twoPoint,savedViewIndex}=state;
  return {camera:camera.clone(),target:controls.target.clone(),maxDistance:controls.maxDistance,
    view,ortho,twoPoint,savedViewIndex,title:$('viewTitle').textContent};
}
function restoreCamera(frame) {
  resetCamera(frame.ortho,frame.camera.up);
  camera.copy(frame.camera);
  controls.target.copy(frame.target);
  controls.maxDistance=frame.maxDistance;
  state.view=frame.view;
  state.twoPoint=frame.twoPoint;
  state.savedViewIndex=frame.savedViewIndex;
  syncViewControls();
  controls.update();
  resize();
}
const viewHistory = createViewHistory({capture:captureCamera,restore:restoreCamera,state,notify:()=>workspace?.sync()});
function layout(enabled) {
  if (!state.loaded || state.four===enabled) return;
  cancelTools();
  viewHistory.commit();
  // When first opening the grid from a single standard view, place that
  // camera in its normal slot instead of showing the same plan twice.
  if (enabled && !four.hasLayout() && ['top','front','right'].includes(state.view)) {
    viewHistory.moveSlot(state.view);
    state.activeViewport=state.view;
    [state.modes.iso,state.modes[state.view]]=[state.modes[state.view],state.modes.iso];
  }
  state.four=enabled;
  four.setEnabled(enabled,state.activeViewport);
  $('viewMenu').open=false;
  syncViewControls();
  resize();
}
function activate(slot,action,event) {
  if (!state.four && action!=='tab') return;
  if (slot!==state.activeViewport) {
    if (measure?.active) measure.cancel();
    selection.escape();
    viewHistory.commit();
    $('viewMenu').open=false;
    const next=four.swap(slot,captureCamera());
    state.activeViewport=slot;
    applyMode(modeFor(slot),false,false);
    restoreCamera(next);
    viewHistory.switchSlot();
    if (zoomTools?.active) zoomTools.start(state.tool);
  }
  if (action==='title') {
    lastTitleClick={time:performance.now(),x:event.clientX,y:event.clientY};
    $('viewMenu').querySelector('summary').focus({preventScroll:true});
  } else lastTitleClick=null;
  if (action==='maximize') layout(false);
  if (action==='menu') $('viewMenu').open=true;
}
let sunLight;
const defaultSun = new THREE.Vector3(-8,-10,16);
let renderer, scene, camera, controls, model, normalizer, loader, ground, grid, selectionBox;
let treeObserver, resizeObserver, pendingFrame = false, loadSequence = 0, lastLoad = null, loadAbort = null, loadTimer;
const viewport = $('viewport');
const raycaster = new THREE.Raycaster();
raycaster.params.Line.threshold = 0.035;
raycaster.params.Points.threshold = 0.05;
const pointer = new THREE.Vector2();
let selection, sections, measure, pickIndex, depthRange, batches, layerTools, display, technicalPass, wirePass;
let moving=false, settleTimer, contextLost=false, restoreTimer, environment, activeMaterials='', materialCache=new Map();
const modeFor=slot=>state.modes?.[slot]||state.mode;
function motion() {
  if (!display?.settings.adaptive || !state.loaded || !(state.triangles>220000 || state.records.length>2500)) return;
  moving=true;
  clearTimeout(settleTimer);
  settleTimer=setTimeout(()=>{moving=false;invalidate();},150);
}
const getCamera=()=>camera, getNormalizer=()=>normalizer;
const getPlanes=()=>sections.getPlanes();
function cancelTools() { measure?.cancel(); zoomTools?.cancel(); selection?.escape(); }
function finishTool() {
  state.tool=previousTool||'pointer';
  updateMouse(); workspace.sync(); invalidate();
}
const toolPrompt=(en,zh)=>workspace.log(locale==='zh-CN'?zh:en);
const temporaryMaterials = new Set();

function setProgress(title, detail, fraction) {
  const loading = $('loading');
  loading.title = title;
  $('loadingDetail').textContent = title + ' · ' + detail;
  loading.classList.toggle('transferring', fraction !== undefined);
  if (fraction !== undefined) loading.style.setProperty('--received', (100 * fraction) + '%');
}
function errorMessage(message) {
  if (typeof message === 'string') return message;
  return message?.error?.message || message?.message || t('parseError');
}
function setImmersive(active) {
  cancelTools();
  document.body.classList.toggle('immersive', active);
  four?.position();
  four?.dirty();
  if (controls) updateMouse();
  if (grid) grid.visible = !active && state.grid;
  if (selectionBox) selectionBox.visible = !active && visibleInHierarchy(state.selected.object);
  (active ? $('exitImmersive') : $('enterImmersive')).focus();
  resize();
}
function requestImmersive(active) {
  if (active && !state.loaded) return;
  if (window.chrome?.webview) post({ type: active ? 'enterImmersive' : 'exitImmersive' });
  else if (active) document.documentElement.requestFullscreen().catch(console.warn);
  else if (document.fullscreenElement) document.exitFullscreen().catch(console.warn);
}
function showError(message) {
  if (document.body.classList.contains('immersive')) requestImmersive(false);
  $('enterImmersive').disabled = true; $('openSnippet').disabled = true;
  $('loading').hidden = true; $('error').hidden = false;
  $('errorDetail').textContent = errorMessage(message);
  state.loading = false; state.loaded = false;
  $('status').textContent = t('previewFailed');
  post({ type: 'error', message: errorMessage(message) });
}
function warn(messages, diagnostics = []) {
  const groups = new Map();
  for (const entry of diagnostics) {
    const label = typeof entry === 'string' ? entry : [entry?.type, entry?.message].filter(Boolean).join(' — ');
    if (label) groups.set(label, (groups.get(label) || 0) + 1);
  }
  const list = $('decoderMessages');
  list.replaceChildren();
  for (const [label, count] of groups) {
    const item = document.createElement('li');
    item.textContent = count === 1 ? label : label + ' (×' + format(count) + ')';
    list.append(item);
  }
  $('decoderDetails').open = false;
  $('decoderDetails').hidden = groups.size === 0;
  state.warnings = [...new Set(messages.filter(Boolean))];
  $('warnings').hidden = state.warnings.length === 0 && groups.size === 0;
  $('warningText').textContent = state.warnings.join('  ·  ');
}
function renderScene(viewCamera=camera,slot=state.activeViewport,target=controls.target,exporting=false) {
  if (contextLost || !display || !state.loaded) return;
  depthRange?.(viewCamera);
  const mode=modeFor(slot), config=display.settings;
  const quick=moving && slot===state.activeViewport && !exporting;
  const ink=mode==='technical'?'pen':mode;
  const smooth=config.antiAlias && !quick;
  const lit=['original','arctic','concept','artistic'].includes(mode);
  useMaterials(mode);
  sections.beforeRender(slot);
  selection.prepare(sections.getPlanes(slot),ink,slot===state.activeViewport);
  updateGrid(viewCamera,target,mode,slot);
  sunLight.shadow.intensity=config.shadowStrength/100;
  sunLight.shadow.radius=.25+config.softness*.065;
  renderer.shadowMap.autoUpdate=!quick;
  ground.visible=lit && config.groundPlane && config.shadowStrength>0;
  try {
    if (mode==='wire') {
      wirePass??=new WirePass();
      wirePass.start(scene,state.records,state.layers);
      state.batched=0;
    } else state.batched=batches?.start() || 0;
    if (ink==='pen') {
      penPass??=new PenPass();
      penPass.render(renderer,scene,viewCamera,state.penWeight,smooth,mode==='technical');
    } else if (mode==='concept'||mode==='artistic'||(!quick&&config.ao>0&&lit)) {
      conceptPass??=new ConceptPass();
      const style=mode==='artistic'?2:mode==='concept'?1:0;
      const ao=style?0:config.ao*(mode==='arctic'?.013:.009);
      conceptPass.render(renderer,scene,viewCamera,style,ao,smooth);
    } else renderer.render(scene,viewCamera);
  } finally {
    if (mode==='wire') wirePass?.end();
    else batches?.end();
    renderer.shadowMap.autoUpdate=true;
  }
  if (mode==='technical' && !quick) {
    technicalPass??=new TechnicalPass();
    technicalPass.render(renderer,viewCamera,state.records,penPass.target.depthTexture,config.hiddenStrength/100);
  }
  if (ink==='pen') selection.afterRender(renderer,viewCamera,ink);
}
function planeAxis(view) {
  return ['front','back'].includes(view)?'y':['right','left'].includes(view)?'x':'z';
}
function updateGrid(cam,target,mode,slot) {
  grid.visible=state.grid && !document.body.classList.contains('immersive') && mode!=='pen' && mode!=='technical';
  if (!grid.visible) return;
  const span=cam.isOrthographicCamera?(cam.top-cam.bottom)/cam.zoom:
    2*target.distanceTo(cam.position)*Math.tan(THREE.MathUtils.degToRad(cam.fov/2));
  const minor=Math.max(1e-12,span/(25*state.scale)), power=10**Math.floor(Math.log10(minor));
  const step=power*[1,2,5,10].find(v=>v>=minor/power)*state.scale;
  if (!Number.isFinite(step) || step<=0) return;
  grid.scale.setScalar(step);
  const axis=planeAxis(cam===camera?state.view:four.view(slot));
  // The stock helper lies on XZ. Rotate it onto the viewport CPlane.
  grid.rotation.set(axis==='z'?Math.PI/2:0,0,axis==='x'?Math.PI/2:0);
  grid.position[axis]=normalizer.position[axis];
  for (const a of ['x','y','z']) {
    if (a===axis) continue;
    const origin=normalizer.position[a];
    grid.position[a]=origin+Math.round((target[a]-origin)/(step*5))*step*5;
  }
  if (cam===camera) $('grid').title=t('gridSpacing')+' · '+format(step/state.scale)+' '+state.unit;
}
function invalidate() {
  if (pendingFrame || state.disposed || !renderer) return;
  pendingFrame = true;
  requestAnimationFrame(() => {
    pendingFrame = false;
    if (state.disposed || contextLost) return;
    controls.update();
    if (state.four && state.loaded && !document.body.classList.contains('immersive')) four.render();
    renderScene();
    drawAxes(); measure?.draw();
  });
}
function createCamera() {
  const aspect = Math.max(1, viewport.clientWidth) / Math.max(1, viewport.clientHeight);
  const c = state.ortho ? new THREE.OrthographicCamera(-6 * aspect, 6 * aspect, 6, -6, .01, 20000)
    : new THREE.PerspectiveCamera(38, aspect, .01, 20000);
  c.up.set(0, 0, 1); return c;
}
function initRenderer() {
  THREE.Object3D.DEFAULT_UP.set(0, 0, 1);
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  if (demo) {
    // Leave the page scrollable until the visitor engages with the viewport.
    renderer.domElement.addEventListener('wheel', e=>{
      if (!document.hasFocus() && !document.fullscreenElement) e.stopImmediatePropagation();
    },{capture:true,passive:true});
    renderer.domElement.addEventListener('pointerdown',()=>renderer.domElement.focus({preventScroll:true}));
  }
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.localClippingEnabled = true;
  viewport.insertBefore(renderer.domElement, viewport.firstChild);
  renderer.domElement.tabIndex = -1;
  scene = new THREE.Scene();
  camera = createCamera(); camera.position.set(13, -17, 12);
  const canvas=renderer.domElement;
  canvas.addEventListener('pointerdown',e=>{if (e.isPrimary) viewHistory.begin();},true);
  for (const type of ['pointerup','pointercancel','lostpointercapture'])
    canvas.addEventListener(type,e=>{if (e.isPrimary) viewHistory.commit();},true);
  canvas.addEventListener('wheel',()=>{
    viewHistory.begin(true);
    requestAnimationFrame(viewHistory.commit);
  },{capture:true,passive:true});
  bindWorldOrbit(canvas);
  bindControls();
  function lightRoom() {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  environment?.dispose();
  environment=pmrem.fromScene(room,.04);
  scene.environment=environment.texture;
  room.dispose();pmrem.dispose();
  }
  lightRoom();
  scene.environmentIntensity = .28;
  scene.add(new THREE.HemisphereLight(0xffffff, 0xafb4ba, .66));
  sunLight = new THREE.DirectionalLight(0xffffff, 1.6);
  sunLight.position.copy(defaultSun); sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  Object.assign(sunLight.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10, near: .1, far: 80 });
  sunLight.shadow.normalBias = .025; sunLight.shadow.bias = -.0002;
  scene.add(sunLight);
  const fill = new THREE.DirectionalLight(0xffffff, .33); fill.position.set(10, 6, 8); scene.add(fill);
  normalizer = new THREE.Group(); scene.add(normalizer);
  ground = new THREE.Mesh(new THREE.PlaneGeometry(2000, 2000), new THREE.ShadowMaterial({ opacity: .16 }));
  ground.receiveShadow = true; scene.add(ground);
  grid=new THREE.GridHelper(100,100,0x4b687c,0x94a1a6);
  const colors=grid.geometry.getAttribute('color');
  const major=new THREE.Color(0x425565);
  for (let i=0;i<colors.count;i++) if (Math.floor(i/4)%5===0) colors.setXYZ(i,major.r,major.g,major.b);
  grid.rotation.x = Math.PI / 2;
  grid.material.transparent = true; grid.material.opacity = .19; grid.material.depthWrite = false;
  scene.add(grid);
  display=createDisplaySettings(state,renderer,(mode,all)=>{
    if (mode) applyMode(mode,all);
    else { activeMaterials='';sceneChanged(); }
  });
  four=createFourView({modeFor,container:$('panes'),viewport,renderer,drawCamera:renderScene,invalidate,bounds,activate});
  zoomTools=createZoomTools({canvas,viewport,getCamera,getControls:()=>controls,pick,
    begin:()=>viewHistory.begin(),finish:()=>{viewHistory.commit();finishTool();},prompt:toolPrompt});
  sections=createSections({state,scene,renderer,viewport,getCamera,getNormalizer,bounds,visibleInHierarchy,invalidate,sceneChanged});
  measure=createMeasure({state,viewport,canvas,getCamera,getNormalizer,pick,format,finish:finishTool,prompt:toolPrompt,invalidate,getPlanes});
  selection=createSelection({state,scene,canvas,viewport,getCamera,pickAll,isLocked,visibleInHierarchy,
    changed:selectionChanged,invalidate,zoomTo:box=>viewHistory.run(()=>fitBox(box)),updateVisibility,
    resetVisibility,hasAncestor,treeItem:i=>treeItems[i],getPlanes,getLayer:()=>activeLayer});
  resizeObserver = new ResizeObserver(resize); resizeObserver.observe(viewport);
  canvas.addEventListener('webglcontextlost', e=>{
    e.preventDefault();
    contextLost=true;
    $('status').textContent=t('graphicsRestoring');
    clearTimeout(restoreTimer);
    restoreTimer=setTimeout(()=>{if (contextLost&&!state.disposed) showError(t('contextLost'));},15000);
  });
  canvas.addEventListener('webglcontextrestored', ()=>{
    if (state.disposed) return;
    contextLost=false;
    clearTimeout(restoreTimer);
    lightRoom();
    disposePasses();
    if (!state.loaded && !state.loading && lastLoad) {loadModel(lastLoad);return;}
    if (state.loaded) {
      $('error').hidden=true;
      $('status').textContent=t('status',format(state.records.length),format(state.triangles||0));
    }
    resize();sceneChanged();
  });
  canvas.addEventListener('wheel',motion,{passive:true});
  canvas.addEventListener('pointermove',e=>{ if (e.buttons) motion(); });
  renderer.domElement.addEventListener('pointermove', trackWorld);
  renderer.domElement.addEventListener('pointerleave', () => $('coords').textContent = '');
  renderer.domElement.addEventListener('dblclick', e => { const hit = pick(e); if (hit) viewHistory.run(()=>fitBox(new THREE.Box3().setFromObject(hit.object))); });
  resize();
}
// Intersect the cursor ray with the world construction plane of this view.
const workPlane = new THREE.Plane(), world = new THREE.Vector3();
function trackWorld(event) {
  if (!state.loaded || document.body.classList.contains('immersive')) return;
  const r = renderer.domElement.getBoundingClientRect();
  pointer.set(2*(event.clientX-r.left)/r.width-1,1-2*(event.clientY-r.top)/r.height);
  raycaster.setFromCamera(pointer,camera);
  const axis=planeAxis(state.view);
  workPlane.normal.set(0,0,0)[axis] = 1;
  workPlane.constant = -normalizer.position[axis];
  const hit = raycaster.ray.intersectPlane(workPlane,world);
  if (hit) world.sub(normalizer.position).divideScalar(state.scale);
  $('coords').textContent = hit ? ['x','y','z'].map(k=>k+' '+format(Math.abs(world[k])<1e-7?0:world[k])).join('    ') : '';
}
function resize() {
  if (!renderer) return;
  const w = Math.max(1, viewport.clientWidth), h = Math.max(1, viewport.clientHeight);
  renderer.setSize(w, h);
  sizeCamera(camera,w/h);
  invalidate();
}
function visibleInHierarchy(object) {
  for (let o = object; o; o = o.parent) if (!o.visible) return false;
  return true;
}
function bounds(onlyVisible = true) {
  const box = new THREE.Box3(), objectBox = new THREE.Box3();
  for (const r of state.records) {
    if (onlyVisible && !visibleInHierarchy(r.object)) continue;
    if (!r.object.geometry.boundingBox) r.object.geometry.computeBoundingBox();
    if (r.object.geometry.boundingBox) box.union(objectBox.copy(r.object.geometry.boundingBox).applyMatrix4(r.object.matrixWorld));
  }
  return box;
}
function fitBox(box, view) {
  if (!box || box.isEmpty()) return;
  camera.clearViewOffset();
  const center = box.getCenter(new THREE.Vector3()), size = box.getSize(new THREE.Vector3());
  const radius = Math.max(size.length() / 2, .01);
  const vectors = { iso: [1, -1.3, .9], front: [0, -1, .0001], right: [1, 0, .0001], top: [0, -.0001, 1], left:[-1,0,0], back:[0,1,0], bottom:[0,.0001,-1] };
  const direction = view ? new THREE.Vector3(...vectors[view]).normalize()
    : camera.position.clone().sub(controls.target).normalize();
  const aspect = Math.max(1,viewport.clientWidth) / Math.max(1, viewport.clientHeight);
  const right = new THREE.Vector3().crossVectors(camera.up, direction).normalize();
  const up = new THREE.Vector3().crossVectors(direction, right);
  const corner = new THREE.Vector3();
  const slope = Math.tan(THREE.MathUtils.degToRad((camera.fov || 38) / 2));
  let distance = .01, halfHeight = .01;
  // Fit all eight corners using the viewport aspect and each corner's camera depth.
  for (const x of [box.min.x, box.max.x]) for (const y of [box.min.y, box.max.y]) for (const z of [box.min.z, box.max.z]) {
    corner.set(x,y,z).sub(center);
    const height = Math.max(Math.abs(corner.dot(up)), Math.abs(corner.dot(right)) / aspect);
    halfHeight = Math.max(halfHeight, height);
    distance = Math.max(distance, corner.dot(direction) + height / slope);
  }
  if (camera.isPerspectiveCamera) {
    distance *= 1.09;
    camera.position.copy(center).addScaledVector(direction, distance);
    camera.near = Math.max(.00001, distance / 2000); camera.far = Math.max(200, distance * 100);
  } else {
    camera.zoom = 1; camera.top = halfHeight * 1.09; camera.bottom = -camera.top;
    camera.right = camera.top * aspect; camera.left = -camera.right;
    camera.position.copy(center).addScaledVector(direction, radius * 4 + 10);
    camera.near = .00001; camera.far = Math.max(200, radius * 100);
  }
  controls.target.copy(center); camera.lookAt(center); camera.updateProjectionMatrix();
  controls.update(); invalidate();
}
function fitAll(view) { if (model) { model.updateWorldMatrix(true, true); fitBox(bounds(), view); } }
function pickAll(event,firstOnly=false) {
  if (!state.loaded || !renderer || !pickIndex) return [];
  const rect=renderer.domElement.getBoundingClientRect();
  if (!rect.width || !rect.height) return [];
  pointer.set((event.clientX-rect.left)/rect.width*2-1,1-(event.clientY-rect.top)/rect.height*2);
  camera.updateMatrixWorld();
  raycaster.setFromCamera(pointer,camera);
  const viewCosine=Math.max(1e-7,raycaster.ray.direction.dot(camera.getWorldDirection(world)));
  raycaster.near=camera.near/viewCosine;
  raycaster.far=camera.far/viewCosine;
  const scale=camera.isOrthographicCamera?(camera.top-camera.bottom)/camera.zoom:
    2*controls.target.distanceTo(camera.position)*Math.tan(THREE.MathUtils.degToRad(camera.fov/2));
  raycaster.params.Points.threshold=Math.max(1e-7,6*scale/rect.height);
  raycaster.params.Line.threshold=Math.max(1e-7,4*scale/rect.height);
  return pickIndex(raycaster,r=>!isLocked(r)&&visibleInHierarchy(r.object),
    point=>sections.contains(point),firstOnly);
}
function pick(event) { return pickAll(event,true)[0]||null; }
function isLocked(record) {
  if (record.locked) return true;
  for (let l=state.layers[record.layerIndex], depth=0; l && depth++<=state.layers.length; l=parents.get(l.parentLayerId))
    if (l.locked) return true;
  return false;
}
function layerVisible(index) {
  let l = state.layers[index], seen = new Set();
  while (l && !seen.has(l.id)) {
    if (!l.on) return false;
    seen.add(l.id); l = parents.get(l.parentLayerId);
  }
  return true;
}
function refreshVisibleBounds() {
  const label = $('liveBounds');
  if (!label) return;
  const box = bounds();
  label.textContent = t('bounds', box.isEmpty() ? t('noVisible') : dimensions(box.getSize(new THREE.Vector3()).divideScalar(state.scale)));
}
function updateVisibility() {
  const visibility = new Map();
  for (const r of state.records) {
    if (!visibility.has(r.layerIndex)) visibility.set(r.layerIndex, layerVisible(r.layerIndex));
    r.object.visible = r.on && visibility.get(r.layerIndex) && (!state.isolated || state.selection.has(r));
  }
  selection?.refresh(); sections?.update();
  $('isolate').classList.toggle('active',state.isolated);
  refreshVisibleBounds();workspace?.sync();
  if (selectionBox && state.selected) selectionBox.visible = !document.body.classList.contains('immersive') && visibleInHierarchy(state.selected.object);
  renderTree(); sceneChanged();
}
function resetVisibility() {
  state.layers.forEach(l => l.on = l.initial);
  state.records.forEach(r => r.on = r.initial);
  state.isolated = false; $('isolate').classList.remove('active'); updateVisibility();
}
function showAll() {
  state.layers.forEach(l => l.on = true); state.records.forEach(r => r.on = true);
  state.isolated = false; $('isolate').classList.remove('active'); updateVisibility(); viewHistory.run(()=>fitAll());
}
function selectedBox() {
  const box=new THREE.Box3();
  for (const item of state.selection) box.expandByObject(item.object);
  return box;
}
function selectRecord(record,event) { selection.select(record,event); }
function selectionChanged() {
  const record=state.selected;
  if (selectionBox) { scene.remove(selectionBox); selectionBox.geometry.dispose(); selectionBox.material.dispose(); selectionBox = null; }
  $('selection').hidden = !record; $('isolate').disabled = !record;
  if (record) {
    const box = selectedBox();
    selectionBox = new THREE.Box3Helper(box, 0xffff00); scene.add(selectionBox);
    selectionBox.visible = visibleInHierarchy(record.object);
    const size = box.getSize(new THREE.Vector3()).divideScalar(state.scale);
    $('selection').textContent = state.selection.size>1
      ? t('selectedCount',state.selection.size)+' · '+dimensions(size)
      : t('selection',record.name,record.type,dimensions(size));
  }
  workspace?.sync();
  refreshProperties(); four?.dirty();
  if (state.isolated) {
    if (!record) { state.isolated = false; $('isolate').classList.remove('active'); }
    updateVisibility();
    return;
  }
  renderTree(); invalidate();
}
function materialList(material) { return Array.isArray(material) ? material : [material]; }
function assignObjectColors(records) {
  // Rhino IDs and occurrence order are stable when reopening the same document.
  // Include an occurrence suffix so copies of a block can receive separate colors.
  const occurrences = new Map();
  const ordered = records.map((record, index) => {
    const id = record.object.userData.attributes?.id || `${record.type}:${record.name}:${index}`;
    const occurrence = occurrences.get(id) || 0;
    occurrences.set(id, occurrence + 1);
    return { record, key: `${id}:${occurrence}` };
  }).sort((a, b) => a.key < b.key ? -1 : a.key > b.key ? 1 : 0);
  ordered.forEach(({ record }, index) => {
    // Golden-angle hue spacing spreads consecutive objects across the color wheel.
    const hue = (0.57 + index * 0.618033988749895) % 1;
    const lightness = [0.53, 0.61, 0.47][Math.floor(index / 12) % 3];
    record.autoColor = new THREE.Color().setHSL(hue, 0.62, lightness, THREE.SRGBColorSpace);
  });
}
function disposePasses() {
  wirePass?.dispose();wirePass=null;
  technicalPass?.dispose();technicalPass=null;
  conceptPass?.dispose();conceptPass=null;
  penPass?.dispose();penPass=null;
}
function useMaterials(mode) {
  const config=display.settings;
  const rendered=['original','concept','artistic'].includes(mode);
  const materialKey=rendered?'original':mode==='technical'?'pen':mode;
  renderer.toneMapping=rendered?THREE.LinearToneMapping:THREE.NeutralToneMapping;
  renderer.toneMappingExposure=(rendered?1.32:1)*config.exposure/100;
  scene.environmentIntensity=(rendered?.42:.28)*config.env/100;
  const key=materialKey+(config.textures?'':'-plain');
  if (activeMaterials===key) return;
  for (const r of state.records) {
    if (!r.modes[key]) {
      const mats=materialList(r.originalMaterial).map(source=>{
        const tint=materialKey==='color'?r.autoColor?.getHexString():
          ['original','shaded','flat'].includes(materialKey) && r.color ?
            [r.color.r,r.color.g,r.color.b].join(','):'';
        const id=key+'|'+source.uuid+'|'+tint+'|'+(r.sheet?.id||'');
        if (materialCache.has(id)) return materialCache.get(id);
        let material=displayMaterial(r,source,materialKey);
        if (!config.textures && r.object.isMesh && material.map) {
          if (material===source) material=source.clone();
          material.map=null;
        }
        if (r.sheet && !material.transparent && !material.wireframe) {
          if (material===source) material=source.clone();
          const {axis,side,level}=r.sheet;
          material.polygonOffset=true;
          material.onBeforeRender=(_renderer,_scene,eye)=>{
            // Bias toward the actual near side, including underside views.
            const sign=side && side*(eye.position[axis]-level)<0 ? 1 : -1;
            material.polygonOffsetFactor=sign*.025;
            material.polygonOffsetUnits=sign*32;
          };
        }
        if (material!==source) temporaryMaterials.add(material);
        materialCache.set(id,material);
        return material;
      });
      r.modes[key]=Array.isArray(r.originalMaterial)?mats:mats[0];
    }
    r.object.material=r.modes[key];
    r.object.receiveShadow=r.object.isMesh && (mode==='arctic' || (rendered && r.object.userData.attributes?.receivesShadows!==false));
  }
  activeMaterials=key;
}
function applyMode(mode,all=false,save=true) {
  if (!Array.from($('displayMode').options).some(o=>o.value===mode)) return;
  if (all) for (const slot of Object.keys(state.modes)) state.modes[slot]=mode;
  state.modes[state.activeViewport]=state.mode=mode;
  if (save) display.save();
  viewport.dataset.mode=mode;
  $('displayMode').value=mode;
  $('penOptions').hidden=!['pen','technical'].includes(mode);
  $('unlitSun').hidden=['original','arctic','clay','ghosted','concept','artistic','color','shaded','xray'].includes(mode);
  $('panes').dataset.mode=mode;
  const active=state.four?Object.values(state.modes):[mode];
  if(!active.some(m=>m==='technical'||m==='pen')) {penPass?.dispose();penPass=null;}
  if(!active.includes('technical')) {technicalPass?.dispose();technicalPass=null;}
  if(!active.some(m=>['arctic','concept','original','artistic'].includes(m))) {conceptPass?.dispose();conceptPass=null;}
  display.syncPanel();
  workspace?.sync(); refreshProperties(); renderTree(); sceneChanged();
}
function toggleSection() {
  if (!state.loaded) return;
  cancelTools();
  sections.setEnabled(!state.section);
  workspace.sync(); sceneChanged();
}
function setProjection(ortho) {
  if (state.ortho === ortho) return;
  const target = controls.target.clone(), offset = camera.position.clone().sub(target);
  const halfFov = THREE.MathUtils.degToRad(camera.fov || 38) / 2;
  const halfHeight = state.ortho ? (camera.top - camera.bottom) / (2 * camera.zoom) : offset.length() * Math.tan(halfFov);
  const { near, far } = camera;
  resetCamera(ortho, camera.up);
  if (ortho) {
    camera.top = halfHeight; camera.bottom = -halfHeight;
    camera.right = halfHeight * viewport.clientWidth / Math.max(1, viewport.clientHeight); camera.left = -camera.right;
  } else offset.setLength(halfHeight / Math.tan(THREE.MathUtils.degToRad(camera.fov)/2));
  // A saved parallel view can put its near plane beyond the new eye's
  // entire field of interest. Refit the depth range after a lens change.
  camera.near=Math.max(.00001,Math.min(near,offset.length()/5000));
  camera.far=Math.max(200,far,offset.length()*4);
  camera.position.copy(target).add(offset); camera.updateProjectionMatrix();
  controls.target.copy(target); controls.update();
}
// Orbit around the current view target, or a picked point. Work from the
// initial pose so mouse event frequency cannot accumulate roll or drift.
function bindWorldOrbit(canvas) {
  let drag = null;
  canvas.addEventListener('pointerdown', e => {
    if (!controls.enableRotate || !e.isPrimary || e.pointerType === 'touch') return;
    const atCursor = e.button === 2 && e.ctrlKey && e.shiftKey;
    const action = e.button === 2 ? controls.mouseButtons.RIGHT :
      e.button === 0 ? controls.mouseButtons.LEFT : null;
    if (!atCursor && (action !== THREE.MOUSE.ROTATE || e.shiftKey || e.ctrlKey || e.metaKey)) return;
    e.stopImmediatePropagation();
    canvas.focus({preventScroll:true});
    canvas.setPointerCapture(e.pointerId);
    const offset = camera.position.clone().sub(controls.target);
    const pivot = (atCursor && pick(e)?.point) || controls.target.clone();
    const distance = offset.length();
    if (!distance) return;
    const right = new THREE.Vector3(1,0,0).applyQuaternion(camera.quaternion);
    const azimuth = Math.hypot(offset.x,offset.y) < distance*1e-5
      ? Math.atan2(right.y,right.x) : Math.atan2(offset.x,-offset.y);
    drag = { id:e.pointerId, camera, x:e.clientX, y:e.clientY, pivot, azimuth,
      fixedPivot:atCursor, shift:camera.view?.enabled ? camera.view.offsetY : 0,
      elevation:Math.atan2(offset.z,Math.hypot(offset.x,offset.y)),
      distance, start:camera.position.clone().sub(pivot),
      inverse:camera.quaternion.clone().invert(), speed:Math.PI/Math.max(1,canvas.clientHeight) };
  }, true);
  canvas.addEventListener('pointermove', e => {
    // OrbitControls handles touch gestures and pinch zoom.
    if (e.pointerType === 'touch' && e.isPrimary && controls.touches.ONE === THREE.TOUCH.ROTATE)
      camera.up.copy(zUp);
    const d = drag;
    if (!d || d.id !== e.pointerId || camera !== d.camera || !controls.enableRotate) return;
    const yaw = d.azimuth - (e.clientX-d.x)*d.speed;
    const limit = Math.PI/2 - .0001;
    const pitch = state.twoPoint ? 0 : THREE.MathUtils.clamp(d.elevation + (e.clientY-d.y)*d.speed,-limit,limit);
    const pose = new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI/2-pitch,0,yaw,'ZXY'));
    // Rotate eye and target together to keep an off-centre hit under the cursor.
    camera.up.copy(zUp);
    camera.position.copy(d.start).applyQuaternion(d.inverse).applyQuaternion(pose).add(d.pivot);
    if (state.twoPoint) {
      const shift=THREE.MathUtils.clamp(d.shift+(d.fixedPivot ? 0 : (e.clientY-d.y)/canvas.clientHeight),-3,3);
      camera.setViewOffset(camera.aspect,1,0,shift,camera.aspect,1);
    }
    controls.target.set(0,0,-d.distance).applyQuaternion(pose).add(camera.position);
    controls.update();
    invalidate();
  }, true);
  // A wheel dolly would be undone by the next move from the initial pose.
  canvas.addEventListener('wheel', e => {
    if (drag && drag.camera === camera) { e.preventDefault(); e.stopImmediatePropagation(); }
  }, {capture:true, passive:false});
  for (const type of ['pointerup','pointercancel','lostpointercapture'])
    canvas.addEventListener(type, e => { if (drag?.id === e.pointerId) drag = null; }, true);
}
function bindControls() {
  controls = new OrbitControls(camera, renderer.domElement);
  controls.zoomToCursor = true;
  controls.minDistance = .02; controls.maxDistance = 10000;
  controls.addEventListener('change', invalidate);
}
function resetCamera(ortho, up) {
  state.twoPoint=false;
  controls.dispose();
  state.ortho = ortho;
  camera = createCamera();
  // OrbitControls caches its polar axis at construction. A saved viewport's
  // screen-up vector is only for framing, never the world rotation axis.
  bindControls();
  camera.up.copy(up).normalize();
}
function restoreView(index) {
  const v = savedViews[index], f = v.frustum, scale = state.scale;
  const direction = new THREE.Vector3(...v.direction).normalize();
  resetCamera(v.parallel, new THREE.Vector3(...v.up));
  camera.position.fromArray(v.location).multiplyScalar(scale).add(normalizer.position);
  const target = new THREE.Vector3();
  if (v.target?.every(n => Number.isFinite(n) && Math.abs(n) < 1e30))
    target.fromArray(v.target).multiplyScalar(scale).add(normalizer.position);
  const depth = target.sub(camera.position).dot(direction);
  controls.target.copy(camera.position).addScaledVector(direction, depth > 0 ? depth : scale * (f.near + f.far) / 2);
  const aspect = viewport.clientWidth / Math.max(1, viewport.clientHeight);
  const height = Math.max(f.top - f.bottom, (f.right - f.left) / aspect);
  camera.near = scale * f.near; camera.far = scale * f.far;
  if (v.parallel) {
    camera.top = height * scale / 2; camera.bottom = -camera.top;
    camera.right = camera.top * aspect; camera.left = -camera.right;
  } else camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(height / (2 * f.near)));
  camera.setViewOffset(aspect, 1, (f.right + f.left) / (2*height), -(f.top + f.bottom) / (2*height), aspect, 1);
  controls.maxDistance = Math.max(controls.maxDistance, controls.target.distanceTo(camera.position) * 2);
  controls.update();
  state.savedViewIndex = index;
  state.view = 'saved'; syncViewControls();
}
function loadSavedViews(id) {
  const layouts = (model.userData.views || []).filter(usableView);
  const named = (model.userData.namedViews || []).filter(usableView);
  savedViews = layouts.concat(named);
  const picker = $('savedViews');
  picker.replaceChildren();
  state.savedViewIndex = -1;
  for (const [views, offset, label] of [[named, layouts.length, 'namedViews'], [layouts, 0, 'viewports']]) {
    if (!views.length) continue;
    const heading = document.createElement('h3');
    heading.textContent = t(label);
    picker.append(heading);
    views.forEach((view, i) => {
      const button = document.createElement('button');
      button.dataset.savedView = offset + i;
      button.title = button.textContent = view.name || t('savedViews');
      button.prepend(icon('views'));
      button.onclick = () => {cancelTools(); viewHistory.run(()=>restoreView(offset + i)); workspace.log(button.title);};
      picker.append(button);
    });
  }
  if (!savedViews.length) {
    picker.textContent = t('noViews');
    return false;
  }
  const index = layouts.findIndex(v => v.id === id);
  restoreView(index < 0 ? 0 : index);
  return true;
}
function syncViewControls() {
  const saved = state.view === 'saved';
  const title = state.twoPoint ? t('twoPoint') : saved ? savedViews[state.savedViewIndex].name || t('savedViews')
    : t(state.view === 'iso' ? (state.ortho ? 'parallel' : 'perspective') : state.view);
  $('viewTitle').textContent = title;
  if (workspace) refreshProperties();
  for (const button of $('savedViews').querySelectorAll('button')) {
    button.setAttribute('aria-pressed', saved && Number(button.dataset.savedView) === state.savedViewIndex);
  }
  for (const b of document.querySelectorAll('[data-view]')) {
    const selected=b.dataset.view===(four.hasLayout() && b.closest('.view-tabs') ? state.activeViewport : state.view);
    b.classList.toggle('active',selected);
    b.setAttribute('aria-pressed',selected);
  }
  for (const b of document.querySelectorAll('[data-projection]'))
    b.setAttribute('aria-pressed', b.dataset.projection === (state.twoPoint?'twoPoint':state.ortho?'parallel':'perspective'));
  for (const b of document.querySelectorAll('.view-tabs [data-view]')) {
    const slot=b.dataset.view;
    const label=t(slot==='iso'?'perspective':slot);
    b.textContent=four.hasLayout() ? (slot===state.activeViewport ? title : four.label(slot)) : label;
    b.title=b.textContent;
  }
  updateMouse();
  workspace?.sync();
  invalidate();
}
function updateMouse() {
  const orbit = state.view==='saved'||state.view==='iso';
  controls.enableRotate = orbit;
  controls.minPolarAngle=state.twoPoint?Math.PI/2:0;
  controls.maxPolarAngle=state.twoPoint?Math.PI/2:Math.PI;
  const immersive = document.body.classList.contains('immersive');
  const main = immersive ? 'orbit' : state.tool;
  controls.mouseButtons.LEFT = main==='pan' || (!orbit && (immersive || state.classic)) ? THREE.MOUSE.PAN :
    main==='orbit' || state.classic ? THREE.MOUSE.ROTATE : null;
  controls.mouseButtons.RIGHT = orbit && !state.classic ? THREE.MOUSE.ROTATE : THREE.MOUSE.PAN;
  controls.touches.ONE = orbit && main!=='pan' ? THREE.TOUCH.ROTATE : THREE.TOUCH.PAN;
  renderer.domElement.style.cursor = main==='pan'?'grab':main==='orbit'?'move':'default';
  $('mouseStyle').textContent = state.classic?t('classic'):'Rhino';
}
function chooseView(view) {
  cancelTools();
  if (view!=='iso' && state.tool==='orbit') state.tool='pointer';
  resetCamera(view!=='iso',zUp);
  state.view=view;
  state.savedViewIndex=-1;
  fitAll(view);
  syncViewControls();
}
function projection(kind) {
  if (kind==='twoPoint') return twoPoint();
  const ortho=kind==='parallel';
  if (ortho===state.ortho && !state.twoPoint) return;
  if (state.twoPoint) {
    state.twoPoint=false;
    updateMouse();
    // Restore an ordinary centered lens looking at the same focal plane.
    const focus=new THREE.Vector3(0,0,0).unproject(camera);
    const forward=camera.getWorldDirection(new THREE.Vector3());
    const ray=focus.sub(camera.position);
    controls.target.copy(camera.position).addScaledVector(ray,camera.position.distanceTo(controls.target)/ray.dot(forward));
    camera.clearViewOffset();
    controls.update();
  }
  setProjection(ortho);
  if (!ortho || state.view==='saved') state.view='iso';
  syncViewControls();
}
function toggleProjection() { projection(state.ortho?'perspective':'parallel'); }

// Rectilinear architectural projection. Keep the optical axis level and
// shift the frustum vertically to retain the subject's position on screen.
function twoPoint() {
  if (state.twoPoint) return;
  if (state.ortho) setProjection(false);
  const focus=controls.target.clone();
  const offset=camera.position.clone().sub(focus);
  const radius=Math.max(.02,offset.length());
  const rise=THREE.MathUtils.clamp(offset.z,-.8*radius,.8*radius);
  camera.near=Math.max(.00001,Math.min(camera.near,radius/5000));
  camera.far=Math.max(200,camera.far,radius*4);
  offset.z=0;
  if (offset.length()<.001*radius) offset.set(0,-1,0);
  offset.setLength(radius);
  camera.up.copy(zUp);
  camera.position.copy(focus).add(offset);
  camera.position.z+=rise;
  controls.target.copy(focus);
  controls.target.z+=rise;
  const height=2*radius*Math.tan(THREE.MathUtils.degToRad(camera.fov/2))/camera.zoom;
  camera.setViewOffset(camera.aspect,1,0,rise/height,camera.aspect,1);
  state.view='iso'; state.twoPoint=true; state.savedViewIndex=-1;
  syncViewControls(); controls.update();
}
const axisDirections = [
  ['X', new THREE.Vector3(1,0,0), '#a53129'],
  ['Y', new THREE.Vector3(0,1,0), '#216d41'],
  ['Z', new THREE.Vector3(0,0,1), '#205f9a']
];
const axisRotation = new THREE.Quaternion(), axisVector = new THREE.Vector3();
function drawAxes() {
  const ctx = $('axes').getContext('2d');
  ctx.setTransform(2,0,0,2,0,0); ctx.clearRect(0,0,72,72);
  axisRotation.copy(camera.quaternion).invert();
  ctx.font = 'bold 11px Segoe UI'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  for (const [label, direction, color] of axisDirections) {
    axisVector.copy(direction).applyQuaternion(axisRotation);
    const x = axisVector.x, y = -axisVector.y;
    ctx.beginPath(); ctx.moveTo(34,36); ctx.lineTo(34+22*x,36+22*y);
    ctx.lineWidth = 2; ctx.strokeStyle = color; ctx.stroke();
    ctx.lineWidth = 2.5; ctx.strokeStyle = '#e9edeb'; ctx.strokeText(label,34+29*x,36+29*y);
    ctx.fillStyle = color; ctx.fillText(label,34+29*x,36+29*y);
  }
}
function dimensions(v) { return `${format(v.x)} × ${format(v.y)} × ${format(v.z)}${state.unit ? ' ' + state.unit : t('modelUnits')}`; }
function format(n) { return n.toLocaleString(locale, { maximumFractionDigits: Math.abs(n) < 1 ? 3 : 2 }); }
function unitLabel(settings) {
  const u = settings?.modelUnitSystem;
  const values = { 1: 'μm', 2: 'mm', 3: 'cm', 4: 'm', 5: 'km', 8: 'in', 9: 'ft', 10: 'mi' };
  if (typeof u === 'number') return values[u] || '';
  if (u && typeof u.value === 'number') return values[u.value] || '';
  const s = String(u?.name || u || '');
  return Object.entries({ Millimeters: 'mm', Centimeters: 'cm', Kilometers: 'km', Meters: 'm', Inches: 'in', Feet: 'ft', Microns: 'μm' }).find(([key]) => s.includes(key))?.[1] || '';
}
const parents=new Map(), childLayers=new Set(), collapsed=new Set();
let activeLayer=null;
function refreshProperties() {
  const panel=$('propertiesPanel'), r=state.selected;
  panel.replaceChildren();
  const add = (name,value)=>{
    const row=document.createElement('div'),label=document.createElement('span'),text=document.createElement('span');
    label.textContent=t(name); text.textContent=value;
    row.append(label,text); panel.append(row);
  };
  const layer=r ? state.layers[r.layerIndex] : activeLayer;
  const info=$('currentLayer');
  const current=state.tab==='layers' && activeLayer ? activeLayer : layer;
  info.textContent=current?.name || '';
  info.title=info.textContent;
  if (current?.color) info.style.setProperty('--swatch','rgb('+[current.color.r,current.color.g,current.color.b].join(',')+')');
  else info.style.removeProperty('--swatch');
  if (r) {
    if (state.selection.size>1) {
      add('selectionSize',format(state.selection.size));
      const items=[...state.selection];
      const types=new Set(items.map(x=>x.type));
      const layers=new Set(items.map(x=>x.layerIndex));
      add('typeHeading',[...types].join(', '));
      add('layer',layers.size===1 ? layer?.name||'—' : format(layers.size));
    } else {
      const attrs=r.object.userData.attributes || {};
      const materials=materialList(r.originalMaterial).filter(Boolean);
      const names=[...new Set(materials.map(m=>m.name).filter(Boolean))];
      add('nameHeading',r.name);
      add('typeHeading',attrs.edgePreview ? r.type+' · '+t('edgesOnly') : r.type);
      add('layer',layer?.name || '—');
      if (r.color) add('colorHeading',[r.color.r,r.color.g,r.color.b].join(', '));
      if (names.length) add('materialName',names.join(', '));
      const maps=new Set(materials.flatMap(m=>Object.values(m).filter(v=>v?.isTexture)));
      if (maps.size) add('textureCount',maps.size);
      if (attrs.id) add('objectId',attrs.id);
      if (attrs.groupIds?.length) add('groupIds',attrs.groupIds.join(', '));
      for (let parent=r.object.parent;parent;parent=parent.parent) {
        const block=parent.userData.block;
        if (!block) continue;
        if (block.name) add('blockName',block.name);
        if (block.definitionId) add('definitionId',block.definitionId);
        if (block.instanceId) add('blockId',block.instanceId);
      }
    }
    const box=selectedBox();
    if (!box.isEmpty()) {
      const units=state.unit ? ' '+state.unit : '';
      const center=box.getCenter(new THREE.Vector3()).sub(normalizer.position).divideScalar(state.scale);
      add('previewBounds',dimensions(box.getSize(new THREE.Vector3()).divideScalar(state.scale)));
      add('center',center.toArray().map(format).join(' / ')+units);
      const zRange=[box.min.z,box.max.z].map(z=>format((z-normalizer.position.z)/state.scale));
      add('elevation',zRange.join(' – ')+units);
    }
  } else {
    const hint=document.createElement('p');
    hint.textContent=t('noSelection');panel.append(hint);
  }
  add('views',$('viewTitle').textContent);
  add('projectionLabel',t(state.twoPoint?'twoPoint':state.ortho?'parallel':'perspective'));
  add('displayMode',$('displayMode').selectedOptions[0].textContent);
  if (r) {
    const copy=document.createElement('button');
    copy.id='copyProperties'; copy.textContent=t('copyInfo');
    copy.onclick=async()=>{
      const text=Array.from(panel.querySelectorAll('div'),row=>row.firstChild.textContent+'\t'+row.lastChild.textContent).join('\n');
      try {
        try {await navigator.clipboard.writeText(text);}
        catch {
          const field=document.createElement('textarea');
          field.value=text; field.style.cssText='position:fixed;left:-9999px';
          document.body.append(field); field.select();
          try {if (!document.execCommand('copy')) throw new Error();}
          finally {field.remove();copy.focus({preventScroll:true});}
        }
        copy.textContent=t('copied');
      } catch {copy.textContent=t('copyFailed');}
      setTimeout(()=>copy.textContent=t('copyInfo'),1800);
    };
    panel.append(copy);
  }
}
function hasAncestor(layer,match) {
  let parent=parents.get(layer.parentLayerId);
  for (let d=0;parent && d<state.layers.length;d++,parent=parents.get(parent.parentLayerId))
    if (match(parent)) return true;
  return false;
}
const rowHeight = 21; // Matches .tree-row in viewer.css.
const treeScroll = $('tree').parentElement;
let treeItems = [], windowStart = -1, windowEnd = -1;
const layerCounts = new Map();
function renderTree() {
  $('countHeading').textContent = t(state.tab === 'layers' ? 'countHeading' : 'typeHeading');
  const query = $('search').value.trim().toLocaleLowerCase();
  const items = state.tab === 'layers' ? state.layers : state.records;
  const layers=state.tab==='layers';
  const onlyOn=$('onlyOn').getAttribute('aria-pressed')==='true';
  $('nameHeading').textContent=t(layers?'layer':'object');
  for (const key of ['expandTree','collapseTree']) {
    $(key).hidden=!layers;
    $(key).disabled=!state.layers.some(l=>childLayers.has(l.id)) || !!query;
  }
  $('treeSelected').textContent=t('layerSelected',layers?Number(Boolean(activeLayer)):state.selection.size);
  treeItems=items.filter(item=>{
    if (query && !item.name.toLocaleLowerCase().includes(query)) return false;
    if (onlyOn && !(layers ? layerVisible(item.index) : visibleInHierarchy(item.object))) return false;
    return !layers || !!query || !collapsed.size || !hasAncestor(item,p=>collapsed.has(p.id));
  });
  $('tree').style.height = treeItems.length ? (treeItems.length * rowHeight) + 'px' : '';
  $('treeNote').textContent = t(state.tab === 'layers' ? 'layerCount' : 'objectCount', format(treeItems.length));
  renderTreeWindow(true);
}
function renderTreeWindow(force = false) {
  const tree = $('tree');
  const first = Math.min(treeItems.length, Math.floor(treeScroll.scrollTop / rowHeight));
  const start = Math.max(0, first - 6);
  const end = Math.min(treeItems.length, first + Math.ceil(treeScroll.clientHeight / rowHeight) + 6);
  if (!force && start === windowStart && end === windowEnd) return;
  windowStart = start; windowEnd = end;
  const focused = tree.contains(document.activeElement) ? document.activeElement : null;
  const focusIndex = focused?.closest('[data-index]')?.dataset.index;
  const segment = document.createElement('div');
  segment.className = 'tree-window';
  segment.style.top = (start * rowHeight) + 'px';
  tree.replaceChildren(segment);
  for (let i = start; i < end; i++) {
    const item = treeItems[i];
    const row = document.createElement('div'); row.className = 'tree-row'; row.setAttribute('role', 'treeitem');
    row.dataset.index = i;
    row.setAttribute('aria-setsize', treeItems.length);
    row.setAttribute('aria-posinset', i + 1);
    const layers=state.tab==='layers';
    const on=layers?layerVisible(item.index):visibleInHierarchy(item.object);
    row.classList.toggle('off', !on);
    row.classList.toggle('selected', layers ? item===activeLayer : state.selection.has(item));
    const checkbox = document.createElement('input'); checkbox.type = 'checkbox'; checkbox.checked = item.on;
    checkbox.setAttribute('aria-label', t(layers?'showLayer':'showObject') + item.name);
    const lamp=document.createElement('label');
    lamp.className='lamp'; lamp.append(checkbox, icon('showAll'));
    lamp.title=item.on&&!on && !state.isolated?t('disabledLayer'):t('onHeading');
    const lock=document.createElement('button');
    lock.className='lock'; lock.title=t('lock'); lock.setAttribute('aria-label',lock.title+' '+item.name);
    const inherited=layers ? hasAncestor(item,l=>l.locked) : isLocked({layerIndex:item.layerIndex});
    lock.disabled=inherited;
    lock.append(icon(inherited||item.locked?'locked':'unlocked'));
    lock.setAttribute('aria-pressed',!!item.locked || inherited);
    lock.onclick=()=>{
      item.locked=!item.locked;
      selection.prune(); renderTree();
    };
    checkbox.addEventListener('change', () => { item.on = checkbox.checked; updateVisibility(); });
    const swatch = document.createElement('span'); swatch.className = 'swatch';
    const color = item.color;
    swatch.style.background = state.mode === 'color' && state.tab === 'objects' && item.autoColor
      ? '#' + item.autoColor.getHexString()
      : color ? `rgb(${color.r},${color.g},${color.b})` : '#8e9bad';
    const name = document.createElement('button'); name.className = 'tree-name'; name.textContent = item.name;
    name.title = item.name;
    name.addEventListener('click', event => {
      if (state.tab === 'objects') {
        if (!isLocked(item)) selectRecord(item,event);
        else workspace.log(t('lock'));
      }
      else {
        activeLayer=item;
        refreshProperties(); renderTree();
      }
    });
    const cell=document.createElement('div');cell.className='name-cell';
    if (state.tab === 'layers') {
      let depth = 0, parent = item.parentLayerId, seen = new Set();
      while (parent && depth < 8 && !seen.has(parent)) { seen.add(parent); const p = parents.get(parent); if (!p) break; depth++; parent = p.parentLayerId; }
      cell.style.paddingLeft=(depth*10)+'px';
      if (childLayers.has(item.id) && !$('search').value.trim()) {
        const twist=document.createElement('button');
        twist.textContent=collapsed.has(item.id)?'▸':'▾';twist.className='twist';
        twist.setAttribute('aria-expanded',!collapsed.has(item.id));
        twist.setAttribute('aria-label',item.name);
        twist.onclick=()=>{
          if (collapsed.has(item.id)) collapsed.delete(item.id); else collapsed.add(item.id);
          renderTree();
        };
        cell.append(twist);
      }
    }
    const count = document.createElement('span'); count.className = 'tree-count';
    count.textContent = state.tab === 'layers' ? String(layerCounts.get(item.index) || 0) : item.type;
    cell.append(name);
    row.append(cell, lamp, lock, swatch, count); segment.append(row);
    if (String(i) === focusIndex) (focused.tagName === 'INPUT' ? checkbox : name).focus({ preventScroll: true });
  }
  if (!treeItems.length) { const empty = document.createElement('p'); empty.className = 'tree-empty'; empty.textContent = state.loaded ? t('noMatches') : t('treeWaiting'); tree.append(empty); }

}
function clearModel() {
  cancelTools();
  state.four=false; state.activeViewport='iso'; state.twoPoint=false;
  four?.reset();
  viewHistory.reset();
  $('metadata').textContent = t('waiting'); $('enterImmersive').disabled = true; $('openSnippet').disabled = true;
  if (document.body.classList.contains('immersive')) requestImmersive(false);
  state.isolated=false;
  sections?.reset(); measure?.clear(); selection?.clear(); selectionChanged();
  depthRange=null; pickIndex=null; batches?.dispose(); batches=null;
  state.mode=modeFor('iso'); state.triangles=state.batched=0;
  activeMaterials='';materialCache.clear();layerTools?.reset();disposePasses();
  clearTimeout(settleTimer);moving=false;
  const geometries = new Set(), materials = new Set(temporaryMaterials), textures = new Set();
  if (model) model.traverse(o => {
    if (o.geometry) geometries.add(o.geometry);
    if (o.material) materialList(o.material).forEach(m => materials.add(m));
  });
  state.records.forEach(r => materialList(r.originalMaterial).forEach(m => materials.add(m)));
  for (const m of materials) { for (const v of Object.values(m || {})) if (v?.isTexture) textures.add(v); m?.dispose(); }
  textures.forEach(t => t.dispose()); geometries.forEach(g => g.dispose()); temporaryMaterials.clear();
  if (model) normalizer.remove(model);
  model = null; state.records = []; state.layers = []; state.selected = null; state.loaded = false;
  parents.clear(); collapsed.clear(); childLayers.clear(); activeLayer=null;
  $('savedViews').replaceChildren();
  $('coords').textContent=''; $('units').textContent='';
  $('search').value='';
  $('onlyOn').setAttribute('aria-pressed','false');
  refreshProperties();
  layerCounts.clear(); treeScroll.scrollTop = 0; renderTree(); warn([]);
  normalizer.position.set(0, 0, 0); normalizer.scale.setScalar(1);
  loader?.dispose(); if (loader?.workerSourceURL) URL.revokeObjectURL(loader.workerSourceURL); loader = null;
}

async function decodeRhino(data, sequence) {
  loader = new Rhino3dmLoader(new THREE.LoadingManager()).setLibraryPath('./rhino/').setWorkerLimit(1).setSubdivisionLevel(2);
  // The preview is offline: external texture references must not cause requests.
  loader.manager.setURLModifier(url => {
    const u = new URL(url, location.href);
    return ['data:', 'blob:'].includes(u.protocol) || u.origin === location.origin ? url : 'data:,';
  });
  const activeLoader = loader;
  activeLoader.manager.onLoad=()=>{if (sequence===loadSequence&&!state.disposed) sceneChanged();};
  const object = await new Promise((resolve, reject) => activeLoader.parse(data, resolve, reject));
  if (sequence !== loadSequence || state.disposed) { activeLoader.dispose(); return; }
  return object;
}

async function loadModel(message) {
  const sequence = ++loadSequence;
  loadAbort?.abort(); loadAbort = new AbortController();
  clearTimeout(loadTimer); clearModel();
  lastLoad = message; state.filename = message.filename || t('fallbackName'); state.bytes = message.bytes || 0;
  state.loading = true; $('loading').hidden = false; $('error').hidden = true; $('warnings').hidden = true;
  document.title = state.filename;
  $('status').textContent = t('reading');
  setProgress(t('readFile'), t('localOnly'));
  loadTimer = setTimeout(() => {
    if (sequence === loadSequence && state.loading) setProgress(t('stillLoading'), t('largeModels'));
  }, 25000);
  let loadingStage = 'model';
  try {
    let data;
    if (message.transport === 'host-chunks') {
      data = await readHostModel(message, {
        signal: loadAbort.signal,
        progress: (received, total) => setProgress(t('readHost'), t('transferProgress', format(received / 1048576), format(total / 1048576)), received / total)
      });
    } else {
      // Browser-only development/tests. Installed QuickLook uses host-chunks exclusively.
      const response = await fetch(message.url, { signal: loadAbort.signal, cache: 'no-store' });
      if (!response.ok) throw new Error(t('readFailed', response.status));
      data = demo?.nativeModel ? await demo.readModel(response) : await response.arrayBuffer();
    }
    if (sequence !== loadSequence) return;
    const signature = new TextDecoder().decode(new Uint8Array(data, 0, Math.min(32, data.byteLength)));
    const glb=demo && !demo.nativeModel;
    if (!glb && !signature.startsWith('3D Geometry File Format')) throw new Error(t('badHeader'));
    const archiveVersion = Number(signature.slice(24).trim());
    const activeId = glb ? null : activeViewId(data, archiveVersion);
    const version = archiveVersion >= 50 ? String(archiveVersion / 10) : String(archiveVersion || '');
    state.bytes = data.byteLength;
    setProgress(t('parseMeshes'), t('parseProgress', format(data.byteLength / 1048576)));
    loadingStage = 'decoder';
    const object = glb ? await demo.decode(data) : await decodeRhino(data, sequence);
    if (sequence !== loadSequence || state.disposed) return;
    model = object; normalizer.add(model);
    state.unit = unitLabel(model.userData.settings);
    state.layers = (model.userData.layers || []).map((l, index) => ({ ...l, index, name: l.name || t('layerName', index + 1), on: l.visible !== false, initial: l.visible !== false }));
    for (const layer of state.layers) {
      if (layer.id) parents.set(layer.id,layer);
      if (layer.parentLayerId) childLayers.add(layer.parentLayerId);
    }
    $('units').textContent=state.unit || t('modelUnits');
    const objects=[];
    model.traverse(o=>{if(o.geometry || o.isLight) objects.push(o);});
    let lastYield=performance.now();
    for (let index=0;index<objects.length;index++) {
      if (index%256===0 && performance.now()-lastYield>10) {
        setProgress(t('fullScene'),t('renderedCount',format(index)),index/objects.length);
        await new Promise(resolve=>setTimeout(resolve,0));
        if (sequence!==loadSequence || state.disposed) return;
        lastYield=performance.now();
      }
      const o=objects[index];
      if (o.isLight) { o.visible = false; continue; }
      if (!o.geometry || !(o.isMesh || o.isLine || o.isPoints || o.isSprite)) continue;
      const a = o.userData.attributes || {};
      const mode = a.mode?.value ?? a.mode;
      const initial = a.visible !== false && mode !== 1 && mode !== 'ObjectMode_Hidden';
      const type = o.userData.objectType || (o.isMesh ? 'Mesh' : o.isLine ? 'Curve' : 'Point');
      const record = { object: o, name: o.name || `${type} ${state.records.length + 1}`, type, layerIndex: a.layerIndex ?? 0,
        initial, on: initial, color: a.drawColor, originalMaterial: o.material, modes: {} };
      o.castShadow = o.isMesh && a.castsShadows !== false; o.receiveShadow = false;
      state.records.push(record);
      layerCounts.set(record.layerIndex, (layerCounts.get(record.layerIndex) || 0) + 1);
    }
    if (glb) demo.prepareColors(state.records);
    else {
      prepareRhinoColors(state.records);
      assignObjectColors(state.records);
    }
    const diagnostics = model.userData.warnings || [];
    const warnings = diagnostics.some(w => w?.type === 'missing mesh') ? [t('meshWarning')] : [];
    const outlines=state.records.filter(r=>r.object.userData.attributes?.edgePreview).length;
    if (outlines) warnings.unshift(t('edgePreview',format(outlines)));
    if (!state.records.length) {
      warn(warnings, diagnostics);
      throw new Error(t(warnings.length?'noMesh':'noGeometry'));
    }
    model.updateWorldMatrix(true, true); updateVisibility();
    let box = bounds();
    if (box.isEmpty()) { box = bounds(false); warnings.push(t('allHidden')); }
    const rawSize = box.getSize(new THREE.Vector3()), center = box.getCenter(new THREE.Vector3());
    state.scale = 8 / Math.max(rawSize.x, rawSize.y, rawSize.z, .000001);
    normalizer.scale.setScalar(state.scale); normalizer.position.copy(center).multiplyScalar(-state.scale);
    model.updateWorldMatrix(true, true);
    const normalizedBox = bounds(false); ground.position.z = normalizedBox.min.z - .015;
    let triangles = 0;
    state.records.forEach(r => { if (r.object.isMesh) triangles += (r.object.geometry.index?.count || r.object.geometry.attributes.position?.count || 0) / 3; });
    if (triangles > 1500000) warnings.push(t('denseMesh'));
    const formatLabel = glb ? 'GLB' : '3DM '+version;
    $('metadata').replaceChildren();
    for (const text of [t('summary', format(state.records.length), format(state.layers.length)), t('triangles', format(Math.round(triangles))), null, `${format(state.bytes / 1048576)} MiB · ${formatLabel}`]) {
      const row = document.createElement('div');
      if (text === null) row.id = 'liveBounds';
      else row.textContent = text;
      $('metadata').append(row);
    }
    refreshVisibleBounds(); $('enterImmersive').disabled = false; $('openSnippet').disabled = !demo && !window.chrome?.webview;
    depthRange=createDepthRange(state.records);
    pickIndex=buildPickIndex(state.records);
    batches=createBatches(scene,state.records);
    state.loaded = true; state.loading = false;
    state.triangles=triangles; applyMode(state.mode,false,false); sections.update();
    if (loadSavedViews(activeId)) {
      if (glb) restoreView(model.userData.views.length);
      else if (demo?.startView) {
        const start=savedViews.findIndex(v=>v.name===demo.startView);
        if (start>=0) {
          restoreView(start);
          // Keep the saved direction and fit the entire site in the demo pane.
          fitAll();
        }
      }
    } else {
      chooseView('iso');
      if (bounds().isEmpty()) fitBox(bounds(false), 'iso');
    }
    $('loading').hidden = true;
    $('status').textContent = t('status', format(state.records.length), format(Math.round(triangles)));
    workspace.log(state.filename+'  ·  '+formatLabel+'  ·  '+format(state.bytes / 1048576)+' MiB');
    refreshProperties(); viewHistory.reset();
    warn(warnings, diagnostics); renderTree(); post({ type: 'modelLoaded', count: state.records.length });
    checkUpdates?.();
  } catch (error) {
    if (sequence === loadSequence && error.name !== 'AbortError') {
      if (/failed to fetch/i.test(errorMessage(error))) {
        showError(loadingStage === 'decoder'
          ? t('decoderFailed')
          : t('transferFailed'));
      } else showError(error);
    }
  } finally {
    if (sequence === loadSequence) clearTimeout(loadTimer);
  }
}

function wireEvents() {
  wireSnippetExport(renderer,viewport,state,()=>renderScene(camera,state.activeViewport,controls.target,true));
  const weight = $('penWeight');
  try {
    const last = Number(localStorage.getItem('Rhino3DQL.penWeight'));
    if (last >= Number(weight.min) && last <= Number(weight.max)) weight.value = last;
  } catch {}
  function updatePen() {
    state.penWeight = weight.valueAsNumber;
    $('penValue').value = state.penWeight.toFixed(2) + ' px';
    display.syncPanel();
    sceneChanged();
  }
  updatePen();
  weight.oninput = updatePen;
  weight.onchange = () => { try { localStorage.setItem('Rhino3DQL.penWeight', weight.value); } catch {} };
  function updateSun(reset = false) {
    const azimuth = $('azimuth'), altitude = $('altitude');
    if (reset) {
      sunLight.position.copy(defaultSun);
      azimuth.value = Math.round((THREE.MathUtils.radToDeg(Math.atan2(defaultSun.x,defaultSun.y)) + 360) % 360);
      altitude.value = Math.round(THREE.MathUtils.radToDeg(Math.asin(defaultSun.z / defaultSun.length())));
    } else {
      const a = THREE.MathUtils.degToRad(azimuth.valueAsNumber), h = THREE.MathUtils.degToRad(altitude.valueAsNumber);
      sunLight.position.set(Math.sin(a)*Math.cos(h), Math.cos(a)*Math.cos(h), Math.sin(h)).multiplyScalar(defaultSun.length());
    }
    $('azimuthValue').value = azimuth.value + '°';
    $('altitudeValue').value = altitude.value + '°';
    drawSun(); sceneChanged();
  }
  $('azimuth').oninput = $('altitude').oninput = () => updateSun();
  const dial=$('sunDial');
  function turnSun(e) {
    const r=dial.getBoundingClientRect(), x=e.clientX-r.x-r.width/2,y=e.clientY-r.y-r.height/2;
    if (Math.hypot(x,y)<3) return;
    $('azimuth').value=(Math.atan2(x,-y)*180/Math.PI+360)%360;
    updateSun();
  }
  dial.onpointerdown=e=>{dial.setPointerCapture(e.pointerId);turnSun(e);};
  dial.onpointermove=e=>{if (dial.hasPointerCapture(e.pointerId)) turnSun(e);};
  $('resetSun').onclick = () => updateSun(true);
  updateSun(true);
  $('displayMode').onchange = event => applyMode(event.target.value);
  function changeView(action) {
    cancelTools();
    viewHistory.run(action);
  }
  const preset=view=>changeView(()=>chooseView(view));
  for (const b of document.querySelectorAll('[data-view]')) b.onclick = () => {
    const slot=b.dataset.view;
    if (four.hasLayout() && b.closest('.view-tabs')) activate(slot,'tab');
    else preset(slot);
  };
  const menu = $('viewMenu');
  const summary=menu.querySelector('summary');
  summary.title=t('viewTitleTip');
  summary.oncontextmenu=e=>{e.preventDefault();menu.open=true;};
  summary.onclick=e=>{
    // Activating a background title moves the active summary under the
    // pointer, so the browser may deliver two clicks on different elements.
    const prior=lastTitleClick;
    lastTitleClick=null;
    if (prior && e.detail===1 && state.four && performance.now()-prior.time<450 &&
        Math.hypot(prior.x-e.clientX,prior.y-e.clientY)<4) {
      e.preventDefault(); layout(false);
    }
  };
  // Chromium can retarget a double-click to the details element when
  // the first click opens the menu between pointer-down and pointer-up.
  menu.ondblclick=e=>{
    if (e.target!==menu && !summary.contains(e.target)) return;
    e.preventDefault(); menu.open=false;
    lastTitleClick=null;
    layout(!state.four);
  };
  $('fourView').onclick=()=>layout(true);
  $('singleView').onclick=()=>layout(false);

  for (const b of menu.querySelectorAll('[data-projection]'))
    b.onclick=()=>changeView(()=>projection(b.dataset.projection));
  let dock = 'layers';
  function showDock(tab) {
    dock = tab;
    $('dockTitle').textContent=$(tab+'Tab').title;
    $('propertiesPanel').hidden=tab!=='properties';
    if (tab==='properties') refreshProperties();
    if (tab==='sun') drawSun();
    const tree = tab === 'layers' || tab === 'objects';
    $('treePanel').hidden = !tree;
    $('viewsPanel').hidden = tab !== 'views';
    $('displayPanel').hidden=tab!=='displaySettings';
    $('sunPanel').hidden = tab !== 'sun';
    for (const button of document.querySelectorAll('[data-panel]')) {
      const active = button.dataset.panel === tab;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', active);
    }
    if (tree && tab !== state.tab) {
      state.tab = tab; treeScroll.scrollTop = 0; renderTree(); refreshProperties();
    }
  }
  document.querySelectorAll('[data-panel]').forEach(b => b.onclick = () => showDock(b.dataset.panel));
  function dismissViews() {
    showDock(state.tab);
    if (narrow.matches) setPanel(false);
  }
  document.addEventListener('pointerdown', e => {
    if (!menu.contains(e.target)) menu.open = false;
    if (dock === 'views' && !$('sidebar').contains(e.target) && !$('toggleSidebar').contains(e.target)) dismissViews();
  });
  syncViewControls();
  $('resetVisibility').onclick = resetVisibility; $('showAll').onclick = showAll;
  $('allOn').onclick=showAll;
  $('onlyOn').onclick=()=>{
    const btn=$('onlyOn');
    btn.setAttribute('aria-pressed',btn.getAttribute('aria-pressed')!=='true');
    treeScroll.scrollTop=0;renderTree();
  };
  $('collapseTree').onclick=()=>{ for(const id of childLayers) collapsed.add(id); renderTree(); };
  $('expandTree').onclick=()=>{ collapsed.clear(); renderTree(); };
  $('unlockAll').onclick=()=>{
    for(const layer of state.layers) layer.locked=false;
    for(const record of state.records) record.locked=false;
    renderTree();
  };
  $('sectionToggle').onclick = toggleSection;
  $('search').oninput = () => { treeScroll.scrollTop = 0; renderTree(); };
  treeScroll.addEventListener('scroll', () => renderTreeWindow(), { passive: true });
  treeObserver = new ResizeObserver(() => renderTreeWindow()); treeObserver.observe(treeScroll);
  $('tree').addEventListener('keydown', e => {
    const row = e.target.closest('[data-index]');
    if (!row) return;
    const index = Number(row.dataset.index);
    const next = {ArrowUp: index - 1, ArrowDown: index + 1, Home: 0, End: treeItems.length - 1}[e.key];
    if (next === undefined || next < 0 || next >= treeItems.length) return;
    e.preventDefault();
    treeScroll.scrollTop = Math.max(0, next * rowHeight - treeScroll.clientHeight / 2);
    renderTreeWindow();
    $('tree').querySelector('[data-index="' + next + '"] ' + (e.target.tagName === 'INPUT' ? 'input' : 'button'))?.focus({preventScroll:true});
  });
  $('enterImmersive').onclick = () => requestImmersive(true);
  $('exitImmersive').onclick = () => requestImmersive(false);
  document.addEventListener('fullscreenchange', () => setImmersive(Boolean(document.fullscreenElement)));
  function setPanel(open) {
    document.body.classList.toggle('sidebar-hidden', !open);
    $('toggleSidebar').setAttribute('aria-expanded', open); resize();
  }
  const narrow = matchMedia('(max-width:620px)');
  setPanel(!narrow.matches);
  narrow.addEventListener('change', () => setPanel(!narrow.matches));
  $('toggleSidebar').onclick = () => setPanel(document.body.classList.contains('sidebar-hidden'));
  function setLight(light) {
    document.body.classList.toggle('light', light); drawSun();
    $('theme').lastElementChild.textContent = light ? t('dark') : t('light');
  }
  let theme;
  try { theme = localStorage.getItem('Rhino3DQL.theme'); } catch {}
  const preferredLight = matchMedia('(prefers-color-scheme: light)');
  setLight(theme ? theme === 'light' : preferredLight.matches);
  preferredLight.addEventListener('change', () => { if (!theme) setLight(preferredLight.matches); });
  $('theme').onclick = () => {
    const light = !document.body.classList.contains('light');
    theme = light ? 'light' : 'dark'; setLight(light);
    try { localStorage.setItem('Rhino3DQL.theme', theme); } catch {}
  };
  $('grid').onclick = () => { state.grid = !state.grid; grid.visible = state.grid; $('grid').classList.toggle('active', state.grid); workspace.sync(); sceneChanged(); };
  $('isolate').onclick = () => { if (state.selected) { state.isolated = !state.isolated; $('isolate').classList.toggle('active', state.isolated); updateVisibility(); workspace.sync(); } };
  function panel(tab) { setPanel(true); showDock(tab); }
  function setTool(tool) {
    cancelTools();
    if (tool==='orbit' && !['iso','saved'].includes(state.view)) preset('iso');
    state.tool=tool; updateMouse(); workspace.sync();
  }
  function zoom(factor) {
    if (camera.isOrthographicCamera) {
      camera.zoom=THREE.MathUtils.clamp(camera.zoom*factor,.01,2000);
    } else {
      const delta=camera.position.clone().sub(controls.target);
      camera.position.copy(controls.target).add(delta.divideScalar(factor));
    }
    camera.updateProjectionMatrix(); controls.update(); invalidate();
  }
  function startZoom(tool) {
    if (!state.loaded) return;
    cancelTools();
    previousTool=state.tool;
    state.tool=tool;
    updateMouse(); workspace.sync();
    zoomTools.start(tool);
  }
  function startMeasure(tool) {
    if (!state.loaded) return;
    cancelTools();
    previousTool=state.tool;
    state.tool=tool;
    updateMouse(); workspace.sync(); measure.start(tool); invalidate();
  }
  function historyStep(redo) {
    cancelTools();
    viewHistory.step(redo);
  }
  function fit() { changeView(()=>fitAll()); }
  workspace=createWorkspace({state,chooseView:preset,applyMode,panel,setTool,zoom:f=>changeView(()=>zoom(f)),fit,layout,
    zoomWindow:()=>startZoom('zoomWindow'),zoomTarget:()=>startZoom('zoomTarget'),
    undoView:()=>historyStep(false),redoView:()=>historyStep(true),twoPoint:()=>changeView(twoPoint),
    zoomSelected:()=>changeView(()=>fitBox(selectedBox())),
    extra:{
      distance:()=>startMeasure('distance'),angle:()=>startMeasure('angle'),
      dimensions:()=>startMeasure('dimensions'),clearMeasure:()=>measure.clear(),
      similar:()=>selection.similar(),byType:()=>selection.byType(),byLayer:()=>selection.byLayer(),
      selectAll:()=>selection.all(),invert:()=>selection.invert(),
      syncModes:()=>applyMode(state.mode,true)
    },
    clear:()=>selectRecord(null), projection:()=>changeView(toggleProjection),
    hide:()=>{for (const item of state.selection) item.on=false;selectRecord(null);updateVisibility();}
  });
  layerTools=wireLayerTools({state,updateVisibility,prune:()=>selection.prune()});
  $('closeDock').onclick=()=>setPanel(false);
  try {state.classic=localStorage.getItem('Rhino3DQL.mouse')==='classic';} catch {}
  $('mouseStyle').onclick=()=>{
    state.classic=!state.classic; updateMouse();
    try {localStorage.setItem('Rhino3DQL.mouse',state.classic?'classic':'rhino');} catch {}
    workspace.log(state.classic?t('navigation'):t('mouseTip'));
  };
  showDock('layers'); updateMouse();
  $('closeWarnings').onclick = () => $('warnings').hidden = true;
  $('retry').onclick = () => { if (lastLoad) loadModel(lastLoad); };
  document.addEventListener('keydown', e => {
    if ($('snippetDialog').open) return;
    if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 's') {
      e.preventDefault(); $('openSnippet').click(); return;
    }
    if (document.body.classList.contains('immersive')) {
      if (e.key === 'Escape') { e.preventDefault(); requestImmersive(false); }
      return;
    }
    if (e.key==='Escape' && (selection.escape()||measure.active||zoomTools.active)) { e.preventDefault();cancelTools();return; }
    if (e.key==='Escape' && state.tool!=='pointer' && !e.target.closest?.('input,select')) { setTool('pointer'); e.preventDefault();return; }
    if (menu.open && e.key === 'Escape') { menu.open = false; menu.querySelector('summary').focus(); e.preventDefault(); return; }
    if (dock === 'views' && e.key === 'Escape') {
      dismissViews(); $(narrow.matches ? 'toggleSidebar' : state.tab + 'Tab').focus();
      e.preventDefault(); return;
    }
    if (e.key === ' ' && e.target.closest?.('button,summary')) return;
    const editing = e.target.closest?.('input,textarea,select,[contenteditable=true]');
    if (editing) { if (e.key === 'Escape') { e.target.blur(); e.preventDefault(); } return; }
    if (e.ctrlKey && e.key.toLowerCase()==='a') { e.preventDefault(); selection.all(); return; }
    if (e.ctrlKey || e.altKey || e.metaKey || e.repeat) return;
    switch (e.key.toLowerCase()) {
      case ' ': case 'escape': e.preventDefault(); post({ type: 'close' }); break;
      case 'f11': e.preventDefault(); post({ type: 'fullscreen' }); break;
      case 'home': case 'end':
        if (!e.target.closest?.('#tree')) { e.preventDefault(); historyStep(e.key==='End'); }
        break;
      case 'f': fit(); break;
      case 'f3': e.preventDefault();panel('properties');break;
      case 'f7': e.preventDefault();$('grid').click();break;
      case '/': e.preventDefault();$('commandInput').focus();break;
      case 's': toggleSection(); break;
      case 'o': changeView(toggleProjection); break;
      case 't': $('toggleSidebar').click(); break;
      case 'w': applyMode(state.mode === 'wire' ? 'original' : 'wire'); break;
      case 'c': applyMode(state.mode === 'color' ? 'original' : 'color'); break;
      case 'i': $('isolate').click(); break;
      case '1': case '2': case '3': case '4': preset(['iso','front','right','top'][Number(e.key) - 1]); break;
    }
  });
  window.addEventListener('beforeunload', dispose);
}
function dispose() {
  if (state.disposed) return;
  state.disposed = true; loadSequence++; loadAbort?.abort(); clearTimeout(loadTimer);
  clearModel(); measure?.dispose(); selection?.dispose(); sections?.dispose(); zoomTools?.dispose(); four?.dispose(); conceptPass?.dispose(); penPass?.dispose(); treeObserver?.disconnect(); controls?.dispose(); resizeObserver?.disconnect();
  clearTimeout(restoreTimer); environment?.dispose(); sunLight?.shadow?.dispose(); ground?.geometry.dispose(); ground?.material.dispose();
  grid?.geometry.dispose(); grid?.material.dispose(); renderer?.dispose();
}

try {
  initializeLanguagePicker();
  initRenderer(); wireEvents(); renderTree();
  checkUpdates=wirePluginUpdates(demo?null:window.chrome?.webview);
  if (demo) {
    $('enterImmersive').hidden = !document.fullscreenEnabled;
    loadModel(demo.message);
  } else if (window.chrome?.webview) {
    window.chrome.webview.addEventListener('message', e => {
      if (e.data?.type === 'load') loadModel(e.data);
      else if (e.data?.type === 'immersiveChanged') setImmersive(e.data.active);
      else acceptHostTransfer(e.data);
    });
    post({ type: 'ready' });
  } else {
    // Local development/test route. Production QuickLook never navigates to file URLs.
    const testModel = new URLSearchParams(location.search).get('model');
    if (testModel) loadModel({ url: testModel, filename: decodeURIComponent(testModel.split('/').pop()), bytes: 0 });
    else setProgress(t('waitForHost'), t('openInExplorer'));
  }
  window.__rhinoViewer = { state, loadModel, dispose, fitAll, get scene() { return scene; }, get camera() { return camera; } };
} catch (error) {
  showError(t('graphicsError', error.message));
}
