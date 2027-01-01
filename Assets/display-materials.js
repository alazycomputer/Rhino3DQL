// SPDX-License-Identifier: GPL-3.0-or-later
import * as THREE from 'three';

// The pinned 3DM loader returns normalized Rhino display RGB as Three.js working
// colors. Decode once per shared material/attribute, including block instances.
export function prepareRhinoColors(records) {
  const materials = new Set(), attributes = new Set();
  const color = new THREE.Color();
  for (const record of records) {
    const source = record.originalMaterial;
    for (const m of Array.isArray(source) ? source : [source]) {
      if (materials.has(m)) continue;
      materials.add(m);
      m.color?.convertSRGBToLinear();
      m.emissive?.convertSRGBToLinear();
      m.specularColor?.convertSRGBToLinear();
      for (const texture of [m.map, m.emissiveMap, m.sheenColorMap, m.specularColorMap]) {
        if (texture) texture.colorSpace = THREE.SRGBColorSpace;
      }
      if (!record.object.isMesh) m.toneMapped = false;
    }
    const rgb = record.object.geometry.getAttribute('color');
    if (!rgb || attributes.has(rgb)) continue;
    attributes.add(rgb);
    for (let i = 0; i < rgb.count; i++) {
      color.fromBufferAttribute(rgb, i).convertSRGBToLinear();
      rgb.setXYZ(i, color.r, color.g, color.b);
    }
    rgb.needsUpdate = true;
  }
}

function drawColor(record) {
  const c = record.color;
  return c ? new THREE.Color().setRGB(c.r / 255, c.g / 255, c.b / 255, THREE.SRGBColorSpace)
    : new THREE.Color(0xb8baba);
}

export function displayMaterial(record, source, mode) {
  if (!record.object.isMesh) {
    if (!['color','arctic','pen'].includes(mode)) return source;
    if (!source.color) return source;
    const m = source.clone();
    m.color.copy(mode === 'color' ? record.autoColor : new THREE.Color(0x53616a));
    if (mode === 'pen') m.color.set(0x000000);
    m.vertexColors = false;
    return m;
  }

  const fallback = source.name === THREE.Loader.DEFAULT_MATERIAL_NAME && !source.userData.id;
  const color = fallback && !source.vertexColors ? drawColor(record) : source.color;
  if (mode === 'original') {
    if (!fallback || source.map) return source;
    const m = source.clone();
    m.color.copy(color); m.metalness = .04; m.roughness = .65;
    return m;
  }
  if (mode === 'flat') {
    return new THREE.MeshBasicMaterial({
      color, map: source.map, vertexColors: source.vertexColors, toneMapped: false,
      side: source.side, opacity: source.opacity, transparent: source.transparent,
      alphaMap: source.alphaMap, alphaTest: source.alphaTest, depthWrite: source.depthWrite
    });
  }
  const side = THREE.DoubleSide;
  switch (mode) {
    case 'shaded':
      return new THREE.MeshLambertMaterial({ color: drawColor(record), side });
    case 'pen':
      return new THREE.MeshNormalMaterial({ side });
    case 'xray':
      return new THREE.MeshPhongMaterial({ color: 0x6bc6ef, emissive:0x103e66, side, opacity:.17,
        transparent:true, depthWrite:false, shininess:66, blending:THREE.AdditiveBlending });
    case 'ghosted':
      return new THREE.MeshPhongMaterial({ color: 0xc5d4db, opacity: .32, transparent: true,
        depthWrite: false, shininess: 24, side });
    case 'arctic':
      return new THREE.MeshStandardMaterial({ color: 0xf2f2ef, roughness: 1, side });
    case 'wire':
      return new THREE.MeshBasicMaterial({ color: 0x364954, wireframe: true, side });
    case 'color':
      return new THREE.MeshStandardMaterial({ color: record.autoColor, roughness: .48, side });
    default:
      return new THREE.MeshStandardMaterial({ color: 0xc8d2db, metalness: .08, roughness: .42, side });
  }
}
