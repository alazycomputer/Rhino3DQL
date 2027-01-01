// SPDX-License-Identifier: GPL-3.0-or-later
import * as THREE from 'three';
import { locale } from './language.js';
import { icon } from './tool-icons.js';

const tr = (en, zh) => locale === 'zh-CN' ? zh : en;
const $ = id => document.getElementById(id);
const immersive = () => document.body.classList.contains('immersive');
const epsilon = 1e-8;

// Crop the camera's actual projection. The same logic handles shifted lenses,
// parallel views and perspective near planes. Broad-phase box tests are followed
// by clipping primitives so hollow frames and slanted lines don't give false hits.
export function windowTest(camera, start, end, sections = []) {
  const x1 = Math.min(start.x,end.x), x2 = Math.max(start.x,end.x);
  const y1 = Math.min(start.y,end.y), y2 = Math.max(start.y,end.y);
  const dx = Math.max(x2-x1, 1e-6), dy = Math.max(y2-y1, 1e-6);
  const crop = new THREE.Matrix4().set(
    2/dx,0,0,-(x1+x2)/dx, 0,2/dy,0,-(y1+y2)/dy, 0,0,1,0, 0,0,0,1);
  const window = new THREE.Frustum().setFromProjectionMatrix(
    crop.multiply(camera.projectionMatrix).multiply(camera.matrixWorldInverse));
  return primitiveTest(window,end.x<start.x,sections);
}

function primitiveTest(window,crossing,sections) {
  const all = window ? [...sections,...window.planes] : sections;
  const vertices = () => Array.from({length:all.length+4}, ()=>new THREE.Vector3());
  const source = vertices(), scratch = vertices(), box = new THREE.Box3();
  const support = new THREE.Vector3();
  function classifyBox(planes) {
    let full = true;
    for (const plane of planes) {
      const n = plane.normal;
      for (const key of ['x','y','z']) support[key] = n[key]>=0 ? box.max[key] : box.min[key];
      if (plane.distanceToPoint(support)<-epsilon) return -1;
      for (const key of ['x','y','z']) support[key] = n[key]>=0 ? box.min[key] : box.max[key];
      if (plane.distanceToPoint(support)<-epsilon) full = false;
    }
    return full ? 1 : 0;
  }
  // For containment, compare only the part that survives the section cuts.
  // For crossing, any fragment inside both the cuts and window is sufficient.
  function classifyPrimitive(count) {
    let input = source, output = scratch;
    for (const plane of crossing ? all : sections) {
      let out = 0;
      let a = input[count-1], da = plane.distanceToPoint(a)+epsilon;
      for (let i=0;i<count;i++) {
        const b = input[i], db = plane.distanceToPoint(b)+epsilon;
        if ((da<0)!==(db<0)) output[out++].lerpVectors(a,b,da/(da-db));
        if (db>=0) output[out++].copy(b);
        a=b; da=db;
      }
      if (!out) return 0;
      count=out;
      const temp=input; input=output; output=temp;
    }
    if (!crossing) for (let i=0;i<count;i++) {
      if (!window.containsPoint(input[i])) return -1;
    }
    return 1;
  }
  return object => {
    const g=object.geometry;
    if (object.isSprite) {
      support.setFromMatrixPosition(object.matrixWorld);
      return all.every(plane=>plane.distanceToPoint(support)>=-epsilon);
    }
    const positions=g.getAttribute('position');
    if (!positions) return false;
    if (!g.boundingBox) g.computeBoundingBox();
    box.copy(g.boundingBox).applyMatrix4(object.matrixWorld);
    if (box.isEmpty()) return false;
    const relation=classifyBox(all);
    if (relation!==0) return relation>0;
    const stride=object.isMesh?3:object.isLine?2:1;
    const step=object.isLine&&!object.isLineSegments?1:stride;
    const index=g.index;
    const first=g.drawRange.start;
    const limit=Math.min(index?.count??positions.count, first+g.drawRange.count);
    let visible=false;
    for (let i=first;i<=limit-stride;i+=step) {
      for (let k=0;k<stride;k++) {
        const j=index?index.getX(i+k):i+k;
        source[k].fromBufferAttribute(positions,j).applyMatrix4(object.matrixWorld);
      }
      const result=classifyPrimitive(stride);
      if (result<0) return false;
      if (result>0) {
        if (crossing) return true;
        visible=true;
      }
    }
    return visible;
  };
}

