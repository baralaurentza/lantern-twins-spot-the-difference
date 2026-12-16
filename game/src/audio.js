// audio.js — procedural WebAudio voices, one per event. No audio
// files: every sound is an oscillator with a pitch/gain envelope.
let ctx = null, muted = false;
export function setMuted(m) { muted = m; }
export function isMuted() { return muted; }
function ac() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, dur, type = 'sine', vol = 0.16, slide = 0, delay = 0) {
  if (muted) return;
  try {
    const a = ac(), t0 = a.currentTime + delay;
    const o = a.createOscillator(), g = a.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t0);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), t0 + dur);
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g).connect(a.destination); o.start(t0); o.stop(t0 + dur + 0.05);
  } catch { /* audio is decoration, never a blocker */ }
}
export const sfx = {
  found(combo = 1) { const base = 660 + Math.min(combo, 6) * 70; tone(base, 0.22, 'sine', 0.18, 320); tone(base * 1.5, 0.3, 'triangle', 0.12, 240, 0.07); },
  wrong() { tone(170, 0.24, 'square', 0.07, -70); tone(120, 0.3, 'sine', 0.12, -40, 0.03); },
  hint() { tone(1180, 0.4, 'sine', 0.1, 500); tone(1560, 0.5, 'sine', 0.07, 300, 0.12); },
  tick() { tone(980, 0.07, 'square', 0.045); },
  click() { tone(520, 0.09, 'triangle', 0.1, 140); },
  win() { [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, 0.42, 'triangle', 0.15, 0, i * 0.11)); },
  lose() { [392, 330, 262, 196].forEach((f, i) => tone(f, 0.4, 'sine', 0.13, -30, i * 0.16)); },
};
