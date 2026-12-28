// Sons gerados na hora, sem arquivos.
let ctx, out, noiseBuf;

export function unlock() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    out = ctx.createGain(); out.gain.value = 0.35; out.connect(ctx.destination);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  ctx.resume();
}

function env(node, vol, dur) {
  const g = ctx.createGain();
  g.gain.setValueAtTime(vol, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
  node.connect(g).connect(out);
  node.start(); node.stop(ctx.currentTime + dur);
}
function tone(type, from, to, vol, dur) {
  const o = ctx.createOscillator(); o.type = type;
  o.frequency.setValueAtTime(from, ctx.currentTime);
  o.frequency.exponentialRampToValueAtTime(to, ctx.currentTime + dur);
  env(o, vol, dur);
}
function hiss(freq, vol, dur) {
  const s = ctx.createBufferSource(); s.buffer = noiseBuf;
  const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = freq;
  s.connect(f);
  const g = ctx.createGain();
  g.gain.setValueAtTime(vol, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
  f.connect(g).connect(out); s.start(); s.stop(ctx.currentTime + dur);
}

const SOUNDS = {
  hit: () => { tone('sine', 190, 55, 0.9, 0.14); hiss(2200, 0.7, 0.08); },
  heavy: () => { tone('sine', 140, 30, 1.2, 0.45); hiss(1400, 1, 0.3); },
  block: () => { tone('square', 420, 260, 0.25, 0.08); hiss(5000, 0.4, 0.05); },
  blast: () => tone('sawtooth', 700, 160, 0.25, 0.22),
  dash: () => hiss(900, 0.8, 0.25),
  vanish: () => tone('sine', 300, 1600, 0.5, 0.16),
  windup: () => tone('sawtooth', 90, 640, 0.35, 0.75),
  beam: () => { hiss(1800, 1.1, 0.9); tone('sawtooth', 160, 70, 0.6, 0.9); },
  ko: () => { tone('sine', 120, 25, 1.3, 1.1); hiss(700, 1, 0.8); },
};
export const play = (name) => ctx && SOUNDS[name]?.();
