// Personagens (malhas geradas em tools/) animados por poses.
import * as THREE from 'three';
import MODELS from './models.js';
import { COMBO, BEAM } from './combat.js';

const M = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.65, metalness: 0, ...o });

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
    M(0xffffff, { ...base, roughness: 0.52 }),
    M(0xffffff, { ...base, roughness: 0.82 }),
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

  // capa
  const capeGeo = new THREE.PlaneGeometry(0.42, 1.0, 14, 16);
  capeGeo.translate(0, -0.5, 0);
  const cape = new THREE.Mesh(capeGeo, M(kind === 'caesar' ? 0x6e0a18 : 0x2c2018, { side: THREE.DoubleSide, roughness: 0.9 }));
  cape.castShadow = true;
  cape.position.set(0, at('shL')[1] - at('torso')[1] + 0.02, -0.115);
  joints.torso.add(cape);
  const rest = capeGeo.attributes.position.array.slice();

  return { root, body, joints, cape, rest, hips: joints.hips, hipHeight: at('hips')[1], shin: at('knL')[1] };
}

// Cada pose lista ângulos (x, y, z) das juntas; o que faltar fica em zero.
const GUARD_STANCE = {
  torso: [0.12, -0.25], neck: [-0.05, 0.22],
  shL: [-0.75, 0, 0.22], elL: [-1.75], shR: [-0.45, 0, -0.25], elR: [-2.05],
  hipL: [-0.4, 0, 0.1], knL: [0.45], hipR: [0.2, 0, -0.12], knR: [0.4],
};
const P = (o) => ({ ...GUARD_STANCE, ...o });
const POSES = {
  idle: GUARD_STANCE,
  forward: P({ torso: [0.42, -0.2], hipL: [-0.55], knL: [0.7], hipR: [0.45], knR: [0.5] }),
  back: P({ torso: [-0.1, -0.2], hipL: [-0.2], knL: [0.3], hipR: [0.35], knR: [0.7] }),
  fly: P({ torso: [0.55, 0], neck: [-0.45], shL: [0.5, 0, 0.35], elL: [-0.4], shR: [0.5, 0, -0.35], elR: [-0.4], hipL: [0.1, 0, 0.1], knL: [0.5], hipR: [0.35, 0, -0.1], knR: [0.8] }),
  float: P({ hipL: [-0.55, 0, 0.1], knL: [1.0], hipR: [0.05, 0, -0.1], knR: [0.35] }),
  guard: P({ torso: [0.3, -0.1], neck: [0.15], shL: [-1.35, 0, -0.35], elL: [-1.9], shR: [-1.35, 0, 0.35], elR: [-1.9], knL: [0.75], knR: [0.7] }),
  charge: P({ torso: [-0.14, 0], neck: [-0.25], shL: [0.15, 0, 0.6], elL: [-1.55], shR: [0.15, 0, -0.6], elR: [-1.55], hipL: [-0.3, 0, 0.35], knL: [0.65], hipR: [-0.3, 0, -0.35], knR: [0.65] }),
  dash: P({ torso: [0.95, 0], neck: [-0.75], shL: [0.95, 0, 0.2], elL: [-0.25], shR: [0.95, 0, -0.2], elR: [-0.25], hipL: [0.35], knL: [0.25], hipR: [0.75], knR: [0.6] }),
  jab: P({ torso: [0.2, -0.75], neck: [0, 0.65], shL: [-1.55, 0, 0.05], elL: [-0.05] }),
  cross: P({ torso: [0.28, 0.75], neck: [0, -0.65], shR: [-1.55, 0, -0.02], elR: [-0.05], shL: [-0.3, 0, 0.3], elL: [-2.1] }),
  kick: P({ torso: [-0.3, 0.5], neck: [0.1, -0.4], hipR: [-1.7, 0, -0.1], knR: [0.1], hipL: [0.05], knL: [0.2], shR: [0.5, 0, -0.5], elR: [-0.8] }),
  smash: P({ torso: [0.55, 0.3], neck: [-0.2], shL: [-1.25, 0, -0.2], elL: [-0.15], shR: [-1.25, 0, 0.2], elR: [-0.15], hipL: [-0.85], knL: [0.9], hipR: [0.6], knR: [0.4] }),
  wind: P({ torso: [0.05, -0.85], neck: [0, 0.7], shL: [-0.25, 0, -0.45], elL: [-1.6], shR: [0.55, 0, -0.35], elR: [-1.3], hipL: [-0.55, 0, 0.3], knL: [0.75], hipR: [0.2, 0, -0.35], knR: [0.65] }),
  beam: P({ torso: [0.15, 0], neck: [-0.05], shL: [-1.55, 0, -0.27], elL: [-0.06], shR: [-1.55, 0, 0.27], elR: [-0.06], hipL: [-0.55, 0, 0.25], knL: [0.7], hipR: [0.45, 0, -0.25], knR: [0.45] }),
  throw: P({ torso: [0.15, 0.5], neck: [0, -0.45], shR: [-1.5], elR: [-0.1] }),
  hurt: P({ torso: [-0.45, 0.2], neck: [-0.35], shL: [0.2, 0, 0.65], elL: [-0.8], shR: [0.3, 0, -0.65], elR: [-0.8] }),
  launched: P({ torso: [-0.55, 0], neck: [-0.4], shL: [-0.7, 0, 1.1], elL: [-0.5], shR: [-0.7, 0, -1.1], elR: [-0.5], hipL: [-1.1], knL: [0.8], hipR: [-0.7], knR: [1.1] }),
  ko: P({ torso: [-0.1, 0], neck: [-0.2], shL: [0, 0, 1.2], elL: [-0.3], shR: [0, 0, -1.2], elR: [-0.3], hipL: [0, 0, 0.25], knL: [0.2], hipR: [-0.3, 0, -0.25], knR: [0.6] }),
};

