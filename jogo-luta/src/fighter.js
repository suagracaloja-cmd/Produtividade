// Personagens montados com formas simples e animados por poses.
import * as THREE from 'three';

const M = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.65, metalness: 0, ...o });
const mesh = (geo, mat, x = 0, y = 0, z = 0, parent) => {
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; parent?.add(m); return m;
};
const capsule = (r, l) => new THREE.CapsuleGeometry(r, l, 6, 14);
const ball = (r) => new THREE.SphereGeometry(r, 20, 14);
const lathe = (pts, sz = 1) => { const g = new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), 22); g.scale(1, 1, sz); return g; };
const group = (parent, x, y, z) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };

export function buildFighter(kind) {
  const caesar = kind === 'caesar';
  const skin = M(caesar ? 0xd9a47d : 0xa8704a, { roughness: 0.55 });
  const cloth = M(caesar ? 0xa30f24 : 0x1f3f66, { roughness: 0.8 });
  const gold = M(0xf0c25a, { metalness: 0.85, roughness: 0.3 });
  const steel = M(0x9aa3ad, { metalness: 0.8, roughness: 0.38 });
  const leather = M(0x4a2c1a, { roughness: 0.75 });
  const hair = M(0x1c1210, { roughness: 0.5 });

  const root = new THREE.Group();
  const body = group(root, 0, 0, 0);
  const hips = group(body, 0, 0.96, 0);
  mesh(lathe([[0, -0.14], [0.17, -0.1], [0.185, 0.02], [0.16, 0.12], [0, 0.13]], 0.72), cloth, 0, 0, 0, hips);
  mesh(lathe([[0.23, -0.3], [0.175, 0.06]], 0.74), caesar ? cloth : leather, 0, 0, 0, hips).material.side = THREE.DoubleSide;
  for (let i = -3; i <= 3; i++) mesh(new THREE.BoxGeometry(0.055, 0.2, 0.02), caesar ? gold : steel, i * 0.062, -0.2, 0.16 - Math.abs(i) * 0.008, hips);
  mesh(lathe([[0.178, 0.03], [0.188, 0.11]], 0.74), gold, 0, 0, 0, hips);

  const torso = group(hips, 0, 0.1, 0);
  mesh(lathe([[0, -0.02], [0.165, 0], [0.155, 0.14], [0.215, 0.34], [0.245, 0.46], [0.2, 0.55], [0.08, 0.6], [0, 0.61]], 0.66), caesar ? cloth : skin, 0, 0, 0, torso);
  if (caesar) {
    for (const [y, z] of [[0.41, 0.15], [0.4, -0.15]]) {
      const sash = mesh(new THREE.BoxGeometry(0.09, 0.66, 0.035), gold, -0.02, 0.3, z, torso);
      sash.rotation.z = 0.62; sash.position.y = y - 0.12;
    }
    mesh(ball(0.05), gold, 0.15, 0.48, 0.14, torso);
  } else {
    for (const s of [-1, 1]) mesh(ball(0.12), skin, s * 0.095, 0.41, 0.085, torso).scale.set(1, 0.72, 0.55);
    for (let i = 0; i < 6; i++) mesh(ball(0.05), skin, (i % 2 ? 0.047 : -0.047), 0.08 + Math.floor(i / 2) * 0.085, 0.09, torso).scale.set(1, 0.75, 0.5);
    const strap = mesh(new THREE.BoxGeometry(0.07, 0.68, 0.33), leather, 0, 0.3, 0, torso); strap.rotation.z = -0.6; strap.scale.set(1, 0.92, 1);
  }

  const neck = group(torso, 0, 0.6, 0);
  mesh(new THREE.CylinderGeometry(0.068, 0.08, 0.13, 14), skin, 0, 0.04, 0, neck);
  const head = group(neck, 0, 0.21, 0.01);
  mesh(ball(0.128), skin, 0, 0, 0, head).scale.set(0.92, 1.12, 0.98);
  mesh(ball(0.085), skin, 0, -0.065, 0.035, head).scale.set(1, 0.8, 0.95);
  const nose = mesh(new THREE.ConeGeometry(0.025, 0.08, 8), skin, 0, -0.012, 0.13, head); nose.rotation.x = -0.35;
  for (const s of [-1, 1]) {
    mesh(ball(0.017), M(0xffffff), s * 0.043, 0.018, 0.108, head).scale.set(1.3, 0.8, 0.7);
    mesh(ball(0.009), hair, s * 0.043, 0.018, 0.122, head);
    const brow = mesh(new THREE.BoxGeometry(0.058, 0.012, 0.02), hair, s * 0.046, 0.05, 0.116, head); brow.rotation.z = s * 0.22;
    mesh(ball(0.028), skin, s * 0.118, 0, 0, head).scale.set(0.45, 1, 0.75);
  }
  mesh(new THREE.BoxGeometry(0.052, 0.01, 0.012), M(0x8a4a40), 0, -0.064, 0.114, head);
  if (caesar) {
    mesh(new THREE.SphereGeometry(0.138, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.42), hair, 0, 0.012, -0.012, head).scale.set(0.95, 1.12, 1.03);
    mesh(new THREE.SphereGeometry(0.133, 20, 14, Math.PI, Math.PI, 0.6, 1.4), hair, 0, 0.01, -0.012, head).scale.set(0.95, 1.1, 1.02);
    for (let i = 0; i < 18; i++) {
      const a = -2.4 + (i / 17) * 4.8;
      if (Math.abs(a) < 0.15) continue;
      const leaf = mesh(ball(0.028), gold, Math.sin(a) * 0.125, 0.078 - Math.abs(a) * 0.008, Math.cos(a) * 0.13, head);
      leaf.scale.set(1.5, 0.5, 0.45); leaf.rotation.set(0, a, (a < 0 ? 1 : -1) * 0.55);
    }
  } else {
    mesh(new THREE.SphereGeometry(0.152, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.45), steel, 0, 0.015, 0, head).scale.set(0.97, 1.1, 1.03);
    mesh(new THREE.TorusGeometry(0.148, 0.015, 8, 28), gold, 0, 0.038, 0, head).rotation.x = Math.PI / 2;
    for (const s of [-1, 1]) mesh(new THREE.BoxGeometry(0.025, 0.12, 0.1), steel, s * 0.125, -0.045, 0.045, head);
    for (let i = 0; i < 9; i++) {
      const a = -1.2 + i * 0.3;
      mesh(new THREE.BoxGeometry(0.035, 0.11, 0.06), M(0xc8231f), 0, 0.02 + Math.cos(a) * 0.2, Math.sin(a) * 0.18, head).rotation.x = a;
    }
  }

  const limbs = {};
  for (const [name, s] of [['L', 1], ['R', -1]]) {
    const sh = group(torso, s * 0.27, 0.48, 0);
    mesh(ball(caesar ? 0.092 : 0.105), caesar ? cloth : (name === 'L' ? steel : skin), 0, 0, 0, sh);
    mesh(capsule(0.066, 0.2), skin, 0, -0.15, 0, sh);
    const el = group(sh, 0, -0.3, 0);
    mesh(capsule(0.057, 0.19), !caesar && name === 'L' ? steel : skin, 0, -0.12, 0, el);
    mesh(new THREE.CylinderGeometry(0.064, 0.054, 0.13, 14), caesar ? gold : leather, 0, -0.18, 0, el);
    mesh(ball(0.066), skin, 0, -0.31, 0, el).scale.set(0.9, 1.05, 1);
    const hip = group(hips, s * 0.11, -0.06, 0);
    mesh(capsule(0.089, 0.28), skin, 0, -0.2, 0, hip);
    const kn = group(hip, 0, -0.42, 0);
    mesh(capsule(0.07, 0.27), skin, 0, -0.18, 0, kn);
    mesh(new THREE.CylinderGeometry(0.08, 0.063, 0.27, 14), caesar ? leather : steel, 0, -0.25, 0, kn);
    mesh(new THREE.BoxGeometry(0.13, 0.085, 0.27), leather, 0, -0.43, 0.055, kn);
    limbs[name] = { sh, el, hip, kn };
  }

  // capa
  const capeGeo = new THREE.PlaneGeometry(0.46, 0.95, 8, 14);
  capeGeo.translate(0, -0.475, 0);
  const cape = mesh(capeGeo, M(caesar ? 0x7a0a1c : 0x3a2b1f, { side: THREE.DoubleSide, roughness: 0.9 }), 0, 0.54, -0.175, torso);
  const rest = capeGeo.attributes.position.array.slice();

  const joints = { hips, torso, neck, ...Object.fromEntries(Object.entries(limbs).flatMap(([n, l]) => Object.entries(l).map(([k, g]) => [k + n, g]))) };
  return { root, body, joints, cape, rest, hips, materials: [skin, cloth] };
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
  model.hips.position.y = 0.96;
  root.updateWorldMatrix(true, true);
  let drop = 0;
  if (f.pos.y < 0.3 && f.state !== 'ko' && f.state !== 'launched') {
    const low = Math.min(...['knL', 'knR'].map((n) => foot.set(0, -0.47, 0.05).applyMatrix4(model.joints[n].matrixWorld).y));
    drop = low - f.pos.y;
  }
  model.hips.position.y = 0.96 - drop;
  if (f.state === 'ko') body.position.y = f.pos.y < 0.2 ? 0.16 : 0.5; else body.position.y = 0;

  // capa balança e voa para trás com a velocidade
  const speed = f.state === 'dash' ? 1 : f.state === 'move' && f.moving > 0 ? 0.55 : f.state === 'charge' ? 0.5 : f.state === 'launched' ? 0.7 : 0.08;
  model.flow = (model.flow || 0) + (speed - (model.flow || 0)) * (1 - Math.exp(-dt * 6));
  const pos = model.cape.geometry.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = model.rest[i * 3], y = model.rest[i * 3 + 1], d = -y / 0.95;
    const wave = Math.sin(time * (5 + model.flow * 12) - d * 6 + x * 5) * d * (0.03 + model.flow * 0.1);
    pos.setXYZ(i, x * (1 + d * 0.25), y * (1 - model.flow * 0.35 * d), -model.flow * d * 0.85 - d * d * 0.12 + wave);
  }
  pos.needsUpdate = true;
  model.cape.geometry.computeVertexNormals();
}
