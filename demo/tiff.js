// SPDX-License-Identifier: GPL-3.0-or-later
// Baseline little-endian TIFF. The viewer already composites the background
// into the canvas, so use one uncompressed, interleaved 24-bit RGB strip.
export function encodeTiff(canvas) {
  const {width, height} = canvas;
  const context = canvas.getContext('2d');
  const short = 3, long = 4, rational = 5;
  const ifd = 8, count = 13;
  const bits = ifd + 2 + count * 12 + 4;
  const xRes = bits + 6, yRes = xRes + 8, pixels = yRes + 8;
  const header = new DataView(new ArrayBuffer(pixels));
  const u16 = (p, value) => header.setUint16(p, value, true);
  const u32 = (p, value) => header.setUint32(p, value, true);
  u16(0, 0x4949);
  u16(2, 42);
  u32(4, ifd);
  u16(ifd, count);
  let at = ifd + 2;
  function field(tag, type, value, length = 1) {
    u16(at, tag);
    u16(at + 2, type);
    u32(at + 4, length);
    u32(at + 8, value);
    at += 12;
  }
  field(256, long, width);
  field(257, long, height);
  field(258, short, bits, 3);
  field(259, short, 1);     // No compression
  field(262, short, 2);     // RGB
  field(273, long, pixels);
  field(277, short, 3);
  field(278, long, height);
  field(279, long, width * height * 3);
  field(282, rational, xRes);
  field(283, rational, yRes);
  field(284, short, 1);     // Chunky pixels
  field(296, short, 2);     // Inches
  u32(at, 0);
  for (const p of [bits, bits + 2, bits + 4]) u16(p, 8);
  for (const p of [xRes, yRes]) {
    u32(p, 96);
    u32(p + 4, 1);
  }

  // Read a few rows at a time to avoid a full-size RGBA allocation at 3x.
  const parts = [header.buffer];
  for (let y = 0; y < height; y += 64) {
    const rows = Math.min(64, height - y);
    const rgba = context.getImageData(0, y, width, rows).data;
    const rgb = new Uint8Array(width * rows * 3);
    for (let i = 0, j = 0; i < rgba.length; i += 4) {
      rgb[j++] = rgba[i];
      rgb[j++] = rgba[i + 1];
      rgb[j++] = rgba[i + 2];
    }
    parts.push(rgb);
  }
  return new Blob(parts, {type: 'image/tiff'});
}
