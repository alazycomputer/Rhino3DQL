// SPDX-License-Identifier: GPL-3.0-or-later
import * as THREE from 'three';

const EPS = 1e-10;

// Snap to the actual hit primitive, never a vertex from an occluded object.
// This bounds pointer work even on models with millions of triangles.
export function snapHit(hit, mode, camera, frame, event, planes=[]) {
  if (!hit) return null;
  const {object,face,index} = hit;
  const direct = () => ({point:hit.point.clone(),kind:'nearest'});
  if (mode==='nearest') return direct();
  const allowed = p => planes.every(plane => plane.distanceToPoint(p)>=-EPS);
  const geom = object.geometry, pos = geom?.getAttribute('position');
  if (!pos) return mode==='auto' ? direct() : null;
  const at = i => geom.index ? geom.index.getX(i) : i;
  let ids;
  if (face) ids=[face.a,face.b,face.c];
  else if (object.isLine && index!=null) {
    const count=geom.index?.count ?? pos.count;
    ids=[at(index),at((index+1)%count)];
  } else if (object.isPoints && index!=null) ids=[index];
  if (!ids) return mode==='auto' ? direct() : null;
  let matrix=object.matrixWorld;
  if (hit.instanceId!=null && object.isInstancedMesh) {
    const instance=new THREE.Matrix4();
    object.getMatrixAt(hit.instanceId,instance);
    matrix=instance.premultiply(matrix);
  }
  const vertices=ids.map(i=>new THREE.Vector3().fromBufferAttribute(pos,i).applyMatrix4(matrix));
  let candidate=null, radius=mode==='auto' ? 10 : Infinity;
  function consider(point,kind) {
    if (!allowed(point)) return;
    const p=point.clone().project(camera);
    if (p.z < -1 || p.z > 1 || Math.abs(p.x)>1 || Math.abs(p.y)>1) return;
    const delta=Math.hypot((1+p.x)*frame.width/2+frame.left-event.clientX,
      (1-p.y)*frame.height/2+frame.top-event.clientY);
    if (delta<radius) { radius=delta; candidate={point,kind}; }
  }
  if (mode==='auto'||mode==='end') for (const p of vertices) consider(p,'end');
  if (mode==='auto'||mode==='mid') {
    for(let i=0;i<(face?3:vertices.length-1);i++)
      consider(vertices[i].clone().lerp(vertices[(i+1)%vertices.length],.5),'mid');
  }
  return candidate ?? (mode==='auto'?direct():null);
}

export function angleAt(origin, a, b) {
  const v=a.clone().sub(origin), w=b.clone().sub(origin);
  if (v.length()<EPS || w.length()<EPS) return null;
  return THREE.MathUtils.radToDeg(v.angleTo(w));
}

