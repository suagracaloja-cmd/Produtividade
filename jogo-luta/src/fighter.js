// Personagens (malhas geradas em tools/) animados por poses.
import * as THREE from 'three';
import MODELS from './models.js';
import CLIPS, { FPS } from './clips.js';
import { COMBO, BEAM } from './combat.js';
import { createCape } from './cape.js';

const M = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.65, metalness: 0, ...o });

// Luz de contorno: destaca a silhueta do fundo escuro, como na iluminação de cinema.
function rim(material, color, power) {
  material.onBeforeCompile = (sh) => {
    sh.uniforms.rimColor = { value: new THREE.Color(color).multiplyScalar(power) };
    sh.fragmentShader = 'uniform vec3 rimColor;\n' + sh.fragmentShader.replace('#include <opaque_fragment>',
      `float edge = 1.0 - clamp(dot(normalize(vViewPosition), normal), 0.0, 1.0);
      outgoingLight += rimColor * pow(edge, 3.0) * (0.45 + 0.55 * normal.y) * (0.35 + diffuseColor.rgb);
      #include <opaque_fragment>`);
  };
  return material;
}

function bytes(b64) {
  const s = atob(b64), out = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i);
  return out.buffer;
}
const srgb = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);

export function buildFighter(kind) {
  const d = MODELS[kind];
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(Float32Array.from(new Int16Array(bytes(d.pos)), (v) => v / 10000), 3));
  geo.setAttribute('color', new THREE.BufferAttribute(Float32Array.from(new Uint8Array(bytes(d.col)), (v) => srgb(v / 255)), 3));
  geo.setAttribute('skinIndex', new THREE.BufferAttribute(new Uint8Array(bytes(d.bone)), 4));
  geo.setAttribute('skinWeight', new THREE.BufferAttribute(new Uint8Array(bytes(d.weight)), 4, true));
  geo.setIndex(new THREE.BufferAttribute(new Uint16Array(bytes(d.tri)), 1));
  d.groups.forEach(([start, count], i) => geo.addGroup(start, count, i));
  geo.computeVertexNormals();

  const base = { vertexColors: true, side: THREE.DoubleSide };
  const materials = [ // pele, tecido, metal, cabelo
    rim(M(0xffffff, { ...base, roughness: 0.5 }), 0xffc79a, 0.9),
    rim(M(0xffffff, { ...base, roughness: 0.8 }), 0xffd8b8, 0.8),
    M(0xffffff, { ...base, metalness: 0.75, roughness: 0.32, emissive: 0x1a1206 }),
    M(0xffffff, { ...base, roughness: 0.42 }),
    M(0xffffff, { ...base, roughness: 0.08 }), // olhos
  ];

  const root = new THREE.Group();
  const body = new THREE.Group(); root.add(body);
  const bones = d.names.map((name) => Object.assign(new THREE.Bone(), { name }));
  d.parent.forEach((p, i) => {
    const at = new THREE.Vector3(...d.joints[i]);
    if (p >= 0) { at.sub(new THREE.Vector3(...d.joints[p])); bones[p].add(bones[i]); }
    bones[i].position.copy(at);
  });
  const skinned = new THREE.SkinnedMesh(geo, materials);
  skinned.castShadow = true; skinned.frustumCulled = false;
  skinned.add(bones[0]);
  skinned.updateMatrixWorld(true);
  skinned.bind(new THREE.Skeleton(bones));
  body.add(skinned);

  const joints = Object.fromEntries(bones.map((b) => [b.name, b]));
  const at = (n) => d.joints[d.names.indexOf(n)];

  // só o César usa capa
  const cape = kind === 'caesar'
    ? createCape(M(0x7a0c1c, { side: THREE.DoubleSide, roughness: 0.85 }), at('shL')[1] - at('chest')[1] + 0.045, -0.115 - at('chest')[2] + at('torso')[2])
    : null;

  return { root, body, joints, cape, hipHeight: at('hips')[1], leg: at('hipL')[1] - at('ftL')[1], ankle: at('ftL')[1] };
}

