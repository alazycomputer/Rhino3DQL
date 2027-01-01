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
        technical:{value:false}, normals: {value:this.target.texture}, depths: {value:this.target.depthTexture},
        texel: {value:new THREE.Vector2()}, radius: {value:1}, supersampled: {value:false}, nearFar: {value:new THREE.Vector2()}, parallel: {value:false}
      },
      vertexShader: `varying vec2 vUv;
        void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,
      fragmentShader: `varying vec2 vUv;
        uniform sampler2D normals, depths;
        uniform vec2 texel, nearFar;
        uniform float radius;
        uniform bool parallel, supersampled, technical;
        float distanceAt(vec2 uv) {
          float z = texture2D(depths, uv).r;
          return parallel ? mix(nearFar.x,nearFar.y,z)
            : nearFar.x * nearFar.y / (nearFar.y - z * (nearFar.y-nearFar.x));
        }
        float edgeAlong(vec2 uv, vec2 delta, vec4 center, float depth) {
          vec4 a = texture2D(normals,uv-delta), b = texture2D(normals,uv+delta);
          float silhouette = max(abs(a.a-center.a),abs(b.a-center.a));
          float crease = max(length(a.rgb-center.rgb),length(b.rgb-center.rgb));
          float jump = abs(distanceAt(uv-delta) + distanceAt(uv+delta) - 2.*depth);
          return max(silhouette,max(smoothstep(.15,.34,crease), smoothstep(.001,.006,jump/max(depth,.01))));
        }
        float atRadius(vec2 uv, vec4 center, float depth, float r) {
          if (r < .5) return 0.;
          return max(edgeAlong(uv,vec2(r*texel.x,0.),center,depth),
                     edgeAlong(uv,vec2(0.,r*texel.y),center,depth));
        }
        float ink(vec2 uv) {
          vec4 surface = texture2D(normals,uv);
          float depth = distanceAt(uv);
          if (surface.a > .95 && length(surface.rgb)<.08) return 1.;
          float base = floor(radius), fraction = fract(radius);
          float edge = atRadius(uv,surface,depth,base);
          if (fraction > .001) edge = mix(edge,atRadius(uv,surface,depth,base+1.),fraction);
          return edge;
        }
        void main() {
          float edge;
          if (supersampled) {
            vec2 d = .5*texel;
            edge = .25*(ink(vUv-d) + ink(vUv+d) +
                        ink(vUv+vec2(d.x,-d.y)) + ink(vUv+vec2(-d.x,d.y)));
          } else edge = ink(vUv);
          gl_FragColor = technical?vec4(mix(vec3(1.),vec3(.07,.12,.17),edge),1.):
            vec4(mix(vec3(.977,.969,.947),vec3(.16,.17,.18),edge),1.);
        }`
    });
    this.scene = new THREE.Scene();
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2,2), this.material);
    this.quad.frustumCulled = false;
    this.scene.add(this.quad);
    this.camera = new THREE.Camera();
  }

  render(renderer, scene, camera, weight, smooth=true, technical=false) {
    renderer.getDrawingBufferSize(this.size);
    const {x:w,y:h} = this.size;
    // Resolve four subpixels per display pixel on standard-DPI viewports.
    // High-DPI already supplies more samples. Bound the extra GPU allocation.
    const dpr = renderer.getPixelRatio();
    const limit = renderer.capabilities.maxTextureSize;
    const scale = smooth && dpr < 1.5 && 4*w*h <= 8388608 && 2*Math.max(w,h) <= limit ? 2 : 1;
    this.target.setSize(scale*w,scale*h);
    const u = this.material.uniforms;
    u.texel.value.set(1/(scale*w),1/(scale*h));
    u.technical.value=technical;
    u.radius.value = .5 * weight * dpr * scale;
    u.supersampled.value = scale === 2;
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
