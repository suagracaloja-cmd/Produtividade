// Regras da luta em 3D, sem nada de desenho (dá para testar no Node).
export const ARENA = 22;
export const CEILING = 12;
export const MIN_GAP = 0.8;
export const MAX_HP = 300;

// Sequência de golpes: o quarto lança o adversário longe.
export const COMBO = [
  { start: 0.12, active: 0.06, recover: 0.17, dmg: 8,  stun: 0.42, push: 1.2, near: 0.92, anim: 'jab' },
  { start: 0.13, active: 0.06, recover: 0.22, dmg: 9,  stun: 0.46, push: 1.2, near: 0.90, anim: 'cross' },
  { start: 0.17, active: 0.07, recover: 0.24, dmg: 12, stun: 0.60, push: 1.6, near: 0.84, anim: 'hook' },
  { start: 0.30, active: 0.08, recover: 0.36, dmg: 20, stun: 0.95, push: 15,  near: 1.05, anim: 'kick' },
];
export const REACH = 1.5;
export const BLAST = { cost: 7, dmg: 6, speed: 26, cooldown: 0.22, life: 1.8, radius: 0.85 };
export const BEAM = { cost: 60, dmg: 75, windup: 0.75, duration: 0.85, radius: 1.3 };
export const DASH = { cost: 8, speed: 30, time: 0.42 };

const v = (x = 0, y = 0, z = 0) => ({ x, y, z });
export const sub = (a, b) => v(a.x - b.x, a.y - b.y, a.z - b.z);
export const len = (a) => Math.hypot(a.x, a.y, a.z);
export const norm = (a) => { const l = len(a) || 1; return v(a.x / l, a.y / l, a.z / l); };
const addScaled = (p, d, s) => { p.x += d.x * s; p.y += d.y * s; p.z += d.z * s; };

export const createFighter = (x, z) => ({
  pos: v(x, 0, z), vel: v(), face: v(0, 0, x || z ? -Math.sign(z || 1) : 1),
  hp: MAX_HP, ki: 40, state: 'idle', t: 0, combo: 0, hit: false, queued: false,
  stun: 0, run: v(), cooldown: 0, guardAge: 9, dashDir: v(), aim: v(), moving: 0, hits: 0,
});

export const createWorld = (a, b, radius = ARENA) => ({ fighters: [a, b], blasts: [], events: [], radius });

const FREE = new Set(['idle', 'move', 'guard', 'charge']);

function set(f, state) {
  f.state = state; f.t = 0; f.hit = false; f.queued = false;
  if (state !== 'idle') { f.run.x = 0; f.run.y = 0; f.run.z = 0; }
}

// input: { x, y, up, melee, blast, dash, charge, guard, special }
// x/y = direcional relativo ao adversário (y > 0 avança).
export function control(world, i, input, dt) {
  const f = world.fighters[i], foe = world.fighters[1 - i];
  if (f.state === 'ko') return;
  const toFoe = norm(sub(foe.pos, f.pos));
  f.guardAge = input.guard ? f.guardAge + dt : 9;
  if (input.guardPressed) f.guardAge = 0;
  if (f.state === 'attack' && input.melee) f.queued = true;
  // a investida pode ser cancelada em golpe
  if (f.state === 'dash' && input.melee) { f.combo = 0; set(f, 'attack'); }
  if (!FREE.has(f.state)) return;
  f.face = toFoe;

  if (input.special && f.ki >= BEAM.cost) {
    f.ki -= BEAM.cost; set(f, 'beam'); f.aim = toFoe;
    world.events.push({ type: 'windup', who: i });
    return;
  }
  if (input.dash && f.ki >= DASH.cost) {
    f.ki -= DASH.cost; set(f, 'dash');
    const flat = norm({ x: toFoe.x, y: 0, z: toFoe.z });
    const side = v(-flat.z, 0, flat.x);
    // sem direcional, ou para a frente, vai direto no adversário
    f.dashDir = Math.abs(input.x) < 0.4 && input.y > -0.4 ? toFoe
      : norm(v(flat.x * input.y + side.x * input.x, 0, flat.z * input.y + side.z * input.x));
    world.events.push({ type: 'dash', who: i });
    return;
  }
  if (input.melee) { f.combo = 0; set(f, 'attack'); return; }
  if (input.guard) { if (f.state !== 'guard') set(f, 'guard'); return; }
  if (input.blast && f.cooldown <= 0 && f.ki >= BLAST.cost) {
    f.ki -= BLAST.cost; f.cooldown = BLAST.cooldown;
    const from = v(f.pos.x + toFoe.x, f.pos.y + 1.25, f.pos.z + toFoe.z);
    world.blasts.push({ owner: i, pos: from, dir: norm(sub(v(foe.pos.x, foe.pos.y + 1.1, foe.pos.z), from)), t: 0 });
    world.events.push({ type: 'blast', who: i });
    f.throwT = 0.18;
  }
  if (input.charge) { if (f.state !== 'charge') set(f, 'charge'); return; }

  const flat = norm({ x: toFoe.x, y: 0, z: toFoe.z });
  const side = v(-flat.z, 0, flat.x);
  const mx = flat.x * input.y + side.x * input.x;
  const mz = flat.z * input.y + side.z * input.x;
  const up = input.up || 0;
  // acelera e freia aos poucos, em vez de ligar e desligar
  const k = 1 - Math.exp(-dt * 10);
  // corre para chegar perto; de perto, anda em guarda
  const gap = len(sub(foe.pos, f.pos));
  const pace = input.y > 0.3 ? 2.6 + 2.9 * Math.max(0, Math.min(1, (gap - 1.8) / 1.5)) : 2.3;
  f.run.x += (mx * pace - f.run.x) * k; f.run.y += (up * 6 - f.run.y) * k; f.run.z += (mz * pace - f.run.z) * k;
  addScaled(f.pos, f.run, dt);
  const moving = mx || mz || up || len(f.run) > 0.6;
  f.state = moving ? 'move' : 'idle';
  f.moving = moving ? input.y || 0 : 0;
}

