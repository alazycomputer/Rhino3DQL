// SPDX-License-Identifier: GPL-3.0-or-later
import { t } from './language.js';
import { installIcons, icon } from './tool-icons.js';
import { wireCommandLine } from './command-line.js';

const $ = id => document.getElementById(id);
const modes = {technical:'technical',xray:'xray',artistic:'artistic',wire:'wire',shaded:'shaded',original:'rendered',ghosted:'ghosted',pen:'pen',concept:'concept',arctic:'arctic',flat:'materialColors',clay:'clay',color:'objectColors'};
const views = ['iso','top','front','right','left','back','bottom'];
const tools = {
  standard:'pan orbit zoomIn zoomOut zoomWindow zoomTarget fit zoomSelected | undoView redoView | four views | hide showAll isolate section | layers properties sun',
  setView:'iso top front right left back bottom | projection twoPoint views | zoomWindow zoomTarget fit zoomSelected | undoView redoView',
  display:Object.keys(modes).join(' ') + ' | displaySettings syncModes grid section',
  select:'pointer selectAll clear invert similar byType byLayer | objects properties | zoomSelected isolate hide showAll',
  analyze:'distance angle dimensions clearMeasure | zoomSelected properties | section',
  layout:'four single | top iso front right | fit projection views',
  visibility:'hide showAll isolate restore | section grid layers objects',
  render:'original concept arctic pen technical xray artistic | displaySettings sun views | snippet immersive'
};
const panelNames = {displaySettings:'displaySettings',layers:'layers',objects:'objects',properties:'properties',views:'namedViews',sun:'sun'};
const capitalize = s => s[0].toUpperCase() + s.slice(1);