// ---- animação: captura de movimento + camadas ----
const N = 17;
const NAMES = MODELS.caesar.names;
const J = Object.fromEntries(NAMES.map((n, i) => [n, i]));
const clip = Object.fromEntries(Object.entries(CLIPS).map(([k, c]) => [k, { ...c, q: Float32Array.from(new Int16Array(bytes(c.q)), (v) => v / 32767) }]));
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = (x) => { const t = clamp(x); return t * t * (3 - 2 * t); };
const newPose = () => ({ q: Array.from({ length: N }, () => new THREE.Quaternion()), h: new THREE.Vector3() });
const A = new THREE.Quaternion(), B = new THREE.Quaternion(), E = new THREE.Euler();

// Lê um movimento no instante t (segundos), interpolando os quadros.
function sample(c, t, out) {
  const last = c.n - (c.loop ? 0 : 1);
  let f = t * FPS;
  f = c.loop ? ((f % last) + last) % last : clamp(f, 0, last);
  const i = Math.min(Math.floor(f), c.n - 1), j = c.loop ? (i + 1) % c.n : Math.min(i + 1, c.n - 1), u = f - i;
  for (let b = 0; b < N; b++) {
    A.fromArray(c.q, (i * N + b) * 4); B.fromArray(c.q, (j * N + b) * 4);
    out.q[b].slerpQuaternions(A, B, u).normalize();
  }
  const h = c.h, a = i * 3, d = j * 3;
  out.h.set(h[a] + (h[d] - h[a]) * u, h[a + 1] + (h[d + 1] - h[a + 1]) * u, h[a + 2] + (h[d + 2] - h[a + 2]) * u);
  return out;
}
function blend(to, from, w) { // to = to*(1-w) + from*w
  if (w <= 0) return to;
  for (let b = 0; b < N; b++) to.q[b].slerp(from.q[b], w);
  to.h.lerp(from.h, w); return to;
}
// Poses de efeito (sem gravação equivalente): ângulos das juntas citadas, misturados por cima.
function overlay(pose, angles, w) {
  for (const [name, [x = 0, y = 0, z = 0]] of Object.entries(angles)) pose.q[J[name]].slerp(A.setFromEuler(E.set(x, y, z)), w);
}
const LAYER = {
  guard: { torso: [0.12], chest: [0.2], neck: [0.12], head: [0.1], shL: [-1.25, 0, -0.3], elL: [-2.05], shR: [-1.25, 0, 0.3], elR: [-2.05] },
  charge: { hips: [0], torso: [-0.05], chest: [-0.12], neck: [-0.12], head: [-0.1], shL: [0.2, 0, 0.6], elL: [-1.5], shR: [0.2, 0, -0.6], elR: [-1.5], hipL: [-0.45, 0, 0.35], knL: [0.75], ftL: [-0.3], hipR: [-0.45, 0, -0.35], knR: [0.75], ftR: [-0.3] },
  dash: { hips: [0.5], torso: [0.15], chest: [0.15], neck: [-0.35], head: [-0.3], shL: [0.8, 0, 0.25], elL: [-0.4], shR: [0.8, 0, -0.25], elR: [-0.4], hipL: [-0.9], knL: [1.1], hipR: [0.45], knR: [0.7], ftL: [0.3], ftR: [0.6] },
  float: { hips: [0.1], hipL: [-0.6, 0, 0.1], knL: [1.0], hipR: [0, 0, -0.1], knR: [0.4], ftL: [0.5], ftR: [0.6] },
  launched: { torso: [0.2], chest: [0.25], neck: [0.2], shL: [-1.1, 0, 0.7], elL: [-0.5], shR: [-1.1, 0, -0.7], elR: [-0.5], hipL: [-1.0], knL: [0.7], hipR: [-0.65], knR: [0.9], ftL: [0.4], ftR: [0.4] },
  throw: { chest: [0.05, 0.45], shR: [-1.5, 0, 0], elR: [-0.1] },
  win: { torso: [-0.05], chest: [-0.12], neck: [-0.1], shR: [-2.9, 0, -0.15], elR: [-0.25], shL: [0.15, 0, 0.35], elL: [-1.2] },
};
// Para onde o corpo vai ao apanhar de cada golpe: [junta, x, y, z] em velocidade angular.
const RECOIL = {
  0: [['neck', -7, 0, 0], ['head', -8, 0, 0], ['chest', -4, 0, 0]],
  1: [['neck', -8, 5, 0], ['head', -8, 6, 0], ['chest', -5, 5, 0], ['torso', -2, 2, 0]],
  2: [['neck', 0, -10, 4], ['head', -2, -11, 5], ['chest', -2, -8, 3], ['torso', 0, -4, 2]],
  3: [['neck', -3, 8, -8], ['head', -3, 8, -9], ['chest', -5, 6, -7], ['torso', -3, 3, -4]],
  '-1': [['chest', -6, 0, 0], ['torso', -3, 0, 0], ['neck', 3, 0, 0], ['shL', 2, 0, 4], ['shR', 2, 0, -4]],
};
const RATE = 1.25; // os golpes rodam um pouco mais rápido que a gravação

