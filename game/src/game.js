// game.js — flow, HUD, scoring, hints, particles and overlays.
// The board is plain data (scene + difference list); this module is
// the only place that mutates game state, the view only repaints.
import { SCENES } from './scenes.js';
import { sfx, setMuted, isMuted } from './audio.js';

const $ = id => document.getElementById(id);
const left = $('left'), right = $('right');
const lctx = left.getContext('2d'), rctx = right.getContext('2d');
const SAVE_KEY = 'lantern-twins-v1';
let save = {};
try { save = JSON.parse(localStorage.getItem(SAVE_KEY) || '{}'); } catch { save = {}; }

export const state = {
  scene: 0, found: new Set(), score: 0, hearts: 3, hints: 3,
  timeLeft: 150, playing: false, paused: false, combo: 0, lastFind: 0,
  hintId: null, hintUntil: 0, particles: [], crosses: [], frozen: false,
  shotTime: 2.4,
};
let lastTickSecond = -1, raf = 0, lastFrame = 0;

function persist() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch {} }
function scene() { return SCENES[state.scene]; }
function fmtTime(s) { s = Math.max(0, Math.ceil(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }

export function updateHud() {
  const sc = scene(), total = sc.diffs.length, found = state.found.size;
  $('scene-name').textContent = sc.name;
  $('counter').textContent = `Found ${found} / ${total} · ${total - found} to go`;
  $('score').textContent = `Score ${state.score}`;
  $('hearts').textContent = '♥'.repeat(state.hearts) + '♡'.repeat(Math.max(0, 3 - state.hearts));
  $('hint-count').textContent = state.hints;
  const bar = $('timer-bar');
  bar.style.width = `${Math.max(0, state.timeLeft / sc.time * 100)}%`;
  bar.classList.toggle('low', state.timeLeft <= 20);
  $('timer-text').textContent = fmtTime(state.timeLeft);
}
let toastTimer = 0;
export function toast(msg) {
  const el = $('toast'); el.textContent = msg; el.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 1900);
}

function ring(c, x, y, r, col, width = 5) {
  c.beginPath(); c.arc(x, y, r, 0, 7);
  c.strokeStyle = 'rgba(20,10,40,0.85)'; c.lineWidth = width + 4; c.stroke();
  c.beginPath(); c.arc(x, y, r, 0, 7);
  c.strokeStyle = col; c.lineWidth = width; c.stroke();
}
function drawPanel(c, altered, now) {
  const sc = scene();
  sc.paint(c, altered ? new Set(sc.diffs.map(d => d.id)) : new Set(),
    state.frozen ? state.shotTime : now / 1000);
  for (const d of sc.diffs) if (state.found.has(d.id)) {
    ring(c, d.x, d.y, Math.min(d.r, 46), '#7CFC9B');
    c.fillStyle = '#123d22'; c.beginPath(); c.arc(d.x + Math.min(d.r, 46) * 0.72, d.y - Math.min(d.r, 46) * 0.72, 11, 0, 7); c.fill();
    c.strokeStyle = '#7CFC9B'; c.lineWidth = 3.4; c.lineCap = 'round';
    const cx = d.x + Math.min(d.r, 46) * 0.72, cy = d.y - Math.min(d.r, 46) * 0.72;
    c.beginPath(); c.moveTo(cx - 5, cy); c.lineTo(cx - 1.4, cy + 4.4); c.lineTo(cx + 5.6, cy - 4.6); c.stroke();
  }
  if (state.hintId && (state.frozen || now < state.hintUntil)) {
    const d = sc.diffs.find(x => x.id === state.hintId);
    if (d) {
      const pulse = state.frozen ? 12 : Math.sin(now / 160) * 7;
      ring(c, d.x, d.y, Math.min(d.r, 42) + 12 + pulse, '#FFD166', 4);
    }
  }
  for (const x of state.crosses) {
    if (!state.frozen && now - x.at > 650) continue;
    c.strokeStyle = '#FF5A6E'; c.lineWidth = 6; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(x.x - 13, x.y - 13); c.lineTo(x.x + 13, x.y + 13);
    c.moveTo(x.x + 13, x.y - 13); c.lineTo(x.x - 13, x.y + 13); c.stroke();
  }
  for (const p of state.particles) {
    c.globalAlpha = Math.max(0, p.life); c.fillStyle = p.col;
    c.beginPath(); c.arc(p.x, p.y, p.r, 0, 7); c.fill();
  }
  c.globalAlpha = 1;
}
export function draw(now = performance.now()) {
  drawPanel(lctx, false, now); drawPanel(rctx, true, now);
}
function burst(x, y) {
  const cols = ['#FFD166', '#7CFC9B', '#FF8FAB', '#7EE0FF', '#FFF3C4'];
  for (let i = 0; i < 26; i++) {
    const a = Math.random() * Math.PI * 2, sp = 0.6 + Math.random() * 2.6;
    state.particles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 1.1,
      r: 2 + Math.random() * 3.6, life: 1, col: cols[i % cols.length] });
  }
}
function loop(now) {
  raf = requestAnimationFrame(loop);
  const dt = Math.min(0.05, (now - lastFrame) / 1000 || 0.016); lastFrame = now;
  if (state.playing && !state.paused && !state.frozen) {
    state.timeLeft -= dt;
    const sec = Math.ceil(state.timeLeft);
    if (sec !== lastTickSecond) { lastTickSecond = sec; if (sec <= 10 && sec > 0) sfx.tick(); updateHud(); }
    if (state.timeLeft <= 0) { state.timeLeft = 0; endScene(false, 'Time ran out!'); }
  }
  for (const p of state.particles) { p.x += p.vx; p.y += p.vy; p.vy += 0.05; p.life -= dt * 1.15; }
  state.particles = state.particles.filter(p => p.life > 0);
  draw(now);
}