export function createWorkspace({state, chooseView, applyMode, panel, setTool, zoom, fit, zoomSelected,
  zoomWindow, zoomTarget, undoView, redoView, twoPoint, hide, clear, projection, layout, extra}) {
  installIcons();
  for (const el of document.querySelectorAll('[data-icon]')) {
    el.prepend(icon(el.dataset.icon));
    if (el.title && el.matches('button')) el.setAttribute('aria-label',el.title);
  }
  const callbacks = {
    ...extra,
    pointer:()=>setTool('pointer'), pan:()=>setTool('pan'), orbit:()=>setTool('orbit'),
    zoomIn:()=>zoom(1.35),zoomOut:()=>zoom(1/1.35),fit,zoomSelected,hide,clear,projection,
    zoomWindow,zoomTarget,undoView,redoView,twoPoint,
    four:()=>layout(true),single:()=>layout(false)
  };
  const buttonMap = {
    showAll:'showAll',isolate:'isolate',section:'sectionToggle',restore:'resetVisibility',
    grid:'grid',snippet:'openSnippet',immersive:'enterImmersive'
  };
  const commands = [];
  const actions = new Map();
  function register(key,name,label,run,aliases=[]) {
    const action = {name,label:t(label),run,aliases};
    commands.push(action);
    actions.set(key,action);
  }
  const labels = {four:'fourView',single:'singleView',projection:'projectionTip',restore:'restoreTip',snippet:'saveImage',
    showAll:'showAllTip',section:'sectionTip',grid:'gridTip',isolate:'isolateTip',fit:'fitTip'};
  const names = {distance:'Distance',angle:'Angle',dimensions:'BoundingBox',clearMeasure:'ClearMeasurements',similar:'SelSimilar',byLayer:'SelLayer',byType:'SelType',selectAll:'SelAll',invert:'Invert',four:'4View',single:'MaxViewport',orbit:'RotateView',fit:'ZoomExtents',showAll:'Show',twoPoint:'TwoPointPerspective',
    restore:'RestoreVisibility',clear:'SelNone',snippet:'ViewCaptureToFile',section:'ClippingPlane',immersive:'FullScreen',pointer:'Select'};
  const aliases = {distance:['Dist'],dimensions:['Dimensions'],fit:['ZE'],zoomSelected:['ZS'],zoomWindow:['Z','Zoom','ZW'],zoomTarget:['ZT'],twoPoint:['TwoPoint'],
    four:['4Viewports'],clear:['SelNone'],snippet:['SaveImage'],showAll:['ShowAll']};
  for (const [id,button] of Object.entries(buttonMap)) callbacks[id] = () => $(button).click();
  for (const [key,run] of Object.entries(callbacks)) {
    register(key,names[key] || capitalize(key), labels[key] || key, ()=>{
      if (['hide','zoomSelected','isolate','byType','similar'].includes(key) && !state.selected) return log(t('selectFirst'));
      run();
    },aliases[key]);
  }
  for (const [key,label] of Object.entries(panelNames))
    register(key,key==='views'?'NamedView':capitalize(key),label,()=>panel(key),key==='views'?['NamedViews']:[]);
  for (const key of views) register(key,key==='iso'?'Perspective':capitalize(key),key==='iso'?'perspective':key,()=>chooseView(key),key==='iso'?['Iso']:[]);
  for (const [key,label] of Object.entries(modes))
    register(key,key==='wire'?'Wireframe':capitalize(label),label,()=>applyMode(key));
  const input = $('commandInput');
  const log = wireCommandLine({commands,input,list:$('commandList'),history:$('commandHistory')});
  $('commandDrop').onclick = ()=>{
    input.focus();
    input.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowDown'}));
  };
  function button(key,withLabel=false) {
    const b = document.createElement('button'), action = actions.get(key);
    b.dataset.tool = key;
    b.title = action.label;
    b.setAttribute('aria-label',action.label);
    b.append(icon(key));
    if (withLabel) b.append(action.label);
    if (views.includes(key)) b.dataset.view = key;
    if (key in modes) b.dataset.mode = key;
    b.onclick = ()=>{
      log(action.name.toLowerCase()===action.label.toLowerCase()?action.name:action.name+' · '+action.label);
      action.run();
      sync();
    };
    return b;
  }
  function populate(node,keys) {
    node.replaceChildren();
    for (const key of keys.split(' ')) {
      if (key === '|') node.append(document.createElement('hr'));
      else {
        const b = button(key);
        if (key==='fit' && node===$('tools')) b.id='fit';
        node.append(b);
      }
    }
  }
  function page(key) {
    for (const b of $('toolPages').children) b.setAttribute('aria-pressed',b.dataset.page===key);
    $('toolSelector').value=key;
    flyout.replaceChildren();
    populate($('tools'),tools[key]);
    $('tools').scrollLeft = 0;
    overflow();
    sync();
  }
  for (const key of Object.keys(tools)) {
    const b = document.createElement('button');
    b.dataset.page=key;
    b.textContent=t(key);
    b.onclick=()=>page(key);
    $('toolPages').append(b);
    $('toolSelector').add(new Option(t(key),key));
  }
  $('toolSelector').onchange = e=>page(e.target.value);
  const more=$('moreTools'), flyout=$('extraTools');
  function dismiss() {
    flyout.hidden=true;
    more.setAttribute('aria-expanded','false');
  }
  function overflow() {
    dismiss();
    const row=$('tools');
    row.append(...flyout.children);
    more.hidden=true;
    if (row.scrollWidth<=row.clientWidth) return;
    more.hidden=false;
    while(row.lastElementChild && row.scrollWidth>row.clientWidth)
      flyout.prepend(row.lastElementChild);
  }
  new ResizeObserver(overflow).observe($('tools'));
  more.onclick=()=>{
    flyout.hidden=!flyout.hidden;
    more.setAttribute('aria-expanded',String(!flyout.hidden));
  };
  flyout.onclick=dismiss;
  document.addEventListener('pointerdown',e=>{
    if (!flyout.contains(e.target) && !more.contains(e.target)) dismiss();
  });
  document.addEventListener('keydown',e=>{
    if (e.key==='Escape' && !flyout.hidden) {
      dismiss();more.focus();e.preventDefault();e.stopImmediatePropagation();
    }
  });
  populate($('palette'),'pointer pan orbit fit | top iso front right left back bottom projection | wire shaded original ghosted concept pen arctic clay flat color | grid section');
  const menu = $('viewMenu');
  const popup = menu.querySelector('.view-commands');
  const restore = button('four',true);
  restore.lastChild.textContent = restore.title = t('restoreViewports');
  restore.setAttribute('aria-label', restore.title);
  $('menuLayout').append(button('single',true),restore);
  $('menuViews').append(...views.map(key=>button(key,true)),button('views',true));
  for (const key of Object.keys(modes)) $('menuModes').append(button(key,true));
  const shortcuts = { undoView:'Home',redoView:'End',zoomWindow:'Z',zoomTarget:'ZT',fit:'ZE',zoomSelected:'ZS' };
  for (const key of ['undoView','redoView','zoomWindow','zoomTarget','fit','zoomSelected']) {
    const item = button(key,true);
    if (key==='fit') item.lastChild.textContent=t('fit');
    if (shortcuts[key]) {
      const suffix = document.createElement('span');
      suffix.textContent = shortcuts[key];
      item.append(suffix);
    }
    $('menuNavigate').append(item);
  }
  $('menuNavigate').append(button('syncModes',true),button('displaySettings',true));
  // Position against the window so a short or narrow pane does not clip the menu.
  function positionMenu() {
    if (!menu.open) return;
    const r = menu.querySelector('summary').getBoundingClientRect();
    const below = innerHeight - r.bottom - 5;
    const above = r.top - 5;
    const up = below < 330 && above > below;
    popup.style.maxHeight = Math.max(1,up ? above : below)+'px';
    popup.style.left = Math.max(4,Math.min(r.left,innerWidth-popup.offsetWidth-4))+'px';
    popup.style.top = up ? 'auto' : (r.bottom+1)+'px';
    popup.style.bottom = up ? (innerHeight-r.top+1)+'px' : 'auto';
  }
  // Position before the next pointer event. A delayed toggle notification
  // can leave the old popup on top of a newly activated viewport title.
  new MutationObserver(()=>{
    if (menu.open) {
      positionMenu();
      popup.scrollTop = 0;
    } else {
      $('menuViews').open = $('menuModes').open = false;
    }
  }).observe(menu,{attributes:true,attributeFilter:['open']});
  new ResizeObserver(positionMenu).observe($('viewport'));
  window.addEventListener('resize',positionMenu);
  popup.addEventListener('click',e=>{
    if (e.target.closest('button')) menu.open=false;
  });
  menu.addEventListener('keydown',e=>{
    if (!menu.open || !['ArrowDown','ArrowUp','Home','End'].includes(e.key)) return;
    e.preventDefault();
    const items = Array.from(popup.querySelectorAll('summary,button:enabled')).filter(el=>el.getClientRects().length);
    const i = items.indexOf(document.activeElement);
    const next = {Home:0,End:items.length-1,ArrowDown:i+1,ArrowUp:i<0?-1:i-1}[e.key];
    items[(next+items.length)%items.length]?.focus();
  });
  function sync() {
    const pressed = {distance:state.tool==='distance',angle:state.tool==='angle',dimensions:state.tool==='dimensions',four:state.four,single:!state.four,section:state.section,grid:state.grid,isolate:state.isolated,
      zoomWindow:state.tool==='zoomWindow',zoomTarget:state.tool==='zoomTarget',twoPoint:state.twoPoint,
      projection:state.ortho,pan:state.tool==='pan',orbit:state.tool==='orbit',pointer:state.tool==='pointer'};
    for (const b of document.querySelectorAll('[data-tool]')) {
      const key = b.dataset.tool;
      const on = key in modes ? key===state.mode : views.includes(key) ? key===state.view : pressed[key];
      if (on!==undefined) b.setAttribute('aria-pressed',!!on);
      if (['isolate','zoomSelected','hide','clear','similar','byType'].includes(key)) b.disabled = !state.selected;
      if (key==='undoView') b.disabled=!state.canUndoView;
      if (key==='redoView') b.disabled=!state.canRedoView;
      if (key==='snippet') b.disabled=$('openSnippet').disabled;
    }
    $('fourView').setAttribute('aria-pressed',!!state.four);
    $('singleView').setAttribute('aria-pressed',!state.four);
    $('modeIcon').querySelector('use').setAttribute('href','#icon-'+state.mode);
    $('menuModes').querySelector('summary use').setAttribute('href','#icon-'+state.mode);
    $('menuLayout').querySelector('[data-tool=single]').hidden=!state.four;
    restore.hidden=!!state.four;
    for (const id of ['sectionToggle','grid','isolate']) $(id).setAttribute('aria-pressed',$(id).classList.contains('active'));
  }
  page('standard');
  const splitter=$('splitter');
  const size = width=>{
    const w=Math.min(Math.max(210,width),Math.floor(innerWidth*.5));
    $('sidebar').style.setProperty('--dock-width',w+'px');
    splitter.setAttribute('aria-valuenow',w);
  };
  splitter.onpointerdown=e=>splitter.setPointerCapture(e.pointerId);
  splitter.onpointermove=e=>{if(splitter.hasPointerCapture(e.pointerId)) size(innerWidth-e.clientX);};
  splitter.onkeydown=e=>{
    if (['ArrowLeft','ArrowRight'].includes(e.key)) {
      size($('sidebar').offsetWidth + (e.key==='ArrowLeft'?10:-10)); e.preventDefault();
    }
  };
  splitter.ondblclick=()=>$('sidebar').style.removeProperty('--dock-width');
  return {sync,log};
}

