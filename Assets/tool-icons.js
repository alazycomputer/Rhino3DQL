// SPDX-License-Identifier: GPL-3.0-or-later
// Original 24-unit drawings. Keep the reference geometry neutral and use color
// on the face, selection or tool affected by each command.
const path = (d, fill = 'none', stroke = 'currentColor') => '<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'"/>';
const circle = (x,y,r,fill) => '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'"/>';
const metal = 'url(#steel)', gold = 'url(#yellow)', blue = 'url(#blue)', orange = 'url(#orange)';
const cube = (a=metal,b=metal,c=metal) =>
  path('M2 6.8 12 2l10 4.8-10 5z',a)+path('M2 6.8v10.4l10 5V11.8z',b)+path('M22 6.8v10.4l-10 5V11.8z',c);
const lens = (content,fill='#ffffff75') => path('M9 15 2 22l-1-1 7-7z',metal)+circle(14.5,9.5,7.3,fill)+content;
const bulb = fill => path('M9 16C9 13 5 12 5 8a7 7 0 0 1 14 0c0 4-4 5-4 8Z',fill)+path('M9 17h6v3l-2 2h-2l-2-2zm0 2h6',metal);
const sheet = path('M5 2h10l4 4v16H5z',metal)+path('M15 2v5h4M8 11h8m-8 4h8m-8 4h5');
const grid = path('M1 15 10 4l13 5-9 11Z',metal)+path('m4 11 13 5M7 8l13 5M5 17 14 6M10 18l9-11');
const arrow = path('M4 2v18l5-5 4 7 3-2-4-7h7Z',metal);
const sphere = fill => circle(12,12,10,fill)+path('M5 10Q6 5 11 5','none','#ffffffbb');
const icons = {
  pointer:arrow, properties:sheet,
  distance:path('M2 17 17 2l5 5L7 22Z',gold)+path('m5 14 3 3m0-6 2 2m1-5 3 3m0-6 2 2'),
  angle:path('M20 4 3 20h19 M10 14q3 2 3 6')+circle(3,20,2,orange)+circle(20,4,2,blue),
  dimensions:cube('none','none',metal)+path('M1 10V2h8m6 0h8v8M1 14v8h8m6 0h8v-8','none','#349beb'),
  clearMeasure:path('M2 16 16 2l5 5L7 21Z',gold)+path('M12 12l10 10m0-10L12 22','none','#dd4444'),
  selectAll:path('M2 2h20v20H2Z',metal)+path('M5 5h6v6H5Zm8 0h6v6h-6Zm-8 8h6v6H5Zm8 0h6v6h-6Z',gold),
  invert:circle(12,12,10,metal)+path('M12 2a10 10 0 0 1 0 20Z',gold),
  similar:circle(8,8,5,gold)+circle(16,16,5,gold)+path('M3 20h6m-3-3v6'),
  byType:path('M3 2h10v10H3Zm8 10h10v10H11Z',blue)+circle(17,7,3,gold),
  byLayer:path('m2 9 9-5 11 5-10 5Z',gold)+path('m2 14 10 5 10-5M2 18l10 5 10-5'),
  displaySettings:path('M2 3h20v14H2ZM12 17v4M6 21h12',metal)+path('M5 8h14M5 12h14')+circle(8,8,2,blue)+circle(16,12,2,orange),
  syncModes:path('M2 3h20v18H2Z M12 3v18M2 12h20',metal)+circle(12,12,5,blue)+path('M9 12l2 2 4-4'),
  technical:cube('none',metal,'none')+path('M2 2v20M22 2v20M1 19h22M1 5h22','none','#4299da'),
  xray:cube('#89e5ff88','#4488ff55','#3186ea66')+path('M3 17l9-5V2m0 10 9 5','none','#68cfff'),
  artistic:path('M6 17 19 2l3 3L9 19Z',gold)+path('M10 18Q9 23 1 22q3-2 3-5t6 1Z',blue),

  pan:path('M8 20C6 16 1 12 2 10Q3 8 7 12L5 5Q5 2 8 4l2 6-1-7Q10 0 12 2l1 8V3q2-3 3 0v8l2-6q2-2 3 0l-1 9-3 6v2H9Z',metal),
  orbit:path('M2 12a10 4 0 1 0 20 0 10 4 0 1 0-20 0M12 2a4 10 0 1 0 0 20 4 10 0 1 0 0-20')+path('M5 12 1 9v6Z',blue)+circle(12,12,1.7,orange),
  zoomIn:lens(path('M10 9.5h9M14.5 5v9')), zoomOut:lens(path('M10 9.5h9')),
  zoomWindow:lens(path('M10 6.5h9v6h-9Z',blue)),
  zoomTarget:lens(circle(14.5,9.5,3.6,orange)+path('M9 9.5h11M14.5 4v11')),
  undoView:path('M2 4h20v16H2Z',metal)+path('M3 12 11 5v4q10-1 9 10c-3-5-5-5-9-5v4Z',blue),
  redoView:path('M2 4h20v16H2Z',metal)+path('M21 12 13 5v4Q3 8 4 19c3-5 5-5 9-5v4Z',blue),
  zoomSelected:lens(circle(14.5,9.5,4,gold)),
  fit:circle(12,12,6,metal)+path('M2 8V2h6L2 8m14-6h6v6Zm6 14v6h-6Zm-14 6H2v-6z','currentColor'),
  four:path('M2 3h20v18H2z',metal)+path('M12 3h10v9H12Z',blue)+path('M12 3v18M2 12h20'),
  single:path('M2 3h20v18H2z',metal)+path('M2 3h20v4H2z',blue),
  iso:cube(blue,'#74c0fc','#339af0'), top:cube(blue), front:cube(metal,blue),right:cube(metal,metal,blue),
  left:cube(metal,metal,'#ced4da')+path('M1 6 6 2v3h6v2H6v3Z',blue),
  back:cube()+path('M22 5 17 1v3h-6v2h6v3Z',blue),
  bottom:cube()+path('M2 17l10-5 10 5-10 5Z',blue),
  projection:path('M2 7 22 2v20L2 17Z',metal)+path('M2 7h10v10H2Z',blue)+path('M12 7 22 2M12 17l10 5'),
  parallel:path('M9 3h13v13H9Z',metal)+path('M2 9 9 3m6 6 7-6m-7 18 7-5')+path('M2 9h13v12H2Z',blue),
  twoPoint:path('M1 12 12 2l11 10-11 10Z M1 12h22')+path('M5 8 12 2v20l-7-6Z',metal)+path('M12 2l7 6v8l-7 6Z',blue),
  layers:path('m2 11 12 4 8-4v6l-8 5-11-5z',blue)+path('m2 7 12 4 8-4v6l-8 5-11-5z',metal)+path('M2 2 22 7l-8 6L3 9z','#ff6b6b'),
  objects:circle(8,14,7,blue)+path('M12 4h10v10H12Z',gold)+path('M17 10l6 12H11z','#b197fc'),
  views:path('M2 5h20v15H2z',metal)+path('M5 8h14v9H5z',blue)+path('M5 17l6-6 4 4 2-2 2 4Z','#94d82d')+circle(16,10,1.5,gold),
  sun:circle(12,12,6,orange)+path('M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2','none','#f59f00'),
  snippet:path('M1 7h5l2-4h8l2 4h5v13H1Z',metal)+circle(12,13,5,'#495057')+circle(12,13,3,blue)+path('M3 5h3v2H3z',gold),
  immersive:path('M9 3H2v7M2 3l8 8M15 3h7v7m0-7-8 8M2 14v7h7m-7 0 8-8m12 1v7h-7m7 0-8-8'),
  panels:path('M1 3h22v18H1z',metal)+path('M15 3h8v18h-8Z',blue)+path('M17 7h4m-4 4h4m-4 4h4'),
  theme:circle(12,12,10,metal)+path('M12 2a10 10 0 0 1 0 20Z','#495057'),
  grid, section:cube()+path('M1 13 11 7l12 5-10 6Z','#8ce99acc')+path('M2 8v9l10 5 10-5v-6'),
  showAll:bulb(gold),hide:bulb('#91a7bc')+path('M2 22 22 2','none','#fa5252'),
  isolate:circle(12,12,9,'none')+circle(12,12,5,gold)+path('M12 1v4m0 14v4M1 12h4m14 0h4'),
  restore:path('M5 9a8 8 0 1 1 0 7l-2 1a10 10 0 1 0 0-9L1 6v7l7-2z',blue),
  locked:path('M6 10V7a6 6 0 1 1 12 0v3h-3V7a3 3 0 1 0-6 0v3Z',metal)+path('M4 10h16v12H4Z',gold)+path('M12 15v3'),
  unlocked:path('M9 11V7a6 6 0 0 1 12 0v1h-3V7a3 3 0 0 0-6 0v4Z',metal)+path('M2 11h14v11H2Z',gold),
  onlyOn:path('M2 3h20l-8 10v7l-4 2v-9z',blue),
  expand:path('M3 3h18v18H3z',metal)+path('M6 12h12M12 6v12'),
  collapse:path('M3 3h18v18H3z',metal)+path('M6 12h12'),
  clear:path('M5 3 12 10 19 3 21 5 14 12 21 19 19 21 12 14 5 21 3 19 10 12 3 5Z',metal),
  wire:cube('none','none','none')+path('M2 17l10-5V2m0 10 10 5'),
  shaded:sphere(metal), original:sphere(orange), flat:sphere('#ffd8a8'),
  ghosted:circle(9,14,8,'#74c0fc70')+circle(15,10,8,'#d0ebff88'),
  pen:path('m3 21 1-9 7-5 6 6-5 7Z',metal)+path('m11 7 6-6 6 6-6 6z','#495057')+path('m3 21 6-6')+circle(10,14,1.5,'#343a40'),
  concept:path('m2 10 10-6 10 6v10H2Z','#ffe8cc')+path('M2 10h20L12 4Z',blue)+path('M6 20v-7h5v7M15 14h4v3h-4Z',metal),
  arctic:sphere('#f1f3f5')+path('M12 5v14M6 9l12 6M6 15l12-6','none','#74c0fc'),
  clay:sphere('#e3bfa6'),color:circle(12,8,6,'#ff6b6b')+circle(7,15,6,'#a9e34b')+circle(17,15,6,blue)
};
export function installIcons() {
  const gradients = { steel:['#ffffff','#9ba6b1'], blue:['#d0ebff','#4dabf7'], yellow:['#fff9db','#ffcb19'], orange:['#fff4e6','#ff811c'] };
  const defs = Object.entries(gradients).map(([id,[a,b]]) =>
    '<radialGradient id="'+id+'" cx="28%" cy="22%" r="76%"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></radialGradient>').join('');
  const symbols = Object.entries(icons).map(([id, content])=>
    '<symbol id="icon-'+id+'" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round">'+content+'</symbol>').join('');
  document.body.insertAdjacentHTML('beforeend','<svg width="0" height="0" aria-hidden="true" style="position:absolute"><defs>'+defs+symbols+'</defs></svg>');
}
export function icon(name) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns,'svg');
  svg.setAttribute('aria-hidden','true');
  svg.setAttribute('class','icon');
  const use = document.createElementNS(ns,'use');
  use.setAttribute('href','#icon-'+name);
  svg.append(use);
  return svg;
}