export function startScene(i) {
  state.scene = i; state.found = new Set(); state.hearts = 3; state.hints = 3;
  state.timeLeft = scene().time; state.playing = true; state.paused = false;
  state.combo = 0; state.hintId = null; state.crosses = []; state.particles = [];
  lastTickSecond = -1;
  hideOverlay(); updateHud(); draw();
  toast(`${scene().name} — find ${scene().diffs.length} differences!`);
}
function starsFor() {
  const frac = state.timeLeft / scene().time;
  return state.hearts === 3 && frac > 0.35 ? 3 : state.hearts >= 2 ? 2 : 1;
}
function endScene(won, why = '') {
  state.playing = false;
  const sc = scene();
  if (won) {
    const bonus = Math.round(state.timeLeft) * 5 + state.hearts * 150;
    state.score += bonus;
    const stars = starsFor();
    const prev = save[sc.id] || { stars: 0, best: 0 };
    save[sc.id] = { stars: Math.max(prev.stars, stars), best: Math.max(prev.best, state.score) };
    persist(); sfx.win();
    for (let i = 0; i < 5; i++) burst(90 + i * 115, 130 + (i % 2) * 90);
    const next = state.scene + 1 < SCENES.length;
    showOverlay(`<div class="card"><h2>🎉 Scene complete!</h2>
      <p style="font-size:34px;color:#ffd98a;margin:2px">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</p>
      <p>Every difference found. Time + heart bonus <b>+${bonus}</b> · Score <b>${state.score}</b></p>
      <ul class="found-list">${sc.diffs.map(d => `<li>✓ ${d.label}</li>`).join('')}</ul>
      <p><button class="big-btn" id="ov-next">${next ? 'Next scene ▶' : 'Back to menu'}</button>
      <button id="ov-replay">↻ Replay</button></p></div>`);
    $('ov-next').onclick = () => { sfx.click(); next ? startScene(state.scene + 1) : showMenu(); };
    $('ov-replay').onclick = () => startScene(state.scene);
  } else {
    sfx.lose();
    const left = sc.diffs.filter(d => !state.found.has(d.id));
    showOverlay(`<div class="card"><h2>${why || 'Out of hearts!'}</h2>
      <p>You found ${state.found.size} of ${sc.diffs.length}. Still hiding:</p>
      <ul class="found-list">${left.map(d => `<li>• ${d.label}</li>`).join('')}</ul>
      <p><button class="big-btn" id="ov-retry">↻ Try again</button>
      <button id="ov-menu">☰ Menu</button></p></div>`);
    $('ov-retry').onclick = () => startScene(state.scene);
    $('ov-menu').onclick = showMenu;
  }
  updateHud();
}
export function showOverlay(html) { const o = $('overlay'); o.innerHTML = html; o.classList.add('show'); }
export function hideOverlay() { const o = $('overlay'); o.classList.remove('show'); o.innerHTML = ''; }
export function showMenu() {
  state.playing = false;
  const cards = SCENES.map((sc, i) => {
    const sv = save[sc.id];
    return `<button class="scene-card" data-scene="${i}">${sc.name}
      <small>${sc.diffs.length} differences · ${fmtTime(sc.time)}</small>
      <span class="stars">${sv ? '★'.repeat(sv.stars) + '☆'.repeat(3 - sv.stars) : '☆☆☆'}</span></button>`;
  }).join('');
  showOverlay(`<div class="card"><h1>🏮 Lantern Twins</h1>
    <p>Two near-identical pictures, a handful of sneaky changes.<br>
    Click either twin where they differ — before the clock or your hearts run out.</p>
    <div class="scene-grid">${cards}</div>
    <button class="big-btn" id="ov-play">▶ Play the Night Market</button>
    <p style="font-size:15px;color:#cdbcf5">Wrong tap: −5s and a heart · Hint rings a hiding spot (−75 pts) · Quick finds build combos</p></div>`);
  document.querySelectorAll('.scene-card').forEach(b =>
    b.onclick = () => { sfx.click(); startScene(+b.dataset.scene); });
  $('ov-play').onclick = () => { sfx.click(); startScene(0); };
}
function panelPoint(ev, canvas) {
  const r = canvas.getBoundingClientRect();
  return { x: (ev.clientX - r.left) / r.width * 640, y: (ev.clientY - r.top) / r.height * 480 };
}
function onTap(ev) {
  if (!state.playing || state.paused || state.frozen) return;
  const p = panelPoint(ev, ev.currentTarget);
  const sc = scene();
  const hit = sc.diffs.find(d => !state.found.has(d.id) &&
    Math.hypot(p.x - d.x, p.y - d.y) <= Math.max(d.r, 34));
  if (hit) {
    state.found.add(hit.id);
    const now = performance.now();
    state.combo = now - state.lastFind < 6000 ? state.combo + 1 : 1;
    state.lastFind = now;
    const gain = 100 + (state.combo - 1) * 40;
    state.score += gain;
    if (state.hintId === hit.id) state.hintId = null;
    burst(hit.x, hit.y); sfx.found(state.combo);
    toast(state.combo > 1 ? `✓ ${hit.label}  +${gain}  combo ×${state.combo}` : `✓ ${hit.label}  +${gain}`);
    updateHud();
    if (state.found.size === sc.diffs.length) setTimeout(() => endScene(true), 650);
  } else {
    state.hearts--; state.timeLeft = Math.max(0, state.timeLeft - 5); state.combo = 0;
    state.crosses.push({ x: p.x, y: p.y, at: performance.now() });
    sfx.wrong(); toast('✗ Not a difference — −5s, −1 ♥');
    document.querySelectorAll('.panel').forEach(el => { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); });
    updateHud();
    if (state.hearts <= 0) setTimeout(() => endScene(false, 'Out of hearts!'), 500);
    else if (state.timeLeft <= 0) endScene(false, 'Time ran out!');
  }
}
export function useHint() {
  if (!state.playing || state.paused) return;
  const leftDiffs = scene().diffs.filter(d => !state.found.has(d.id));
  if (!leftDiffs.length) return;
  if (state.hints <= 0) { toast('No hints left in this scene'); return; }
  state.hints--; state.score = Math.max(0, state.score - 75);
  state.hintId = leftDiffs[Math.floor(Math.random() * leftDiffs.length)].id;
  state.hintUntil = performance.now() + 2600;
  sfx.hint(); toast('💡 A golden ring circles a hiding spot (−75)');
  updateHud();
}
export function togglePause() {
  if (!state.playing) return;
  state.paused = !state.paused;
  if (state.paused) showOverlay(`<div class="card"><h2>⏸ Paused</h2>
    <p>${scene().name} · Found ${state.found.size} / ${scene().diffs.length}</p>
    <p><button class="big-btn" id="ov-resume">▶ Resume</button>
    <button id="ov-restart">↻ Restart</button> <button id="ov-menu2">☰ Menu</button></p></div>`);
  else hideOverlay();
  if (state.paused) {
    $('ov-resume').onclick = togglePause;
    $('ov-restart').onclick = () => startScene(state.scene);
    $('ov-menu2').onclick = showMenu;
  }
}
export function initGame() {
  left.addEventListener('click', onTap);
  right.addEventListener('click', onTap);
  $('hint-btn').onclick = useHint;
  $('pause-btn').onclick = togglePause;
  $('menu-btn').onclick = () => { sfx.click(); showMenu(); };
  $('mute-btn').onclick = e => { setMuted(!isMuted()); e.currentTarget.textContent = isMuted() ? '🔇' : '🔊'; };
  window.addEventListener('keydown', e => {
    const k = e.key.toLowerCase();
    if (k === 'h') useHint();
    else if (k === 'p') togglePause();
    else if (k === 'r' && state.playing) startScene(state.scene);
    else if (k === 'm') $('mute-btn').click();
    else if (k === 'escape') showMenu();
  });
  updateHud(); draw();
  cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
}