// Highlight geometry borrows the display buffers. Only lightweight feature
// edges are built here, within a fixed budget and never during hover.
function highlighter(scene) {
  const root=new THREE.Group(), selected=new THREE.Group(), hover=new THREE.Group();
  root.name='Rhino3DQL selection';
  root.add(selected,hover);
  scene.add(root);
  const palette = (color,opacity) => {
    const base={color,toneMapped:false,transparent:true,depthWrite:false};
    return {
      mesh:new THREE.MeshBasicMaterial({...base,opacity,side:THREE.DoubleSide,
        polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,forceSinglePass:true}),
      line:new THREE.LineBasicMaterial(base),
      points:new THREE.PointsMaterial({...base,size:6,sizeAttenuation:false})
    };
  };
  const yellow=palette(0xffdf00,.37), preview=palette(0x85eaff,.25);
  let hovered, edgeCount=0;
  const overlays=new Map();
  function add(group, shape, source) {
    shape.matrixAutoUpdate=false;
    shape.matrix.copy(source.matrixWorld);
    shape.renderOrder=shape.isMesh?30:31;
    group.add(shape);
    return shape;
  }
  function tint(group,o,m) {
    const geometry=o.geometry;
    if (o.isSprite || o.isPoints) {
      if (o.isSprite) return null;
      return add(group,new THREE.Points(geometry,m.points),o);
    }
    if (o.isLineSegments) return add(group,new THREE.LineSegments(geometry,m.line),o);
    if (o.isLine) return add(group,new THREE.Line(geometry,m.line),o);
    return add(group,new THREE.Mesh(geometry,m.mesh),o);
  }
  function update(records, visible) {
    for (const [r,entry] of overlays) if (!records.has(r)) {
      entry.shape?.removeFromParent();
      if (entry.outline) {
        entry.outline.removeFromParent();
        entry.outline.geometry.dispose();
        edgeCount-=entry.count;
      }
      overlays.delete(r);
    }
    for (const r of records) {
      let entry=overlays.get(r);
      if (!entry) {
        const o=r.object;
        entry={shape:tint(selected,o,yellow)};
        const count=o.geometry.index?.count??o.geometry.attributes.position?.count??0;
        if (o.isMesh && count>0 && count<24000 && edgeCount+count<=90000) {
          entry.outline=add(selected,new THREE.LineSegments(new THREE.EdgesGeometry(o.geometry,24),yellow.line),o);
          edgeCount+=count; entry.count=count;
        }
        overlays.set(r,entry);
      }
      const show=visible(r.object);
      if (entry.shape) entry.shape.visible=show;
      if (entry.outline) entry.outline.visible=show;
    }
  }
  function mark(record) {
    if (record===hovered) return false;
    hovered=record;
    hover.clear();
    if (record) tint(hover,record.object,preview);
    return true;
  }
  function prepare(planes,mode,active=true) {
    root.visible=!immersive() && mode!=='pen';
    hover.visible=active;
  }
  // Pen encodes normals in an intermediate pass. Apply selection afterward
  // so its color isn't interpreted as a surface normal.
  function afterRender(renderer,camera,mode) {
    if (mode!=='pen'||immersive()||(!overlays.size&&!hovered)) return;
    const auto=renderer.autoClear;
    root.visible=true;
    renderer.autoClear=false;
    try { renderer.render(root,camera); }
    finally { renderer.autoClear=auto; root.visible=false; }
  }
  return {mark,update,prepare,afterRender,dispose() {
    root.removeFromParent();
    update(new Set());
    for (const m of [yellow,preview]) Object.values(m).forEach(material=>material.dispose());
  }};
}

