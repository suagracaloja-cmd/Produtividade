import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { createFighter, createWorld, control, step, createAI, MAX_HP, BEAM } from './combat.js';
import { buildFighter, animate } from './fighter.js';
import { buildArenas } from './arena.js';
import { createPost } from './post.js';
import { createFx, glowTexture, COLORS } from './fx.js';
import { createInput } from './input.js';
import { unlock, play } from './audio.js';

const $ = (id) => document.getElementById(id);
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
// a resolução se ajusta sozinha ao que o aparelho aguenta
const maxRatio = Math.min(devicePixelRatio, 2);
let ratio = Math.min(maxRatio, 1.5);
renderer.setPixelRatio(ratio);
renderer.shadowMap.enabled = true;
renderer.shadowMap.autoUpdate = false;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
$('view').appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 500);
const fx = createFx(scene);
// reflexos suaves no metal, no tecido e na pele
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.22;
// luz suave saindo da câmera, para as costas do jogador não sumirem na sombra
const fill = new THREE.DirectionalLight(0xffe2c4, 0.9);
fill.position.set(1, 2, 3); camera.add(fill); camera.add(fill.target); scene.add(camera);
const models = [buildFighter('caesar'), buildFighter('gladiator')];
models.forEach((m) => scene.add(m.root));
const post = createPost(renderer, scene, camera);
const figure = models[0].root.getObjectByProperty('isSkinnedMesh', true).geometry;
const useArena = buildArenas(scene, figure, glowTexture());
let place = 'senado';
try { if (localStorage.getItem('cenario') === 'deserto') place = 'deserto'; } catch {}
let arena = useArena(place);
function setPlace(next) {
  place = next; arena = useArena(place);
  try { localStorage.setItem('cenario', place); } catch {}
  for (const b of document.querySelectorAll('[data-place]')) b.classList.toggle('sel', b.dataset.place === place);
}

const resize = () => {
  renderer.setSize(innerWidth, innerHeight);
  camera.aspect = innerWidth / innerHeight;
  camera.fov = lens = camera.aspect < 1 ? 66 : 42;
  camera.updateProjectionMatrix();
};
addEventListener('resize', resize); resize();

const readInput = createInput(document);
// 'lado': vista de jogo de luta clássico; 'costas': atrás do lutador
let view = 'lado';
try { if (localStorage.getItem('camera') === 'costas') view = 'costas'; } catch {}
function setView(next) {
  view = next;
  try { localStorage.setItem('camera', view); } catch {}
  for (const b of document.querySelectorAll('[data-view]')) b.classList.toggle('sel', b.dataset.view === view);
  $('camera').textContent = view === 'lado' ? 'CÂM. LADO' : 'CÂM. COSTAS';
}
for (const b of document.querySelectorAll('[data-view]')) b.addEventListener('click', () => setView(b.dataset.view));
$('camera').addEventListener('click', () => setView(view === 'lado' ? 'costas' : 'lado'));
setView(view);
// sem botões de voo: o lutador acompanha a altura do rival. Na vista de lado,
// o analógico segue a tela (direita avança, para cima vai para o fundo).
function steer(input) {
  const [a, b] = world.fighters;
  const rise = input.up || Math.max(-1, Math.min(1, (b.pos.y - a.pos.y) * 1.5));
  const out = { ...input, up: Math.abs(rise) < 0.15 ? 0 : rise };
  if (view === 'lado') {
    // o analógico segue a tela, mesmo quando os dois trocam de lado
    const side = (b.pos.x - a.pos.x) * heading.x + (b.pos.z - a.pos.z) * heading.z >= 0 ? 1 : -1;
    out.x = -input.y * side; out.y = input.x * side;
  }
  return out;
}
const before = [], heading = new THREE.Vector3(0, 0, 1);
let world, ai, level = 1, running = false, paused = false, over = 0, shake = 0, freeze = 0, time = 0, textT = 0;

