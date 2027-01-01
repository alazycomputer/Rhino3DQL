// SPDX-License-Identifier: GPL-3.0-or-later
import { t } from './language.js';
import { demo } from './demo.js';

const $ = id=>document.getElementById(id);
const ranges={hiddenStrength:[0,100,5,70],ao:[0,160,5,55],exposure:[50,180,5,100],env:[0,200,5,100],
  shadowStrength:[0,100,5,85],softness:[0,100,5,45]};
const checks=['groundPlane','textures','antiAlias','adaptive'];
const slots=['iso','top','front','right'];
const defaults={iso:'original',top:'wire',front:'shaded',right:'shaded'};
const key='Rhino3DQL.display.1';
const shadowModes=['original','arctic','artistic','concept'];
const affects={
  hiddenStrength:['technical'], ao:['original','arctic'],
  env:[...shadowModes,'color','clay'], exposure:[...shadowModes,'color','clay','shaded','ghosted','xray'],
  groundPlane:shadowModes, shadowStrength:shadowModes, softness:shadowModes,
  textures:['original','flat','artistic','concept'],
  antiAlias:[...shadowModes,'pen','technical']
};

export function createDisplaySettings(state,renderer,refresh) {
  const settings={},controls=[];
  const panel=$('displayPanel');
  const modes=Array.from($('displayMode').options,o=>o.value);
  function syncPanel(){
    for (const f of controls) f();
  }
  function save() {
    if (!demo) try {localStorage.setItem(key,JSON.stringify({settings,modes:state.modes}));} catch {}
  }
  function reset(saved={}) {
    state.modes={...defaults};
    for (const slot of slots) {
      const mode=saved?.modes?.[slot];
      if(modes.includes(mode)) state.modes[slot]=mode;
    }
    for (const [id,[min,max,,fallback]] of Object.entries(ranges)) {
      const value=saved?.settings?.[id];
      settings[id]=Number.isFinite(value) && value>=min && value<=max ? value : fallback;
    }
    for (const id of checks) settings[id]=saved?.settings?.[id]!==false;
    state.mode=state.modes[state.activeViewport];
    syncPanel();
  }
  let saved;
  if(!demo) try {saved=JSON.parse(localStorage.getItem(key));} catch {}
  reset(saved);
  const mode=document.createElement('select');
  mode.id='panelMode';
  mode.setAttribute('aria-label',t('displayMode'));
  for (const item of $('displayMode').options) mode.add(new Option(item.textContent,item.value));
  mode.onchange=()=>refresh(mode.value);
  controls.push(()=>mode.value=state.mode);
  const sync=document.createElement('button');
  sync.id='syncModes';
  sync.textContent=t('syncModes');
  sync.onclick=()=>refresh(state.mode,true);
  panel.append(mode,sync);
  const weight=$('penWeight');
  const pen=document.createElement('label'), slider=weight.cloneNode(), value=document.createElement('output');
  slider.id='panelPenWeight';
  pen.className='display-setting';
  pen.append(t('lineWeight'),value,slider);
  slider.oninput=()=>{weight.value=slider.value;weight.dispatchEvent(new Event('input'));};
  slider.onchange=()=>weight.dispatchEvent(new Event('change'));
  controls.push(()=>{
    pen.hidden=!['pen','technical'].includes(state.mode);
    slider.value=weight.value;
    value.value=weight.valueAsNumber.toFixed(2)+' px';
  });
  panel.append(pen);
  for (const id of [...Object.keys(ranges),...checks]) {
    const label=document.createElement('label'),input=document.createElement('input');
    label.className='display-setting';
    label.textContent=t(id);
    controls.push(()=>label.hidden=!!affects[id]&&!affects[id].includes(state.mode)); input.id=id;
    if (ranges[id]) {
      input.type='range';
      [input.min,input.max,input.step]=ranges[id];
      const out=document.createElement('output');
      label.append(out,input);
      controls.push(()=>{input.value=settings[id];out.value=settings[id]+'%';});
    } else {
      input.type='checkbox';
      label.prepend(input);
      controls.push(()=>input.checked=settings[id]);
    }
    input.oninput=()=>{
      settings[id]=ranges[id]?input.valueAsNumber:input.checked;
      syncPanel();save();refresh();
    };
    panel.append(label);
  }
  const restore=document.createElement('button');
  restore.id='resetDisplay';restore.textContent=t('resetDisplay');
  restore.onclick=()=>{
    weight.value='1';
    weight.dispatchEvent(new Event('input'));
    weight.dispatchEvent(new Event('change'));
    reset();save();refresh(state.mode);
  };
  const diagnostics=document.createElement('details'), title=document.createElement('summary'), details=document.createElement('p');
  title.textContent=t('graphics');
  diagnostics.append(title,details);
  diagnostics.ontoggle=()=>{
    if (!diagnostics.open) return;
    const gl=renderer.getContext(), info=renderer.info;
    details.textContent=[gl.getParameter(gl.VERSION),gl.getParameter(gl.RENDERER),
      'MSAA ×'+gl.getParameter(gl.SAMPLES),'Max texture '+renderer.capabilities.maxTextureSize+' px',
      'Geometry '+info.memory.geometries+' · Textures '+info.memory.textures,
      'Instances '+(state.batched||0)+' · DPR '+renderer.getPixelRatio().toFixed(2)].join('\n');
  };
  panel.append(restore,diagnostics,$('autoUpdates').parentElement);syncPanel();
  return { settings,save,syncPanel };
}
