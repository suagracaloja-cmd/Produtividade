import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { createFighter, createWorld, control, step, createAI, MAX_HP, BEAM } from './combat.js';
import { buildFighter, animate } from './fighter.js';
import { buildArena } from './arena.js';
import { createFx, COLORS } from './fx.js';
import { createInput } from './input.js';
import { unlock, play } from './audio.js';

const $ = (id) => document.getElementById(id);
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.92;
$('view').appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 500);
const light = buildArena(scene);
const fx = createFx(scene);
// reflexos suaves no metal, no tecido e na pele
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.22;
// luz suave saindo da câmera, para as costas do jogador não sumirem na sombra
const fill = new THREE.DirectionalLight(0xffe2c4, 0.9);
fill.position.set(1, 2, 3); camera.add(fill); camera.add(fill.target); scene.add(camera);
const models = [buildFighter('caesar'), buildFighter('gladiator')];
models.forEach((m) => scene.add(m.root));

const resize = () => {
  renderer.setSize(innerWidth, innerHeight);
  camera.aspect = innerWidth / innerHeight;
  camera.fov = camera.aspect < 1 ? 72 : 52;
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
  $('camera').textContent = view === 'lado' ? 'CÂMERA: LADO' : 'CÂMERA: COSTAS';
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
  if (view === 'lado') { out.x = -input.y; out.y = input.x; }
  return out;
}
let world, ai, level = 1, running = false, paused = false, over = 0, shake = 0, freeze = 0, time = 0, textT = 0;

function reset() {
  world = createWorld(createFighter(0, -6), createFighter(0, 6));
  ai = createAI(); over = 0; freeze = 0; shake = 0;
}
reset();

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
    fx.burst(pos, blocked ? 0x9fd8ff : 0xffd27a, e.heavy ? 22 : 8, e.heavy ? 11 : 6, e.heavy ? 0.55 : 0.3);
    fx.ring(pos, blocked ? 0x9fd8ff : 0xffffff, e.heavy ? 3.2 : 1);
    const small = e.kind === 'blast';
    play(e.type === 'ko' ? 'ko' : blocked ? 'block' : e.heavy ? 'heavy' : 'hit');
    shake = Math.max(shake, e.heavy ? 0.4 : small ? 0.05 : 0.12);
    freeze = e.type === 'ko' ? 0.25 : e.heavy ? 0.11 : small ? 0 : 0.045;
    if (e.type === 'ko') { over = 0.001; say('NOCAUTE', 2.5); }
  } else if (e.type === 'vanish') {
    for (const p of [e.from, e.to]) fx.ring(v3(p, 1), COLORS[e.who], 1.6);
    play('vanish'); if (e.who === 0) say('ESQUIVA!', 0.7);
  } else {
    play(e.type);
    if (e.type === 'windup') say(e.who === 0 ? 'JUÍZO DO IMPÉRIO' : 'FÚRIA DA ARENA', 1);
    if (e.type === 'beam') shake = 0.35;
    if (e.type === 'dash') fx.ring(v3(world.fighters[e.who].pos, 1), COLORS[e.who], 1.4);
  }
}

