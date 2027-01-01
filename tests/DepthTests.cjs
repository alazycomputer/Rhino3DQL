// npm ci, npm run build:web, node tests/DepthTests.cjs with Chrome installed.
// All 3DM data and screenshots stay in memory. The installed viewer uses this
// same bundle and WASM decoder; this harness replaces only host file transfer.
const path=require('node:path');
const assert=require('node:assert/strict');
const {chromium}=require('playwright-core');

const offsets=[.01,.05,0];
const xs=[-30000,0,30000];
async function fixture() {
  const rhino=await require('rhino3dm')();
  const file=new rhino.File3dm();
  file.settings().modelUnitSystem=rhino.UnitSystem.Millimeters;
  function rectangle(name,x,y,z,width,height,columns,rows,color) {
    // Mismatched diagonal directions and tessellation counts are deliberate.
    const mesh=new rhino.Mesh(), a=new rhino.ObjectAttributes();
    const vertices=mesh.vertices(), faces=mesh.faces();
    a.name=name;
    a.colorSource=rhino.ObjectColorSource.ColorFromObject;
    a.objectColor={r:color[0],g:color[1],b:color[2],a:255};
    for(let j=0;j<=rows;j++) for(let i=0;i<=columns;i++) {
      vertices.add(x+width*(i/columns-.5), y+height*(j/rows-.5), z);
    }
    for(let j=0;j<rows;j++) for(let i=0;i<columns;i++) {
      const s=i+j*(columns+1), t=s+columns+1;
      if ((i+j+columns)%2) {
        faces.addTriFace(s,s+1,t);faces.addTriFace(t,s+1,t+1);
      } else {
        faces.addTriFace(s,s+1,t+1);faces.addTriFace(s,t+1,t);
      }
    }
    mesh.normals().computeNormals();
    file.objects().addMesh(mesh,a);
    mesh.delete();a.delete();
  }
  rectangle('Base',0,0,0,100000,76000,1,1,[204,139,74]);
  for(let i=0;i<3;i++) rectangle('Panel '+i,xs[i],0,offsets[i],23000,40000,6,9,[45,172,75]);
  for(const parallel of [false,true]) {
    const info=new rhino.ViewInfo(), vp=info.getViewport();
    info.name=parallel?'Saved Parallel':'Saved Perspective';
    if (!parallel) vp.changeToPerspectiveProjection(150000,true,50);
    vp.setCameraLocation([60000,-100000,80000]);
    vp.setCameraDirection([-60000,100000,-80000]);
    vp.setCameraUp([0,0,1]); vp.targetPoint=[0,0,0];
    const halfHeight=parallel?52000:.0037;
    assert(vp.setFrustum(-halfHeight*1.45, halfHeight*1.45,-halfHeight,halfHeight,.01,1e9));
    info.setViewport(vp);
    file.views().add(info);
    info.delete();
  }
  const data=Buffer.from(file.toByteArray());
  file.delete();
  return data;
}

