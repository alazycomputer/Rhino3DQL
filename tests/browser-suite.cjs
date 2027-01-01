// SPDX-License-Identifier: GPL-3.0-or-later
// Run sequentially to avoid making several software renderers contend for a GPU.
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const scripts = ['create-block-fixture', 'DisplayTests', 'UpdateTests', 'DepthTests', 'MissingMeshes',
  'ViewportNavigationTests', 'OrbitNavigationTests', 'SelectionTests',
  'MeasureTests', 'SectionTests', 'TechnicalTests', 'WireTests', 'SiteModels'];
const failed = [];
for (const script of scripts) {
  const result = spawnSync(process.execPath,[path.join(__dirname,script+'.cjs')],{
    stdio:'inherit', windowsHide:true, timeout:180000
  });
  if (result.error) console.error(result.error);
  if (result.status!==0) {
    failed.push(script);
    if (script==='create-block-fixture') break;
  }
}
if (failed.length) {
  console.error('Failed suites', failed.join(', '));
  process.exitCode=1;
} else console.log('PASS all '+(scripts.length-1)+' headless browser suites');
