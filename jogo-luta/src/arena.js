// Deserto ao pôr do sol com ruínas romanas.
import * as THREE from 'three';
import { ARENA } from './combat.js';

export function noise() { let s = 7; return () => ((s = (s * 16807) % 2147483647) / 2147483647); }

export function buildArena(scene) {
  const rnd = noise();
  scene.fog = new THREE.Fog(0xd98a62, 45, 190);
  const sky = new THREE.Mesh(new THREE.SphereGeometry(220, 32, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide, fog: false, depthWrite: false,
    vertexShader: 'varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `varying vec3 d;
      void main(){
        float h = max(d.y, 0.0);
        vec3 c = mix(vec3(0.95,0.55,0.32), vec3(0.45,0.25,0.42), smoothstep(0.0,0.28,h));
        c = mix(c, vec3(0.07,0.1,0.26), smoothstep(0.25,0.8,h));
        float s = max(dot(d, normalize(vec3(-0.5,0.16,0.85))), 0.0);
        c += vec3(1.0,0.75,0.4) * (pow(s, 700.0) * 1.6 + pow(s, 14.0) * 0.35);
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`,
  }));
  scene.add(sky);

  const cv = document.createElement('canvas'); cv.width = cv.height = 512;
  const g = cv.getContext('2d');
  g.fillStyle = '#b98a62'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 5000; i++) {
    g.fillStyle = `rgba(${rnd() < 0.5 ? '80,45,30' : '245,205,160'},${rnd() * 0.18})`;
    g.beginPath(); g.ellipse(rnd() * 512, rnd() * 512, rnd() * 9 + 1, rnd() * 4 + 1, rnd() * 3, 0, 7); g.fill();
  }
  const sand = new THREE.CanvasTexture(cv);
  sand.wrapS = sand.wrapT = THREE.RepeatWrapping; sand.repeat.set(24, 24); sand.colorSpace = THREE.SRGBColorSpace; sand.anisotropy = 4;
  const ground = new THREE.Mesh(new THREE.CircleGeometry(220, 64), new THREE.MeshStandardMaterial({ map: sand, roughness: 1 }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);

  const floor = new THREE.Mesh(new THREE.RingGeometry(ARENA - 0.25, ARENA + 0.35, 96), new THREE.MeshStandardMaterial({ color: 0xe6d3b4, roughness: 0.8 }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = 0.02; floor.receiveShadow = true; scene.add(floor);

  const marble = new THREE.MeshStandardMaterial({ color: 0xdac7aa, roughness: 0.6, flatShading: true });
  const rock = new THREE.MeshStandardMaterial({ color: 0x8a553f, roughness: 1, flatShading: true });
  const add = (geo, mat, x, y, z, shadow = true) => {
    const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = shadow; m.receiveShadow = true; scene.add(m); return m;
  };

  // colunata em volta da arena, algumas quebradas
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2, r = ARENA + 4, x = Math.sin(a) * r, z = Math.cos(a) * r;
    const broken = rnd() < 0.4, h = broken ? 1.5 + rnd() * 3 : 7;
    add(new THREE.BoxGeometry(1.7, 0.5, 1.7), marble, x, 0.25, z);
    add(new THREE.CylinderGeometry(0.55, 0.65, h, 14), marble, x, 0.5 + h / 2, z);
    if (!broken) add(new THREE.BoxGeometry(1.6, 0.45, 1.6), marble, x, h + 0.72, z);
    else {
      const piece = add(new THREE.CylinderGeometry(0.55, 0.55, 2, 14), marble, x * 1.1 + rnd() * 2 - 1, 0.55, z * 1.1);
      piece.rotation.set(Math.PI / 2, 0, rnd() * 3);
    }
  }
  for (let i = 0; i < 70; i++) {
    const a = rnd() * Math.PI * 2, r = ARENA + 8 + rnd() * 45, s = 0.6 + rnd() * 3;
    add(new THREE.DodecahedronGeometry(s, 0), rock, Math.sin(a) * r, s * 0.35, Math.cos(a) * r, false).rotation.set(rnd() * 3, rnd() * 3, rnd() * 3);
  }
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2 + rnd() * 0.15, r = 100 + rnd() * 35, h = 14 + rnd() * 30, w = 7 + rnd() * 12;
    add(new THREE.CylinderGeometry(w * (0.45 + rnd() * 0.3), w, h, 7), rock, Math.sin(a) * r, h / 2 - 1, Math.cos(a) * r, false).rotation.y = rnd() * 3;
  }
  for (let i = 0; i < 400; i++) {
    const s = 0.04 + rnd() * 0.16, a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * (ARENA + 14);
    add(new THREE.DodecahedronGeometry(s, 0), rock, Math.sin(a) * r, s * 0.4, Math.cos(a) * r, false);
  }

  scene.add(new THREE.HemisphereLight(0xb9a6e0, 0x8a5a3c, 1.25));
  const sun = new THREE.DirectionalLight(0xffcf9a, 2.6);
  sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -13, right: 13, top: 13, bottom: -13, near: 1, far: 70 });
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02;
  scene.add(sun, sun.target);
  const rim = new THREE.DirectionalLight(0x7aa6ff, 1.1); rim.position.set(10, 8, -14); scene.add(rim);
  return (focus) => { sun.position.set(focus.x - 12, 18, focus.z + 14); sun.target.position.set(focus.x, 0, focus.z); };
}