async function run(page) {
  const errors=[],data=await fixture();
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',e=>{if(e.type()==='error')errors.push(e.text());});
  await page.route('**/*',route=>{
    const url=new URL(route.request().url());
    if (url.origin!=='https://localhost') return route.abort();
    if(url.pathname==='/site.3dm') return route.fulfill({body:data,contentType:'application/octet-stream'});
    return route.fulfill({path:path.join(__dirname,'..','Assets',url.pathname)});
  });
  await page.goto('https://localhost/viewer.html?model=site.3dm');
  await page.waitForFunction(()=>window.__rhinoViewer?.state.loaded||!document.querySelector('#error').hidden,null,{timeout:45000});
  assert.equal(await page.locator('#error').isVisible(),false,await page.locator('#errorDetail').textContent());
  assert.deepEqual(await page.evaluate(()=>__rhinoViewer.state.records.map(r=>r.name).sort()),['Base','Panel 0','Panel 1','Panel 2']);
  await page.evaluate(()=>{if(__rhinoViewer.state.grid)document.querySelector('#grid').click();});
  await page.mouse.move(1,1);
  const canvas=page.locator('#viewport canvas').first();
  const command=async name=>{
    const input=page.locator('#commandInput');
    await input.fill(name);await input.press('Enter');await input.blur();
    assert.equal(await input.inputValue(),'');
  };
  async function capture(mode,label) {
    await page.selectOption('#displayMode',mode);
    await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
    const image=await canvas.screenshot({type:'png'});
    return page.evaluate(async({image,xs,offsets,mode,label})=>{
      const bitmap=await createImageBitmap(new Blob([Uint8Array.from(atob(image),c=>c.charCodeAt(0))],{type:'image/png'}));
      const {width:w,height:h}=bitmap;
      const ctx=new OffscreenCanvas(w,h).getContext('2d');
      ctx.drawImage(bitmap,0,0);
      bitmap.close();
      const pixels=ctx.getImageData(0,0,w,h).data;
      const {state,camera}=window.__rhinoViewer;
      const base=state.records.find(r=>r.name==='Base').object;
      const point=camera.position.clone();
      // Project a lattice well inside each rectangle. Edge antialiasing,
      // viewport titles and axis widgets are outside these sampling windows.
      function inspect(cx,cy,z,dx,dy) {
        const seen=new Set();
        let tan=0,green=0,other=0;
        for(let i=0;i<85;i++) for(let j=0;j<90;j++) {
          point.set(cx+dx*(i/84-.5),cy+dy*(j/89-.5),z)
            .applyMatrix4(base.matrixWorld).project(camera);
          const x=Math.floor(w*(1+point.x)/2),y=Math.floor(h*(1-point.y)/2);
          if (x<0||y<0||x>=w||y>=h) continue;
          const k=4*(x+y*w);
          if (seen.has(k)) continue;
          seen.add(k);
          // Compare channel separation rather than absolute RGB to allow
          // valid shading. Ambiguous pixels still count against coverage.
          const delta=pixels[k+1]-pixels[k];
          if (delta>12) green++;
          else if (delta< -12) tan++;
          else other++;
        }
        return {green,tan,other,count:seen.size};
      }
      return {mode:state.mode,view:state.view,label,near:camera.near,far:camera.far,ortho:!!camera.isOrthographicCamera,
        samples:[inspect(0,-29000,0,40000,8000),...xs.map((x,i)=>inspect(x,0,offsets[i],16500,33000))]};
    },{image:image.toString('base64'),xs,offsets,mode,label});
  }
  const failures=[];
  for (const label of ['Saved Perspective','Saved Parallel','Perspective','Parallel']) {
    if (label.startsWith('Saved')) {
      await page.evaluate(name=>{
        const b=[...document.querySelectorAll('[data-saved-view]')].find(b=>b.title===name);
        if (!b) throw Error('Missing '+name);
        b.click();
      },label);
    } else if (label==='Parallel') await page.keyboard.press('o');
    else await command(label);
    for(const mode of ['shaded','original']) {
      const row=await capture(mode,label);
      assert.equal(row.mode,mode);
      if (label.startsWith('Saved')) assert.equal(row.view,'saved');
      assert.equal(row.ortho,label.includes('Parallel'));
      console.log(label,mode,'clip',row.near.toPrecision(3),row.far.toPrecision(3),
        'green % [base, +0.01, +0.05, coincident]',row.samples.map(s=>(100*s.green/s.count).toFixed(2)));
      for (const [i,s] of row.samples.entries()) {
        // A coincident panel has no mathematically nearer surface. Either
        // consistent winner is valid; a mixture indicates depth fighting.
        const dominant=i===0?s.tan:i===3?Math.max(s.green,s.tan):s.green;
        if (s.count<250 || dominant<s.count*.98) failures.push({label,mode,index:i,...s});
      }
    }
  }
  assert.deepEqual(errors,[]);
  if (failures.length) {
    console.table(failures);
    throw Error(failures.length+' regions failed the 98% depth consistency threshold');
  }
  console.log('PASS orthographic and perspective, saved and standard, Shaded and Rendered, all 32 interior regions');
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
  try {await run(await browser.newPage({viewport:{width:1280,height:900},locale:'en-US',deviceScaleFactor:1}));}
  finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
