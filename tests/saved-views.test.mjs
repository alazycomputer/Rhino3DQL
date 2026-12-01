import test from 'node:test';
import assert from 'node:assert/strict';
import { activeViewId, usableView } from '../Assets/saved-views.js';

// Build the settings attributes prefix containing a viewport UUID, including a
// short chunk (whose value is inline) and the length-prefixed page units chunk.
function settingsFixture(version) {
  const header = version < 50 ? 8 : 12;
  const buffer = new ArrayBuffer(32 + 4 * header + 25 + 8 + 16);
  const view = new DataView(buffer);
  function chunk(at, type, size) {
    view.setUint32(at, type, true);
    view.setUint32(at + 4, size, true);
    return at + header;
  }
  const table = chunk(32, 0x10000015, buffer.byteLength - 32 - header);
  const attrsAt = chunk(table, 0xa0000038, 999);
  const attrs = chunk(attrsAt, 0x20008134, buffer.byteLength - attrsAt - header);
  view.setUint8(attrs, 0x17);
  const units = chunk(attrs + 25, 0x40008000, 8);
  new Uint8Array(buffer, units + 8).set(Array.from({length:16}, (_, i) => i));
  return buffer;
}

test('active UUID respects 3DM chunk widths, inline values and GUID byte order', () => {
  for (const version of [4, 50, 90]) {
    const buffer = settingsFixture(version);
    assert.equal(activeViewId(buffer, version), '03020100-0504-0706-0809-0a0b0c0d0e0f');
    assert.equal(activeViewId(buffer.slice(0,-1), version), null);
    new DataView(buffer).setUint32(36, 0xffffffff, true);
    assert.equal(activeViewId(buffer, version), null);
  }
});

test('rejects missing, degenerate and non-finite camera frames', () => {
  const view = {location:[5,0,0], direction:[-1,0,0], up:[0,0,1],
    frustum:{left:-2,right:1,bottom:-1,top:1,near:1,far:20}};
  assert.ok(usableView(view));
  for (const invalid of [null, {}, {...view, up:view.direction}, {...view, location:[Infinity,0,0]},
    {...view, frustum:{...view.frustum, near:0}}]) assert.ok(!usableView(invalid));
});