const JOINTS = ['hips', 'torso', 'neck', 'head', 'shL', 'elL', 'shR', 'elR', 'hipL', 'knL', 'hipR', 'knR'];
const ease = (x) => { const t = Math.max(0, Math.min(1, x)); return t * t * (3 - 2 * t); };
const snap = (x) => 1 - (1 - Math.max(0, Math.min(1, x))) ** 3;

// Cada golpe: pose de preparação, pose de impacto e os tempos (os mesmos das regras).
const STRIKES = [
  { wind: P({ torso: [0.1, 0.05], neck: [-0.05, 0], shL: [-0.45, 0, 0.3], elL: [-2.2] }), hit: 'jab' },
  { wind: P({ torso: [0.1, -0.7], neck: [0, 0.6], shR: [0.15, 0, -0.45], elR: [-2.2] }), hit: 'cross' },
  { wind: P({ torso: [0.05, -0.35], hipR: [-1.0, 0, -0.1], knR: [1.9], shL: [-0.9, 0, 0.35] }), hit: 'kick' },
  { wind: P({ torso: [-0.3, -0.4], neck: [-0.15, 0.3], shL: [-2.7, 0, 0.1], elL: [-0.8], shR: [-2.7, 0, -0.1], elR: [-0.8], knL: [0.9], knR: [0.8] }), hit: 'smash' },
];

function mix(a, b, t) {
  const out = {};
  for (const j of JOINTS) {
    const x = a[j] || [], y = b[j] || [];
    out[j] = [0, 1, 2].map((i) => (x[i] || 0) + ((y[i] || 0) - (x[i] || 0)) * t);
  }
  return out;
}

function strikePose(f) {
  const s = STRIKES[f.combo], m = COMBO[f.combo], wind = m.start * 0.55;
  if (f.t < wind) return mix(POSES.idle, s.wind, ease(f.t / wind));
  if (f.t < m.start + 0.02) return mix(s.wind, POSES[s.hit], snap((f.t - wind) / (m.start + 0.02 - wind)));
  const back = m.start + m.active;
  return mix(POSES[s.hit], POSES.idle, ease((f.t - back) / m.recover));
}

function targetPose(f) {
  if (f.state === 'attack') return mix(strikePose(f), strikePose(f), 0);
  let name = f.state;
  if (f.state === 'beam') name = f.t < BEAM.windup ? 'wind' : 'beam';
  else if (f.state === 'move') name = f.pos.y > 0.3 ? (f.moving > 0.3 ? 'fly' : 'float') : 'idle';
  else if (f.throwT > 0 && (f.state === 'idle' || f.state === 'charge')) name = 'throw';
  else if (f.state === 'idle') name = f.pos.y > 0.3 ? 'float' : 'idle';
  return mix(POSES[name], POSES[name], 0);
}

// rigidez das juntas: golpes respondem rápido, o resto assenta com calma
const STIFF = { attack: 1300, hurt: 700, dash: 500, guard: 650, launched: 260, ko: 120 };

const foot = new THREE.Vector3();

