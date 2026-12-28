// Dois cenários: o senado romano (fundo desfocado) e o deserto com ruínas.
// Peças paradas são juntadas por material, para o celular desenhar em poucas chamadas.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const BACK = 1; // camada do fundo, desenhada em baixa resolução e desfocada
const random = () => { let s = 7; return () => ((s = (s * 16807) % 2147483647) / 2147483647); };

function batch(group, layer = 0) {
  const map = new Map(), dummy = new THREE.Object3D();
  return {
    add(geo, mat, x, y, z, rx = 0, ry = 0, rz = 0) {
      dummy.position.set(x, y, z); dummy.rotation.set(rx, ry, rz); dummy.updateMatrix();
      const g = geo.index ? geo.toNonIndexed() : geo.clone();
      g.applyMatrix4(dummy.matrix);
      if (!map.has(mat)) map.set(mat, []);
      map.get(mat).push(g);
    },
    flush() {
      for (const [mat, list] of map) {
        const m = new THREE.Mesh(mergeGeometries(list), mat);
        m.layers.set(layer); group.add(m);
      }
    },
  };
}

function canvasTexture(size, draw, repeat = 1) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  draw(c.getContext('2d'), size);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat);
  return t;
}

const M = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.8, metalness: 0, ...o });

function lights(group, { sky, ground, hemi, key, keyPower, rim, rimPower }) {
  const all = (l) => { l.layers.enableAll(); group.add(l); return l; };
  all(new THREE.HemisphereLight(sky, ground, hemi));
  const sun = all(new THREE.DirectionalLight(key, keyPower));
  sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.radius = 3;
  Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 40 });
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02;
  group.add(sun.target);
  const back = all(new THREE.DirectionalLight(rim, rimPower)); back.position.set(6, 7, -10);
  return (focus, camera) => {
    // a luz principal acompanha o lado da câmera, para os rostos não ficarem no escuro
    const dx = camera.position.x - focus.x, dz = camera.position.z - focus.z, l = Math.hypot(dx, dz) || 1;
    sun.position.set(focus.x + (dx * 5 + dz * 5) / l, 10, focus.z + (dz * 5 - dx * 5) / l);
    sun.target.position.set(focus.x, 0, focus.z);
    back.position.set(focus.x - (dx * 8) / l, 7, focus.z - (dz * 8) / l); back.target = sun.target;
  };
}

// Simplifica uma malha juntando os vértices próximos (os senadores ficam longe e desfocados).
function simplify(geo, cell, recolor) {
  const P = geo.attributes.position, C = geo.attributes.color, index = geo.index.array;
  const ids = new Map(), pos = [], col = [], count = [], map = new Int32Array(P.count).fill(-1), tri = [];
  for (const g of geo.groups) {
    if (g.materialIndex === 2) continue; // sem coroa nem broche
    for (let i = g.start; i < g.start + g.count; i += 3) {
      const t = [0, 1, 2].map((k) => {
        const v = index[i + k];
        if (map[v] < 0) {
          const key = `${Math.round(P.getX(v) / cell)},${Math.round(P.getY(v) / cell)},${Math.round(P.getZ(v) / cell)},${g.materialIndex}`;
          let id = ids.get(key);
          if (id === undefined) { id = count.length; ids.set(key, id); count.push(0); pos.push(0, 0, 0); col.push(...recolor(g.materialIndex, C.getX(v), C.getY(v), C.getZ(v))); }
          count[id]++; pos[id * 3] += P.getX(v); pos[id * 3 + 1] += P.getY(v); pos[id * 3 + 2] += P.getZ(v);
          map[v] = id;
        }
        return map[v];
      });
      if (t[0] !== t[1] && t[1] !== t[2] && t[0] !== t[2]) tri.push(...t);
    }
  }
  for (let i = 0; i < count.length; i++) for (let k = 0; k < 3; k++) pos[i * 3 + k] /= count[i];
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  out.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  out.setIndex(tri); out.computeVertexNormals();
  return out;
}

