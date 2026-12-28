// Fundo desfocado, como lente de cinema: o fundo vai para uma imagem menor,
// é borrado, e os lutadores são desenhados nítidos por cima.
import * as THREE from 'three';
import { BACK } from './arena.js';

export function createPost(renderer, scene, camera) {
  const target = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType });
  const material = new THREE.ShaderMaterial({
    uniforms: { map: { value: target.texture }, texel: { value: new THREE.Vector2() } },
    depthTest: false, depthWrite: false,
    vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `uniform sampler2D map; uniform vec2 texel; varying vec2 u;
      void main(){
        vec3 c = texture2D(map, u).rgb * 2.0;
        for (int i = 0; i < 12; i++) {
          float a = float(i) * 2.39996, r = sqrt(float(i) + 0.5);
          c += texture2D(map, u + vec2(cos(a), sin(a)) * r * texel).rgb;
        }
        c /= 14.0;
        c *= 1.0 - 0.45 * smoothstep(0.35, 0.85, length(u - 0.5)); // bordas mais escuras
        gl_FragColor = vec4(c, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  quad.frustumCulled = false;
  const flat = new THREE.Camera();
  const size = new THREE.Vector2();

  return {
    render(blur) {
      renderer.shadowMap.needsUpdate = true;
      if (!blur) { camera.layers.enableAll(); renderer.autoClear = true; renderer.render(scene, camera); return; }
      renderer.getDrawingBufferSize(size);
      const w = Math.round(size.x / 2), h = Math.round(size.y / 2);
      if (target.width !== w || target.height !== h) { target.setSize(w, h); material.uniforms.texel.value.set(0.85 / w, 0.85 / h); }
      const background = scene.background;
      camera.layers.set(BACK);
      renderer.autoClear = true; renderer.setRenderTarget(target); renderer.render(scene, camera);
      renderer.setRenderTarget(null); renderer.render(quad, flat);
      renderer.autoClear = false; renderer.clearDepth();
      scene.background = null;
      camera.layers.set(0); renderer.shadowMap.needsUpdate = true; renderer.render(scene, camera);
      scene.background = background;
    },
  };
}
