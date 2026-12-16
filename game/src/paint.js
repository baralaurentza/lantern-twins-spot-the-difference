// paint.js — shared canvas primitives: gradients, shadows, layered
// silhouettes and props. Every scene is painted from these so both
// twin panels share one light source and one style.
export const W = 640, H = 480;
export function grad(c, x0, y0, x1, y1, stops) {
  const g = c.createLinearGradient(x0, y0, x1, y1);
  for (const [o, col] of stops) g.addColorStop(o, col);
  return g;
}
export function sky(c, stops) { c.fillStyle = grad(c, 0, 0, 0, H, stops); c.fillRect(0, 0, W, H); }
export function circ(c, x, y, r, fill) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = fill; c.fill(); }
export function ell(c, x, y, rx, ry, fill, rot = 0) {
  c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, 7); c.fillStyle = fill; c.fill();
}
export function rr(c, x, y, w, h, r, fill) {
  c.beginPath(); c.roundRect(x, y, w, h, r); c.fillStyle = fill; c.fill();
}
export function poly(c, pts, fill) {
  c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath(); c.fillStyle = fill; c.fill();
}
export function line(c, x0, y0, x1, y1, col, w = 2) {
  c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1);
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.stroke();
}
export function shadow(c, x, y, rx) { ell(c, x, y, rx, rx * 0.22, 'rgba(10,6,30,0.35)'); }
export function glow(c, x, y, r, col) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
}
// Deterministic scatter (seeded) so twins and screenshots repeat.
export function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
export function stars(c, n, seed, ymax = 260, col = '#ffffff') {
  const r = rng(seed);
  for (let i = 0; i < n; i++) {
    const x = r() * W, y = r() * ymax, s = 0.8 + r() * 1.9;
    c.globalAlpha = 0.35 + r() * 0.65; circ(c, x, y, s, col);
    if (s > 2.1) { line(c, x - 5, y, x + 5, y, col, 1); line(c, x, y - 5, x, y + 5, col, 1); }
  }
  c.globalAlpha = 1;
}
export function moon(c, x, y, r, crescent = false) {
  glow(c, x, y, r * 3.2, 'rgba(255,240,190,0.35)');
  circ(c, x, y, r, grad(c, x - r, y - r, x + r, y + r, [[0, '#fffbe8'], [1, '#f2d98c']]));
  circ(c, x - r * 0.35, y - r * 0.2, r * 0.16, '#e8cf92');
  circ(c, x + r * 0.3, y + r * 0.35, r * 0.12, '#e8cf92');
  if (crescent) circ(c, x + r * 0.55, y - r * 0.35, r * 0.85, 'rgba(24,16,58,0.92)');
}
export function cloud(c, x, y, s, col) {
  ell(c, x, y, 46 * s, 17 * s, col); ell(c, x - 30 * s, y + 6 * s, 32 * s, 13 * s, col);
  ell(c, x + 32 * s, y + 6 * s, 34 * s, 14 * s, col); ell(c, x + 2 * s, y - 12 * s, 30 * s, 15 * s, col);
}
export function hills(c, base, amp, col, seed) {
  const r = rng(seed); c.beginPath(); c.moveTo(0, H);
  for (let x = 0; x <= W; x += 40) c.lineTo(x, base - Math.sin(x * 0.011 + seed) * amp - r() * amp * 0.4);
  c.lineTo(W, H); c.closePath(); c.fillStyle = col; c.fill();
}
export function pine(c, x, y, s, col, trunk = '#4a2f22') {
  rr(c, x - 3 * s, y - 16 * s, 6 * s, 18 * s, 2, trunk);
  for (let i = 0; i < 3; i++) {
    const w = (34 - i * 8) * s, ty = y - (14 + i * 22) * s;
    poly(c, [[x - w / 2, ty], [x + w / 2, ty], [x, ty - 30 * s]], col);
  }
}
export function roundTree(c, x, y, s, cols) {
  line(c, x, y, x - 4 * s, y - 34 * s, '#5a3a26', 7 * s);
  line(c, x - 3 * s, y - 26 * s, x - 24 * s, y - 46 * s, '#5a3a26', 4 * s);
  line(c, x - 2 * s, y - 30 * s, x + 22 * s, y - 50 * s, '#5a3a26', 4 * s);
  const blobs = [[0, -66, 34], [-28, -52, 24], [28, -54, 25], [-12, -82, 24], [16, -84, 22]];
  blobs.forEach(([dx, dy, r], i) => circ(c, x + dx * s, y + dy * s, r * s, cols[i % cols.length]));
}
export function lantern(c, x, y, s, col, t = 0) {
  const sway = Math.sin(t * 1.6 + x * 0.05) * 2.2 * s;
  glow(c, x + sway, y, 30 * s, 'rgba(255,180,80,0.40)');
  line(c, x, y - 16 * s, x + sway, y - 9 * s, '#2c1c14', 2);
  ell(c, x + sway, y, 11 * s, 13 * s, grad(c, x, y - 13 * s, x, y + 13 * s, [[0, '#fff3c4'], [0.45, col], [1, col]]));
  for (const k of [-0.55, 0, 0.55]) {
    c.beginPath(); c.ellipse(x + sway, y, Math.abs(k) * 11 * s + 2, 13 * s, 0, 0, 7);
    c.strokeStyle = 'rgba(120,40,10,0.45)'; c.lineWidth = 1.2; c.stroke();
  }
  rr(c, x + sway - 5 * s, y - 15 * s, 10 * s, 4 * s, 1, '#7a3a16');
  line(c, x + sway, y + 13 * s, x + sway, y + 21 * s, '#e56b2d', 2.4 * s);
}
export function stringLights(c, x0, y0, x1, y1, sag, n, cols, t = 0) {
  c.beginPath(); c.moveTo(x0, y0);
  c.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + sag, x1, y1);
  c.strokeStyle = 'rgba(20,12,40,0.8)'; c.lineWidth = 2; c.stroke();
  for (let i = 1; i < n; i++) {
    const u = i / n, mt = 1 - u;
    const x = mt * mt * x0 + 2 * mt * u * (x0 + x1) / 2 + u * u * x1;
    const y = mt * mt * y0 + 2 * mt * u * (Math.max(y0, y1) + sag) + u * u * y1;
    lantern(c, x, y + 17, 0.72, cols[i % cols.length], t);
  }
}
export function person(c, x, y, s, coat, skin = '#f2c49b', hat = null, flip = 1) {
  shadow(c, x, y + 2, 15 * s);
  poly(c, [[x - 10 * s, y], [x + 10 * s, y], [x + 7 * s, y - 34 * s], [x - 7 * s, y - 34 * s]], coat);
  line(c, x - 6 * s, y - 30 * s, x - 15 * s * flip, y - 14 * s, coat, 6 * s);
  line(c, x + 6 * s, y - 30 * s, x + 14 * s * flip, y - 18 * s, coat, 6 * s);
  circ(c, x, y - 42 * s, 9 * s, skin);
  if (hat) { ell(c, x, y - 48 * s, 14 * s, 4 * s, hat); rr(c, x - 8 * s, y - 58 * s, 16 * s, 11 * s, 3 * s, hat); }
  else { c.beginPath(); c.arc(x, y - 44 * s, 9.5 * s, Math.PI, 0); c.fillStyle = '#3a2418'; c.fill(); }
  circ(c, x + 3.4 * s * flip, y - 42 * s, 1.3 * s, '#241612');
}
export function cat(c, x, y, s, col, tailUp = true) {
  shadow(c, x, y + 2, 14 * s);
  ell(c, x, y - 8 * s, 15 * s, 9 * s, col);
  circ(c, x + 14 * s, y - 16 * s, 8 * s, col);
  poly(c, [[x + 8 * s, y - 21 * s], [x + 11 * s, y - 30 * s], [x + 15 * s, y - 22 * s]], col);
  poly(c, [[x + 16 * s, y - 22 * s], [x + 21 * s, y - 30 * s], [x + 22 * s, y - 20 * s]], col);
  c.beginPath();
  if (tailUp) { c.moveTo(x - 14 * s, y - 12 * s); c.quadraticCurveTo(x - 26 * s, y - 26 * s, x - 20 * s, y - 38 * s); }
  else { c.moveTo(x - 14 * s, y - 8 * s); c.quadraticCurveTo(x - 28 * s, y - 4 * s, x - 30 * s, y + 2 * s); }
  c.strokeStyle = col; c.lineWidth = 4.5 * s; c.lineCap = 'round'; c.stroke();
  circ(c, x + 17 * s, y - 17 * s, 1.4 * s, '#1c1420');
  line(c, x + 20 * s, y - 13 * s, x + 27 * s, y - 14 * s, 'rgba(255,255,255,0.7)', 1);
}
export function building(c, x, y, w, h, col, roof, litSeed, dark = []) {
  rr(c, x, y, w, h, 3, grad(c, x, y, x + w, y, [[0, col], [1, shade(col, -28)]]));
  poly(c, [[x - 6, y + 2], [x + w + 6, y + 2], [x + w - 12, y - 24], [x + 12, y - 24]], roof);
  const r = rng(litSeed);
  for (let fy = y + 16; fy < y + h - 18; fy += 34)
    for (let fx = x + 12; fx < x + w - 16; fx += 30) {
      const lit = r() > 0.38, key = `${Math.round(fx)},${Math.round(fy)}`;
      rr(c, fx, fy, 17, 22, 2, dark.includes(key) ? '#241b3d' : lit ? '#ffd98a' : '#3a2c5e');
      if (lit && !dark.includes(key)) glow(c, fx + 8, fy + 11, 17, 'rgba(255,205,110,0.28)');
      line(c, fx + 8.5, fy, fx + 8.5, fy + 22, 'rgba(60,35,10,0.55)', 2);
    }
}
export function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const f = v => Math.max(0, Math.min(255, v + amt));
  return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
}
export function vignette(c) {
  const g = c.createRadialGradient(320, 230, 240, 320, 240, 470);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(8,4,24,0.42)');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
}
export function texture(c, seed, n, col, ymax = H, ymin = 0) {
  const r = rng(seed); c.fillStyle = col;
  for (let i = 0; i < n; i++) { c.globalAlpha = 0.05 + r() * 0.12; c.fillRect(r() * W, ymin + r() * (ymax - ymin), 2.4, 2.4); }
  c.globalAlpha = 1;
}