function senate(group, figure, glow) {
  const rnd = random();
  const marble = canvasTexture(1024, (g, s) => {
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
      g.fillStyle = (i + j) % 2 ? '#7d6a58' : '#62503f';
      g.fillRect((i * s) / 4, (j * s) / 4, s / 4, s / 4);
    }
    for (let n = 0; n < 220; n++) { // veios
      g.strokeStyle = `rgba(${rnd() < 0.6 ? '235,220,200' : '40,25,20'},${0.05 + rnd() * 0.16})`;
      g.lineWidth = 0.6 + rnd() * 2;
      let x = rnd() * s, y = rnd() * s;
      g.beginPath(); g.moveTo(x, y);
      for (let k = 0; k < 6; k++) { x += rnd() * 60 - 20; y += rnd() * 60 - 30; g.lineTo(x, y); }
      g.stroke();
    }
    g.strokeStyle = '#2b1d17'; g.lineWidth = 3;
    for (let i = 0; i <= 4; i++) { g.strokeRect((i * s) / 4, 0, 0.1, s); g.strokeRect(0, (i * s) / 4, s, 0.1); }
  }, 4);
  const floor = new THREE.Mesh(new THREE.CircleGeometry(11.2, 72), M(0xffffff, { map: marble, roughness: 0.55 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; group.add(floor);
  for (const [a, b, c] of [[3.0, 3.18, 0xc99a3d], [3.3, 3.36, 0x7a0a1c], [9.7, 10.0, 0x7a0a1c], [10.1, 10.2, 0xc99a3d]]) {
    const ring = new THREE.Mesh(new THREE.RingGeometry(a, b, 72), M(c, { metalness: 0.4, roughness: 0.4 }));
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.004; ring.receiveShadow = true; group.add(ring);
  }

  const bg = batch(group, BACK);
  const stone = M(0x6d5949, { roughness: 0.55 }), pale = M(0xb39c82, { roughness: 0.45 });
  const dark = M(0x241813, { side: THREE.DoubleSide }), red = M(0x54101a, { side: THREE.DoubleSide, roughness: 0.95 });
  const gold = M(0xb8893a, { metalness: 0.8, roughness: 0.35 });
  bg.add(new THREE.CylinderGeometry(19, 19, 16, 64, 1, true), dark, 0, 8, 0);
  const outer = new THREE.RingGeometry(11.2, 19, 72);
  bg.add(outer, stone, 0, 0.001, 0, -Math.PI / 2);
  for (const [r, h] of [[11.3, 0.3], [12.6, 0.75], [13.9, 1.2]]) { // arquibancadas
    bg.add(new THREE.CylinderGeometry(r, r, h, 72, 1, true), pale, 0, h / 2, 0);
    bg.add(new THREE.RingGeometry(r, r + 1.3, 72), stone, 0, h, 0, -Math.PI / 2);
  }
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2, x = Math.sin(a) * 15.8, z = Math.cos(a) * 15.8;
    bg.add(new THREE.BoxGeometry(1.5, 1.8, 1.5), stone, x, 0.9, z, 0, a);
    bg.add(new THREE.CylinderGeometry(0.46, 0.56, 8.4, 20), pale, x, 6, z);
    bg.add(new THREE.TorusGeometry(0.58, 0.09, 8, 20), gold, x, 1.9, z, Math.PI / 2);
    bg.add(new THREE.CylinderGeometry(0.8, 0.5, 0.7, 20), gold, x, 10.4, z);
    bg.add(new THREE.BoxGeometry(1.7, 0.35, 1.7), pale, x, 10.9, z, 0, a);
    // cortina vermelha com dobras entre uma coluna e outra
    const drape = new THREE.PlaneGeometry(3.6, 7.6, 48, 8);
    const p = drape.attributes.position;
    for (let v = 0; v < p.count; v++) p.setZ(v, Math.sin(p.getX(v) * 7) * 0.18 + Math.sin(p.getX(v) * 17) * 0.05 + p.getY(v) * p.getY(v) * 0.012);
    drape.computeVertexNormals();
    const b = a + Math.PI / 18;
    if (i % 2 === 0) bg.add(drape, red, Math.sin(b) * 17.6, 6, Math.cos(b) * 17.6, 0, b + Math.PI);
    else bg.add(new THREE.BoxGeometry(1.1, 4.2, 0.2), stone, Math.sin(b) * 18.7, 5.5, Math.cos(b) * 18.7, 0, b);
  }
  bg.add(new THREE.TorusGeometry(15.8, 0.3, 6, 90), gold, 0, 11.4, 0, Math.PI / 2);

  const flame = new THREE.SpriteMaterial({ map: glow, color: 0xff9a3c, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true });
  for (let i = 0; i < 6; i++) { // braseiros
    const a = (i / 6) * Math.PI * 2 + 0.5, x = Math.sin(a) * 10.8, z = Math.cos(a) * 10.8;
    bg.add(new THREE.CylinderGeometry(0.06, 0.14, 1.3, 8), gold, x, 0.65, z);
    bg.add(new THREE.CylinderGeometry(0.36, 0.14, 0.28, 14), gold, x, 1.4, z);
    for (const [y, s] of [[1.68, 0.7], [1.82, 0.35], [1.7, 1.5]]) {
      const f = new THREE.Sprite(flame); f.position.set(x, y, z); f.scale.setScalar(s); f.layers.set(BACK); group.add(f);
    }
  }
  bg.flush();

  // senadores de toga nas arquibancadas, feitos a partir do mesmo corpo
  const looks = [[0.78, 0.74, 0.66, 0.35], [0.62, 0.56, 0.47, 0.05], [0.7, 0.68, 0.64, 0.6]];
  const cloth = M(0xffffff, { vertexColors: true, side: THREE.DoubleSide });
  looks.forEach(([r, gr, bl, hair], n) => {
    const geo = simplify(figure, 0.045, (mat, cr, cg, cb) => (mat === 1 ? (cg < cr * 0.3 ? [r, gr, bl] : [r * 0.7, gr * 0.6, bl * 0.5]) : mat === 3 ? [hair, hair * 0.92, hair * 0.85] : [cr, cg, cb]));
    const spots = [];
    for (let i = n; i < 39; i += 3) {
      const tier = i % 2, a = (i / 39) * Math.PI * 2 + rnd() * 0.08;
      spots.push({ a, r: tier ? 13.2 : 11.9, y: tier ? 0.75 : 0.3 });
    }
    const inst = new THREE.InstancedMesh(geo, cloth, spots.length), o = new THREE.Object3D();
    spots.forEach((s, i) => {
      o.position.set(Math.sin(s.a) * s.r, s.y, Math.cos(s.a) * s.r);
      o.rotation.set(0, s.a + Math.PI + rnd() * 0.8 - 0.4, 0); o.scale.setScalar(0.93 + rnd() * 0.12);
      o.updateMatrix(); inst.setMatrixAt(i, o.matrix);
    });
    inst.layers.set(BACK); inst.frustumCulled = false; group.add(inst);
  });

  return lights(group, { sky: 0xffe6cc, ground: 0x3a261c, hemi: 0.85, key: 0xffdcb4, keyPower: 2.5, rim: 0x9db8ff, rimPower: 0.85 });
}

function desert(group) {
  const rnd = random();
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
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }));
  group.add(sky);
  const sand = canvasTexture(512, (g) => {
    g.fillStyle = '#b98a62'; g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 5000; i++) {
      g.fillStyle = `rgba(${rnd() < 0.5 ? '80,45,30' : '245,205,160'},${rnd() * 0.18})`;
      g.beginPath(); g.ellipse(rnd() * 512, rnd() * 512, rnd() * 9 + 1, rnd() * 4 + 1, rnd() * 3, 0, 7); g.fill();
    }
  }, 24);
  const ground = new THREE.Mesh(new THREE.CircleGeometry(220, 48), M(0xffffff, { map: sand, roughness: 1 }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; group.add(ground);

  const b = batch(group);
  const marble = M(0xdac7aa, { roughness: 0.6, flatShading: true }), rock = M(0x8a553f, { roughness: 1, flatShading: true });
  b.add(new THREE.RingGeometry(21.75, 22.35, 96), marble, 0, 0.02, 0, -Math.PI / 2);
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2, x = Math.sin(a) * 26, z = Math.cos(a) * 26;
    const broken = rnd() < 0.4, h = broken ? 1.5 + rnd() * 3 : 7;
    b.add(new THREE.BoxGeometry(1.7, 0.5, 1.7), marble, x, 0.25, z);
    b.add(new THREE.CylinderGeometry(0.55, 0.65, h, 14), marble, x, 0.5 + h / 2, z);
    if (!broken) b.add(new THREE.BoxGeometry(1.6, 0.45, 1.6), marble, x, h + 0.72, z);
  }
  for (let i = 0; i < 60; i++) {
    const a = rnd() * Math.PI * 2, r = 30 + rnd() * 45, s = 0.6 + rnd() * 3;
    b.add(new THREE.DodecahedronGeometry(s, 0), rock, Math.sin(a) * r, s * 0.35, Math.cos(a) * r, rnd() * 3, rnd() * 3, rnd() * 3);
  }
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2 + rnd() * 0.15, r = 100 + rnd() * 35, h = 14 + rnd() * 30, w = 7 + rnd() * 12;
    b.add(new THREE.CylinderGeometry(w * (0.45 + rnd() * 0.3), w, h, 7), rock, Math.sin(a) * r, h / 2 - 1, Math.cos(a) * r, 0, rnd() * 3);
  }
  for (let i = 0; i < 300; i++) {
    const s = 0.04 + rnd() * 0.14, a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * 36;
    b.add(new THREE.DodecahedronGeometry(s, 0), rock, Math.sin(a) * r, s * 0.4, Math.cos(a) * r);
  }
  b.flush();
  return lights(group, { sky: 0xb9a6e0, ground: 0x8a5a3c, hemi: 0.95, key: 0xffcf9a, keyPower: 2.6, rim: 0x7aa6ff, rimPower: 1.1 });
}

export function buildArenas(scene, figure, glow) {
  const made = {};
  const info = {
    senado: { radius: 9.5, start: 3.5, camera: 15, blur: true, fog: null },
    deserto: { radius: 22, start: 6, camera: 60, blur: false, fog: new THREE.Fog(0xd98a62, 45, 190) },
  };
  return (name) => {
    if (!made[name]) {
      const group = new THREE.Group(); scene.add(group);
      made[name] = { group, update: name === 'senado' ? senate(group, figure, glow) : desert(group) };
    }
    for (const [k, a] of Object.entries(made)) a.group.visible = k === name;
    scene.fog = info[name].fog;
    scene.background = name === 'senado' ? new THREE.Color(0x140c09) : null;
    return { ...info[name], update: made[name].update };
  };
}
