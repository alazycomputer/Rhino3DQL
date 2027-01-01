// SPDX-License-Identifier: GPL-3.0-or-later
import { version } from '../package.json';
import { t } from './language.js';

export function wirePluginUpdates(host) {
  const $=id=>document.getElementById(id);
  const installed=host && new URLSearchParams(location.search).get('v');
  const current=/^\d+\.\d+\.\d+$/.test(installed) ? installed : version;
  $('pluginVersion').textContent='Rhino3DQL v'+current;
  if (!host) return;
  const button=$('pluginUpdate'), label=$('pluginUpdateText');
  const auto=$('autoUpdates'), key='Rhino3DQL.checkUpdates';
  button.hidden=auto.parentElement.hidden=false;
  try {auto.checked=localStorage.getItem(key)!=='off';} catch {}
  let checking=false, requested=false, available='', timer, timeout;
  function show(message,tip=message) {
    label.textContent=message;
    button.title=tip;
    button.classList.toggle('available',!!available);
    button.setAttribute('aria-busy',checking);
    button.disabled=checking;
  }
  function rest() {
    if (available) show(t('updateAvailable'),t('openRelease',available));
    else show(t('checkUpdates'),t('updatePrivacy'));
  }
  function feedback(key) {
    show(t(key));
    clearTimeout(timer);
    timer=setTimeout(rest,4500);
  }
  function check(manual) {
    if (checking) return;
    clearTimeout(timer);
    checking=true; requested=manual;
    if (manual) show(t('checkingUpdates'));
    timeout=setTimeout(()=>{
      checking=false;
      if (requested) feedback('updatesUnavailable');
      else rest();
    },12000);
    host.postMessage({type:'checkUpdates',manual});
  }
  host.addEventListener('message',({data})=>{
    if (data?.type!=='pluginUpdate') return;
    clearTimeout(timeout);clearTimeout(timer);
    checking=false;
    if (data.status==='openFailed') return feedback('openReleaseFailed');
    if (data.status==='available' && /^\d+\.\d+\.\d+$/.test(data.version)) {
      available=data.version;
      rest();
    } else if (data.status==='current') {
      available='';
      if (requested) feedback('currentVersion');
      else rest();
    } else if (requested) feedback('updatesUnavailable');
    else rest();
  });
  button.onclick=()=>{
    if (available) host.postMessage({type:'openRelease'});
    else if (checking) {requested=true;show(t('checkingUpdates'));}
    else check(true);
  };
  auto.onchange=()=>{
    try { localStorage.setItem(key,auto.checked?'on':'off'); } catch {}
    if (auto.checked) check(false);
  };
  rest();
  // The host fetches release metadata only. Keep it out of the startup path.
  return ()=>{if (auto.checked) check(false);};
}
