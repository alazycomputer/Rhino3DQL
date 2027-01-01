// SPDX-License-Identifier: GPL-3.0-or-later
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');

// Exercise the in-page Save image dialog, including the actual downloads.
module.exports = async function checkExports(frame, kind) {
  const stem = kind === 'victoria' ? 'codex_victoria' : 'Japanese_Village';
  const images = {};
  for (const format of ['png','jpg','tiff']) {
    await frame.click('#openSnippet');
    await frame.selectOption('#snippetFormat', format);
    await frame.selectOption('#snippetScale', '0.5');
    const [download] = await Promise.all([
      frame.page().waitForEvent('download', {timeout:15000}),
      frame.click('#saveSnippet')
    ]);
    assert.match(download.suggestedFilename(), new RegExp('^' + stem + '_Snippet_[0-9]{8}_[0-9]{6}[.]' + format + '$'));
    images[format] = await fs.readFile(await download.path());
    if (process.argv.includes('--keep-exports')) {
      const dir = path.join(__dirname,'..','dist','demo-exports');
      await fs.mkdir(dir, {recursive:true});
      await download.saveAs(path.join(dir,kind + '.' + format));
    }
    await download.delete();
  }
  const {tiff, png, jpg} = images;
  assert.equal(tiff.readUInt32LE(0), 0x002a4949);
  const fields = new Map();
  const index = tiff.readUInt32LE(4);
  for (let i = 0; i < tiff.readUInt16LE(index); i++) {
    const pos = index + 2 + 12*i;
    fields.set(tiff.readUInt16LE(pos), tiff.readUInt32LE(pos+8));
  }
  const width=fields.get(256), height=fields.get(257);
  assert(width > 0 && height > 0);
  assert.equal(fields.get(259), 1);
  assert.equal(fields.get(262), 2);
  assert.equal(fields.get(277), 3);
  assert.equal(fields.get(279), width * height * 3);
  assert.equal(fields.get(273)+fields.get(279), tiff.length);
  assert.equal(png.readUInt32BE(0), 0x89504e47);
  assert.equal(jpg.readUInt16BE(0), 0xffd8);
  const result = await frame.page().evaluate(async ({png,jpg,rgb,width,height}) => {
    const bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
    const ctx = new OffscreenCanvas(width,height).getContext('2d');
    for (const data of [jpg,png]) {
      const bitmap = await createImageBitmap(new Blob([bytes(data)]));
      if (bitmap.width !== width || bitmap.height !== height) return 'Different dimensions';
      ctx.drawImage(bitmap,0,0);
      bitmap.close();
    }
    const rgba = ctx.getImageData(0,0,width,height).data, raw = bytes(rgb);
    let matches = 0;
    for (let i = 0, j = 0; i < raw.length; i+=3, j+=4) {
      if (raw[i]===rgba[j] && raw[i+1]===rgba[j+1] && raw[i+2]===rgba[j+2]) matches++;
    }
    return matches/(width*height);
  }, {png:png.toString('base64'), jpg:jpg.toString('base64'),
      rgb:tiff.subarray(fields.get(273)).toString('base64'), width, height});
  assert(result > .99, 'TIFF and PNG pixels disagree: ' + result);
  console.log('PASS',kind, 'PNG, JPEG and TIFF downloads',width,height,'RGB agreement',result);
};