const eye = new THREE.Vector3(0, 4, -12), look = new THREE.Vector3(), wantEye = new THREE.Vector3(), wantLook = new THREE.Vector3();
let heading = new THREE.Vector3(0, 0, 1);
function moveCamera(dt) {
  const [a, b] = world.fighters;
  const flat = new THREE.Vector3(b.pos.x - a.pos.x, 0, b.pos.z - a.pos.z);
  if (flat.lengthSq() > 0.4) heading.lerp(flat.normalize(), 1 - Math.exp(-dt * (view === 'lado' ? 6 : 3))).normalize();
  const right = new THREE.Vector3(-heading.z, 0, heading.x);
  const portrait = camera.aspect < 1;
  if (view === 'lado') {
    // os dois sempre enquadrados; o jogador fica à esquerda
    const mid = v3(a.pos).add(v3(b.pos)).multiplyScalar(0.5);
    const sep = v3(a.pos).distanceTo(v3(b.pos));
    const half = Math.tan((camera.fov * Math.PI) / 360) * camera.aspect;
    const dist = Math.max(portrait ? 5.4 : 4.1, (sep + 1.8) / (2 * half));
    wantEye.copy(mid).addScaledVector(right, dist);
    wantEye.y = mid.y + 1.35 + dist * 0.05;
    wantLook.copy(mid); wantLook.y += portrait ? 0.7 : 0.95;
  } else {
    // atrás do jogador, afastado para o rival não ficar escondido
    wantEye.copy(v3(a.pos, portrait ? 3 : 2.3)).addScaledVector(heading, portrait ? -5.4 : -3.6).addScaledVector(right, portrait ? 1.1 : 1.9);
    wantEye.y = Math.max(0.5, wantEye.y + (a.pos.y - b.pos.y) * 0.25);
    wantLook.copy(v3(a.pos, 1.15)).lerp(v3(b.pos, 1.15), 0.68);
  }
  if (!running && !paused) { // giro lento na tela inicial
    wantEye.set(Math.sin(time * 0.18) * 6.5, 2.2, -6 + Math.cos(time * 0.18) * 6.5);
    wantLook.set(0, 1.1, -6);
  }
  const k = 1 - Math.exp(-dt * 7);
  eye.lerp(wantEye, k); look.lerp(wantLook, k);
  camera.position.copy(eye);
  camera.position.x += (Math.random() - 0.5) * shake * 0.5; camera.position.y += (Math.random() - 0.5) * shake * 0.5;
  camera.lookAt(look);
  shake *= Math.exp(-dt * 8);
}

function hud() {
  world.fighters.forEach((f, i) => {
    $('hp' + i).style.width = (f.hp / MAX_HP) * 100 + '%';
    $('ki' + i).style.width = f.ki + '%';
    $('bar' + i).classList.toggle('ready', f.ki >= BEAM.cost);
  });
  const combo = world.fighters[0].hits;
  $('combo').textContent = combo > 1 ? combo + ' GOLPES' : '';
  document.querySelector('[data-btn=special]').classList.toggle('ready', world.fighters[0].ki >= BEAM.cost);
}

const STEP = 1 / 60;
let last = performance.now(), acc = 0;
function tick() {
  if (running) {
    const input = readInput();
    if (freeze > 0) { freeze -= STEP; return; }
    // fim de luta em câmera lenta
    const dt = over && over < 1.2 ? STEP * 0.35 : STEP;
    control(world, 0, over ? { x: 0, y: 0 } : steer(input), dt);
    control(world, 1, over ? { x: 0, y: 0 } : ai(world, 1, dt, level), dt);
    step(world, dt);
    world.events.splice(0).forEach(handle);
    if (over && (over += STEP) > 3) {
      running = false; document.body.classList.remove('playing');
      $('title').textContent = world.fighters[0].hp > 0 ? 'Ave, César! Você venceu' : 'O gladiador venceu';
      $('resume').hidden = true;
    }
  }
}

renderer.setAnimationLoop((now) => {
  const elapsed = Math.min(0.1, Math.max(0, (now - last) / 1000)); last = now;
  acc += elapsed;
  while (acc >= STEP) { tick(); acc -= STEP; }
  if (!paused) {
    time += elapsed;
    world.fighters.forEach((f, i) => animate(models[i], f, freeze > 0 ? 0 : elapsed, time));
    fx.update(world, freeze > 0 ? 0 : elapsed, time);
    moveCamera(elapsed);
    light(world.fighters[0].pos);
  }
  textT -= elapsed; if (textT <= 0) $('msg').textContent = '';
  hud();
  renderer.render(scene, camera);
});

window.__game = { get world() { return world; } };
