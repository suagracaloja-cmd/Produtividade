import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createFighter, createWorld, control, step, createAI, len, sub, ARENA, MIN_GAP, MAX_HP, COMBO, BEAM } from '../src/combat.js';

const dt = 1 / 60;
const idle = { x: 0, y: 0 };
const world = (dist) => createWorld(createFighter(0, 0), createFighter(0, dist));
const run = (w, input, seconds, hold = false) => {
  const events = [];
  for (let n = 0; n < seconds / dt; n++) {
    control(w, 0, n === 0 || hold ? { ...idle, ...input } : idle, dt);
    step(w, dt);
    events.push(...w.events.splice(0));
  }
  return events;
};
const types = (ev) => ev.map((e) => e.type);

test('soco no alcance acerta uma vez', () => {
  const w = world(1.5);
  assert.deepEqual(types(run(w, { melee: true }, 0.8)), ['hit']);
  assert.equal(w.fighters[1].hp, MAX_HP - COMBO[0].dmg);
});
test('apertar várias vezes faz a sequência de 4 golpes', () => {
  const w = world(1.5);
  const ev = run(w, { melee: true }, 2.5, true);
  assert.ok(ev.filter((e) => e.type === 'hit').length >= 4);
  assert.ok(ev.some((e) => e.heavy));
});
test('defesa antiga segura, defesa na hora certa faz sumir', () => {
  const w = world(1.5), foe = w.fighters[1];
  foe.state = 'guard'; foe.guardAge = 5;
  assert.ok(types(run(w, { melee: true }, 0.5)).includes('block'));
  const w2 = world(1.5); w2.fighters[1].state = 'guard'; w2.fighters[1].guardAge = 0;
  assert.ok(types(run(w2, { melee: true }, 0.5)).includes('vanish'));
  assert.equal(w2.fighters[1].hp, MAX_HP);
});
test('rajada viaja e acerta de longe', () => {
  const w = world(10);
  assert.ok(types(run(w, { blast: true }, 1)).includes('hit'));
});
test('especial precisa de energia e acerta quem fica parado', () => {
  const w = world(10);
  run(w, { special: true }, 2);
  assert.equal(w.fighters[1].hp, MAX_HP);
  w.fighters[0].ki = 100;
  run(w, { special: true }, 2);
  assert.equal(w.fighters[1].hp, MAX_HP - BEAM.dmg);
});
test('investida aproxima e carregar enche a energia', () => {
  const w = world(10);
  run(w, { dash: true }, 0.5);
  assert.ok(len(sub(w.fighters[1].pos, w.fighters[0].pos)) < 2);
  run(w, { charge: true }, 3, true);
  assert.equal(w.fighters[0].ki, 100);
});
test('ninguém sai da arena nem atravessa o outro', () => {
  const w = world(0.1); step(w, dt);
  assert.ok(len(sub(w.fighters[1].pos, w.fighters[0].pos)) >= MIN_GAP - 1e-9);
  w.fighters[0].pos.x = 999; step(w, dt);
  assert.ok(Math.hypot(w.fighters[0].pos.x, w.fighters[0].pos.z) <= ARENA + 1e-9);
});
test('o computador derrota quem fica parado', () => {
  let s = 1; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const w = world(12), ai = createAI(rnd);
  for (let n = 0; n < 60 * 120 && w.fighters[0].state !== 'ko'; n++) {
    control(w, 1, ai(w, 1, dt, 2), dt); step(w, dt); w.events.length = 0;
  }
  assert.equal(w.fighters[0].state, 'ko');
});