export function createMeasure({state, viewport, canvas, getCamera, pick, format, finish, prompt, getPlanes=()=>[]}) {
  const zh=document.documentElement.lang==='zh-CN';
  const text=(en,cn)=>zh?cn:en;
  const labels={
    auto:text('Auto snap','自动捕捉'),end:text('End / vertex','端点 / 顶点'),
    mid:text('Midpoint','中点'),nearest:text('Nearest','最近点'),
    distance:text('Distance','距离'),angle:text('Angle','角度'),dimensions:text('Bounds','包围盒')
  };
  const help=text('Approximate measurements from preview geometry in model units. Mesh vertices and edge midpoints may differ from CAD control points.',
    '按模型单位估算预览几何体。网格顶点和边中点可能与 CAD 控制点不同。');
  const node=(tag,cls,container)=>{
    const el=document.createElement(tag); el.className=cls;
    container.append(el);
    return el;
  };
  const layer=node('div','measure-layer',viewport);
  layer.hidden=true;
  const image=node('canvas','measure-graphics',layer);
  image.setAttribute('aria-hidden','true');
  const ctx=image.getContext('2d');
  const bar=node('div','measure-bar',layer);
  bar.title=help;
  const snap=node('select','measure-snap',bar);
  snap.setAttribute('aria-label',text('Object snap','对象捕捉'));
  for (const key of ['auto','end','mid','nearest']) snap.append(new Option(labels[key],key));
  const output=node('output','measure-value',bar);
  output.setAttribute('aria-live','off');
  const copy=node('button','measure-copy',bar);
  copy.type='button';
  copy.textContent=text('Copy','复制');
  const close=node('button','measure-close',bar);
  close.type='button'; close.textContent='×';
  close.title=text('Clear measurements','清除测量');
  close.setAttribute('aria-label',close.title);
  close.onclick=clear;
  const events=new AbortController();
  const retained=[];
  let tool=null, points=[], hover=null, hoverFrame=0, event=null, down=null;
  let slot, oldCursor, value='', disposed=false, lastMove=0, lastPick=-Infinity;
  const length=n=>{
    const v=n/state.scale;
    return v>0 && v<.001 ? v.toPrecision(3) : format(v);
  };
  const unit=()=>state.unit || text('model units','模型单位');
  function message() {
    if (tool==='distance') {
      if (points.length) prompt('Distance · Pick the second point','距离 · 选择第二点');
      else prompt('Distance · Pick the first point','距离 · 选择第一点');
    } else if (tool==='angle') {
      if (!points.length) prompt('Angle · Pick the vertex first','角度 · 先选择角顶点');
      else if (points.length===1) prompt('Angle · Pick a point on the first arm','角度 · 选择第一条边上的点');
      else prompt('Angle · Pick a point on the second arm','角度 · 选择第二条边上的点');
    } else if (tool==='dimensions') prompt('Bounds · Pick an object to see its world X, Y and Z dimensions','包围盒 · 选择物件查看世界 X、Y 和 Z 尺寸');
  }
  function lineValue(kind,ps) {
    if (kind==='dimensions') {
      const size=ps[1].clone().sub(ps[0]);
      return '≈ X '+length(size.x)+' × Y '+length(size.y)+' × Z '+length(size.z)+' '+unit();
    }
    if (kind==='angle') {
      const angle=angleAt(...ps);
      return angle===null?'':'≈ '+format(angle)+'°';
    }
    return '≈ '+length(ps[0].distanceTo(ps[1]))+' '+unit();
  }
  function draw() {
    if (disposed) return;
    if (tool && slot!==state.activeViewport) {
      points=[];hover=event=null;
      slot=state.activeViewport;
      message();
    }
    const records=retained.filter(r=>r.slot===state.activeViewport);
    const active=!!tool && slot===state.activeViewport;
    layer.hidden=!active && !records.length;
    if (layer.hidden) return;
    const w=viewport.clientWidth,h=viewport.clientHeight;
    if (!w || !h) return;
    const ratio=Math.min(window.devicePixelRatio||1,2);
    if (image.width!==Math.round(w*ratio)) image.width=Math.round(w*ratio);
    if (image.height!==Math.round(h*ratio)) image.height=Math.round(h*ratio);
    ctx.setTransform(ratio,0,0,ratio,0,0); ctx.clearRect(0,0,w,h);
    const camera=getCamera();
    const project=p=>{
      const v=p.clone().project(camera);
      if (v.z < -1 || v.z > 1 || !Number.isFinite(v.x+v.y)) return null;
      return {x:(v.x+1)*w/2, y:(1-v.y)*h/2};
    };
    function stroke(color='#17304b',width=1.5) {
      ctx.strokeStyle='#ffffffe6';ctx.lineWidth=width+2;ctx.stroke();
      ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();
    }
    function segment(a,b,color) {
      const u=project(a),v=project(b);
      if (!u || !v) return;
      ctx.beginPath();ctx.moveTo(u.x,u.y);ctx.lineTo(v.x,v.y);stroke(color);
    }
    function marker(p,kind) {
      const u=project(p); if (!u) return;
      const {x,y}=u;
      ctx.beginPath();
      if (kind==='mid') { ctx.moveTo(x,y-5);ctx.lineTo(x+5,y+4);ctx.lineTo(x-5,y+4);ctx.closePath(); }
      else if (kind==='end') ctx.rect(x-4,y-4,8,8);
      else ctx.arc(x,y,kind?5:3,0,Math.PI*2);
      ctx.fillStyle=kind?'#ffe15a':'#ffffff';ctx.fill();stroke('#0b4b79',1.2);
    }
    function label(at,str,dy=-13) {
      const u=project(at); if (!u || u.x<0 || u.y<0 || u.x>w || u.y>h) return;
      ctx.font='600 12px "Segoe UI", sans-serif';
      const width=ctx.measureText(str).width+10;
      const x=Math.max(width/2+1,Math.min(w-width/2-1,u.x)), y=Math.max(12,Math.min(h-12,u.y+dy));
      ctx.fillStyle='#133957ef';ctx.fillRect(x-width/2,y-10,width,20);
      ctx.fillStyle='#fff';ctx.textBaseline='middle';ctx.textAlign='center';
      ctx.fillText(str,x,y);
    }
    function annotate({kind,ps,result}) {
      const [a,b,c]=ps;
      if (kind==='dimensions') {
        const verts=Array.from({length:8},(_,i)=>new THREE.Vector3(i&1?b.x:a.x,i&2?b.y:a.y,i&4?b.z:a.z));
        const dims=[];
        ['x','y','z'].forEach((axis,j)=>{
          if (b[axis]-a[axis]<EPS) return;
          const bit=1<<j;
          for (let i=0;i<8;i++) if (!(i&bit)) segment(verts[i],verts[i|bit],['#a53737','#178049','#1d66a1'][j]);
          const pa=project(a),pb=project(verts[bit]);
          if (pa && pb && Math.hypot(pa.x-pb.x,pa.y-pb.y)>48)
            dims.push([a.clone().lerp(verts[bit],.5),axis.toUpperCase()+' ≈ '+length(b[axis]-a[axis])]);
        });
        for(const item of dims) label(...item);
        return;
      }
      if (a && b) segment(a,b);
      if (a && c) segment(a,c);
      for (const v of ps) marker(v);
      if (result) label(kind==='angle'?a:a.clone().lerp(b,.5),result);
    }
    for(const record of records) annotate(record);
    snap.hidden=!active || tool==='dimensions';
    let caption,readout;
    if (active) {
      const ps=hover ? [...points,hover.point] : points;
      const complete=ps.length===(tool==='angle'?3:2);
      readout=complete?lineValue(tool,ps):'';
      caption=labels[tool]+(hover?.kind?' · '+labels[hover.kind]:'');
      if (tool!=='dimensions') annotate({kind:tool,ps,result:readout});
      if (hover) marker(hover.point,hover.kind);
    } else {
      const item=records.at(-1);
      readout=item.result; caption=labels[item.kind];
    }
    value=readout;
    const rendered=readout||caption;
    if (output.textContent!==rendered) output.textContent=rendered;
    copy.hidden=active || !value;
    output.title=rendered+' · '+help;
  }
  function stop() {
    if (down && canvas.hasPointerCapture(down.pointerId)) canvas.releasePointerCapture(down.pointerId);
    if (tool) canvas.style.cursor=oldCursor;
    tool=down=hover=event=null;points=[];
    cancelAnimationFrame(hoverFrame);hoverFrame=0;
  }
  function cancel() {
    if (!tool) return;
    stop(); finish(); draw();
  }
  function clear() { retained.length=0; cancel(); draw(); }
  function start(name) {
    if (!state.loaded) { finish();return; }
    stop();
    slot=state.activeViewport;tool=name;
    oldCursor=canvas.style.cursor;canvas.style.cursor='crosshair';
    canvas.focus({preventScroll:true});message();draw();
  }
  function result(kind,ps) {
    const measured=lineValue(kind,ps);
    if (!measured) return;
    retained.push({slot,kind,ps,result:measured});
    if (retained.length>16) retained.shift();
    cancel();
    prompt(labels[kind]+'  '+measured, labels[kind]+'  '+measured);
  }
  function pointAt(e) {
    const hit=pick(e);
    return snapHit(hit,snap.value,getCamera(),canvas.getBoundingClientRect(),e,getPlanes() || []);
  }
  function select(e) {
    lastPick=performance.now();
    if (tool==='dimensions') {
      const hit=pick(e);
      if (!hit) return;
      const box=new THREE.Box3().expandByObject(hit.object,true);
      if (box.isEmpty()) return;
      result(tool,[box.min,box.max]);return;
    }
    const next=pointAt(e);
    if (!next) { prompt('No snap found · Pick visible geometry','未找到捕捉点 · 选择可见几何体');return; }
    if (points.length && points[0].distanceTo(next.point)<EPS) {
      prompt('Pick a different point','请选择不同的点');return;
    }
    points.push(next.point); hover=null;
    if (points.length===(tool==='angle'?3:2)) result(tool,points);
    else { message();draw(); }
  }
  function listen(type,fn) {
    viewport.addEventListener(type,e=>{
      if (!tool || e.target!==canvas || !e.isPrimary) return;
      if (slot!==state.activeViewport) {points=[];hover=null;slot=state.activeViewport;message();}
      fn(e);
    },{signal:events.signal,capture:true});
  }
  listen('pointerdown',e=>{
    if (e.button!==0) return;
    e.preventDefault(); e.stopImmediatePropagation();
    down=e; canvas.setPointerCapture(e.pointerId);
  });
  listen('pointerup',e=>{
    if (!down || e.pointerId!==down.pointerId || e.button!==0) return;
    e.preventDefault(); e.stopImmediatePropagation();
    down=null;
    if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
    select(e);
  });
  listen('pointercancel',()=>{down=null;hover=null;draw();});
  function updateHover() {
    hoverFrame=0;
    if (!tool || !event) return;
    if (performance.now()-lastMove<42) {
      hoverFrame=requestAnimationFrame(updateHover);
      return;
    }
    hover=pointAt(event);lastMove=performance.now();draw();
  }
  listen('pointermove',e=>{
    if (tool==='dimensions'|| e.buttons>1) return;
    event=e;
    // Throttle raycasts while still resolving a stopped cursor's last point.
    if (!hoverFrame) hoverFrame=requestAnimationFrame(updateHover);
  });
  // Do not let a fast pair of measurements also zoom to the underlying mesh.
  viewport.addEventListener('dblclick',e=>{
    if (e.target===canvas && (tool || performance.now()-lastPick<450)) {
      e.preventDefault();e.stopImmediatePropagation();
    }
  },{signal:events.signal,capture:true});
  listen('pointerleave',()=>{hover=event=null;draw();});
  snap.onchange=()=>{hover=null;message();canvas.focus({preventScroll:true});draw();};
  copy.onclick=async()=>{
    if (!value) return;
    const result=value;
    let success=false;
    try {await navigator.clipboard.writeText(result);success=true;} catch {
      // Some WebView2 hosts disable async clipboard access.
      const field=node('textarea','measure-clipboard',bar);
      field.value=result;field.select();
      try { success=document.execCommand('copy'); } catch {}
      field.remove();
    }
    if (success) prompt('Copied '+result,'已复制 '+result);
    else {
      const range=document.createRange();range.selectNodeContents(output);
      const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);
      prompt('Press Ctrl+C to copy the value','请按 Ctrl+C 复制该值');
    }
  };
  return {start,cancel,clear,draw,get active(){return !!tool;}, dispose(){
    disposed=true;stop();events.abort();retained.length=0;layer.remove();
  }};
}
