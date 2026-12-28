// Personagens (malhas geradas em tools/) animados por poses.
import * as THREE from 'three';
import MODELS from './models.js';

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
    M(0xffffff, { ...base, roughness: 0.6 }),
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
  const capeGeo = new THREE.PlaneGeometry(0.42, 1.0, 8, 14);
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

function poseName(f) {
  if (f.state === 'attack') {
    const names = ['jab', 'cross', 'kick', 'smash'];
    return f.t < [0.04, 0.04, 0.07, 0.14][f.combo] ? 'idle' : names[f.combo];
  }
  if (f.state === 'beam') return f.t < 0.75 ? 'wind' : 'beam';
  if (f.state === 'move') return f.moving > 0.3 ? (f.pos.y > 0.3 ? 'fly' : 'forward') : f.moving < -0.3 ? 'back' : f.pos.y > 0.3 ? 'float' : 'idle';
  if (f.throwT > 0 && (f.state === 'idle' || f.state === 'charge')) return 'throw';
  if (f.state === 'idle') return f.pos.y > 0.3 ? 'float' : 'idle';
  return f.state;
}

const foot = new THREE.Vector3();

export function animate(model, f, dt, time) {
  const name = poseName(f), pose = POSES[name];
  const k = 1 - Math.exp(-dt * (f.state === 'attack' ? 38 : 16));
  const walking = f.state === 'move' && f.pos.y <= 0.3;
  for (const [j, g] of Object.entries(model.joints)) {
    const [x = 0, y = 0, z = 0] = pose[j] || [];
    let extra = 0;
    if (walking && j.startsWith('hip')) extra = Math.sin(time * 11 + (j.endsWith('L') ? 0 : Math.PI)) * 0.45;
    if (j === 'torso' && f.state === 'idle') extra = Math.sin(time * 2.4) * 0.025;
    g.rotation.x += (x + extra - g.rotation.x) * k;
    g.rotation.y += (y - g.rotation.y) * k;
    g.rotation.z += (z - g.rotation.z) * k;
  }
  const { root, body } = model;
  root.position.set(f.pos.x, f.pos.y, f.pos.z);
  root.rotation.y = Math.atan2(f.face.x, f.face.z);

  // inclinação do corpo inteiro: voo, arremesso e queda
  const flying = f.state === 'dash' || f.state === 'beam';
  const pitch = f.state === 'ko' ? -1.5 : f.state === 'launched' ? -1.1 : flying ? -Math.asin(Math.max(-1, Math.min(1, (f.state === 'dash' ? f.dashDir : f.aim).y))) : 0;
  body.rotation.x += (pitch - body.rotation.x) * (1 - Math.exp(-dt * 9));

  // no chão, encosta o pé mais baixo no solo
  model.hips.position.y = model.hipHeight;
  root.updateWorldMatrix(true, true);
  let drop = 0;
  if (f.pos.y < 0.3 && f.state !== 'ko' && f.state !== 'launched') {
    const low = Math.min(...['knL', 'knR'].map((n) => foot.set(0, -model.shin, 0.03).applyMatrix4(model.joints[n].matrixWorld).y));
    drop = low - f.pos.y;
  }
  model.hips.position.y = model.hipHeight - drop;
  if (f.state === 'ko') body.position.y = f.pos.y < 0.2 ? 0.16 : 0.5; else body.position.y = 0;

  // capa balança e voa para trás com a velocidade
  const speed = f.state === 'dash' ? 1 : f.state === 'move' && f.moving > 0 ? 0.55 : f.state === 'charge' ? 0.5 : f.state === 'launched' ? 0.7 : 0.08;
  model.flow = (model.flow || 0) + (speed - (model.flow || 0)) * (1 - Math.exp(-dt * 6));
  const pos = model.cape.geometry.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = model.rest[i * 3], y = model.rest[i * 3 + 1], d = -y / 1.0;
    const wave = Math.sin(time * (5 + model.flow * 12) - d * 6 + x * 5) * d * (0.03 + model.flow * 0.1);
    pos.setXYZ(i, x * (1 + d * 0.25), y * (1 - model.flow * 0.35 * d), -model.flow * d * 0.85 - d * d * 0.12 + wave);
  }
  pos.needsUpdate = true;
  model.cape.geometry.computeVertexNormals();
}