function damage(world, attacker, target, dmg, stun, push, dir, kind) {
  const a = world.fighters[attacker], b = world.fighters[target];
  if (b.state === 'ko') return;
  const facing = -(dir.x * b.face.x + dir.z * b.face.z) > 0.2;
  const blocked = b.state === 'guard' && facing;
  const taken = blocked ? dmg * 0.15 : dmg;
  b.hp = Math.max(0, b.hp - taken);
  a.ki = Math.min(100, a.ki + (kind === 'melee' ? 5 : kind === 'blast' ? 1 : 0));
  b.ki = Math.min(100, b.ki + 2);
  const launch = !blocked && push > 8;
  addScaled(b.vel, dir, blocked ? Math.min(push, 4) : push);
  a.hits = blocked ? 0 : a.hits + 1;
  const type = b.hp <= 0 ? 'ko' : blocked ? 'block' : 'hit';
  world.events.push({ type, kind, who: attacker, pos: v(b.pos.x, b.pos.y + 1.2, b.pos.z), heavy: launch || kind === 'beam' });
  if (b.hp <= 0) { set(b, 'ko'); addScaled(b.vel, dir, 3); return; }
  if (!blocked) { set(b, launch ? 'launched' : 'hurt'); b.stun = stun; b.hits = 0; }
  b.struck = { n: (b.struck?.n || 0) + 1, move: kind === 'melee' ? a.combo : -1, power: blocked ? 0.35 : 1 };
}

function melee(world, i) {
  const f = world.fighters[i], foe = world.fighters[1 - i];
  const m = COMBO[f.combo];
  const gap = sub(foe.pos, f.pos), dist = len(gap), dir = norm(gap);
  // antes de acertar, o golpe persegue o adversário próximo
  if (f.t < m.start && dist < 4 && dist > m.near) addScaled(f.pos, dir, Math.min(dist - m.near, 16 / 60));
  if (!f.hit && f.t >= m.start && f.t <= m.start + m.active && dist <= REACH && foe.state !== 'ko') {
    f.hit = true;
    // defesa apertada na hora certa: some e aparece nas costas
    if (foe.state === 'guard' && foe.guardAge < 0.18 && foe.ki >= 10) {
      foe.ki -= 10;
      const from = { ...foe.pos };
      foe.pos = v(f.pos.x - dir.x * 1.5, f.pos.y, f.pos.z - dir.z * 1.5);
      foe.face = dir; set(foe, 'idle');
      set(f, 'hurt'); f.stun = 0.45;
      world.events.push({ type: 'vanish', who: 1 - i, from, to: { ...foe.pos } });
      return;
    }
    damage(world, i, 1 - i, m.dmg, m.stun, m.push, dir, 'melee');
  }
  if (f.state !== 'attack') return;
  if (f.queued && f.hit && f.combo < COMBO.length - 1 && f.t >= m.start + m.active + 0.03) {
    f.combo++; set(f, 'attack');
  } else if (f.t >= m.start + m.active + m.recover) set(f, 'idle');
}

// distância de um ponto até o raio que sai de "from" na direção "dir"
function toRay(p, from, dir) {
  const r = sub(p, from);
  const s = r.x * dir.x + r.y * dir.y + r.z * dir.z;
  if (s < 0) return Infinity;
  return Math.hypot(r.x - dir.x * s, r.y - dir.y * s, r.z - dir.z * s);
}

