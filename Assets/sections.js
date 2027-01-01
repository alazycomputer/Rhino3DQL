// SPDX-License-Identifier: GPL-3.0-or-later
import * as THREE from 'three';
import { locale } from './language.js';
import { sliceMesh } from './section-geometry.js';

const $ = id => document.getElementById(id);
const name = (en,zh) => locale==='zh-CN'?zh:en;
const axes = ['X','Y','Z'];
const clamp = THREE.MathUtils.clamp;
const makeCut = (axis,ratio=.5,sign=1) => ({axis,ratio,sign});

// Positions are stored as fractions of the whole model bounds. Conversions
// for editable coordinates include the viewer normalization translation.
export function createSections({state, scene, renderer, viewport, getCamera, getNormalizer, bounds, visibleInHierarchy, sceneChanged}) {
  const panel=$('sectionPanel'), axis=$('sectionAxis'), slider=$('sectionSlider');
  const handle=document.createElement('button');
  handle.id='sectionHandle';
  handle.title=name('Drag the clipping plane','拖动剖切平面');
  handle.setAttribute('aria-label',handle.title);
  handle.innerHTML='<svg width="21" height="21" viewBox="0 0 22 22" aria-hidden="true"><path d="M7 1v20M1 11h18m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
  viewport.append(handle);
  handle.hidden=true;
  const button = (id, label, text=label) => '<button id="'+id+'" title="'+label+'" aria-label="'+label+'">'+text+'</button>';
  panel.innerHTML='<div class="cut-bar"><select id="sectionList" aria-label="'+name('Edit plane','选择平面')+'"></select>'+
    button('sectionAdd',name('Add plane','添加平面'),'+')+
    button('sectionRemove',name('Remove plane','移除平面'),'−')+
    button('sectionFlip',name('Flip','翻转'))+
    button('sectionBox',name('Section box','剖切框'))+
    button('sectionMore',name('Section options','剖切选项'),'⋯')+'</div>'+
    '<div class="cut-position"><input id="sectionValue" type="number" step="any" aria-label="'+name('Model coordinate','模型坐标')+'"><span id="sectionUnits"></span></div>'+
    '<div class="cut-options" hidden>'+
    '<label><input type="checkbox" id="sectionOutline" checked>'+name('Cut edges','剖切线')+'</label>'+
    '<label><input type="checkbox" id="sectionFill">'+name('Fill closed meshes','填充闭合网格')+'</label>'+
    '<label><input type="checkbox" id="sectionScope">'+name('Active view only','仅当前视图')+'</label>'+
    button('sectionReset',name('Reset','重置'))+'</div><span id="sectionStatus" role="status" hidden></span>';
  const bar=panel.querySelector('.cut-bar'), pos=panel.querySelector('.cut-position');
  const list=$('sectionList'), options=panel.querySelector('.cut-options'), status=$('sectionStatus');
  const outline=$('sectionOutline'), fill=$('sectionFill'), scope=$('sectionScope'), input=$('sectionValue');
  bar.insertBefore(axis,$('sectionFlip'));
  pos.prepend(slider);
  slider.step='0.01';
  let cuts, boxCuts, index, boxMode, planes=[], drag=null, timer, frame=0;
  let modelBox=new THREE.Box3();
  const noPlanes=[];
  const edges=new THREE.LineSegments(new THREE.BufferGeometry(),new THREE.LineBasicMaterial({color:0x8f3120,toneMapped:false}));
  const caps=new THREE.Mesh(new THREE.BufferGeometry(),new THREE.MeshBasicMaterial({
    color:0xe7ad73,side:THREE.DoubleSide,toneMapped:false,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1
  }));
  edges.name='Section outlines'; caps.name='Section fills';
  edges.renderOrder=3; caps.renderOrder=2;
  edges.visible=caps.visible=false;
  scene.add(edges,caps);

  function current() { return (boxMode ? boxCuts : cuts)[index]; }
  function range(cut) {
    const a=cut.axis.toLowerCase(),min=modelBox.min[a],max=modelBox.max[a];
    const origin=getNormalizer().position[a],scale=state.scale;
    return {min,max,origin,scale,extent:max-min};
  }
  function location(cut) {
    const {min,extent}=range(cut);
    return min+extent*cut.ratio;
  }
  function coordinate(cut) {
    const {origin,scale}=range(cut);
    return (location(cut)-origin)/scale;
  }
  function ratioLimits() {
    if (!boxMode) return [0,1];
    return index%2 ? [boxCuts[index-1].ratio,1] : [0,boxCuts[index+1].ratio];
  }
  function updateFields() {
    const cut=current();
    slider.value=cut.ratio*200-100;
    input.value=Number(coordinate(cut).toPrecision(12));
    const {min,max,origin,scale}=range(cut);
    input.title=((min-origin)/scale).toFixed(3)+' … '+((max-origin)/scale).toFixed(3);
    input.disabled=slider.disabled=max===min;
    $('sectionUnits').textContent=state.unit||'';
  }
  function configure() {
    const all=boxMode?boxCuts:cuts;
    list.replaceChildren(...all.map((c,i)=>new Option(
      boxMode ? c.axis+(c.sign>0?' min':' max') : (i+1)+' · '+c.axis+(c.sign>0?'+':'−'),String(i))));
    list.value=String(index);
    state.sectionAxis=axis.value=current().axis;
    for (const id of ['sectionAdd','sectionRemove','sectionFlip','sectionAxis']) $(id).hidden=boxMode;
    $('sectionRemove').disabled=cuts.length===1;
    $('sectionAdd').disabled=cuts.length>=6;
    $('sectionFlip').setAttribute('aria-pressed',current().sign<0);
    $('sectionBox').setAttribute('aria-pressed',boxMode);
    updateFields();
  }
  function message(text='') {status.textContent=text;status.hidden=!text;}
  function clearGeometry() {
    clearTimeout(timer); cancelAnimationFrame(frame);
    for (const object of [edges,caps]) {
      if (object.geometry.attributes.position) {
        object.geometry.dispose();
        object.geometry=new THREE.BufferGeometry();
      }
      object.visible=false;
    }
    message();
  }
  function calculate() {
    const output={lines:[],faces:[],count:0,uncapped:0,limited:false};
    function* scan() {
      for (const {object} of state.records) {
        if (!object.isMesh || !visibleInHierarchy(object)) continue;
        for (const plane of planes) {
          yield* sliceMesh(object,plane,output,outline.checked,fill.checked);
          if (output.limited) return;
        }
        yield;
      }
    }
    const work=scan();
    function evaluate() {
      const end=performance.now()+7;
      do {
        if (work.next().done) {
          for (const [object,data] of [[edges,output.lines],[caps,output.faces]]) {
            if (!data.length) continue;
            object.geometry.setAttribute('position',new THREE.Float32BufferAttribute(data,3));
            if (object===caps) object.geometry.computeVertexNormals();
            object.geometry.computeBoundingSphere();
          }
          message(output.limited ? name('Dense section · partial cut geometry','剖面过密 · 仅显示部分剖切几何') :
            output.uncapped ? name('Some cuts could not be filled','部分剖面无法填充') : '');
          sceneChanged();
          return;
        }
      } while(performance.now()<end);
      frame=requestAnimationFrame(evaluate);
    }
    evaluate();
  }
  function rebuild() {
    clearGeometry();
    planes=(boxMode?boxCuts:cuts).map(c=>{
      const n=new THREE.Vector3();
      n[c.axis.toLowerCase()]=c.sign;
      return new THREE.Plane(n,-location(c)*c.sign);
    });
    if (outline.checked||fill.checked) {
      timer=setTimeout(calculate,90);
    }
    sceneChanged();
  }
  function setRatio(value) {
    current().ratio=clamp(value,...ratioLimits());
    updateFields(); rebuild();
  }
  function update() {
    if (!state.section || !state.loaded) return;
    modelBox=bounds(false);
    if (modelBox.isEmpty()) return;
    configure(); rebuild();
  }
  function setEnabled(value) {
    state.section=Boolean(value);
    panel.hidden=!state.section;
    $('sectionToggle').classList.toggle('active',state.section);
    $('sectionToggle').setAttribute('aria-pressed',state.section);
    if (value) update();
    else {
      drag=null;
      handle.hidden=true;
      renderer.clippingPlanes=noPlanes;
      planes=[];
      clearGeometry(); sceneChanged();
    }
  }
  function defaults() {
    cuts=[makeCut('X')];
    boxCuts=axes.flatMap(a=>[makeCut(a,.1),makeCut(a,.9,-1)]);
    boxMode=false; index=0;
    fill.checked=scope.checked=false;
    outline.checked=true;
    options.hidden=true;
    $('sectionMore').setAttribute('aria-expanded',false);
  }
  function reset() {defaults();setEnabled(false);}
  function getPlanes(slot=state.activeViewport) {
    return state.section && (!scope.checked || slot===state.activeViewport) ? planes : noPlanes;
  }
  function contains(point,slot) {
    return getPlanes(slot).every(p=>p.distanceToPoint(point)>=-1e-7);
  }
  function beforeRender(slot=state.activeViewport) {
    const clips=getPlanes(slot);
    renderer.clippingPlanes=clips;
    for (const object of [edges,caps]) object.visible=!!clips.length && !!object.geometry.attributes.position;
    if (slot===state.activeViewport) positionHandle();
  }

  const screen=new THREE.Vector3();
  let tangent={x:0,y:-100};
  function positionHandle() {
    handle.hidden=!state.section || !planes.length || !['pointer','orbit','pan'].includes(state.tool) ||
      document.body.classList.contains('immersive') || input.disabled;
    if (handle.hidden) return;
    const camera=getCamera(), cut=current(), key=cut.axis.toLowerCase();
    camera.updateMatrixWorld();
    const center=modelBox.getCenter(new THREE.Vector3());
    center[key]=location(cut);
    const w=viewport.clientWidth,h=viewport.clientHeight;
    screen.copy(center).project(camera);
    const x=(1+screen.x)*w/2, y=(1-screen.y)*h/2;
    center[key]+=range(cut).extent*.01;
    screen.copy(center).project(camera);
    const dx=((1+screen.x)*w/2-x)*100,dy=((1-screen.y)*h/2-y)*100;
    if (![x,y,dx,dy].every(Number.isFinite) || screen.z>1 || screen.z< -1) {handle.hidden=true;return;}
    tangent=Math.hypot(dx,dy)>30 ? {x:dx,y:dy} : {x:0,y:-Math.max(1,h)};
    handle.style.left=clamp(x,15,Math.max(15,w-15))+'px';
    handle.style.top=clamp(y,38,Math.max(38,h-panel.offsetHeight-26))+'px';
    handle.firstElementChild.style.transform='rotate('+Math.atan2(tangent.y*cut.sign,tangent.x*cut.sign)+'rad)';
  }
  handle.onpointerdown=e=>{
    if (e.button!==0) return;
    e.preventDefault(); e.stopPropagation();
    handle.setPointerCapture(e.pointerId);
    drag={id:e.pointerId,px:e.clientX,py:e.clientY,ratio:current().ratio,...tangent};
  };
  handle.onpointermove=e=>{
    if (!drag || drag.id!==e.pointerId) return;
    const {x,y,px,py,ratio}=drag;
    setRatio(ratio+((e.clientX-px)*x+(e.clientY-py)*y)/(x*x+y*y));
  };
  handle.onlostpointercapture=()=>{drag=null;};
  handle.onkeydown=e=>{
    if (!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)) return;
    e.preventDefault(); e.stopPropagation();
    setRatio(current().ratio+(['ArrowUp','ArrowRight'].includes(e.key)?.01:-.01));
  };
  axis.onchange=()=>{current().axis=axis.value;configure();rebuild();};
  slider.oninput=()=>setRatio((slider.valueAsNumber+100)/200);
  input.onchange=()=>{
    const {origin,scale,min,extent}=range(current());
    if (!extent || !Number.isFinite(input.valueAsNumber)) return updateFields();
    setRatio((input.valueAsNumber*scale+origin-min)/extent);
  };
  input.onkeydown=e=>{if (e.key==='Enter') {e.preventDefault();input.blur();}};
  list.onchange=()=>{index=+list.value;configure();sceneChanged();};
  $('sectionFlip').onclick=()=>{current().sign*=-1;configure();rebuild();};
  $('sectionAdd').onclick=()=>{
    const next=axes.find(a=>!cuts.some(c=>c.axis===a)) || axes[cuts.length%3];
    cuts.push(cuts.length<3 ? makeCut(next) : makeCut(next,.85,-1));
    index=cuts.length-1; configure();rebuild();
  };
  $('sectionRemove').onclick=()=>{cuts.splice(index,1);index=Math.min(index,cuts.length-1);configure();rebuild();};
  $('sectionBox').onclick=()=>{boxMode=!boxMode;index=0;configure();rebuild();};
  $('sectionMore').onclick=()=>{options.hidden=!options.hidden;$('sectionMore').setAttribute('aria-expanded',!options.hidden);sceneChanged();};
  $('sectionReset').onclick=()=>{defaults();configure();rebuild();};
  outline.onchange=fill.onchange=rebuild;
  scope.onchange=()=>sceneChanged();
  defaults();
  return {update,setEnabled,beforeRender,getPlanes,contains,reset,dispose(){
    clearGeometry(); handle.remove(); renderer.clippingPlanes=noPlanes;
    for (const obj of [edges,caps]) { scene.remove(obj);obj.geometry.dispose();obj.material.dispose(); }
  }};
}