// Interactive azimuth dial. North corresponds to model +Y.
export function drawSun() {
  const c=$('sunDial'), ctx=c.getContext('2d');
  const fg=getComputedStyle(c).color;
  const a=$('azimuth').valueAsNumber*Math.PI/180;
  ctx.setTransform(2,0,0,2,188,188);
  ctx.clearRect(-94,-94,188,188);
  ctx.strokeStyle=fg; ctx.fillStyle=fg;
  ctx.font='12px Segoe UI';ctx.textAlign='center';ctx.textBaseline='middle';
  for (const [text,x,y] of [['N',0,-84],['S',0,84],['E',84,0],['W',-84,0]]) ctx.fillText(text,x,y);
  ctx.save();
  for (let i=0;i<72;i++) {
    ctx.globalAlpha=i%9===0?.9:.42;
    ctx.beginPath();ctx.moveTo(0,-72);ctx.lineTo(0,i%9===0?-61:-68);ctx.stroke();
    ctx.rotate(Math.PI/36);
  }
  ctx.restore();
  ctx.beginPath();ctx.arc(0,0,58,0,Math.PI*2);ctx.strokeStyle='#8995a5';ctx.stroke();
  ctx.save();ctx.rotate(a);
  ctx.strokeStyle='#e78a15';ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-58);ctx.stroke();
  ctx.fillStyle='#ffcf37';ctx.beginPath();ctx.arc(0,-58,8,0,2*Math.PI);ctx.fill();ctx.stroke();
  ctx.restore();
  ctx.beginPath();ctx.arc(0,0,3,0,Math.PI*2);ctx.fill();
}
