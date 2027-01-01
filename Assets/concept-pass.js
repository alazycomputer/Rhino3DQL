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
        style: {value:0}, occlusion: {value:0}, sampleRadius:{value:1},
        colors: { value: this.target.texture }, depths: { value: this.target.depthTexture },
        texel: { value: new THREE.Vector2() }, radius: { value: 1 },
        projection: { value: new THREE.Vector2() }, supersample: { value: false }
      },
      vertexShader: `varying vec2 vUv;
        void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,
      fragmentShader: `varying vec2 vUv;
        uniform sampler2D colors, depths;
        uniform vec2 texel, projection;
        uniform float radius, occlusion, sampleRadius;
        uniform int style;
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
        // Opposing samples cancel the slope of a planar wall. A nearby
        // occluder covers a larger angle and contributes more than a distant one.
        float obscurance(vec2 p) {
          float z=depthAt(p);
          if(z>=1. || occlusion<.001) return 0.;
          float pixel=max(2.e-7,projection.x-projection.y*z);
          float amount=0.;
          vec2 dir=vec2(1.,0.);
          for(int i=0;i<10;i++) {
            float r=sampleRadius*(1.+float(i)*.93);
            vec2 delta=dir*texel*r;
            vec2 d=(z-vec2(depthAt(p+delta),depthAt(p-delta)))/(pixel*r);
            vec2 angles=clamp(d,-1.,1.)*(1.-smoothstep(vec2(2.),vec2(10.),abs(d)));
            amount+=max(0.,angles.x+angles.y-.06);
            dir=mat2(.36236,.93204,-.93204,.36236)*dir;
          }
          return min(.63,amount*.081*occlusion);
        }
        void main() {
          vec4 base = texture2D(colors, vUv);
          if (base.a == 0.) { gl_FragColor = vec4(0.); return; }
          float shade=obscurance(vUv);
          if (style==0) {
            gl_FragColor=vec4(base.rgb/base.a*(1.-shade),base.a);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
            gl_FragColor.rgb *= gl_FragColor.a;
            return;
          }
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
          if (style==2) {
            float grain=fract(52.982 * fract(dot(gl_FragCoord.xy,vec2(.06711,.00583))));
            c = mix(c, floor(c*7.+.5)/7.,.67);
            c = mix(c,vec3(.99,.96,.87),.23)+(grain-.5)*.046;
            edge*=.82;
          } else c = mix(mix(c, vec3(gray), .29), vec3(.98,.97,.94), .11);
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

  render(renderer, scene, camera, style=1, ao=0, smooth=true) {
    const { x: w, y: h } = renderer.getDrawingBufferSize(this.size);
    const dpr = renderer.getPixelRatio();
    const scale = smooth && dpr < 1.5 && w*h <= 2097152 && 2*Math.max(w,h) <= renderer.capabilities.maxTextureSize ? 2 : 1;
    this.target.setSize(w * scale, h * scale);
    const u = this.material.uniforms;
    u.texel.value.set(1/(scale*w), 1/(scale*h));
    u.style.value=style;
    u.occlusion.value=ao;
    u.sampleRadius.value=1.45*dpr*scale;
    u.radius.value = Math.max(1, Math.round(.68 * dpr * scale));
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
