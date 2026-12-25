/*! Rhino3DQL | GPL-3.0-or-later | Third-party notices: ./media/Threejs-MIT.txt and ./media/meshoptimizer-LICENSE.txt */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { displayMaterial } from '../Assets/display-materials.js';
import { PenPass } from '../Assets/pen-pass.js';

const byId = id => document.getElementById(id);

// Saved cameras, expressed in the same Z-up coordinates as the display meshes.
const village = { target: [.087, -1.096, -.832], offset: [32, -68, 35], width: 2.9, height: 1.64 };
const aerial = { target: [.017, .139, -.241], offset: [25, -231, 140], width: 8.6, height: 6.5 };

export async function startDemo() {
  const frame = byId('village-frame');
  const stage = byId('village-stage');
  const mode = byId('demo-mode');
  const weight = byId('demo-weight');
  const stroke = weight.querySelector('input');
  const canvas = document.createElement('canvas');
  canvas.tabIndex = 0;
  canvas.setAttribute('aria-label', 'Japanese Village, interactive 3D view');
  canvas.setAttribute('aria-describedby', 'demo-help');
  const context = canvas.getContext('webgl2', { antialias: true, alpha: true });
  if (!context) throw new DOMException('WebGL 2 unavailable', 'WebGLUnavailable');

  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const model = await loader.loadAsync(new URL('./media/village.glb', import.meta.url).href, event => {
    if (event.lengthComputable && event.total) {
      byId('demo-status').textContent = 'Japanese Village · ' + Math.round(100 * event.loaded / event.total) + '%';
    }
  });
  const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;
  const scene = new THREE.Scene();
  const room = new RoomEnvironment();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(room, .04).texture;
  pmrem.dispose();
  room.dispose();
  const sun = new THREE.DirectionalLight(0xffffff, 1.6);
  sun.position.set(-8, -10, 16);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10, near: .1, far: 80 });
  sun.shadow.normalBias = .025;
  sun.shadow.bias = -.0002;
  const fill = new THREE.DirectionalLight(0xffffff, .33);
  fill.position.set(10, 6, 8);
  scene.add(model.scene, sun, fill, new THREE.HemisphereLight(0xffffff, 0xafb4ba, .66));

  const records = [];
  model.scene.traverse(object => {
    if (!object.isMesh) return;
    const rgb = object.userData.display;
    records.push({
      object, original: object.material,
      color: rgb && { r: rgb[0], g: rgb[1], b: rgb[2] },
      autoColor: new THREE.Color(object.userData.auto)
    });
  });

  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, .02, 50);
  camera.up.set(0, 0, 1);
  const controls = new OrbitControls(camera, canvas);
  controls.minZoom = .2;
  controls.maxZoom = 60;
  controls.zoomToCursor = true;
  controls.enableDamping = false;
  let preset = village;
  let pen;
  let queued = false;

  function draw() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      if (mode.value === 'pen') {
        pen ??= new PenPass();
        pen.render(renderer, scene, camera, stroke.valueAsNumber);
      } else {
        renderer.render(scene, camera);
      }
    });
  }

  function resize() {
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    if (!width || !height) return;
    const aspect = width / height;
    const half = Math.max(preset.height, preset.width / aspect) / 2;
    camera.top = half;
    camera.bottom = -half;
    camera.right = half * aspect;
    camera.left = -camera.right;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2, Math.sqrt(2600000 / (width * height))));
    renderer.setSize(width, height, false);
    draw();
  }

  function restore(view) {
    preset = view;
    byId('home-view').setAttribute('aria-pressed', String(view === village));
    byId('aerial-view').setAttribute('aria-pressed', String(view === aerial));
    controls.target.fromArray(view.target);
    camera.position.fromArray(view.offset).setLength(14).add(controls.target);
    camera.zoom = 1;
    controls.update();
    resize();
  }

  function zoom(factor) {
    camera.zoom = THREE.MathUtils.clamp(camera.zoom * factor, controls.minZoom, controls.maxZoom);
    camera.updateProjectionMatrix();
    draw();
  }

  function changeMode() {
    const rendered = mode.value === 'original';
    const shadows = rendered || mode.value === 'arctic';
    renderer.toneMapping = rendered ? THREE.LinearToneMapping : THREE.NeutralToneMapping;
    renderer.toneMappingExposure = rendered ? 1.45 : 1;
    scene.environmentIntensity = rendered ? .48 : .28;
    sun.castShadow = shadows;
    renderer.shadowMap.needsUpdate = shadows;
    for (const record of records) {
      const { object, original } = record;
      if (object.material !== original) object.material.dispose();
      object.material = rendered ? original : displayMaterial(record, original, mode.value);
      object.castShadow = object.receiveShadow = shadows;
    }
    weight.hidden = mode.value !== 'pen';
    draw();
  }

  // Page scrolling stays available until the visitor interacts with the viewport.
  canvas.addEventListener('wheel', event => {
    if (!frame.contains(document.activeElement) && !document.fullscreenElement) event.stopImmediatePropagation();
  }, {capture:true, passive:true});
  canvas.addEventListener('pointerdown', () => canvas.focus({preventScroll:true}));
  canvas.addEventListener('keydown', event => {
    switch (event.key) {
      case '+': case '=': zoom(1.25); break;
      case '-': zoom(.8); break;
      case 'Home': restore(village); break;
      case 'ArrowLeft': controls.rotateLeft(.12); break;
      case 'ArrowRight': controls.rotateLeft(-.12); break;
      case 'ArrowUp': controls.rotateUp(.12); break;
      case 'ArrowDown': controls.rotateUp(-.12); break;
      default: return;
    }
    event.preventDefault();
    controls.update();
  });
  controls.addEventListener('change', draw);
  canvas.addEventListener('webglcontextrestored', changeMode);
  mode.addEventListener('change', changeMode);
  stroke.addEventListener('input', () => {
    weight.querySelector('output').value = stroke.valueAsNumber.toFixed(2) + ' px';
    draw();
  });
  byId('home-view').onclick = () => restore(village);
  byId('aerial-view').onclick = () => restore(aerial);
  byId('reset-view').onclick = () => restore(preset);
  byId('zoom-in').onclick = () => zoom(1.25);
  byId('zoom-out').onclick = () => zoom(.8);

  const expand = byId('expand-view');
  expand.hidden = !document.fullscreenEnabled;
  expand.onclick = async () => {
    if (document.fullscreenElement === frame) await document.exitFullscreen();
    else await frame.requestFullscreen();
  };
  document.addEventListener('fullscreenchange', () => {
    const active = document.fullscreenElement === frame;
    expand.setAttribute('aria-pressed', String(active));
    expand.title = active ? 'Exit full screen' : 'Full screen';
    expand.setAttribute('aria-label', expand.title);
  });

  stage.replaceChildren(canvas);
  for (const tools of frame.querySelectorAll('.demo-tools, .zoom-tools')) tools.hidden = false;
  if (location.hash === '#demo' && document.activeElement.closest('a[href="#demo"]') ||
      document.activeElement === document.body && frame.matches(':hover')) {
    canvas.focus({ preventScroll: true });
  }
  changeMode();
  restore(village);
  new ResizeObserver(resize).observe(stage);
}
