// Auras, rajadas, raio especial, faíscas e poeira.
import * as THREE from 'three';
import { BEAM } from './combat.js';

export const COLORS = [0xffb02e, 0x35c8ff];

export function glowTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d'), grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, 'rgba(255,255,255,1)'); grad.addColorStop(0.25, 'rgba(255,255,255,0.75)'); grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad; g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

// Raio de energia: forte no meio, some nas bordas e corre para a frente.
const beamMaterial = (color, power) => new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  uniforms: { color: { value: new THREE.Color(color) }, power: { value: power }, time: { value: 0 }, len: { value: 1 } },
  vertexShader: 'varying vec3 n, v; varying float d; uniform float len; void main() { vec4 p = modelViewMatrix * vec4(position, 1.0); n = normalize(normalMatrix * normal); v = normalize(-p.xyz); d = position.z * len; gl_Position = projectionMatrix * p; }',
  fragmentShader: `varying vec3 n, v; varying float d; uniform vec3 color; uniform float power, time;
    void main() {
      float edge = pow(abs(dot(normalize(n), normalize(v))), 2.2);
      float flow = 0.8 + 0.2 * sin(d * 5.0 - time * 70.0) * sin(d * 1.7 - time * 31.0);
      gl_FragColor = vec4(color, edge * flow * power * smoothstep(0.0, 0.5, d));
    }`,
});