function choose(model, f, dt, time, move) {
  const P = model.pose, T = model.tmp;
  let key = f.state, fade = 0.14;
  if (f.state === 'attack') {
    key += f.combo; fade = 0.07;
    const m = COMBO[f.combo], c = clip[m.anim];
    sample(c, c.hit + (f.t - m.start - 0.02) * RATE, P);
  } else if (f.state === 'beam') {
    const c = clip.lunge;
    const t = f.t < BEAM.windup ? 0.02 + 0.2 * ease(f.t / BEAM.windup) : 0.22 + (c.hit - 0.2) * ease((f.t - BEAM.windup) / 0.09);
    sample(c, t, P); fade = 0.12;
  } else if (f.state === 'ko') {
    sample(clip.fall, f.t * 1.15, P); fade = 0.12;
  } else {
    // guarda parada + passos reais conforme a velocidade em relação ao corpo
    const leg = model.leg, { fwd, side, speed } = move;
    model.phase = (model.phase || 0) + dt * clamp(speed / (0.85 * leg), 0.8, 1.9) / 0.45;
    sample(clip.idle, time + model.seed, P);
    const walk = clamp(speed / 1.2);
    if (walk > 0.01) {
      const at = (c) => (model.phase % 1) * (c.n / FPS);
      const total = Math.abs(fwd) + Math.abs(side) + 1e-6;
      const steps = sample(fwd >= 0 ? clip.fwd : clip.back, at(fwd >= 0 ? clip.fwd : clip.back), T);
      const s = side >= 0 ? clip.left : clip.right;
      blend(steps, sample(s, at(s), model.tmp2), Math.abs(side) / total);
      blend(P, steps, walk);
      const run = clamp((speed * Math.max(0, fwd) - 2.9) / 1.6);
      if (run > 0) {
        const c = clip.run;
        model.stride = (model.stride || 0) + dt * clamp(speed / (c.speed * leg), 0.7, 1.4);
        blend(P, sample(c, model.stride, T), run);
      }
    }
    key = 'free'; fade = 0.2;
    const air = f.pos.y > 0.3;
    if (LAYER[f.state]) { overlay(P, LAYER[f.state], 1); key = f.state; fade = f.state === 'guard' || f.state === 'dash' ? 0.09 : 0.18; }
    else if (f.throwT > 0) { overlay(P, LAYER.throw, 1); key = 'throw'; fade = 0.06; }
    else if (air) { overlay(P, LAYER.float, 1); key = 'float'; }
    else if (f.won) { overlay(P, LAYER.win, 1); key = 'win'; fade = 0.4; }
    if (f.state === 'charge') P.h.y -= 0.06;
  }
  // troca de movimento: parte da pose que estava na tela e chega na nova sem pulo
  if (key !== model.key) {
    model.key = key; model.fade = fade; model.fadeT = 0;
    for (let b = 0; b < N; b++) model.from.q[b].copy(model.shown.q[b]);
    model.from.h.copy(model.shown.h);
  }
  model.fadeT += dt;
  blend(P, model.from, 1 - ease(model.fadeT / model.fade));
  for (let b = 0; b < N; b++) model.shown.q[b].copy(P.q[b]);
  model.shown.h.copy(P.h);
  return P;
}

const point = new THREE.Vector3();
const lowest = (model) => {
  let low = Infinity;
  for (const n of ['ftL', 'ftR']) for (const z of [-0.05, 0.14]) low = Math.min(low, point.set(0, -model.ankle, z).applyMatrix4(model.joints[n].matrixWorld).y);
  return low;
};