function reset() {
  world = createWorld(createFighter(0, -arena.start), createFighter(0, arena.start), arena.radius);
  heading.set(0, 0, 1); ai = createAI(); over = 0; freeze = 0; shake = 0; before.length = 0;
}
reset();
for (const b of document.querySelectorAll('[data-place]')) b.addEventListener('click', () => {
  setPlace(b.dataset.place); running = false; paused = false; $('resume').hidden = true; reset();
});
setPlace(place);

const say = (text, seconds = 1.2) => { $('msg').textContent = text; textT = seconds; };

function start(chosen) {
  unlock(); level = chosen; reset(); running = true; paused = false;
  document.body.classList.add('playing');
  say('LUTEM!');
}
for (const b of document.querySelectorAll('[data-level]')) b.addEventListener('click', () => start(Number(b.dataset.level)));
$('pause').addEventListener('click', () => {
  if (!running) return;
  running = false; paused = true; document.body.classList.remove('playing');
  $('title').textContent = 'Pausado'; $('resume').hidden = false;
});
$('resume').addEventListener('click', () => { running = true; paused = false; document.body.classList.add('playing'); });
document.addEventListener('visibilitychange', () => document.hidden && running && $('pause').click());

const v3 = (p, dy = 0) => new THREE.Vector3(p.x, p.y + dy, p.z);
function handle(e) {
  if (e.type === 'hit' || e.type === 'block' || e.type === 'ko') {
    const pos = v3(e.pos), blocked = e.type === 'block';
    const small = e.kind === 'blast';
    // o clarão sai do punho ou do pé que acertou
    if (e.kind === 'melee') models[e.who].joints[['haL', 'haR', 'haL', 'ftR'][world.fighters[e.who].combo]].getWorldPosition(pos);
    fx.flash(pos, blocked ? 0x9fd8ff : 0xffe2b0, e.heavy ? 0.75 : small ? 0.35 : 0.4);
    fx.burst(pos, blocked ? 0x9fd8ff : 0xffc46a, e.heavy ? 26 : 10, e.heavy ? 11 : 7, e.heavy ? 0.16 : 0.1);
    play(e.type === 'ko' ? 'ko' : blocked ? 'block' : e.heavy ? 'heavy' : 'hit');
    shake = Math.max(shake, e.heavy ? 0.4 : small ? 0.05 : 0.12);
    freeze = e.type === 'ko' ? 0.25 : e.heavy ? 0.11 : small ? 0 : 0.045;
    if (e.type === 'ko') { over = 0.001; world.fighters[e.who].won = true; say('NOCAUTE', 2.5); }
  } else if (e.type === 'vanish') {
    for (const p of [e.from, e.to]) fx.flash(v3(p, 1), COLORS[e.who], 2.2);
    play('vanish'); if (e.who === 0) say('ESQUIVA!', 0.7);
  } else {
    play(e.type);
    if (e.type === 'windup') say(e.who === 0 ? 'JUÍZO DO IMPÉRIO' : 'FÚRIA DA ARENA', 1);
    if (e.type === 'beam') shake = 0.35;
  }
}

