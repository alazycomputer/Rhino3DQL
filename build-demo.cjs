// SPDX-License-Identifier: GPL-3.0-or-later
const fs = require('node:fs');
const path = require('node:path');
const esbuild = require('esbuild');
const { savedViewPlugin } = require('./build-web.cjs');
const out = path.join(__dirname, 'docs/preview');
fs.mkdirSync(out, {recursive:true});
for (const file of ['viewer.html','viewer.css','selection.css','measure.css','layer-tools.css','sections.css','rhino3dql-mark.png']) {
  fs.copyFileSync(path.join(__dirname,'Assets',file),
    path.join(out,file==='viewer.html'?'index.html':file));
}
const rhino=path.join(out,'rhino');
fs.mkdirSync(rhino,{recursive:true});
for (const file of ['rhino3dm.js','rhino3dm.wasm'])
  fs.copyFileSync(require.resolve('rhino3dm/'+file),path.join(rhino,file));
fs.copyFileSync(path.join(__dirname,'LICENSES','rhino3dm-MIT.txt'),path.join(rhino,'LICENSE.txt'));
esbuild.build({
  entryPoints:[path.join(__dirname,'Assets/viewer.js')],
  bundle:true, format:'esm', target:'es2020', minify:true,
  outfile:path.join(out,'viewer.bundle.js'),
  banner:{js:'/*! Rhino3DQL | GPL-3.0-or-later | Notices: ../media/Threejs-MIT.txt and ../media/meshoptimizer-LICENSE.txt, rhino/LICENSE.txt */'},
  plugins:[savedViewPlugin,{
    name:'sample-preview',
    setup(build) {
      build.onResolve({filter:/^\.\/demo\.js$/},()=>({path:path.join(__dirname,'demo/browser.js')}));
    }
  }]
}).catch(()=>{process.exitCode=1;});