export function createSelection({state,scene,canvas,viewport,getCamera,pickAll,isLocked,
  visibleInHierarchy,changed,invalidate,zoomTo,updateVisibility,resetVisibility,hasAncestor,
  treeItem,getLayer,getPlanes}) {
  const highlight=highlighter(scene);
  const events=new AbortController();
  const listen=(node,type,fn,capture=false)=>node.addEventListener(type,fn,{capture,signal:events.signal});
  const selected=state.selection??=new Set();
  const marquee=document.createElement('div');
  marquee.className='selection-rect';
  const menu=document.createElement('div');
  menu.id='selectionMenu';
  menu.setAttribute('role','menu');
  menu.hidden=true;
  document.body.append(menu);
  let down, hoverTimer, latest, objects;
  const selectable=r=>!isLocked(r)&&visibleInHierarchy(r.object);
  const includes=(layer,parent)=>layer===parent||(layer&&hasAncestor(layer,l=>l===parent));
  const active=()=>state.loaded && !immersive() && state.tool==='pointer';
  const planes=()=>getPlanes?.()||[];

  function candidates(e,first=false) {
    if (!objects) objects=new Map(state.records.map(r=>[r.object,r]));
    const hits=pickAll(e,first);
    const matches=new Set();
    for (const hit of Array.isArray(hits)?hits:[hits]) {
      const r=objects.get(hit?.object);
      if (r&&selectable(r)) matches.add(r);
      if (first && matches.size) break;
    }
    return [...matches];
  }
  function preview(r) {
    if (highlight.mark(r&&!selected.has(r)?r:null)) invalidate();
  }
  function stopPreview() {
    clearTimeout(hoverTimer); hoverTimer=null; latest=null;
    preview(null);
  }
  function closeMenu() {
    if (menu.hidden) return;
    menu.hidden=true;
    menu.replaceChildren();
    stopPreview();
  }
  function escape() {
    const dismissed=!menu.hidden||!!down;
    closeMenu();
    marquee.remove();
    down=null;
    stopPreview();
    return dismissed;
  }
  function refresh() {
    stopPreview();
    highlight.update(selected,visibleInHierarchy);
  }
  function change(records,e={}) {
    const remove=e.ctrlKey||e.metaKey;
    if (!e.shiftKey&&!remove) selected.clear();
    for (const r of records) {
      if (remove) selected.delete(r);
      else if (!isLocked(r)) { selected.add(r); state.selected=r; }
    }
    if (!selected.has(state.selected)) state.selected=[...selected].at(-1)||null;
    refresh();
    changed();
  }
  function select(record,e) {
    if (record&&isLocked(record)) return;
    change(record?[record]:[],e);
  }
  function matching(predicate) {
    const cuts=planes();
    const survives=cuts.length ? primitiveTest(null,true,cuts) : null;
    change(state.records.filter(r=>selectable(r)&&predicate(r)&&(!survives||survives(r.object))));
  }
  function byLayer(layer=state.layers[state.selected?.layerIndex]||getLayer?.()) {
    if (layer) matching(r=>includes(state.layers[r.layerIndex],layer));
  }
  function byType() {
    const reference=state.selected;
    if (reference) matching(r=>r.type===reference.type);
  }
  function similar() {
    const reference=state.selected;
    if (reference) matching(r=>r.type===reference.type && r.layerIndex===reference.layerIndex);
  }
  function prune() {
    const locked=[...selected].filter(isLocked);
    if (locked.length) change(locked,{ctrlKey:true});
  }
  function clear() {
    escape(); objects=null;
    selected.clear(); state.selected=null;
    refresh();
  }

  function showMenu(e,heading,options) {
    closeMenu();
    menu.hidden=false;
    const header=document.createElement('strong');
    header.textContent=header.title=heading;
    menu.setAttribute('aria-label',heading);
    menu.append(header);
    for (const option of options) {
      if (!option) { menu.append(document.createElement('hr')); continue; }
      const {name,label,run,record,glyph,disabled}=option;
      const button=document.createElement('button');
      button.setAttribute('role','menuitem');
      button.dataset.action=name;
      button.disabled=!!disabled;
      button.title=label;
      const span=document.createElement('span');
      span.textContent=label;
      button.append(icon(glyph),span);
      if (record) {
        button.onpointerenter=button.onfocus=()=>preview(record);
      }
      button.onclick=()=>{closeMenu();run();};
      menu.append(button);
    }
    menu.style.left=Math.max(4,Math.min(e.clientX+4,innerWidth-menu.offsetWidth-4))+'px';
    menu.style.top=Math.max(4,Math.min(e.clientY+4,innerHeight-menu.offsetHeight-4))+'px';
    menu.querySelector('button:enabled')?.focus({preventScroll:true});
    menu.scrollTop=0;
  }
  listen(menu,'keydown',e=>{
    if (e.key==='Escape'||e.key==='Tab') {
      closeMenu();
      canvas.focus({preventScroll:true});
    } else if (e.key==='ArrowUp'||e.key==='ArrowDown') {
      const items=[...menu.querySelectorAll('button:enabled')];
      const i=items.indexOf(document.activeElement);
      items[(i+items.length+(e.key==='ArrowUp'?-1:1))%items.length]?.focus();
    } else if (e.key==='Enter'||e.key===' ') {
      e.target.click();
    } else return;
    e.preventDefault(); e.stopPropagation();
  });
  listen(document,'pointerdown',e=>{if (!menu.contains(e.target)) closeMenu();},true);
  listen(window,'resize',escape);
  listen(window,'blur',escape);
  function clickPick(e) {
    const hits=candidates(e);
    if (hits.length<2 || e.altKey) { select(hits[0],e); return; }
    // Coincident block instances can yield thousands of hits.
    function showPage(start) {
      const end=Math.min(start+30,hits.length);
      const options=hits.slice(start,end).map(record=>({
        name:'pick',glyph:'objects',record,run:()=>select(record,e),
        label:record.name+' · '+record.type+' · '+(state.layers[record.layerIndex]?.name||'')
      }));
      if (start) options.unshift({name:'previous',label:tr('Previous','上一页'),glyph:'undoView',run:()=>showPage(start-30)});
      if (end<hits.length) options.push({name:'next',label:tr('Next','下一页'),glyph:'redoView',run:()=>showPage(end)});
      showMenu(e,tr('Selection menu','选择菜单')+' · '+(start+1)+'–'+end+' / '+hits.length, options);
    }
    showPage(0);
  }

  listen($('tree'),'contextmenu',e=>{
    const row=e.target.closest('.tree-row');
    if (!row||state.tab!=='layers') return;
    const layer=treeItem(Number(row.dataset.index));
    if (!layer) return;
    e.preventDefault();
    const solo=()=>{
      for (const item of state.layers)
        item.on=includes(item,layer)||hasAncestor(layer,p=>p===item);
      state.isolated=false;
      updateVisibility();
    };
    const invert=()=>{
      for (const item of state.layers) item.on=!item.on;
      state.isolated=false;
      updateVisibility();
    };
    const zoom=()=>{
      const box=new THREE.Box3();
      for (const r of state.records) {
        if (includes(state.layers[r.layerIndex],layer)&&visibleInHierarchy(r.object))
          box.expandByObject(r.object);
      }
      if (!box.isEmpty()) zoomTo(box);
    };
    showMenu(e,layer.name,[
      {name:'selectLayer',label:tr('Select objects','选择图层物件'),glyph:'objects',run:()=>byLayer(layer)},
      {name:'zoomLayer',label:tr('Zoom to layer','缩放至图层'),glyph:'zoomSelected',run:zoom},
      null,
      {name:'soloLayer',label:tr('Solo layer','仅显示该图层'),glyph:'isolate',run:solo},
      {name:'invertLayers',label:tr('Invert layer visibility','反转图层可见性'),glyph:'layers',run:invert},
      {name:'resetVisibility',label:tr('Restore visibility','恢复可见性'),glyph:'restore',run:resetVisibility},
      null,
      {name:'expandLayers',label:tr('Expand all','全部展开'),glyph:'expand',run:()=>$('expandTree').click(),disabled:$('expandTree').disabled},
      {name:'collapseLayers',label:tr('Collapse all','全部折叠'),glyph:'collapse',run:()=>$('collapseTree').click(),disabled:$('collapseTree').disabled}
    ]);
  });

  listen(canvas,'pointerdown',e=>{
    stopPreview();
    if (!active()||e.button!==0||!e.isPrimary) { down=null; marquee.remove(); return; }
    down={id:e.pointerId,x:e.clientX,y:e.clientY,canDrag:e.pointerType!=='touch'&&!state.classic};
    if (down.canDrag) canvas.setPointerCapture(e.pointerId);
  });
  listen(canvas,'pointermove',e=>{
    if (!active()) { escape(); return; }
    if (down?.id===e.pointerId && down.canDrag) {
      if (!marquee.isConnected && Math.hypot(e.clientX-down.x,e.clientY-down.y)<5) return;
      const rect=canvas.getBoundingClientRect();
      const crossing=e.clientX<down.x;
      marquee.classList.toggle('crossing',crossing);
      marquee.textContent=crossing?tr('Crossing','交叉'):tr('Window','窗口');
      Object.assign(marquee.style,{
        left:Math.min(e.clientX,down.x)-rect.left+'px',
        top:Math.min(e.clientY,down.y)-rect.top+'px',
        width:Math.abs(e.clientX-down.x)+'px',height:Math.abs(e.clientY-down.y)+'px'
      });
      if (!marquee.isConnected) viewport.append(marquee);
      return;
    }
    if (e.buttons||e.pointerType==='touch'||!menu.hidden) return;
    latest=e;
    if (!hoverTimer) hoverTimer=setTimeout(()=>{
      hoverTimer=null;
      if (latest&&active()&&!down) preview(candidates(latest,true)[0]);
    },60);
  });
  listen(canvas,'pointerleave',stopPreview);
  listen(canvas,'dblclick',closeMenu);
  listen(canvas,'wheel',stopPreview);
  listen(canvas,'pointerup',e=>{
    if (!down||down.id!==e.pointerId) return;
    const start=down;
    down=null;
    marquee.remove();
    if (!active()||e.button!==0) return;
    if (Math.hypot(e.clientX-start.x,e.clientY-start.y)<5) {clickPick(e);return;}
    if (!start.canDrag) return;
    const rect=canvas.getBoundingClientRect();
    const ndc=(x,y)=>new THREE.Vector2(
      THREE.MathUtils.clamp(2*(x-rect.left)/rect.width-1,-1,1),
      THREE.MathUtils.clamp(1-2*(y-rect.top)/rect.height,-1,1));
    const inside=windowTest(getCamera(),ndc(start.x,start.y),ndc(e.clientX,e.clientY),planes());
    change(state.records.filter(r=>selectable(r)&&inside(r.object)),e);
  });
  for (const event of ['pointercancel','lostpointercapture'])
    listen(canvas,event,e=>{if (down?.id===e.pointerId) escape();});
  return {select,similar,byType,byLayer,all:()=>matching(()=>true),invert:()=>matching(r=>!selected.has(r)),
    refresh,clear,prune,escape,prepare:highlight.prepare,afterRender:highlight.afterRender,
    dispose(){ events.abort(); clear(); menu.remove(); highlight.dispose(); }};
}