const eye = new THREE.Vector3(0, 4, -12), look = new THREE.Vector3(), wantEye = new THREE.Vector3(), wantLook = new THREE.Vector3();
function moveCamera(dt) {
  const [a, b] = world.fighters;
  const flat = new THREE.Vector3(b.pos.x - a.pos.x, 0, b.pos.z - a.pos.z);
  if (view === 'lado' && flat.dot(heading) < 0) flat.negate(); // trocar de lado não gira a câmera
  if (flat.lengthSq() > 0.4) heading.lerp(flat.normalize(), 1 - Math.exp(-dt * (view === 'lado' ? 6 : 3))).normalize();
  const right = new THREE.Vector3(-heading.z, 0, heading.x);
  const portrait = camera.aspect < 1;
  if (view === 'lado') {
    // os dois sempre enquadrados
    const mid = v3(a.pos).add(v3(b.pos)).multiplyScalar(0.5);
    const sep = v3(a.pos).distanceTo(v3(b.pos));
    const half = Math.tan((lens * Math.PI) / 360) * camera.aspect;
    const dist = Math.max(portrait ? 4.4 : 3.5, (sep * (portrait ? 1.3 : 1.65) + 2.2) / (2 * half));
    wantEye.copy(mid).addScaledVector(right, dist);
    wantEye.y = mid.y + 1.15 + dist * 0.06;
    wantLook.copy(mid); wantLook.y += portrait ? 0.7 : 0.95;
  } else {
    // atrás do jogador, afastado para o rival não ficar escondido
    wantEye.copy(v3(a.pos, portrait ? 3 : 2.3)).addScaledVector(heading, portrait ? -5.4 : -3.6).addScaledVector(right, portrait ? 1.1 : 1.9);
    wantEye.y = Math.max(0.5, wantEye.y + (a.pos.y - b.pos.y) * 0.25);
    wantLook.copy(v3(a.pos, 1.15)).lerp(v3(b.pos, 1.15), 0.68);
  }
  if (!running && !paused) { // giro lento na tela inicial
    const z = -arena.start;
    wantEye.set(Math.sin(time * 0.18) * 4.2, 1.75, z + Math.cos(time * 0.18) * 4.2);
    wantLook.set(0, 1.15, z);
  }
  const out = Math.hypot(wantEye.x, wantEye.z) / arena.camera;
  if (out > 1) { wantEye.x /= out; wantEye.z /= out; }
  // abre rápido quando alguém é arremessado e fecha devagar
  const opening = view === 'lado' && running && wantEye.distanceTo(wantLook) > eye.distanceTo(look) + 0.3;
  const k = 1 - Math.exp(-dt * (opening ? 15 : 7));
  eye.lerp(wantEye, k); look.lerp(wantLook, k);
  // se ainda assim alguém ficaria de fora, abre a lente na hora
  let fov = lens;
  if (view === 'lado' && running) {
    const ahead = look.clone().sub(eye).normalize(), side = new THREE.Vector3(-ahead.z, 0, ahead.x).normalize();
    for (const f of [a, b]) {
      const d = v3(f.pos, 1).sub(eye), need = (Math.abs(d.dot(side)) + 0.9) * (portrait ? 1 : 1.3) / Math.max(1, d.dot(ahead)) / camera.aspect;
      fov = Math.max(fov, Math.min(75, (Math.atan(need) * 360) / Math.PI));
    }
  }
  const next = fov > camera.fov ? fov : camera.fov + (fov - camera.fov) * (1 - Math.exp(-dt * 4));
  if (Math.abs(next - camera.fov) > 0.01) { camera.fov = next; camera.updateProjectionMatrix(); }
  camera.position.copy(eye);
  camera.position.x += (Math.random() - 0.5) * shake * 0.5; camera.position.y += (Math.random() - 0.5) * shake * 0.5;
  camera.lookAt(look);
  shake *= Math.exp(-dt * 8);
}

const shown = {};
const put = (id, key, value, apply) => { if (shown[id + key] !== value) { shown[id + key] = value; apply(value); } };
function hud() {
  world.fighters.forEach((f, i) => {
    put('hp' + i, 'w', Math.round((f.hp / MAX_HP) * 200) / 2, (v) => ($('hp' + i).style.width = v + '%'));
    put('ki' + i, 'w', Math.round(f.ki), (v) => ($('ki' + i).style.width = v + '%'));
    put('bar' + i, 'r', f.ki >= BEAM.cost, (v) => $('bar' + i).classList.toggle('ready', v));
  });
  const combo = world.fighters[0].hits;
  put('combo', 't', combo > 1 ? combo + ' GOLPES' : '', (v) => ($('combo').textContent = v));
  put('special', 'r', world.fighters[0].ki >= BEAM.cost, (v) => document.querySelector('[data-btn=special]').classList.toggle('ready', v));
}

