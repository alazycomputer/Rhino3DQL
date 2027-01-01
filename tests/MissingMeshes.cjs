// npm ci && node tests/MissingMeshes.cjs (Chrome installed).
// Exercise the real decoder worker through an in-memory production build.
// All binary fixtures are synthesized locally and never written to the project.
const assert=require('node:assert/strict');
const path=require('node:path');
const {chromium}=require('playwright-core');
const {savedViewPlugin,sampleEdges}=require('../build-web.cjs');

async function fixtures() {
  const r=await require('rhino3dm')();
  const doc=new r.File3dm();
  doc.layers().addLayer('Default',{r:0,g:0,b:0,a:255});
  const layer=doc.layers().addLayer('Details',{r:20,g:160,b:190,a:255});
  const attrs=name=>{
    const a=new r.ObjectAttributes();
    a.name=name;
    a.layerIndex=layer;
    return a;
  };
  const prism=x=>r.Extrusion.create(new r.PolylineCurve([
    [x,0,0],[x+2,0,0],[x+2,1,0],[x,1,0],[x,0,0]
  ]),2,true);
  const box=r.Brep.createFromBoundingBox(new r.BoundingBox([0,0,0],[2,1,2]));
  const boxId=doc.objects().addBrep(box,attrs('No mesh box'));
  const extrusionId=doc.objects().addExtrusion(prism(3),attrs('No mesh extrusion'));
  const unmeshed=Buffer.from(doc.toByteArray());
  const mesh=new r.Mesh();
  for (const pt of [[6,0,0],[8,0,0],[8,1,0],[6,1,0]]) mesh.vertices().add(...pt);
  mesh.faces().addQuadFace(0,1,2,3);
  mesh.normals().computeNormals();
  const solid=prism(6);
  assert(solid.setMesh(mesh,r.MeshType.Render));
  const meshedId=doc.objects().addExtrusion(solid,attrs('Stored extrusion'));
  const mixed=Buffer.from(doc.toByteArray());
  const budget={edges:12,objects:1,segments:12,ms:500};
  assert.equal(sampleEdges(box,false,budget).position.length,72);
  assert.equal(sampleEdges(box,false,budget),undefined);
  assert.equal(sampleEdges(box,false,{...budget,edges:5,objects:1,segments:20}),undefined);
  assert.equal(sampleEdges(box,false,{edges:20,objects:1,segments:20,ms:0}),undefined);
  assert.equal(sampleEdges({edges(){throw Error('unsupported');}},false,
    {edges:20,objects:1,segments:20,ms:500}),undefined);
  const curve=r.Brep.createFromCylinder(new r.Cylinder(new r.Circle(1),3),true,true);
  const curved=sampleEdges(curve,false,{edges:10,objects:1,segments:500,ms:1000});
  assert(curved.position.length>60);
  for(let i=0;i<curved.position.length;i+=3)
    assert(Math.abs(Math.hypot(curved.position[i],curved.position[i+1])-1)<1e-5);
  return {unmeshed,mixed,boxId,extrusionId,meshedId,layer};
}

async function test() {
  const data=await fixtures();
  const root=path.join(__dirname,'..','Assets');
  const {outputFiles}=await require('esbuild').build({
    plugins:[savedViewPlugin],entryPoints:[path.join(root,'viewer.js')],
    bundle:true,format:'esm',target:'chrome120',minify:true,legalComments:'eof',write:false
  });
  const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
  try {
    const page=await browser.newPage({viewport:{width:1120,height:730}});
    const errors=[];
    if (process.env.DEBUG_MESH) {
      page.on('console', e=>console.log(e.type(),e.text().slice(0,240)));
      page.on('response',r=>console.log(r.status(),r.url()));
      page.on('pageerror',e=>console.log(e.message));
    }
    page.on('pageerror',e=>errors.push(e.message));
    await page.route('**/*',route=>{
      const url=new URL(route.request().url());
      if (url.origin!=='https://localhost') {errors.push(url.origin);return route.abort();}
      if (url.pathname==='/viewer.bundle.js')
        return route.fulfill({contentType:'text/javascript',body:Buffer.from(outputFiles[0].contents)});
      if (url.pathname.endsWith('.3dm'))
        return route.fulfill({body:data[url.pathname.slice(1,-4)]});
      return route.fulfill({path:path.join(root,url.pathname)});
    });
    await page.goto('https://localhost/viewer.html?model=unmeshed.3dm',{waitUntil:'domcontentloaded',timeout:60000});
    for (const key of ['unmeshed','mixed']) {
      if (key==='mixed') await page.evaluate(()=>__rhinoViewer.loadModel({url:'mixed.3dm',filename:'mixed.3dm'}));
      await page.waitForFunction(()=>window.__rhinoViewer?.state.loaded||!document.getElementById('error').hidden);
      const result=await page.evaluate(()=>{
        const model=window.__rhinoViewer;
        const records=model?.state.records.map(({object,name,type,layerIndex})=>{
          const {edgePreview,id}=object.userData.attributes;
          const positions=object.geometry.getAttribute('position');
          return {id,name,type,layerIndex,edgePreview,kind:object.type,count:positions.count,
            positions:edgePreview?Array.from(positions.array):[]};
        });
        let diagnostics=[];
        model?.scene.traverse(o=>{if (o.userData.warnings) diagnostics=o.userData.warnings;});
        return {records,diagnostics,error:document.getElementById('errorDetail').textContent};
      });
      assert.equal(result.records.length,key==='mixed'?3:2,result.error);
      for (const [id,name,type] of [[data.boxId,'No mesh box','Brep'],[data.extrusionId,'No mesh extrusion','Extrusion']]) {
        const entry=result.records.find(r=>r.id===id);
        assert(entry && entry.name===name && entry.layerIndex===data.layer);
        assert.equal(entry.type,type);
        assert.equal(entry.edgePreview,true);
        assert.equal(entry.kind,'LineSegments');
        assert.equal(entry.count,24,'12 box edges, no extra connectors');
        const lengths=[];
        for (let i=0;i<entry.positions.length;i+=6) {
          const [x,y,z,a,b,c]=entry.positions.slice(i,i+6);
          assert.equal([x-a,y-b,z-c].filter(Boolean).length,1);
          lengths.push(Math.hypot(x-a,y-b,z-c));
        }
        assert.deepEqual(lengths.sort(),[1,1,1,1,2,2,2,2,2,2,2,2]);
        assert(result.diagnostics.some(w=>w.guid===id&&w.type==='missing mesh'&&w.edgePreview));
      }
      if (key==='mixed') {
        const saved=result.records.find(r=>r.id===data.meshedId);
        assert(saved && !saved.edgePreview && saved.kind==='Mesh' && saved.type==='Extrusion');
        assert(!result.diagnostics.some(w=>w.guid===data.meshedId));
      }
      console.log('PASS',key,'3DM, edge count, topology, identity, layer and warning');
    }
    assert.deepEqual(errors,[]);
  } finally {await browser.close();}
}
test().catch(e=>{console.error(e);process.exitCode=1;});
