// SPDX-License-Identifier: GPL-3.0-or-later
import { locale } from './language.js';
import { icon } from './tool-icons.js';

const text = (en,zh)=>locale==='zh-CN'?zh:en;
const $ = id=>document.getElementById(id);

function wireColumns(panel) {
  const header = panel.querySelector('.columns');
  const scroll = panel.querySelector('.tree-scroll');
  const minimum=[64,17,17,31,35];
  const maximum=[1024,72,72,145,300];
  const grips=[];
  let widths=null;
  const titles=[text('Name','名称'),text('Visibility','可见性'),text('Lock','锁定'),
    text('Color','颜色'),text('Count or type','数量或类型')];

  function render() {
    const available=scroll.clientWidth;
    if (!available) return;
    const defaults = available<222 ? [0,17,17,31,35] : [0,21,21,37,45];
    const values=widths?widths.slice():defaults;
    // The name column takes spare space as the dock grows. A large
    // explicit width scrolls horizontally instead of crushing other cells.
    const occupied=values.slice(1).reduce((a,b)=>a+b,0);
    values[0]=Math.max(minimum[0],values[0],available-occupied);
    panel.style.setProperty('--tree-width',values.reduce((a,b)=>a+b,0)+'px');
    panel.style.setProperty('--tree-grid',values.map(n=>n+'px').join(' '));
    grips.forEach((el,i)=>el.setAttribute('aria-valuenow',values[i]));
    return values;
  }
  function reset() { widths=null; scroll.scrollLeft=0; render(); }
  function resize(start,i,value) {
    const w=Math.round(Math.max(minimum[i],Math.min(maximum[i],value)));
    widths=start.slice();
    widths[i]=w;
    if (i<4) widths[4]=Math.max(minimum[4],start[4]+start[i]-w);
    render();
  }
  titles.forEach((label,i)=>{
    const grip=document.createElement('div');
    grip.className='column-grip';
    grip.tabIndex=0;
    grip.setAttribute('role','separator');
    grip.setAttribute('aria-orientation','vertical');
    grip.setAttribute('aria-label',label);
    grip.setAttribute('aria-valuemin',minimum[i]);
    grip.setAttribute('aria-valuemax',maximum[i]);
    grip.title=label+text(' · Drag to resize, double-click to reset all columns',' · 拖动调整宽度，双击重置所有列');
    grip.style.gridColumn=(i+1)+' / '+(i+2);
    let drag=null;
    grip.onpointerdown=e=>{
      if (e.button!==0) return;
      e.preventDefault();
      grip.setPointerCapture(e.pointerId);
      drag={x:e.clientX,widths:render()};
    };
    grip.onpointermove=e=>{
      if (drag && grip.hasPointerCapture(e.pointerId)) resize(drag.widths,i,drag.widths[i]+e.clientX-drag.x);
    };
    grip.onlostpointercapture=()=>{drag=null;};
    grip.ondblclick=reset;
    grip.onkeydown=e=>{
      if (!['ArrowLeft','ArrowRight','Enter'].includes(e.key)) return;
      e.stopPropagation();e.preventDefault();
      if (e.key==='Enter') return reset();
      const values=render();
      resize(values,i,values[i]+(e.key==='ArrowRight'?8:-8));
    };
    grips.push(grip);
    header.append(grip);
  });
  new ResizeObserver(render).observe(scroll);
  render();
}

export function wireLayerTools({state,updateVisibility,prune}) {
  const panel=$('treePanel');
  wireColumns(panel);
  const toolbar=panel.querySelector('.panel-tools');
  const states=new Map();
  const button=document.createElement('button');
  button.id='layerStates';
  button.title=text('Layer states','图层状态');
  button.setAttribute('aria-label',button.title);
  button.setAttribute('aria-expanded','false');
  button.setAttribute('aria-controls','layerStateMenu');
  button.append(icon('layers'));
  const menu=document.createElement('div');
  menu.id='layerStateMenu';
  menu.hidden=true;
  menu.setAttribute('role','dialog');
  menu.setAttribute('aria-label',button.title);
  const title=document.createElement('strong');
  title.textContent=button.title;
  const form=document.createElement('div');
  const input=document.createElement('input');
  input.id='layerStateName';
  input.maxLength=60;
  input.placeholder=text('State name','状态名称');
  input.setAttribute('aria-label',input.placeholder);
  const save=document.createElement('button');
  save.id='layerStateSave';
  const note=document.createElement('small');
  note.textContent=text('Visibility and locks · This preview only','可见性和锁定 · 仅限本次预览');
  const list=document.createElement('div');
  list.id='layerStateList';
  form.append(input,save);
  menu.append(title,form,note,list);
  toolbar.append(button);
  toolbar.after(menu);

  function close() {
    menu.hidden=true;
    button.setAttribute('aria-expanded','false');
    input.value='';
  }
  function enableSave() {
    const exists=states.has(input.value.trim());
    save.textContent=exists?text('Update','更新'):text('Save','保存');
    save.disabled=!state.loaded || !input.value.trim() || (!exists && states.size>=32);
    save.title=states.size>=32&&!exists?text('32 states saved. Update or delete one.','最多保存32个状态，请更新或删除已有状态。'):save.textContent;
  }
  function draw() {
    list.replaceChildren();
    for (const [label,bits] of states) {
      const item=document.createElement('div');
      const restore=document.createElement('button');
      restore.dataset.restore=label;
      restore.textContent=label;
      restore.title=text('Restore ','恢复 ')+label;
      restore.onclick=()=>{
        close();
        state.layers.forEach((layer,i)=>{
          layer.on=!!(bits[i]&1);
          layer.locked=!!(bits[i]&2);
        });
        state.isolated=false;
        prune();updateVisibility();
      };
      const drop=document.createElement('button');
      drop.title=text('Delete ','删除 ')+label;
      drop.setAttribute('aria-label',drop.title);
      drop.textContent='×';
      drop.onclick=()=>{states.delete(label);draw();input.focus();};
      item.append(restore,drop);
      list.append(item);
    }
    enableSave();
  }
  save.onclick=()=>{
    if (save.disabled) return;
    const bits=Uint8Array.from(state.layers,l=>(l.on?1:0)|(l.locked?2:0));
    states.set(input.value.trim(),bits);
    input.value='';draw();input.focus();
    list.scrollTop=list.scrollHeight;
  };
  input.oninput=enableSave;
  menu.onkeydown=e=>{
    e.stopPropagation();
    if (e.key==='Escape') { e.preventDefault(); close();button.focus(); }
    else if (e.key==='Enter' && e.target===input && !e.isComposing) {e.preventDefault();save.click();}
  };
  button.onclick=()=>{
    if (!menu.hidden) return close();
    menu.hidden=false;
    button.setAttribute('aria-expanded','true');
    draw();input.focus();
  };
  document.addEventListener('pointerdown',e=>{
    if (!menu.hidden && !menu.contains(e.target) && !button.contains(e.target)) close();
  });
  new MutationObserver(()=>{if (panel.hidden) close();}).observe(panel,{attributes:true,attributeFilter:['hidden']});
  return {reset(){states.clear();list.replaceChildren();close();}};
}