let lens = 45; // abertura normal da câmera
const STEP = 1 / 60;
// Memória de botões: um toque um pouco adiantado vale assim que o lutador puder agir.
const memory = { melee: 0, dash: 0, special: 0, guardPressed: 0 };
function remember(input) {
  const f = world.fighters[0];
  for (const k of Object.keys(memory)) {
    memory[k] = input[k] ? 0.25 : Math.max(0, memory[k] - STEP);
    if (k !== 'guardPressed') input[k] = memory[k] > 0;
  }
  if (input.meleeHeld && f.state === 'attack') input.melee = true;
  return input;
}
function forget(f) {
  if (f.state === 'attack' && (f.t === 0 || f.queued)) memory.melee = 0;
  if (f.state === 'dash' && f.t === 0) memory.dash = 0;
  if (f.state === 'beam' && f.t === 0) memory.special = 0;
}
let last = performance.now(), acc = 0, slow = 0, frames = 0;
function tick() {
  if (running) {
    if (freeze > 0) { freeze -= STEP; return; } // os toques ficam guardados até o próximo passo
    const input = remember(readInput());
    // fim de luta em câmera lenta
    const dt = over && over < 1.2 ? STEP * 0.35 : STEP;
    control(world, 0, over ? { x: 0, y: 0 } : steer(input), dt);
    control(world, 1, over ? { x: 0, y: 0 } : ai(world, 1, dt, level), dt);
    forget(world.fighters[0]);
    step(world, dt);
    world.events.splice(0).forEach(handle);
    if (over && (over += STEP) > 3) {
      running = false; document.body.classList.remove('playing');
      $('title').textContent = world.fighters[0].hp > 0 ? 'Ave, César! Você venceu' : 'O gladiador venceu';
      $('resume').hidden = true;
    }
  }
}

function adapt(elapsed) {
  slow += elapsed; frames++;
  if (slow < 1.5) return;
  const average = slow / frames; slow = 0; frames = 0;
  const next = average > 0.024 ? Math.max(0.9, ratio - 0.2) : average < 0.0175 ? Math.min(maxRatio, ratio + 0.1) : ratio;
  if (next !== ratio) { ratio = next; renderer.setPixelRatio(ratio); resize(); }
}

renderer.setAnimationLoop((now) => {
  const elapsed = Math.min(0.1, Math.max(0, (now - last) / 1000)); last = now;
  adapt(elapsed);
  acc += elapsed;
  while (acc >= STEP) {
    world.fighters.forEach((f, i) => (before[i] = { ...f.pos }));
    tick(); acc -= STEP;
  }
  // desenha entre o passo anterior e o atual, para não engasgar em telas de 90 ou 120 Hz
  const alpha = acc / STEP;
  const real = world.fighters.map((f) => f.pos);
  world.fighters.forEach((f, i) => {
    const p = before[i];
    if (p && Math.hypot(f.pos.x - p.x, f.pos.y - p.y, f.pos.z - p.z) < 2) {
      f.pos = { x: p.x + (f.pos.x - p.x) * alpha, y: p.y + (f.pos.y - p.y) * alpha, z: p.z + (f.pos.z - p.z) * alpha };
    }
  });
  if (!paused) {
    time += elapsed;
    const move = freeze > 0 ? 0 : elapsed * (over && over < 1.2 ? 0.35 : 1);
    world.fighters.forEach((f, i) => animate(models[i], f, move, time));
    fx.update(world, move, time);
    moveCamera(elapsed);
    arena.update(world.fighters[0].pos, camera);
  }
  textT -= elapsed; if (textT <= 0 && $('msg').firstChild) $('msg').textContent = '';
  hud();
  post.render(arena.blur);
  world.fighters.forEach((f, i) => (f.pos = real[i]));
});

window.__game = { get world() { return world; }, info: () => ({ calls: renderer.info.render.calls, triangles: renderer.info.render.triangles }) };