export function animate(model, f, dt, time) {
  const pose = targetPose(f);
  const grounded = f.pos.y < 0.3 && f.state !== 'ko' && f.state !== 'launched';

  // velocidade em relação ao próprio corpo, para a passada acompanhar o chão
  const prev = model.prev || (model.prev = { x: f.pos.x, z: f.pos.z });
  const vx = dt > 0 ? (f.pos.x - prev.x) / dt : 0, vz = dt > 0 ? (f.pos.z - prev.z) / dt : 0;
  if (dt > 0) { prev.x = f.pos.x; prev.z = f.pos.z; }
  const speed = Math.min(7, Math.hypot(vx, vz));
  const fwd = speed ? (vx * f.face.x + vz * f.face.z) / Math.hypot(vx, vz) : 0;
  const side = speed ? (vx * f.face.z - vz * f.face.x) / Math.hypot(vx, vz) : 0;
  const want = grounded && f.state === 'move' ? Math.min(1, speed / 4) : 0;
  model.gait = (model.gait || 0) + (want - (model.gait || 0)) * (1 - Math.exp(-dt * 9));
  model.step = (model.step || 0) + dt * (4 + speed * 1.35);
  const g = model.gait;
  if (g > 0.01) {
    for (const [s, phase] of [['L', 0], ['R', Math.PI]]) {
      const a = model.step + phase, swing = Math.sin(a), lift = Math.max(0, Math.cos(a));
      pose['hip' + s][0] += (-swing * 0.6 * fwd - lift * 0.25) * g;
      pose['hip' + s][2] += swing * 0.28 * side * g;
      pose['kn' + s][0] += lift * 1.0 * g;
      pose['sh' + s][0] += swing * 0.22 * fwd * g;
    }
    pose.torso[0] += (0.2 * fwd + Math.abs(Math.sin(model.step)) * 0.04) * g;
    pose.torso[2] += -0.12 * side * g;
    pose.torso[1] += Math.sin(model.step) * 0.08 * g;
  }
  // respiração e peso trocando de perna quando parado
  if (grounded && (f.state === 'idle' || f.state === 'guard')) {
    const b = Math.sin(time * 2.6);
    pose.torso[0] += b * 0.025; pose.shL[0] += b * 0.035; pose.shR[0] -= b * 0.03;
    pose.knL[0] += (b * 0.5 + 0.5) * 0.09; pose.knR[0] += (b * 0.5 + 0.5) * 0.09;
    pose.torso[1] += Math.sin(time * 1.1) * 0.05; pose.neck[1] -= Math.sin(time * 1.1) * 0.05;
  }

  // juntas com mola amortecida: aceleram, freiam e passam um pouco do ponto
  const vel = model.vel || (model.vel = Object.fromEntries(JOINTS.map((j) => [j, [0, 0, 0]])));
  const k = STIFF[f.state] || 230, damp = 2 * Math.sqrt(k) * (f.state === 'attack' ? 0.9 : 0.78);
  const steps = Math.max(1, Math.ceil(dt / 0.008)), h = dt / steps;
  for (const j of JOINTS) {
    const r = model.joints[j].rotation, v = vel[j], t = pose[j];
    for (let n = 0; n < steps; n++) {
      v[0] += ((t[0] - r.x) * k - v[0] * damp) * h; r.x += v[0] * h;
      v[1] += ((t[1] - r.y) * k - v[1] * damp) * h; r.y += v[1] * h;
      v[2] += ((t[2] - r.z) * k - v[2] * damp) * h; r.z += v[2] * h;
    }
  }

  const { root, body } = model;
  root.position.set(f.pos.x, f.pos.y, f.pos.z);
  const yaw = Math.atan2(f.face.x, f.face.z);
  let turn = yaw - root.rotation.y;
  turn = Math.atan2(Math.sin(turn), Math.cos(turn));
  root.rotation.y += turn * (dt ? 1 - Math.exp(-dt * 18) : 0);

  // inclinação do corpo inteiro: voo, arremesso e queda
  const flying = f.state === 'dash' || f.state === 'beam';
  const pitch = f.state === 'ko' ? -1.5 : f.state === 'launched' ? -1.1 : flying ? -Math.asin(Math.max(-1, Math.min(1, (f.state === 'dash' ? f.dashDir : f.aim).y))) : 0;
  body.rotation.x += (pitch - body.rotation.x) * (1 - Math.exp(-dt * (f.state === 'ko' ? 5 : 9)));

  // no chão, encosta o pé mais baixo no solo
  model.hips.position.y = model.hipHeight;
  root.updateWorldMatrix(true, true);
  let drop = 0;
  if (grounded) {
    const low = Math.min(...['knL', 'knR'].map((n) => foot.set(0, -model.shin, 0.03).applyMatrix4(model.joints[n].matrixWorld).y));
    drop = low - f.pos.y;
  }
  model.drop = (model.drop || 0) + (drop - (model.drop || 0)) * (1 - Math.exp(-dt * 30));
  model.hips.position.y = model.hipHeight - model.drop;
  const lying = f.state === 'ko' ? (f.pos.y < 0.2 ? 0.16 : 0.5) : 0;
  body.position.y += (lying - body.position.y) * (1 - Math.exp(-dt * 8));

  // capa balança e voa para trás com a velocidade
  const flow = f.state === 'dash' ? 1 : f.state === 'charge' ? 0.5 : f.state === 'launched' ? 0.7 : 0.08 + Math.max(0, fwd) * g * 0.5;
  model.flow = (model.flow || 0) + (flow - (model.flow || 0)) * (1 - Math.exp(-dt * 5));
  const pos = model.cape.geometry.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = model.rest[i * 3], y = model.rest[i * 3 + 1], d = -y / 1.0;
    const wave = Math.sin(time * (4 + model.flow * 12) - d * 5 + x * 9) * d * (0.02 + model.flow * 0.1);
    const fold = Math.sin(x * 38) * 0.018 * d, wrap = (x * x) * 2.2 * (1 - d * 0.6); // dobras e curva nos ombros
    pos.setXYZ(i, x * (1 + d * 0.3), y * (1 - model.flow * 0.3 * d), wrap - model.flow * d * 0.8 - d * d * 0.1 + wave + fold);
  }
  pos.needsUpdate = true;
  model.cape.geometry.computeVertexNormals();
}
