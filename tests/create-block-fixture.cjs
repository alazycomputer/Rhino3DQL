// Synthetic 3DM fixture. Each of the 24 occurrences references one box mesh.
// The 4x4 blue and beige checkerboard PNG is generated data, no external files.
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const png='iVBORw0KGgoAAAANSUhEUgAAAAQAAAAECAIAAAAmkwkpAAAAGklEQVR4nGNQjlr64s4WCMkAZylHLWXAKQMA6wIc0XihQfQAAAAASUVORK5CYII=';
const filename='checker.png';

require('rhino3dm')().then(r=>{
  const model=new r.File3dm();
  const layer=model.layers().addLayer('Repeated blocks',{r:128,g:128,b:128,a:255});
  const attachment=r.EmbeddedFile.fromByteArray(new Uint8Array(Buffer.from(png,'base64')));
  attachment.fileName=filename;
  model.embeddedFiles().add(attachment);
  const m=new r.Material();
  m.name='Generated checker';
  m.diffuseColor={r:255,g:255,b:255,a:255};
  m.setBitmapTextureFilename(filename);
  model.materials().add(m);
  const attributes=name=>{
    const attr=new r.ObjectAttributes();
    attr.name=name;
    attr.layerIndex=layer;
    attr.materialSource=r.ObjectMaterialSource.MaterialFromObject;
    attr.materialIndex=0;
    return attr;
  };
  const box=new r.Mesh();
  const corners=[[0,0,0],[1,0,0],[1,1,0],[0,1,0],[0,0,1],[1,0,1],[1,1,1],[0,1,1]];
  for (const face of [[0,3,2,1],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]]) {
    const start=box.vertices().count;
    for (const v of face) box.vertices().add(...corners[v]);
    for (const uv of [[0,0],[1,0],[1,1],[0,1]]) box.textureCoordinates().add(...uv);
    box.faces().addQuadFace(start,start+1,start+2,start+3);
  }
  box.normals().computeNormals();
  const index=model.instanceDefinitions().add('Module','Generated test cube','','',
    [0,0,0],[box],[attributes('Checker cube')]);
  assert.equal(index,0);
  const id=model.instanceDefinitions().get(index).id;
  for (let i=0;i<24;i++) {
    const xf=r.Transform.translationXYZ(i%6*1.5,Math.floor(i/6)*1.5,0);
    const reference=new r.InstanceReference(id,xf);
    model.objects().addInstanceObject(reference,attributes('Module '+(i+1)));
    reference.delete(); xf.delete();
  }
  const bytes=model.toByteArray();
  const copy=r.File3dm.fromByteArray(bytes);
  assert.equal(copy.instanceDefinitions().count,1);
  assert.equal(copy.objects().count,25);
  assert.equal(copy.getEmbeddedFileAsBase64(filename),png);
  assert.equal(copy.materials().get(0).getBitmapTexture().fileName,filename);
  const out=path.resolve(__dirname,'..','dist','qa-blocks.3dm');
  fs.mkdirSync(path.dirname(out),{recursive:true});
  fs.writeFileSync(out,bytes);
  console.log('PASS 1 definition, 24 instances, checker texture roundtrip',out);
  copy.delete(); model.delete();
}).catch(e=>{console.error(e);process.exitCode=1;});
