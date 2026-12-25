// SPDX-License-Identifier: GPL-3.0-or-later
import * as THREE from 'three';

// One shaded scene pass keeps the file's colors, shadows and section plane.
// Projected depth is linear across a planar face, so its second difference
// detects visible folds without drawing the diagonals of the display mesh.
export class ConceptPass {
  constructor() {
    this.size = new THREE.Vector2();
    this.target = new THREE.WebGLRenderTarget(1, 1, {
      colorSpace: THREE.SRGBColorSpace,
      depthTexture: new THREE.DepthTexture(1, 1, THREE.UnsignedIntType)
    });
    this.material = new THREE.ShaderMaterial({
      depthTest: false, depthWrite: false,
      uniforms: {
        colors: { value: this.target.texture }, depths: { value: this.target.depthTexture },
        texel: { value: new THREE.Vector2() }, radius: { value: 1 },
        projection: { value: new THREE.Vector2() }, supersample: { value: false }
      },
      vertexShader: `varying vec2 vUv;
        void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,
      fragmentShader: `varying vec2 vUv;
        uniform sampler2D colors, depths;
        uniform vec2 texel, projection;
        uniform float radius;
        uniform bool supersample;
        float depthAt(vec2 p) { return texture2D(depths, p).r; }
        float outline(vec2 p) {
          float z = depthAt(p);
          if (z >= 1.) return 0.;
          vec2 d = texel * radius;
          vec2 bend = vec2(
            (depthAt(p + vec2(d.x,0.)) - z) + (depthAt(p - vec2(d.x,0.)) - z),
            (depthAt(p + vec2(0.,d.y)) - z) + (depthAt(p - vec2(0.,d.y)) - z));
          // Normalize the change to the width of a pixel at this depth.
          // A small floor suppresses noise from the 24-bit depth buffer.
          bend /= max(3.e-7, radius * (projection.x - projection.y * z));
          float fold = smoothstep(.42, 1.95, max(abs(bend.x),abs(bend.y)));
          float profile = smoothstep(2., 6., max(bend.x,bend.y));
          return .37 * fold + .52 * profile;
        }
        void main() {
          vec4 base = texture2D(colors, vUv);
          if (base.a == 0.) { gl_FragColor = vec4(0.); return; }
          float edge;
          if (supersample) {
            vec2 d = .5 * texel;
            edge = .25 * (outline(vUv-d) + outline(vUv+d)
              + outline(vUv+vec2(d.x,-d.y)) + outline(vUv+vec2(-d.x,d.y)));
          } else edge = outline(vUv);
          // Offscreen colors are linear and premultiplied. Apply the same
          // output transform as Rendered, then soften color and add graphite.
          gl_FragColor = vec4(base.rgb / base.a, base.a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          vec3 c = gl_FragColor.rgb;
          float gray = dot(c, vec3(.2126,.7152,.0722));
          c = mix(mix(c, vec3(gray), .29), vec3(.98,.97,.94), .11);
          // Retain partial-pixel outlines at the sky boundary. Shadow-only
          // pixels have a small alpha and should not acquire a dark fringe.
          float ink = min(.9, edge / base.a) * smoothstep(.16,.42,base.a);
          c = mix(c, vec3(.08,.09,.10), ink);
          gl_FragColor = vec4(c * base.a, base.a);
        }`
    });
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.material);
    this.quad.frustumCulled = false;
    this.camera = new THREE.Camera();
  }

  render(renderer, scene, camera, weight = 1) {
    const { x: w, y: h } = renderer.getDrawingBufferSize(this.size);
    const dpr = renderer.getPixelRatio();
    const scale = dpr < 1.5 && w*h <= 2097152 && 2*Math.max(w,h) <= renderer.capabilities.maxTextureSize ? 2 : 1;
    this.target.setSize(w * scale, h * scale);
    const u = this.material.uniforms;
    u.texel.value.set(1/(scale*w), 1/(scale*h));
    u.radius.value = Math.max(1, Math.round(.68 * weight * dpr * scale));
    u.supersample.value = scale === 2;
    const pixel = 2 / (scale * h * Math.abs(camera.projectionMatrix.elements[5]));
    const span = camera.far - camera.near;
    if (camera.isOrthographicCamera) u.projection.value.set(pixel / span, 0);
    else u.projection.value.set(pixel * camera.far / span, pixel);
    const previous = renderer.getRenderTarget();
    renderer.setRenderTarget(this.target);
    try { renderer.render(scene, camera); }
    finally { renderer.setRenderTarget(previous); }
    renderer.render(this.quad, this.camera);
  }

  dispose() {
    this.target.dispose();
    this.quad.geometry.dispose();
    this.material.dispose();
  }
}
