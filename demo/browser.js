// SPDX-License-Identifier: GPL-3.0-or-later
import { Color } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { locale } from '../Assets/language.js';
import metadata from './village.json';

// The published GLB contains only visible display meshes. The accompanying
// labels follow the same node order as the export, without source object IDs.
async function decode(buffer) {
  const { scene } = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(buffer, '');
  const { layers, objects, views, namedViews, offset, scale } = metadata;
  scene.userData = { layers, settings:{modelUnitSystem:2}, views, namedViews };
  // Undo the exporter’s normalization so properties and saved cameras use mm.
  scene.scale.setScalar(1 / scale);
  scene.position.fromArray(offset).multiplyScalar(-1 / scale);
  let index = 0;
  scene.traverse(mesh=>{
    if (!mesh.isMesh) return;
    const [layerIndex, name, objectType] = objects[index++];
    const [r,g,b] = mesh.userData.display || [160,160,160];
    mesh.name = name;
    mesh.userData.objectType = objectType;
    mesh.userData.attributes = {layerIndex,drawColor:{r,g,b}};
  });
  if (index !== objects.length) throw new Error('Village display data is incomplete.');
  return scene;
}

async function download(canvas, format, quality) {
  const blob = await new Promise(resolve => canvas.toBlob(resolve,
    format === 'jpg' ? 'image/jpeg' : 'image/png', quality / 100));
  if (!blob) throw new Error('Image encoding failed.');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'Japanese_Village_Snippet_' + new Date().toISOString().replace(/[-:.]/g,'').replace('T','_').slice(0,15) + '.' + format;
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}

export const demo = {
  decode, download,
  destination: locale==='zh-CN' ? '下载当前主视口图像' : 'Download the main viewport to your device.',
  message: { url:'../media/village.glb', filename:'Japanese Village.glb' },
  prepareColors(records) {
    for (const record of records) record.autoColor = new Color(record.object.userData.auto);
  }
};
