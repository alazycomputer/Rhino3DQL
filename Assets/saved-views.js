// SPDX-License-Identifier: GPL-3.0-or-later
// rhino3dm exposes viewport IDs, but its JS settings bindings omit ActiveViewId.
// Walk only the settings chunk headers. Layout follows ON_3dmSettings::Read_v2.
export function activeViewId(buffer, version) {
  const data = new DataView(buffer);
  const header = version >= 50 ? 12 : 8;
  function chunk(at, limit) {
    if (at + header > limit) return null;
    const type = data.getUint32(at, true), start = at + header;
    let length = 0;
    if (!(type & 0x80000000)) {
      if (header === 12 && data.getUint32(at + 8, true) !== 0) return null;
      length = data.getUint32(at + 4, true);
    }
    return start + length <= limit ? { type, start, end: start + length } : null;
  }
  function find(type, at, end) {
    while (at < end) {
      const c = chunk(at, end);
      if (!c || c.type === 0xffffffff) break;
      if (c.type === type) return c;
      at = c.end;
    }
  }
  const table = find(0x10000015, 32, data.byteLength);
  const attrs = table && find(0x20008134, table.start, table.end);
  if (!attrs || attrs.end - attrs.start < 25) return null;
  const format = data.getUint8(attrs.start);
  if (format < 0x12 || format >= 0x20) return null;
  const units = chunk(attrs.start + 25, attrs.end);
  if (!units || units.type !== 0x40008000 || units.end + 16 > attrs.end) return null;
  const bytes = new Uint8Array(buffer, units.end, 16);
  const digits = Array.from(bytes, b => b.toString(16).padStart(2, '0'));
  const part = (...idx) => idx.map(i => digits[i]).join('');
  return [part(3,2,1,0),part(5,4),part(7,6),part(8,9),part(10,11,12,13,14,15)].join('-');
}

export function usableView(view) {
  const vector = v => Array.isArray(v) && v.length === 3 && v.every(n => Number.isFinite(n) && Math.abs(n) < 1e30);
  if (!view || !vector(view.location) || !vector(view.direction) || !vector(view.up)) return false;
  const [x,y,z] = view.direction, [a,b,c] = view.up;
  if (Math.hypot(y*c-z*b,z*a-x*c,x*b-y*a) < 1e-10) return false;
  const f = view.frustum;
  return f && ['left','right','top','bottom','near','far'].every(k => Number.isFinite(f[k]))
    && f.right > f.left && f.top > f.bottom && f.near > 0 && f.far > f.near;
}