export function createFx(scene) {
  const tex = glowTexture();
  const additive = (color, opacity = 1) => ({ color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  const sprite = (color, size, opacity) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, ...additive(color, opacity) }));
    s.scale.setScalar(size); scene.add(s); return s;
  };

  const parts = [], pool = [];
  const emit = (pos, color, size, life, vel, grow = 0, gravity = 0) => {
    if (parts.length > 260) return;
    const s = pool.pop() || sprite(color, size, 1);
    s.visible = true; s.material.color.set(color); s.material.opacity = 1; s.scale.setScalar(size); s.position.copy(pos);
    parts.push({ s, life, max: life, vel, size, grow, gravity });
  };
  const rand = (n) => (Math.random() - 0.5) * n;
  const burst = (pos, color, n, speed, size) => {
    for (let i = 0; i < n; i++) emit(pos, color, size * (0.5 + Math.random()), 0.25 + Math.random() * 0.25, new THREE.Vector3(rand(speed), rand(speed), rand(speed)), -size, 6);
  };

  // clarão curto no ponto do impacto
  const flash = (pos, color, size) => { emit(pos, 0xffffff, size * 0.7, 0.1, new THREE.Vector3(), size * 2); emit(pos, color, size, 0.16, new THREE.Vector3(), size * 4); };

  const blasts = new Map();
  const beams = [0, 1].map((i) => {
    const g = new THREE.Group(); g.visible = false; scene.add(g);
    const tube = (r, color, o) => {
      const geo = new THREE.CylinderGeometry(r, r, 1, 20, 1, true); geo.rotateX(Math.PI / 2); geo.translate(0, 0, 0.5);
      const m = new THREE.Mesh(geo, beamMaterial(color, o)); g.add(m); return m;
    };
    return { g, parts: [tube(0.26, 0xffffff, 0.95), tube(0.55, COLORS[i], 0.6), tube(0.95, COLORS[i], 0.25)], head: sprite(COLORS[i], 3.5, 1), orb: sprite(COLORS[i], 1, 1) };
  });
  const auras = [0, 1].map((i) => Array.from({ length: 14 }, (_, n) => {
    const s = sprite(COLORS[i], 1, 0); s.userData.n = n; return s;
  }));
  const trails = [0, 1].map(() => 0);
  const p = new THREE.Vector3(), q = new THREE.Vector3();

  return {
    burst, flash,
    update(world, dt, time) {
      world.fighters.forEach((f, i) => {
        const on = f.state === 'charge' || f.state === 'dash' || (f.state === 'beam' && f.t < BEAM.windup);
        for (const s of auras[i]) {
          const u = (time * 1.9 + s.userData.n / 14) % 1, a = s.userData.n * 2.4 + time * 3;
          s.position.set(f.pos.x + Math.sin(a) * 0.42 * (1 - u), f.pos.y + u * 2.3, f.pos.z + Math.cos(a) * 0.42 * (1 - u));
          s.scale.set(0.75 * (1 - u * 0.6), 1.5 * (1 - u * 0.5), 1);
          s.material.opacity += ((on ? 0.5 * (1 - u) : f.ki >= BEAM.cost && s.userData.n < 5 ? 0.16 * (1 - u) : 0) - s.material.opacity) * Math.min(1, dt * 14);
        }
        if (f.state === 'charge' && Math.random() < dt * 30) {
          p.set(f.pos.x + rand(3), 0.05, f.pos.z + rand(3));
          emit(p, 0xd9a878, 0.12, 0.7, new THREE.Vector3(0, 1.5 + Math.random() * 2, 0));
        }
        trails[i] += dt;
        if ((f.state === 'dash' || f.state === 'launched') && trails[i] > 0.02) {
          trails[i] = 0;
          const dash = f.state === 'dash';
          emit(p.set(f.pos.x, f.pos.y + (dash ? 1 : 0.8), f.pos.z), dash ? COLORS[i] : 0x4a3626, dash ? 0.8 : 0.9, 0.22, new THREE.Vector3(), -2);
        }

        const b = beams[i];
        b.orb.visible = f.state === 'beam' && f.t < BEAM.windup;
        if (b.orb.visible) {
          b.orb.position.set(f.pos.x - f.face.z * 0.45, f.pos.y + 1.15, f.pos.z + f.face.x * 0.45);
          b.orb.scale.setScalar(0.3 + (f.t / BEAM.windup) * 1.6 + Math.sin(time * 40) * 0.12);
        }
        b.g.visible = b.head.visible = f.state === 'beam' && f.t >= BEAM.windup;
        if (b.g.visible) {
          const age = f.t - BEAM.windup, length = Math.min(60, age * 90);
          const fade = Math.max(0, Math.min(1, (BEAM.duration - age) / 0.25));
          q.set(f.aim.x, f.aim.y, f.aim.z);
          b.g.position.set(f.pos.x, f.pos.y + 1.2, f.pos.z).addScaledVector(q, 0.7);
          b.g.lookAt(p.copy(b.g.position).add(q));
          const w = fade * (1 + Math.sin(time * 50) * 0.08);
          b.parts.forEach((m) => { m.scale.set(w, w, length); m.material.uniforms.time.value = time; m.material.uniforms.len.value = length; });
          b.head.position.copy(b.g.position).addScaledVector(q, length);
          b.head.scale.setScalar(3.5 * fade);
        }
      });

      for (const bl of world.blasts) {
        let s = blasts.get(bl);
        if (!s) { s = [sprite(COLORS[bl.owner], 1.3, 1), sprite(0xffffff, 0.5, 1)]; blasts.set(bl, s); }
        s.forEach((x) => x.position.copy(bl.pos));
        emit(p.copy(bl.pos), COLORS[bl.owner], 0.55, 0.18, new THREE.Vector3(), -2);
      }
      for (const [bl, s] of blasts) if (!world.blasts.includes(bl)) { s.forEach((x) => scene.remove(x)); blasts.delete(bl); }

      for (let i = parts.length - 1; i >= 0; i--) {
        const a = parts[i];
        a.life -= dt; a.vel.y -= a.gravity * dt;
        a.s.position.addScaledVector(a.vel, dt);
        a.s.material.opacity = Math.max(0, a.life / a.max);
        a.s.scale.setScalar(Math.max(0.01, a.size + a.grow * (a.max - a.life)));
        if (a.life <= 0) { a.s.visible = false; pool.push(a.s); parts.splice(i, 1); }
      }
    },
  };
}