export function step(world, dt) {
  world.fighters.forEach((f, i) => {
    const foe = world.fighters[1 - i];
    f.t += dt;
    f.cooldown = Math.max(0, f.cooldown - dt);
    f.throwT = Math.max(0, (f.throwT || 0) - dt);
    if (f.state === 'attack') melee(world, i);
    else if (f.state === 'charge') f.ki = Math.min(100, f.ki + 32 * dt);
    else if (f.state === 'dash') {
      addScaled(f.pos, f.dashDir, DASH.speed * dt);
      if (f.t >= DASH.time || len(sub(foe.pos, f.pos)) < 1.5) set(f, 'idle');
    } else if (f.state === 'beam') {
      if (f.t < BEAM.windup) {
        // mira acompanha devagar: dá tempo de desviar de lado
        const want = norm(sub(foe.pos, f.pos));
        const k = Math.min(1, dt * 3.5);
        f.aim = norm(v(f.aim.x + (want.x - f.aim.x) * k, f.aim.y + (want.y - f.aim.y) * k, f.aim.z + (want.z - f.aim.z) * k));
        f.face = f.aim;
      } else {
        if (f.t - dt < BEAM.windup) world.events.push({ type: 'beam', who: i });
        const reached = (f.t - BEAM.windup) * 90;
        if (!f.hit && toRay(foe.pos, f.pos, f.aim) < BEAM.radius && len(sub(foe.pos, f.pos)) < reached) {
          f.hit = true;
          damage(world, i, 1 - i, BEAM.dmg, 1.1, 20, f.aim, 'beam');
        }
        if (f.t >= BEAM.windup + BEAM.duration) set(f, 'idle');
      }
    } else if ((f.state === 'hurt' || f.state === 'launched') && f.t >= f.stun) set(f, 'idle');

    addScaled(f.pos, f.vel, dt);
    const drag = Math.exp(-dt * (f.state === 'launched' ? 1.6 : 7));
    f.vel.x *= drag; f.vel.y *= drag; f.vel.z *= drag;
    if (f.state === 'ko') f.pos.y = Math.max(0, f.pos.y - 9 * dt);
  });

  for (const b of world.blasts) {
    const foe = world.fighters[1 - b.owner];
    b.t += dt;
    const target = v(foe.pos.x, foe.pos.y + 1.1, foe.pos.z);
    if (b.t < 0.25) {
      const want = norm(sub(target, b.pos)), k = dt * 4;
      b.dir = norm(v(b.dir.x + (want.x - b.dir.x) * k, b.dir.y + (want.y - b.dir.y) * k, b.dir.z + (want.z - b.dir.z) * k));
    }
    addScaled(b.pos, b.dir, BLAST.speed * dt);
    if (len(sub(target, b.pos)) < BLAST.radius && foe.state !== 'ko') {
      b.dead = true;
      damage(world, b.owner, 1 - b.owner, BLAST.dmg, 0.16, 1, b.dir, 'blast');
    } else if (b.t > BLAST.life || b.pos.y < 0) b.dead = true;
  }
  world.blasts = world.blasts.filter((b) => !b.dead);
  keepInside(world);
}

function keepInside(world) {
  const [a, b] = world.fighters;
  const gap = sub(b.pos, a.pos), d = len(gap);
  if (d < MIN_GAP) {
    const dir = d > 1e-6 ? norm(gap) : v(0, 0, 1);
    addScaled(a.pos, dir, -(MIN_GAP - d) / 2);
    addScaled(b.pos, dir, (MIN_GAP - d) / 2);
  }
  for (const f of world.fighters) {
    f.pos.y = Math.max(0, Math.min(CEILING, f.pos.y));
    const r = Math.hypot(f.pos.x, f.pos.z);
    if (r > world.radius) { f.pos.x *= world.radius / r; f.pos.z *= world.radius / r; }
  }
}

export function createAI(random = Math.random) {
  let wait = 0, plan = {};
  return (world, i, dt, level) => {
    const me = world.fighters[i], foe = world.fighters[1 - i];
    wait -= dt;
    const gap = sub(foe.pos, me.pos), dist = len(gap);
    if (wait <= 0) {
      wait = 0.42 - level * 0.06 + random() * 0.25;
      const r = random(), skill = level * 0.12;
      const danger = (foe.state === 'attack' && dist < 3) || foe.state === 'beam' || world.blasts.some((b) => b.owner !== i);
      if (foe.state === 'beam' && r < 0.25 + skill) plan = { dash: true, x: random() < 0.5 ? 1 : -1, y: 0 };
      else if (danger && r < 0.2 + skill) plan = { guard: true, guardPressed: level > 2 && random() < 0.25 }; // sumir é raro
      else if (me.ki >= BEAM.cost && dist > 6 && r < 0.4 + skill) plan = { special: true };
      else if (dist > 9) plan = r < 0.35 ? { charge: true } : r < 0.6 ? { blast: true } : { dash: true };
      else if (dist > REACH) plan = r < 0.55 ? { y: 1 } : r < 0.7 ? { dash: true } : r < 0.82 ? { blast: true } : { x: r < 0.91 ? 1 : -1 };
      else if (r < 0.45 + skill) plan = { melee: true, chain: level > 1 };
      else if (r < 0.75) plan = { y: -1, x: random() - 0.5 };
      else plan = {};
    }
    const out = { x: 0, y: 0, ...plan };
    out.up = Math.max(-1, Math.min(1, gap.y));
    if (plan.chain && me.state === 'attack') out.melee = true;
    else if (plan.melee) plan.melee = false;
    plan.special = plan.dash = plan.guardPressed = false;
    return out;
  };
}
