// SPDX-License-Identifier: GPL-3.0-or-later
import * as THREE from 'three';
import { locale, t } from './language.js';

const slots = {top:'1 / 1', iso:'1 / 2', front:'2 / 1', right:'2 / 2'};
const axes = [['X',1,0,0,'#a53129'],['Y',0,1,0,'#216d41'],['Z',0,0,1,'#205f9a']];

function drawAxes(ctx, camera, dpr) {
  const rotation = camera.quaternion.clone().invert();
  ctx.save();
  ctx.scale(dpr,dpr);
  ctx.translate(27,ctx.canvas.height/dpr-27);
  ctx.font='bold 10px Segoe UI';
  ctx.textAlign='center';
  ctx.textBaseline='middle';
  for (const [name,x,y,z,color] of axes) {
    const v = new THREE.Vector3(x,y,z).applyQuaternion(rotation);
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(v.x*16,-v.y*16); ctx.stroke();
    ctx.strokeStyle='#e9edeb';
    ctx.strokeText(name, v.x*22, -v.y*22);
    ctx.fillStyle=color; ctx.fillText(name,v.x*22,-v.y*22);
  }
  ctx.restore();
}

export function sizeCamera(camera, aspect) {
  if (camera.view?.enabled) camera.view.fullWidth = camera.view.width = aspect;
  if (camera.isPerspectiveCamera) camera.aspect = aspect;
  else { camera.right = (camera.top-camera.bottom)*aspect/2; camera.left = -camera.right; }
  camera.updateProjectionMatrix();
}

