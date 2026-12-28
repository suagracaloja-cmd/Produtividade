// Direcional e botões na tela, mais teclado.
export function createInput(doc) {
  const held = new Set(), pressed = new Set();
  const stick = { x: 0, y: 0 };
  const down = (name) => { held.add(name); pressed.add(name); };
  const up = (name) => held.delete(name);

  for (const el of doc.querySelectorAll('[data-btn]')) {
    const name = el.dataset.btn;
    const release = () => { up(name); el.classList.remove('on'); };
    el.addEventListener('pointerdown', (e) => { e.preventDefault(); el.setPointerCapture(e.pointerId); down(name); el.classList.add('on'); });
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(type, release);
  }

  const pad = doc.getElementById('stick'), knob = doc.getElementById('knob');
  let finger = null;
  const move = (e) => {
    if (e.pointerId !== finger) return;
    const r = pad.getBoundingClientRect(), R = r.width / 2;
    let x = (e.clientX - r.left - R) / R, y = (e.clientY - r.top - R) / R;
    const l = Math.hypot(x, y);
    if (l > 1) { x /= l; y /= l; }
    stick.x = x; stick.y = -y;
    knob.style.transform = `translate(${x * R * 0.6}px, ${y * R * 0.6}px)`;
  };
  const end = (e) => { if (e.pointerId !== finger) return; finger = null; stick.x = stick.y = 0; knob.style.transform = ''; };
  pad.addEventListener('pointerdown', (e) => { e.preventDefault(); finger = e.pointerId; pad.setPointerCapture(finger); move(e); });
  pad.addEventListener('pointermove', move);
  pad.addEventListener('pointerup', end);
  pad.addEventListener('pointercancel', end);

  const KEYS = { KeyW: 'w', KeyS: 's', KeyA: 'a', KeyD: 'd', ArrowUp: 'w', ArrowDown: 's', ArrowLeft: 'a', ArrowRight: 'd', Space: 'up', ShiftLeft: 'down', KeyJ: 'melee', KeyK: 'blast', KeyL: 'dash', KeyI: 'guard', KeyU: 'charge', KeyO: 'special' };
  addEventListener('keydown', (e) => { const n = KEYS[e.code]; if (n) { e.preventDefault(); if (!e.repeat) down(n); } });
  addEventListener('keyup', (e) => { const n = KEYS[e.code]; if (n) up(n); });
  addEventListener('blur', () => { held.clear(); pressed.clear(); });

  return () => {
    const has = (n) => held.has(n) || pressed.has(n);
    const axis = (p, n) => (has(p) ? 1 : 0) - (has(n) ? 1 : 0);
    const out = {
      x: stick.x || axis('d', 'a'), y: stick.y || axis('w', 's'), up: axis('up', 'down'),
      melee: pressed.has('melee'), meleeHeld: held.has('melee'), blast: has('blast'), dash: pressed.has('dash'),
      guard: has('guard'), guardPressed: pressed.has('guard'), charge: has('charge'), special: pressed.has('special'),
    };
    pressed.clear();
    return out;
  };
}
