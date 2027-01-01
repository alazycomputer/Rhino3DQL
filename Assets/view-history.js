// SPDX-License-Identifier: GPL-3.0-or-later
// Camera history belongs to a viewport slot, independent of its current projection.
export function createViewHistory({capture,restore,state,notify}) {
  const stacks = new Map();
  let pending, lastWheel = 0;
  function stack() {
    if (!stacks.has(state.activeViewport)) stacks.set(state.activeViewport,{back:[],forward:[]});
    return stacks.get(state.activeViewport);
  }
  function sync() {
    const {back,forward}=stack();
    state.canUndoView=!!back.length;
    state.canRedoView=!!forward.length;
    notify();
  }
  function changed(a,b) {
    const c=a.camera, d=b.camera;
    return a.view!==b.view || a.twoPoint!==b.twoPoint || a.ortho!==b.ortho ||
      a.savedViewIndex!==b.savedViewIndex || a.target.distanceToSquared(b.target)>1e-16 ||
      c.position.distanceToSquared(d.position)>1e-16 || c.up.distanceToSquared(d.up)>1e-16 ||
      c.zoom!==d.zoom || c.fov!==d.fov || c.top!==d.top ||
      (c.view?.enabled ? c.view.offsetY : 0)!==(d.view?.enabled ? d.view.offsetY : 0) ||
      (c.view?.enabled ? c.view.offsetX : 0)!==(d.view?.enabled ? d.view.offsetX : 0);
  }
  function commit() {
    if (!pending) return;
    const entry=pending;
    pending=null;
    if (!changed(entry,capture())) return;
    const {back,forward}=stack();
    back.push(entry);
    if (back.length>50) back.shift();
    forward.length=0;
    sync();
  }
  function begin(wheel=false) {
    if (!state.loaded) return;
    commit();
    const now=performance.now();
    const join=wheel && lastWheel && now-lastWheel<300;
    lastWheel=wheel ? now : 0;
    if (!join) pending=capture();
  }
  function run(fn) {
    begin();
    fn();
    commit();
  }
  function step(redo) {
    commit();
    lastWheel=0;
    const {back,forward}=stack();
    const source=redo?forward:back;
    if (!source.length) return;
    (redo?back:forward).push(capture());
    restore(source.pop());
    sync();
  }
  function reset() {
    stacks.clear(); pending=null; lastWheel=0; sync();
  }
  function switchSlot() { lastWheel=0; sync(); }
  function moveSlot(slot) {
    const previous=stack();
    stacks.delete(state.activeViewport);
    stacks.set(slot,previous);
    lastWheel=0;
  }
  return {begin,commit,run,step,reset,switchSlot,moveSlot};
}
