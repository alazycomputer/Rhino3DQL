// SPDX-License-Identifier: GPL-3.0-or-later
import * as THREE from 'three';

// Ink the frontmost depth and normal discontinuities. Coplanar mesh triangles
// have the same depth slope and normal, so their shared diagonals stay blank.
export class PenPass {
  constructor() {
    this.size = new THREE.Vector2();
    this.target = new THREE.WebGLRenderTarget(1, 1, {
      minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter,
      depthTexture: new THREE.DepthTexture(1, 1, THREE.UnsignedIntType)
    });
    this.material = new THREE.ShaderMaterial({
      depthTest: false, depthWrite: false,
      uniforms: {
        normals: {value:this.target.texture}, depths: {value:this.target.depthTexture},
        stepUV: {value:new THREE.Vector2()}, nearFar: {value:new THREE.Vector2()}, parallel: {value:false}
      },
      vertexShader: `varying vec2 vUv;
        void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,
      fragmentShader: `varying vec2 vUv;
        uniform sampler2D normals, depths;
        uniform vec2 stepUV, nearFar;
        uniform bool parallel;
        float distanceAt(vec2 uv) {
          float z = texture2D(depths, uv).r;
          return parallel ? mix(nearFar.x,nearFar.y,z)
            : nearFar.x * nearFar.y / (nearFar.y - z * (nearFar.y-nearFar.x));
        }
        float edgeAlong(vec2 delta, vec4 center, float depth) {
          vec4 a = texture2D(normals,vUv-delta), b = texture2D(normals,vUv+delta);
          float silhouette = max(abs(a.a-center.a),abs(b.a-center.a));
          float crease = max(length(a.rgb-center.rgb),length(b.rgb-center.rgb));
          float jump = abs(distanceAt(vUv-delta) + distanceAt(vUv+delta) - 2.*depth);
          return max(silhouette,max(smoothstep(.15,.34,crease), smoothstep(.001,.006,jump/max(depth,.01))));
        }
        void main() {
          vec4 surface = texture2D(normals,vUv);
          float depth = distanceAt(vUv);
          float edge = max(edgeAlong(vec2(stepUV.x,0.),surface,depth),edgeAlong(vec2(0.,stepUV.y),surface,depth));
          if (surface.a > .95 && length(surface.rgb)<.08) edge = 1.;
          gl_FragColor = vec4(mix(vec3(.977,.969,.947),vec3(.16,.17,.18),edge),1.);
        }`
    });
    this.scene = new THREE.Scene();
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2,2), this.material);
    this.quad.frustumCulled = false;
    this.scene.add(this.quad);
    this.camera = new THREE.Camera();
  }

  render(renderer, scene, camera) {
    renderer.getDrawingBufferSize(this.size);
    const {x:w,y:h} = this.size;
    this.target.setSize(w,h);
    const u = this.material.uniforms;
    const width = Math.max(1, renderer.getPixelRatio());
    u.stepUV.value.set(width/w,width/h);
    u.nearFar.value.set(camera.near,camera.far);
    u.parallel.value = camera.isOrthographicCamera === true;
    const previous = renderer.getRenderTarget();
    renderer.setRenderTarget(this.target);
    try { renderer.render(scene,camera); }
    finally { renderer.setRenderTarget(previous); }
    renderer.render(this.scene,this.camera);
  }

  dispose() {
    this.target.dispose(); this.quad.geometry.dispose(); this.material.dispose();
  }
}