export function animate(model, f, dt, time) {
  if (!model.pose) Object.assign(model, { pose: newPose(), tmp: newPose(), tmp2: newPose(), from: newPose(), shown: newPose(), seed: Math.random() * 3, recoil: NAMES.map(() => ({ p: [0, 0, 0], v: [0, 0, 0] })), struck: f.struck?.n || 0, key: '' });
  const { root, body, joints } = model;

  // velocidade em relação ao próprio corpo
  const prev = model.prev || (model.prev = { x: f.pos.x, z: f.pos.z });
  const free = f.state === 'move' || f.state === 'hurt' || f.state === 'guard';
  if (dt > 0) {
    const vx = (f.pos.x - prev.x) / dt, vz = (f.pos.z - prev.z) / dt, k = 1 - Math.exp(-dt * 14);
    const speed = free ? Math.min(6, Math.hypot(vx, vz)) : 0;
    model.vf = (model.vf || 0) + ((free ? clamp(vx * f.face.x + vz * f.face.z, -6, 6) : 0) - (model.vf || 0)) * k;
    model.vs = (model.vs || 0) + ((free ? clamp(vx * f.face.z - vz * f.face.x, -6, 6) : 0) - (model.vs || 0)) * k;
    model.vv = (model.vv || 0) + (speed - (model.vv || 0)) * k;
    prev.x = f.pos.x; prev.z = f.pos.z;
  }
  const speed = model.vv || 0, fwd = (model.vf || 0) / (speed + 0.01), side = (model.vs || 0) / (speed + 0.01);
  const P = choose(model, f, dt, time, { fwd, side, speed });

  // pancada: empurra as juntas e elas voltam como mola
  if (f.struck && f.struck.n !== model.struck) {
    model.struck = f.struck.n;
    for (const [n, x, y, z] of RECOIL[f.struck.move] || RECOIL['-1']) { const v = model.recoil[J[n]].v, w = f.struck.power * 1.5; v[0] += x * w; v[1] += y * w; v[2] += z * w; }
  }
  const steps = Math.ceil(dt / 0.008);
  for (let b = 0; b < N; b++) {
    const r = model.recoil[b];
    for (let s = 0; s < steps; s++) for (let i = 0; i < 3; i++) { r.v[i] += (-150 * r.p[i] - 13 * r.v[i]) * (dt / steps); r.p[i] += r.v[i] * (dt / steps); }
    joints[NAMES[b]].quaternion.copy(P.q[b]);
    if (Math.abs(r.p[0]) + Math.abs(r.p[1]) + Math.abs(r.p[2]) > 1e-4) joints[NAMES[b]].quaternion.multiply(B.setFromEuler(E.set(r.p[0], r.p[1], r.p[2])));
  }

  root.position.set(f.pos.x, f.pos.y, f.pos.z);
  let turn = Math.atan2(f.face.x, f.face.z) - root.rotation.y;
  turn = Math.atan2(Math.sin(turn), Math.cos(turn));
  if (!model.placed) { root.rotation.y += turn; model.placed = true; }
  root.rotation.y += turn * (dt ? 1 - Math.exp(-dt * 16) : 0);

  // voo e arremesso inclinam o corpo todo
  const pitch = f.state === 'launched' ? -0.9 : f.state === 'dash' ? -Math.asin(clamp(f.dashDir.y, -1, 1)) : 0;
  body.rotation.x += (pitch - body.rotation.x) * (1 - Math.exp(-dt * 10));

  joints.hips.position.set(P.h.x * model.leg, P.h.y * model.leg, P.h.z * model.leg);
  root.updateWorldMatrix(true, true);
  const grounded = f.pos.y < 0.3 && f.state !== 'launched' && f.state !== 'dash';
  const low = lowest(model) - f.pos.y;
  const fix = f.state === 'ko' ? Math.max(0, -low) : grounded ? -low : Math.max(0, -low);
  model.lift = (model.lift || 0) + (fix - (model.lift || 0)) * (1 - Math.exp(-dt * 35));
  joints.hips.position.y += model.lift;

  if (model.cape && root.parent) {
    if (model.cape.mesh.parent !== root.parent) root.parent.add(model.cape.mesh);
    root.updateWorldMatrix(false, true);
    model.cape.update(joints, dt, time, point.set(-f.face.x, 0, -f.face.z).clone());
  }
}
