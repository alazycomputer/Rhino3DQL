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

// This function is embedded in the pinned 3DM decoder worker. It samples
// existing topology only. Never infer faces or join adjacent, unrelated edges.
function sampleEdges(shape, extrusion, budget) {
  if (!budget.objects || !budget.edges || !budget.segments || budget.ms<=0) return;
  const start=performance.now(), stop=start+Math.min(200,budget.ms);
  budget.objects--;
  const points=[];
  let brep, edges;
  try {
    brep=extrusion ? shape.toBrep(false) : shape;
    if (!brep) return;
    edges=brep.edges();
    const count=edges.count;
    if (!count || count>Math.min(8192,budget.edges)) return;
    budget.edges-=count;
    for (let i=0;i<count;i++) {
      if (performance.now()>stop) return;
      const edge=edges.get(i);
      if (!edge) continue;
      try {
        const [a,b]=edge.domain;
        if (!(b>a) || !Number.isFinite(b-a)) continue;
        const linear=edge.degree===1 && edge.spanCount===1;
        const steps=linear ? 1 : 64;
        if (steps>budget.segments || points.length+6*steps>6*32768) return;
        budget.segments-=steps;
        let previous;
        for (let j=0;j<=steps;j++) {
          const p=edge.pointAt(j===steps?b:a+(b-a)*j/steps);
          if (!p || p.length!==3 || !p.every(n=>Number.isFinite(n)&&Math.abs(n)<1e30)) {
            previous=null;
            continue;
          }
          if (previous && (p[0]!==previous[0]||p[1]!==previous[1]||p[2]!==previous[2]))
            points.push(previous[0],previous[1],previous[2],p[0],p[1],p[2]);
          previous=p;
        }
      } finally { edge.delete(); }
    }
    if (points.length) return {format:'buffers',position:new Float32Array(points),edgePreview:true};
  } catch {
    // An unsupported edge leaves the loader's standard missing-mesh warning.
    return;
  } finally {
    edges?.delete();
    if (extrusion) brep?.delete();
    budget.ms-=performance.now()-start;
  }
}

function addEdgePreview(source) {
  function replace(key,value) {
    if (source.split(key).length!==2) throw new Error('Review the edge adapter for this Three.js version: '+key);
    source=source.replace(key,()=>value);
  }
  replace('LineBasicMaterial,','LineBasicMaterial, LineSegments,');
  const create='_createObject( obj, mat ) {';
  replace(create,create+`
    if (obj.attributes.edgePreview) {
      const attributes=obj.attributes, c=attributes.drawColor;
      const material=this._compareMaterials(new LineBasicMaterial({ color:new Color(c.r/255,c.g/255,c.b/255) }));
      const lines=new LineSegments(this._geometryFromData(obj.geometry),material);
      lines.userData={attributes,objectType:obj.objectType};
      lines.name=attributes.name || '';
      return lines;
    }`);
  // Per-document caps prevent a mesh-free assembly from exhausting the worker.
  const objects='const objs = doc.objects();';
  replace(objects,objects+' const edgeBudget={objects:4096,edges:60000,segments:250000,ms:1500};');
  const call='extractObjectData( _object, doc, subdivisionLevel )';
  replace(call,'extractObjectData( _object, doc, subdivisionLevel, edgeBudget )');
  const signature='function extractObjectData( object, doc, subdivisionLevel )';
  replace(signature,sampleEdges.toString()+'\nfunction extractObjectData( object, doc, subdivisionLevel, edgeBudget )');
  // The upstream face-list wrapper was released only when at least one mesh existed.
  replace('faces.delete();','');
  const faceCount='if ( mesh.faces().count > 0 )';
  replace(faceCount,'faces.delete(); '+faceCount);
  const conditional='if ( geometry ) {\n\n\t\t\tattributes = extractProperties( _attributes );';
  replace(conditional,`if (!geometry && (objectType===rhino.ObjectType.Brep || objectType===rhino.ObjectType.Extrusion)) {
      geometry=sampleEdges(_geometry,objectType===rhino.ObjectType.Extrusion,edgeBudget);
      if (geometry) self.postMessage({ type:'warning', id:taskID, data:{
        type:'missing mesh',guid:_attributes.id,edgePreview:true,
        message:'Saved display mesh missing. Showing sampled boundary edges.'
      }});
    }
    `+conditional+' if (geometry.edgePreview) attributes.edgePreview=true;');
  return source;
}

const savedViewPlugin = {
  name: 'rhino-saved-views',
  setup(build) {
    build.onLoad({ filter: /[\\/]3DMLoader\.js$/ }, ({path: filename}) => {
      let source = addEdgePreview(fs.readFileSync(filename, 'utf8').replace(/\r\n/g,'\n'));
      for (const variable of ['_view', '_namedView']) {
        const call = 'extractProperties( ' + variable + ' )';
        if (!source.includes(call)) throw new Error('Review the saved viewport adapter for this Three.js version');
        source = source.replace(call, 'readSavedView(' + variable + ')');
      }
      // Preserve the block and occurrence identifiers that the upstream
      // loader otherwise drops when expanding an instance into child meshes.
      const group = 'const iRefObject = new Object3D();';
      const textureLoader = 'const textureLoader = new TextureLoader();';
      for (const key of [group,textureLoader])
        if (!source.includes(key)) throw new Error('Review the block and texture adapters for this Three.js version');
      source = source.replace(group, group + ' iRefObject.userData.block = {name:iDef.attributes.name, definitionId:iDef.attributes.id, instanceId:iRef.attributes.id};')
        .replace(textureLoader, 'const textureLoader = new TextureLoader(this.manager);');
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
module.exports={savedViewPlugin, sampleEdges};
if (require.main===module) buildWeb().catch(error => { console.error(error); process.exitCode = 1; });
