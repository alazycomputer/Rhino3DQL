// SPDX-License-Identifier: GPL-3.0-or-later
const fs = require('node:fs');
const path = require('node:path');
const esbuild = require('esbuild');
const out = path.join(__dirname, 'docs/preview');
fs.mkdirSync(out, {recursive:true});
for (const file of ['viewer.html','viewer.css','rhino3dql-mark.png']) {
  fs.copyFileSync(path.join(__dirname,'Assets',file),
    path.join(out,file==='viewer.html'?'index.html':file));
}
esbuild.build({
  entryPoints:[path.join(__dirname,'Assets/viewer.js')],
  bundle:true, format:'esm', target:'es2020', minify:true,
  outfile:path.join(out,'viewer.bundle.js'),
  banner:{js:'/*! Rhino3DQL | GPL-3.0-or-later | Notices: ../media/Threejs-MIT.txt and ../media/meshoptimizer-LICENSE.txt */'},
  plugins:[{
    name:'village-preview',
    setup(build) {
      build.onResolve({filter:/^\.\/demo\.js$/},()=>({path:path.join(__dirname,'demo/browser.js')}));
    }
  }]
}).catch(()=>{process.exitCode=1;});
