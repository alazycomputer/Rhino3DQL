const path = require('path');
const fs = require('fs');
// The loader's generic extractor omits method-backed Rhino viewport data.
function readSavedView(view) {
  const vp = view.getViewport(); // Borrowed from ViewInfo, disposed with the owner.
  if (!vp || !vp.isValidCamera || !vp.isValidFrustum) return { name: view.name };
  return { name: view.name, id: vp.id, parallel: vp.isParallelProjection,
    location: vp.cameraLocation, direction: vp.cameraDirection, up: vp.cameraUp,
    target: vp.targetPoint, frustum: vp.getFrustum() };
}

const savedViewPlugin = {
  name: 'rhino-saved-views',
  setup(build) {
    build.onLoad({ filter: /[\\/]3DMLoader\.js$/ }, ({path: filename}) => {
      let source = fs.readFileSync(filename, 'utf8').replace(/\r\n/g,'\n');
      for (const variable of ['_view', '_namedView']) {
        const call = 'extractProperties( ' + variable + ' )';
        if (!source.includes(call)) throw new Error('Review the saved viewport adapter for this Three.js version');
        source = source.replace(call, 'readSavedView(' + variable + ')');
      }
      const textureLoader = 'const textureLoader = new TextureLoader();';
      if (!source.includes(textureLoader)) throw new Error('Review the 3DM texture loader for this Three.js version');
      source = source.replace(textureLoader, 'const textureLoader = new TextureLoader(this.manager);');
      const marker = 'function extractProperties( object )';
      if (!source.includes(marker)) throw new Error('3DM decoder worker changed');
      return { contents: source.replace(marker, () => readSavedView.toString() + '\n' + marker), loader: 'js' };
    });
  }
};
async function buildWeb() {
  await require('esbuild').build({
    plugins: [savedViewPlugin],
    entryPoints: [path.join(__dirname, 'Assets/viewer.js')],
    bundle: true, format: 'esm', target: 'chrome120', minify: true,
    legalComments: 'eof', outfile: path.join(__dirname, 'Assets/viewer.bundle.js')
  });
  const destination = path.join(__dirname, 'Assets/rhino');
  fs.mkdirSync(destination, { recursive: true });
  for (const file of ['rhino3dm.js', 'rhino3dm.wasm'])
    fs.copyFileSync(require.resolve('rhino3dm/' + file), path.join(destination, file));
  console.log('Offline web assets rebuilt.');
}
module.exports={savedViewPlugin};
if (require.main===module) buildWeb().catch(error => { console.error(error); process.exitCode = 1; });
