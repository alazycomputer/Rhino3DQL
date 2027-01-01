// SPDX-License-Identifier: GPL-3.0-or-later
import * as THREE from 'three';

// Bound extraction cost and GPU memory. Dense meshes still get their complete
// visible silhouettes from PenPass even if the hidden-edge overlay omits them.
const maxMeshFaces=18000, maxFaces=120000, maxEdges=120000;
function visible(object) {
  for (let node=object;node;node=node.parent) if (!node.visible) return false;
  return true;
}

export class TechnicalPass {
  constructor() {
    this.size=new THREE.Vector2();
    this.scene=new THREE.Scene();
    this.sources=[];
    this.material=new THREE.ShaderMaterial({
      depthTest:false,depthWrite:false,toneMapped:false,transparent:true,clipping:true,
      // Preserve darker visible ink at crossings, even for overlapping dashes.
      blending:THREE.CustomBlending,blendEquation:THREE.MinEquation,
      blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,
      uniforms:{strength:{value:1},depths:{value:null},size:{value:this.size},pixelRatio:{value:1},parallel:{value:false}},
      vertexShader:`
        #include <clipping_planes_pars_vertex>
        attribute vec3 opposite;
        uniform vec2 size;
        varying vec2 axis;
        void main() {
          vec4 mvPosition=modelViewMatrix*vec4(position,1.);
          gl_Position=projectionMatrix*mvPosition;
          vec4 endPoint=projectionMatrix*modelViewMatrix*vec4(opposite,1.);
          vec2 d=(endPoint.xy*gl_Position.w-gl_Position.xy*endPoint.w)*size;
          // A shared projected direction at both endpoints gives a constant
          // on-screen dash pitch through zoom, perspective and model scaling.
          if (abs(d.x)>abs(d.y)?d.x<0.:d.y<0.) d=-d;
          axis=d/max(length(d),1.e-10);
          #include <clipping_planes_vertex>
        }`,
      fragmentShader:`
        #include <clipping_planes_pars_fragment>
        uniform sampler2D depths;
        uniform vec2 size;
        uniform float pixelRatio;
        uniform float strength;
        uniform bool parallel;
        varying vec2 axis;
        void main() {
          #include <clipping_planes_fragment>
          float phase=mod(dot(gl_FragCoord.xy,axis)/pixelRatio,8.);
          if (phase>4.5) discard;
          vec2 uv=gl_FragCoord.xy/size;
          // Require occlusion on both sides to suppress silhouette artifacts.
          vec2 stepAcross=.7*vec2(axis.y,-axis.x)/size;
          float front=max(texture2D(depths,uv).r,max(texture2D(depths,uv+stepAcross).r,texture2D(depths,uv-stepAcross).r));
          float tolerance=parallel ? .000003 : max(.00000024,(1.-front)*.001);
          if (gl_FragCoord.z<=front+tolerance) discard;
          gl_FragColor=vec4(mix(vec3(1.),vec3(.55,.61,.66),strength),1.);
        }`
    });
    this.lines=new THREE.LineSegments(new THREE.BufferGeometry(),this.material);
    this.lines.frustumCulled=false;
    this.scene.add(this.lines);
  }

  // Normalized model transforms are static. Share extracted edges across
  // repeated objects and only rebuild the merged buffer on visibility changes.
  load(records) {
    this.records=records;
    this.sources.length=0;
    const cache=new Map();
    let faces=0,edges=0;
    for (const {object} of records) {
      if (edges>=maxEdges) break;
      const geom=object.geometry,position=geom?.attributes.position;
      if (!position || (!object.isMesh && !object.isLine) || object.isInstancedMesh) continue;
      const count=geom.index?.count ?? position.count;
      let source=cache.get(geom);
      if (!source) {
        if (object.isMesh) {
          const triangles=Math.floor(count/3);
          if (triangles>maxMeshFaces || faces+triangles>maxFaces) continue;
          faces+=triangles;
          const extracted=new THREE.EdgesGeometry(geom,30);
          source=extracted.attributes.position.array;
          extracted.dispose();
        } else {
          const step=object.isLineSegments?2:1;
          const length=object.isLineLoop?count:Math.floor((count-2)/step)+1;
          if (length<1 || length>maxEdges-edges) continue;
          const index=i=>geom.index?geom.index.getX(i):i;
          const p=new THREE.Vector3();
          source=new Float32Array(length*6);
          for (let i=0;i<length;i++) {
            p.fromBufferAttribute(position,index(i*step)).toArray(source,6*i);
            p.fromBufferAttribute(position,index((i*step+1)%count)).toArray(source,6*i+3);
          }
        }
        cache.set(geom,source);
      }
      if (!source.length || source.length>6*(maxEdges-edges)) continue;
      this.sources.push({object,source,shown:false});
      edges+=source.length/6;
    }
    const geo=this.lines.geometry;
    geo.dispose();
    geo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(edges*6),3));
    geo.setAttribute('opposite',new THREE.BufferAttribute(new Float32Array(edges*6),3));
    geo.setDrawRange(0,0);
  }

  render(renderer,camera,records,depthTexture,strength=1) {
    if (!depthTexture || strength<=0) return;
    if (records!==this.records) this.load(records);
    const geo=this.lines.geometry;
    if (this.sources.some(item=>visible(item.object)!==item.shown)) {
      const {position,opposite}=geo.attributes;
      const v=new THREE.Vector3();
      let offset=0;
      for (const item of this.sources) {
        const {object,source}=item;
        item.shown=visible(object);
        if (!item.shown) continue;
        for (let i=0;i<source.length;i+=6) {
          v.fromArray(source,i).applyMatrix4(object.matrixWorld);
          v.toArray(position.array,offset);v.toArray(opposite.array,offset+3);
          v.fromArray(source,i+3).applyMatrix4(object.matrixWorld);
          v.toArray(position.array,offset+3);v.toArray(opposite.array,offset);
          offset+=6;
        }
      }
      position.needsUpdate=opposite.needsUpdate=true;
      geo.setDrawRange(0,offset/3);
    }
    if (!geo.drawRange.count) return;
    renderer.getDrawingBufferSize(this.size);
    const u=this.material.uniforms;
    u.strength.value=strength;
    u.depths.value=depthTexture;
    u.pixelRatio.value=renderer.getPixelRatio();
    u.parallel.value=!!camera.isOrthographicCamera;
    const previous=renderer.autoClear;
    renderer.autoClear=false;
    try {renderer.render(this.scene,camera);}
    finally {renderer.autoClear=previous;}
  }

  dispose() {
    this.lines.geometry.dispose();
    this.material.dispose();
    this.material.uniforms.depths.value=null;
    this.sources.length=0;
    this.records=null;
  }
}