// Only the active slot owns a WebGL canvas. Inactive slots retain the full
// camera and target, even while maximized or when their bitmap is discarded.
export function createFourView({modeFor,container, viewport, renderer, drawCamera, invalidate, bounds, activate}) {
  const views = new Map(), panes = [];
  let active='iso', enabled=false;
  for (const horizontal of [false,true]) {
    const divider=document.createElement('div');
    const prop=horizontal?'--split-y':'--split-x';
    divider.className='view-divider '+(horizontal?'across':'down');
    divider.setAttribute('role','separator');
    divider.setAttribute('aria-orientation',horizontal?'horizontal':'vertical');
    divider.tabIndex=0;
    const change=percent=>{
      const value=THREE.MathUtils.clamp(percent,22,78);
      container.style.setProperty(prop,value+'%');
      divider.setAttribute('aria-valuenow',Math.round(value));
      dirty();
    };
    divider.onpointerdown=e=>{divider.setPointerCapture(e.pointerId);e.preventDefault();};
    divider.onpointermove=e=>{
      if (!divider.hasPointerCapture(e.pointerId)) return;
      const box=container.getBoundingClientRect();
      change(100*(horizontal?(e.clientY-box.top)/box.height:(e.clientX-box.left)/box.width));
    };
    divider.ondblclick=()=>change(50);
    divider.onkeydown=e=>{
      const by={ArrowLeft:-2,ArrowUp:-2,ArrowRight:2,ArrowDown:2}[e.key];
      if (!by) return;
      e.stopPropagation();e.preventDefault();
      change(Number(divider.getAttribute('aria-valuenow')||50)+by);
    };
    container.append(divider);
  }
  function initial(slot) {
    const box = bounds();
    const size = box.getSize(new THREE.Vector3());
    const target = box.getCenter(new THREE.Vector3());
    const aspect = Math.max(1,viewport.clientWidth)/Math.max(1,viewport.clientHeight);
    const ortho = slot !== 'iso';
    const distance = 10 + size.length();
    const height = Math.max(.01,slot==='top'?size.y:size.z,(slot==='right'?size.y:size.x)/aspect)*.545;
    const camera = ortho ? new THREE.OrthographicCamera(-height*aspect,height*aspect,height,-height,.001,200)
      : new THREE.PerspectiveCamera(38,aspect,.001,200);
    const direction = {top:[0,-.0001,1],front:[0,-1,0],right:[1,0,0],iso:[1,-1.3,.9]}[slot];
    camera.position.set(...direction).normalize().multiplyScalar(distance).add(target);
    camera.up.set(0,0,1);
    camera.lookAt(target);
    return {camera,target,view:slot,ortho,twoPoint:false,savedViewIndex:-1,title:t(ortho?slot:'perspective'),maxDistance:10000};
  }

  function makePane() {
    const section = document.createElement('section');
    const canvas = document.createElement('canvas');
    const title = document.createElement('button');
    title.className='aux-title';
    title.title=locale==='zh-CN'?'单击激活，双击最大化':'Click to activate, double-click to maximize';
    section.append(canvas,title);
    container.append(section);
    const pane = {section,canvas,title,ctx:canvas.getContext('2d')};
    title.onclick = e => activate(pane.slot,'title',e);
    title.ondblclick = e => activate(pane.slot,'maximize',e);
    title.oncontextmenu = e => { e.preventDefault(); activate(pane.slot,'menu',e); };
    // Forward the first gesture to the newly active canvas. Pointer capture
    // then keeps all subsequent moves and releases on that same surface.
    canvas.onpointerdown = e => {
      e.preventDefault();
      activate(pane.slot,'canvas',e);
      renderer.domElement.dispatchEvent(new PointerEvent('pointerdown',e));
    };
    canvas.addEventListener('wheel',e=>{
      e.preventDefault();
      activate(pane.slot,'canvas',e);
      renderer.domElement.dispatchEvent(new WheelEvent('wheel',e));
    },{passive:false});
    canvas.oncontextmenu=e=>e.preventDefault();
    return pane;
  }
  function position() {
    viewport.dataset.slot=active;
    viewport.style.gridArea=enabled && !document.body.classList.contains('immersive') ? slots[active] : '';
    if (!enabled) return;
    let i=0;
    for (const slot of Object.keys(slots)) {
      if (slot===active) continue;
      if (!views.has(slot)) views.set(slot,initial(slot));
      const pane = panes[i] ?? (panes[i]=makePane());
      i++;
      pane.slot=slot;
      pane.section.className='aux-view '+slot;
      pane.section.style.gridArea=slots[slot];
      pane.title.textContent=views.get(slot).title;
      pane.canvas.setAttribute('aria-label',pane.title.textContent);
      pane.dirty=true;
    }
    invalidate();
  }
  function setEnabled(value,slot=active) {
    active=slot;
    enabled=value;
    container.classList.toggle('four',value);
    if (!value) for (const pane of panes.splice(0)) {
      pane.section.remove();
      pane.canvas.width=pane.canvas.height=0;
    }
    position();
  }
  function swap(slot, saved) {
    views.set(active,saved);
    const next=views.get(slot) ?? initial(slot);
    views.delete(slot);
    active=slot;
    position();
    return next;
  }
  function dirty() {
    for (const pane of panes) pane.dirty=true;
    invalidate();
  }
  function render() {
    const source=renderer.domElement;
    const main=renderer.getSize(new THREE.Vector2());
    let w=main.x,h=main.y;
    if (!source.width || !source.height) return;
    try {
    for (const pane of panes) {
      const {canvas,ctx,slot,section}=pane;
      const {camera,target}=views.get(slot);
      const width=section.clientWidth,height=section.clientHeight;
      if (!width || !height) continue;
      if (!pane.dirty && pane.width===width && pane.height===height && pane.dpr===renderer.getPixelRatio()) continue;
      pane.width=width; pane.height=height; pane.dpr=renderer.getPixelRatio();
      // Unequal splits need their own aspect ratio. Avoid reallocating buffers
      // for the one-pixel rounding difference of an evenly split grid.
      if (Math.abs(w-width)>1 || Math.abs(h-height)>1) renderer.setSize(w=width,h=height,false);
      section.dataset.mode=modeFor(slot);
      sizeCamera(camera,width/height);
      drawCamera(camera,slot,target);
      if (canvas.width!==source.width) canvas.width=source.width;
      if (canvas.height!==source.height) canvas.height=source.height;
      ctx.globalCompositeOperation='copy';
      ctx.drawImage(source,0,0);
      ctx.globalCompositeOperation='source-over';
      drawAxes(ctx,camera,renderer.getPixelRatio());
      pane.dirty=false;
    }
    } finally {
      if (w!==main.x || h!==main.y) renderer.setSize(main.x,main.y,false);
    }
  }
  function reset() { active='iso'; views.clear(); setEnabled(false); }
  return {setEnabled,position,swap,dirty,render,reset,dispose:reset,
    hasLayout:()=>views.size>0,view:slot=>views.get(slot)?.view||slot,label:slot=>views.get(slot)?.title};
}
