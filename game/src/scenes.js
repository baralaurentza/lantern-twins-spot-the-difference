// scenes.js — six layered, hand-painted twin scenes. Each painter
// draws the same living picture for both panels; the right panel is
// painted with a set of difference ids switched on. Differences mix
// missing objects, colour swaps, counts, patterns, signs and poses,
// spread over every depth layer and quadrant.
import { W, H, grad, sky, circ, ell, rr, poly, line, shadow, glow, rng,
  stars, moon, cloud, hills, pine, roundTree, lantern, stringLights,
  person, cat, building, vignette, texture } from './paint.js';

function stall(c, x, y, w, awn, sign, goods) {
  shadow(c, x + w / 2, y + 96, w * 0.55);
  rr(c, x, y, w, 92, 4, grad(c, x, y, x, y + 92, [[0, '#7a4a2c'], [1, '#54301c']]));
  for (let i = 0; i < 6; i++) line(c, x + 8 + i * (w - 16) / 5, y + 6, x + 8 + i * (w - 16) / 5, y + 88, 'rgba(0,0,0,0.22)', 3);
  rr(c, x - 6, y - 8, w + 12, 14, 4, '#96603a');
  for (let i = 0; i < 8; i++) {
    const sx = x - 12 + i * (w + 24) / 8;
    poly(c, [[sx, y - 60], [sx + (w + 24) / 8, y - 60], [sx + (w + 24) / 8 - 4, y - 30], [sx + 4, y - 30]],
      i % 2 ? awn : '#fff1d6');
    ell(c, sx + (w + 24) / 16, y - 30, (w + 24) / 16, 7, i % 2 ? awn : '#fff1d6');
  }
  line(c, x + 4, y - 14, x + 4, y + 92, '#4a2c18', 6); line(c, x + w - 4, y - 14, x + w - 4, y + 92, '#4a2c18', 6);
  rr(c, x + w / 2 - 52, y - 84, 104, 26, 6, '#2c1a3e');
  c.fillStyle = '#ffd98a'; c.font = '900 16px Georgia'; c.textAlign = 'center';
  c.fillText(sign, x + w / 2, y - 66);
  goods(c, x, y, w);
}
function jars(c, x, y, w, cols, skip = -1) {
  for (let i = 0; i < 6; i++) {
    if (i === skip) continue;
    const jx = x + 16 + i * (w - 32) / 5;
    rr(c, jx - 11, y - 28, 22, 24, 6, cols[i % cols.length]);
    rr(c, jx - 12, y - 34, 24, 8, 3, '#5a3a26');
    ell(c, jx - 4, y - 24, 4, 8, 'rgba(255,255,255,0.5)');
  }
}
function pumpkins(c, x, y, n) {
  for (let i = 0; i < n; i++) {
    const px = x + (i % 3) * 34, py = y - Math.floor(i / 3) * 26;
    ell(c, px, py, 19, 15, grad(c, px, py - 15, px, py + 15, [[0, '#ffb347'], [1, '#d96a1e']]));
    line(c, px, py - 14, px + 3, py - 22, '#4a7a3a', 4);
    c.beginPath(); c.ellipse(px, py, 9, 15, 0, 0, 7); c.strokeStyle = 'rgba(150,70,10,0.5)'; c.stroke();
  }
}

function nightMarket(c, v, t) {
  sky(c, [[0, '#241448'], [0.45, '#5e2a63'], [0.72, '#c95d4e'], [1, '#3a2140']]);
  stars(c, 90, 11, 190); moon(c, 545, 62, 32, v.has('moon'));
  cloud(c, 130, 66, 0.9, 'rgba(90,55,120,0.75)'); cloud(c, 360, 44, 0.7, 'rgba(90,55,120,0.6)');
  hills(c, 300, 42, '#33204f', 5);
  building(c, -18, 128, 128, 252, '#4a3566', '#2c1c44', 21);
  building(c, 532, 112, 126, 268, '#513a6e', '#2c1c44', 33, v.has('window') ? ['562,176'] : []);
  building(c, 150, 168, 104, 190, '#5e4076', '#37245a', 47);
  building(c, 398, 158, 104, 200, '#5e4076', '#37245a', 59);
  c.fillStyle = grad(c, 0, 368, 0, H, [[0, '#6e4453'], [1, '#3c2438']]); c.fillRect(0, 368, W, H - 368);
  const r = rng(7);
  for (let i = 0; i < 46; i++) ell(c, r() * W, 382 + r() * 92, 22 + r() * 26, 6 + r() * 5, 'rgba(255,205,160,0.10)');
  stringLights(c, 8, 96, 632, 84, 74, 11, ['#ff6b5a', '#ffb347', '#ffd98a', '#7ee0c8'], t);
  stringLights(c, 30, 176, 610, 164, 62, 10, ['#ffd98a', '#ff8fab', '#ffb347', '#9be15d'], t + 2);
  stall(c, 36, 316, 196, '#c94f4f', v.has('sign') ? 'DUMPLING' : 'NOODLES',
    (cc, x, y, w) => jars(cc, x, y, w, ['#e56b2d', '#ffd98a', '#7ee0c8', '#ff8fab']));
  stall(c, 408, 316, 196, '#2e8f86', 'SPICES',
    (cc, x, y, w) => jars(cc, x, y, w, ['#c94f4f', '#ffb347', '#9be15d', '#b388ff'], v.has('jar') ? 3 : -1));
  stall(c, 238, 292, 164, '#7a4fa3', 'LANTERNS', (cc, x, y, w) => {
    lantern(cc, x + 34, y - 26, 0.95, v.has('lamp') ? '#2ee6c8' : '#ff5a4e', t);
    lantern(cc, x + 82, y - 30, 1.1, '#ffb347', t + 1);
    lantern(cc, x + 130, y - 26, 0.95, '#ff8fab', t + 2);
  });
  person(c, 262, 452, 1.3, '#2e6f8e', '#f2c49b', v.has('hat') ? null : '#ffd98a');
  person(c, 356, 456, 1.18, '#a33e5e', '#c98a5e', '#2c1c44', -1);
  person(c, 168, 460, 1.0, '#4a7a3a', '#f2c49b', null, -1);
  if (!v.has('cat')) cat(c, 472, 448, 1.05, '#2b2135');
  pumpkins(c, 52, 452, v.has('pumpkin') ? 4 : 5);
  rr(c, 566, 420, 44, 34, 3, '#7a4a2c'); line(c, 566, 437, 610, 437, '#54301c', 4);
  texture(c, 3, 260, '#ffd9a0', H, 360); vignette(c);
}

function fish(c, x, y, s, col, flip = 1, stripes = 2) {
  ell(c, x, y, 26 * s, 13 * s, grad(c, x, y - 13 * s, x, y + 13 * s, [[0, col], [1, '#1c4a6e']]));
  poly(c, [[x - 24 * s * flip, y], [x - 42 * s * flip, y - 15 * s], [x - 42 * s * flip, y + 15 * s]], col);
  for (let i = 0; i < stripes; i++)
    c.beginPath(), c.ellipse(x + (8 - i * 12) * s * flip, y, 4.5 * s, 12 * s, 0, 0, 7),
    c.fillStyle = 'rgba(255,255,255,0.85)', c.fill();
  circ(c, x + 16 * s * flip, y - 3 * s, 3 * s, '#10222e');
  poly(c, [[x - 2 * s, y - 11 * s], [x + 10 * s, y - 20 * s], [x + 12 * s, y - 9 * s]], col);
}
function coral(c, x, y, s, col) {
  c.strokeStyle = col; c.lineCap = 'round';
  const branch = (bx, by, len, ang, w, d) => {
    if (!d) return;
    const ex = bx + Math.cos(ang) * len, ey = by + Math.sin(ang) * len;
    c.lineWidth = w; c.beginPath(); c.moveTo(bx, by); c.lineTo(ex, ey); c.stroke();
    circ(c, ex, ey, w * 0.62, col);
    branch(ex, ey, len * 0.72, ang - 0.5, w * 0.72, d - 1);
    branch(ex, ey, len * 0.72, ang + 0.45, w * 0.72, d - 1);
  };
  branch(x, y, 34 * s, -Math.PI / 2, 9 * s, 4);
}
function seaweed(c, x, y, s, col, t) {
  c.strokeStyle = col; c.lineWidth = 7 * s; c.lineCap = 'round';
  for (let i = -1; i <= 1; i++) {
    c.beginPath(); c.moveTo(x + i * 12 * s, y);
    c.quadraticCurveTo(x + i * 16 * s + Math.sin(t + x) * 6, y - 52 * s, x + i * 10 * s + Math.sin(t * 1.3 + x + i) * 10, y - 104 * s);
    c.stroke();
  }
}
function reef(c, v, t) {
  sky(c, [[0, '#7fe3e0'], [0.35, '#2e9fc4'], [0.75, '#1668a0'], [1, '#0d4470']]);
  for (let i = 0; i < 5; i++)
    poly(c, [[70 + i * 130, 0], [130 + i * 130, 0], [70 + i * 130, 330], [10 + i * 130, 330]], 'rgba(255,255,220,0.10)');
  hills(c, 420, 26, '#0f5a86', 9);
  c.fillStyle = grad(c, 0, 402, 0, H, [[0, '#f2dca8'], [1, '#d9b878']]); c.fillRect(0, 402, W, 78);
  const r = rng(13);
  for (let i = 0; i < 70; i++) ell(c, r() * W, 410 + r() * 64, 14 + r() * 22, 4 + r() * 4, 'rgba(160,120,60,0.25)');
  ell(c, 84, 428, 92, 44, '#5e7a8c'); ell(c, 560, 434, 104, 50, '#54707f'); ell(c, 330, 448, 120, 36, '#68869a');
  seaweed(c, 52, 452, 1, '#2e9e6b', t); seaweed(c, 596, 456, 1.15, '#23855c', t + 2); seaweed(c, 238, 458, 0.8, '#35b57a', t + 4);
  coral(c, 120, 448, 1.05, '#ff7a8a'); coral(c, 516, 452, 0.95, '#ffb347'); coral(c, 420, 458, 0.7, '#b388ff');
  for (let i = 0; i < 9; i++) circ(c, 150 + i * 15, 442 - (i % 3) * 9, 9, i % 2 ? '#ff9eb5' : '#ffd1dc');
  // turtle
  const tx = 330, ty = 150 + Math.sin(t * 1.2) * 5;
  ell(c, tx - 58, ty + 30, 30, 12, '#4a8f5c', 0.6); ell(c, tx + 52, ty + 34, 30, 12, '#4a8f5c', -0.5); ell(c, tx - 62, ty - 24, 24, 10, '#4a8f5c', -0.5);
  ell(c, tx, ty, 66, 42, grad(c, tx, ty - 42, tx, ty + 42, [[0, '#7cc47f'], [1, '#3e7a4e']]));
  for (const [dx, dy, rr2] of [[-30, -12, 17], [4, -20, 19], [34, -8, 15], [-8, 12, 16], [28, 14, 13]])
    ell(c, tx + dx, ty + dy, rr2, rr2 * 0.72, 'rgba(30,80,45,0.55)');
  circ(c, tx + 80, ty - 8, 20, '#8fd694'); circ(c, tx + 87, ty - 13, 3.6, '#10222e');
  ell(c, tx + 84, ty + 2, 6, 3.4, 'rgba(255,150,150,0.7)');
  if (!v.has('hat')) { poly(c, [[tx + 60, ty - 18], [tx + 92, ty - 18], [tx + 76, ty - 44]], '#ffd166'); circ(c, tx + 76, ty - 46, 6, '#ff6b81'); }
  fish(c, 128, 128, 1, v.has('fish') ? '#b388ff' : '#ff9f43');
  fish(c, 196, 190, 0.8, '#ffd166', 1, v.has('stripes') ? 3 : 2);
  fish(c, 520, 108, 0.9, '#4ecdc4', -1); fish(c, 566, 196, 0.7, '#ff8fab', -1);
  fish(c, 92, 262, 0.75, '#7ee0c8'); fish(c, 470, 286, 0.8, '#ffd166', -1);
  for (let i = 0; i < 7; i++) fish(c, 250 + i * 26, 64 + (i % 2) * 16, 0.42, '#cfefff');
  // octopus in a pot
  rr(c, 160, 396, 74, 58, 12, '#a35a3a'); rr(c, 154, 388, 86, 16, 7, '#7a3f28');
  circ(c, 197, 378, 30, grad(c, 197, 348, 197, 408, [[0, '#ff9eb5'], [1, '#e56b8a']]));
  circ(c, 186, 374, 4, '#2b1420'); circ(c, 208, 374, 4, '#2b1420');
  c.beginPath(); c.arc(197, 384, 8, 0.2, Math.PI - 0.2); c.strokeStyle = '#2b1420'; c.lineWidth = 2.4; c.stroke();
  for (let i = 0; i < (v.has('arms') ? 3 : 4); i++) {
    c.beginPath(); c.moveTo(172 + i * 17, 402);
    c.quadraticCurveTo(160 + i * 22, 428, 176 + i * 20, 440);
    c.strokeStyle = '#e56b8a'; c.lineWidth = 10; c.lineCap = 'round'; c.stroke();
  }
  // treasure chest
  shadow(c, 338, 462, 56);
  rr(c, 292, 416, 92, 44, 6, '#7a4a2c');
  if (v.has('chest')) { rr(c, 292, 392, 92, 26, 12, '#96603a'); glow(c, 338, 410, 52, 'rgba(255,215,110,0.55)'); }
  else rr(c, 292, 398, 92, 24, 12, '#96603a');
  for (const bx of [306, 338, 370]) line(c, bx, 400, bx, 458, '#ffd166', 6);
  circ(c, 338, 430, 9, '#ffd166'); circ(c, 338, 430, 3.6, '#7a4a2c');
  if (!v.has('star')) {
    c.save(); c.translate(470, 446); c.rotate(0.4); c.beginPath();
    for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, rad = i % 2 ? 11 : 24; c[i ? 'lineTo' : 'moveTo'](Math.cos(a) * rad, Math.sin(a) * rad); }
    c.closePath(); c.fillStyle = '#ff9f43'; c.fill(); c.restore();
    circ(c, 470, 446, 4, '#c96a1e');
  }
  ell(c, 66, 462, 17, 11, '#ffd1dc'); ell(c, 596, 464, 15, 10, '#fff1d6');
  const rb = rng(31);
  for (let i = 0; i < (v.has('bubbles') ? 8 : 16); i++) {
    const bx = 60 + rb() * 520, by = 40 + rb() * 320;
    c.beginPath(); c.arc(bx, by, 3 + rb() * 7, 0, 7);
    c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 1.6; c.stroke();
    circ(c, bx - 2, by - 2, 1.6, 'rgba(255,255,255,0.9)');
  }
  vignette(c);
}

function station(c, v, t) {
  sky(c, [[0, '#8ec9e8'], [0.5, '#f7d9a8'], [0.78, '#f2a56b'], [1, '#8a5a4a']]);
  glow(c, 96, 84, 90, 'rgba(255,220,150,0.65)'); circ(c, 96, 84, 34, '#fff3c4');
  cloud(c, 300, 70, 1, 'rgba(255,240,220,0.9)'); cloud(c, 520, 110, 0.8, 'rgba(255,230,205,0.85)');
  hills(c, 300, 60, '#b06a4e', 17); hills(c, 340, 40, '#8a4f42', 23);
  for (let i = 0; i < 8; i++) pine(c, 30 + i * 82, 322 - (i % 3) * 12, 0.9, i % 2 ? '#7a4a3a' : '#96603a');
  // station house
  rr(c, 386, 168, 220, 158, 4, grad(c, 386, 168, 606, 326, [[0, '#c98a5e'], [1, '#a06844']]));
  poly(c, [[372, 172], [620, 172], [572, 112], [420, 112]], '#6e3a3a');
  for (let i = 0; i < 7; i++) line(c, 396 + i * 34, 164, 428 + i * 26, 118, 'rgba(0,0,0,0.18)', 4);
  rr(c, 462, 120, 68, 34, 6, '#2c1a3e');
  c.fillStyle = '#ffd98a'; c.font = '900 19px Georgia'; c.textAlign = 'center';
  c.fillText(v.has('sign') ? 'MAPLE RD' : 'MAPLE ST', 496, 144);
  circ(c, 496, 196, 27, '#fff6e3'); circ(c, 496, 196, 27, 'rgba(0,0,0,0)');
  c.beginPath(); c.arc(496, 196, 27, 0, 7); c.strokeStyle = '#4a2c3a'; c.lineWidth = 5; c.stroke();
  const hourA = v.has('clock') ? -0.6 : 2.4;
  line(c, 496, 196, 496 + Math.cos(hourA) * 15, 196 + Math.sin(hourA) * 15, '#2c1a3e', 4.5);
  line(c, 496, 196, 496 + 8, 196 - 19, '#2c1a3e', 3); circ(c, 496, 196, 3.4, '#c94f4f');
  for (const wx of [410, 548]) { rr(c, wx, 238, 44, 58, 20, '#ffd98a'); line(c, wx + 22, 238, wx + 22, 296, '#7a4a2c', 4); }
  rr(c, 474, 252, 46, 74, 4, '#5e3a5e'); circ(c, 512, 292, 3.4, '#ffd166');
  // train
  shadow(c, 196, 392, 190);
  rr(c, 28, 252, 330, 104, 16, grad(c, 28, 252, 28, 356, [[0, '#3e8f86'], [0.6, '#2e6f6e'], [1, '#1f4f52']]));
  rr(c, 28, 252, 330, 26, 13, '#ffd166');
  for (let i = 0; i < 6; i++) {
    rr(c, 48 + i * 52, 292, 38, 40, 7, '#dff4ff');
    if (i === 2) { circ(c, 48 + i * 52 + 19, 314, 10, '#f2c49b'); ell(c, 48 + i * 52 + 19, 304, 11, 6, '#3a2418'); }
    if (i === 4 && !v.has('passenger')) { circ(c, 48 + i * 52 + 19, 314, 10, '#c98a5e'); ell(c, 48 + i * 52 + 19, 303, 12, 7, '#c94f4f'); }
  }
  rr(c, 316, 282, 42, 74, 8, '#25605e'); circ(c, 352, 322, 4, '#ffd166');
  c.fillStyle = '#fff6e3'; c.font = '900 17px Georgia'; c.textAlign = 'left'; c.fillText('AUTUMN LINE', 48, 272);
  for (const wx of [76, 150, 240, 322]) { circ(c, wx, 368, 19, '#2b2135'); circ(c, wx, 368, 8, '#8a93a6'); }
  if (!v.has('smoke')) for (let i = 0; i < 4; i++)
    cloud(c, 52 - i * 6, 224 - i * 24, 0.42 + i * 0.13, 'rgba(255,250,240,0.92)');
  rr(c, 36, 226, 30, 30, 4, '#2b2135');
  // platform
  c.fillStyle = grad(c, 0, 390, 0, H, [[0, '#9a7a66'], [1, '#6e5244']]); c.fillRect(0, 390, W, 90);
  line(c, 0, 392, W, 392, '#4a3a3a', 5); line(c, 0, 404, W, 404, '#c9b8a6', 3);
  for (let x = 8; x < W; x += 42) rr(c, x, 394, 26, 7, 2, '#5e4638');
  roundTree(c, 612, 420, 0.95, ['#e56b2d', '#ffb347', '#c94f4f', '#f2a56b']);
  roundTree(c, 44, 446, 0.7, ['#ffb347', '#e56b2d', '#ffd166']);
  // bench, suitcases, lamp, people
  rr(c, 430, 416, 116, 10, 4, '#7a4a2c'); rr(c, 430, 398, 116, 9, 4, '#96603a');
  line(c, 442, 426, 442, 448, '#4a2c18', 6); line(c, 534, 426, 534, 448, '#4a2c18', 6);
  if (!v.has('cat')) cat(c, 500, 398, 0.85, '#e58a3c');
  rr(c, 392, 420, 40, 30, 6, v.has('case') ? '#2e8f86' : '#c94f4f');
  line(c, 404, 420, 404, 410, '#4a2c18', 4); line(c, 420, 420, 420, 410, '#4a2c18', 4); line(c, 404, 410, 420, 410, '#4a2c18', 4);
  rr(c, 398, 398, 30, 22, 5, '#ffd166');
  line(c, 578, 448, 578, 352, '#2b2135', 6);
  if (!v.has('lamp')) glow(c, 578, 340, 44, 'rgba(255,205,110,0.6)');
  circ(c, 578, 340, 13, v.has('lamp') ? '#6e6a7a' : '#ffe9a8');
  poly(c, [[560, 332], [596, 332], [578, 314]], '#2b2135');
  person(c, 150, 462, 1, '#5e3a7a', '#f2c49b', '#2c1c44');
  person(c, 212, 466, 0.85, '#c94f4f', '#c98a5e', null, -1);
  if (!v.has('bird')) { ell(c, 300, 150, 13, 8, '#3a4a6e'); circ(c, 312, 144, 6.5, '#3a4a6e'); poly(c, [[318, 144], [328, 147], [318, 150]], '#ffb347'); poly(c, [[292, 146], [278, 132], [300, 140]], '#2c3a58'); }
  const r = rng(41);
  for (let i = 0; i < 42; i++) {
    const lx = r() * W, ly = 120 + r() * 340;
    ell(c, lx, ly, 6, 3.4, ['#e56b2d', '#ffb347', '#c94f4f'][i % 3], r() * 3);
  }
  vignette(c);
}

function bakery(c, v, t) {
  sky(c, [[0, '#f7e3c2'], [0.6, '#f2cf9e'], [1, '#d9a878']]);
  for (let x = 0; x < W; x += 64) line(c, x, 0, x, 356, 'rgba(170,110,60,0.16)', 3);
  c.fillStyle = grad(c, 0, 356, 0, H, [[0, '#a06844'], [1, '#7a4a2c']]); c.fillRect(0, 356, W, 124);
  for (let x = -40; x < W; x += 84) line(c, x, 480, x + 60, 356, 'rgba(0,0,0,0.2)', 4);
  // arched window with street outside
  rr(c, 428, 44, 168, 218, 80, grad(c, 428, 44, 428, 262, [[0, '#2c2a63'], [1, '#c95d4e']]));
  stars(c, 26, 53, 150); moon(c, 548, 92, 19);
  c.save(); c.beginPath(); c.roundRect(428, 44, 168, 218, 80); c.clip();
  ell(c, 470, 282, 110, 42, '#33204f'); ell(c, 580, 288, 100, 48, '#2a1a44');
  for (let i = 0; i < 6; i++) rr(c, 442 + i * 26, 226 - (i % 3) * 12, 15, 20, 2, '#ffd98a');
  c.restore();
  c.beginPath(); c.roundRect(428, 44, 168, 218, 80); c.strokeStyle = '#7a4a2c'; c.lineWidth = 10; c.stroke();
  line(c, 512, 48, 512, 258, '#7a4a2c', 6); line(c, 432, 156, 592, 156, '#7a4a2c', 6);
  if (!v.has('cat')) cat(c, 478, 258, 0.95, '#2b2135');
  // shelves of bread
  for (let s = 0; s < 3; s++) {
    const sy = 108 + s * 74;
    rr(c, 36, sy + 34, 348, 11, 4, '#7a4a2c');
    for (let i = 0; i < 6; i++) {
      const bx = 66 + i * 56;
      if (s === 1 && i === 4 && v.has('loaf')) continue;
      ell(c, bx, sy + 20, 24, 15, grad(c, bx, sy + 4, bx, sy + 36, [[0, '#f2b96b'], [1, '#c97e35']]));
      for (let k = -1; k <= 1; k++) line(c, bx + k * 11 - 5, sy + 12, bx + k * 11 + 4, sy + 20, '#a35f24', 3);
    }
  }
  // menu board
  rr(c, 250, 22, 140, 62, 8, '#2e4038'); rr(c, 250, 22, 140, 62, 8, 'rgba(0,0,0,0)');
  c.strokeStyle = '#7a4a2c'; c.lineWidth = 5; c.beginPath(); c.roundRect(250, 22, 140, 62, 8); c.stroke();
  c.fillStyle = '#fff6e3'; c.font = '900 17px Georgia'; c.textAlign = 'center';
  c.fillText(v.has('menu') ? 'PIE DAY' : 'CAKE DAY', 320, 48);
  c.font = '600 13px Georgia'; c.fillText('~ fresh & warm ~', 320, 70);
  // bunting
  for (let i = 0; i < 9; i++) {
    const bx = 30 + i * 72, by = 26 + Math.sin(i / 8 * Math.PI) * 20;
    poly(c, [[bx, by], [bx + 34, by + 4], [bx + 17, by + 34]], ['#c94f4f', '#ffb347', '#2e8f86', '#ff8fab'][i % 4]);
  }
  c.beginPath(); c.moveTo(20, 24); c.quadraticCurveTo(320, 74, 620, 24);
  c.strokeStyle = 'rgba(90,50,20,0.6)'; c.lineWidth = 2.4; c.stroke();
  // counter with cakes
  shadow(c, 320, 458, 280);
  rr(c, 56, 356, 528, 96, 10, grad(c, 56, 356, 56, 452, [[0, '#8a5a3a'], [1, '#5e3a22']]));
  rr(c, 44, 340, 552, 24, 9, '#f7e3c2');
  const cake = (x, tiers, col, cherry) => {
    line(c, x, 340, x, 322, '#8a93a6', 5); ell(c, x, 342, 52, 8, '#e8eef5');
    for (let i = 0; i < tiers; i++) {
      const w = 84 - i * 20, y = 322 - (i + 1) * 26;
      rr(c, x - w / 2, y, w, 26, 7, i % 2 ? '#fff1d6' : col);
      for (let d = 0; d < 5; d++) ell(c, x - w / 2 + 10 + d * (w - 20) / 4, y + 3, 6, 8, '#fff6e3');
    }
    if (cherry) { circ(c, x, 322 - tiers * 26 - 6, 8, '#d92b4f'); line(c, x, 322 - tiers * 26 - 12, x + 6, 322 - tiers * 26 - 22, '#4a7a3a', 2.6); }
  };
  cake(140, v.has('tiers') ? 2 : 3, '#ff8fab', true);
  cake(320, 2, '#7a4a2c', !v.has('cherry'));
  cake(492, 3, '#7ee0c8', true);
  // teapot + cups
  ell(c, 232, 322, 24, 18, v.has('teapot') ? '#b388ff' : '#c94f4f');
  poly(c, [[254, 316], [272, 306], [256, 328]], v.has('teapot') ? '#b388ff' : '#c94f4f');
  c.beginPath(); c.arc(210, 320, 11, Math.PI * 0.5, Math.PI * 1.6); c.strokeStyle = '#7a2c3a'; c.lineWidth = 5; c.stroke();
  circ(c, 232, 302, 6, '#ffd166');
  for (const cx of [404, 440]) { rr(c, cx, 322, 24, 17, 5, '#fff6e3'); ell(c, cx + 12, 324, 10, 3.6, '#7a4a2c'); }
  // hanging plant + lamp
  line(c, 96, 0, 96, 52, '#5e4638', 3);
  poly(c, [[76, 52], [116, 52], [106, 84], [86, 84]], '#c96a4a');
  for (let i = 0; i < 7; i++) {
    const a = -0.4 + i * 0.32;
    line(c, 96, 54, 96 + Math.sin(a) * 42, 54 - Math.cos(a) * 34 + 18, '#3e8f5a', 4);
    ell(c, 96 + Math.sin(a) * 44, 72 - Math.cos(a) * 34, 9, 5, '#57b57a', a);
  }
  line(c, 320, 92, 320, 128, '#5e4638', 3);
  glow(c, 320, 150, 56, 'rgba(255,205,110,0.5)');
  poly(c, [[292, 150], [348, 150], [332, 124], [308, 124]], '#2e8f86');
  circ(c, 320, 154, 9, '#ffe9a8');
  person(c, 96, 470, 1.25, '#fff1d6', '#c98a5e', '#fff6e3');
  vignette(c);
}

function observatory(c, v, t) {
  sky(c, [[0, '#0d1233'], [0.55, '#23245e'], [0.82, '#4a3566'], [1, '#2c2145']]);
  stars(c, 170, 61, 330);
  moon(c, 92, 78, 30);
  // ringed planet + constellation
  glow(c, 520, 92, 60, 'rgba(255,190,140,0.35)');
  circ(c, 520, 92, 30, grad(c, 490, 62, 550, 122, [[0, '#ffd9a8'], [1, '#e58a5e']]));
  c.beginPath(); c.ellipse(520, 96, 54, 13, -0.32, 0, 7);
  c.strokeStyle = v.has('ring') ? 'rgba(255,217,168,0)' : 'rgba(255,224,178,0.9)'; c.lineWidth = 6; c.stroke();
  const con = [[238, 70], [282, 104], [330, 88], [368, 128], [414, 112]];
  for (let i = 0; i < con.length - 1; i++) line(c, con[i][0], con[i][1], con[i + 1][0], con[i + 1][1], 'rgba(190,220,255,0.5)', 1.6);
  con.forEach(([x, y], i) => { if (!(v.has('star') && i === 2)) { glow(c, x, y, 16, 'rgba(190,220,255,0.6)'); circ(c, x, y, 4.4, '#eaf6ff'); } });
  hills(c, 356, 54, '#2a2a55', 29); hills(c, 402, 34, '#1e2045', 37);
  for (let i = 0; i < 9; i++) pine(c, 24 + i * 76, 402 - (i % 3) * 14, 1.05, '#16203c');
  c.fillStyle = grad(c, 0, 404, 0, H, [[0, '#2e3358'], [1, '#1a1c38']]); c.fillRect(0, 404, W, 76);
  // tent
  shadow(c, 150, 452, 104);
  poly(c, [[52, 450], [150, 330], [248, 450]], grad(c, 52, 330, 248, 450, [[0, '#e58a3c'], [1, '#b35a24']]));
  poly(c, [[150, 330], [248, 450], [196, 450]], 'rgba(0,0,0,0.18)');
  if (v.has('tent')) poly(c, [[150, 368], [186, 450], [114, 450]], '#3a2410');
  else { poly(c, [[150, 368], [186, 450], [150, 450]], '#8a4520'); poly(c, [[150, 368], [114, 450], [150, 450]], '#a35428'); }
  glow(c, 150, 420, 40, 'rgba(255,190,100,0.4)');
  line(c, 150, 330, 150, 306, '#8a93a6', 3);
  poly(c, [[150, 306], [182, 314], [150, 324]], v.has('flag') ? '#2ee6c8' : '#ff6b81');
  // telescope on tripod
  shadow(c, 430, 456, 70);
  line(c, 430, 392, 392, 454, '#3a3f52', 7); line(c, 430, 392, 468, 454, '#3a3f52', 7); line(c, 430, 392, 430, 456, '#2c3045', 7);
  c.save(); c.translate(430, 384); c.rotate(v.has('scope') ? -0.18 : -0.62);
  rr(c, -16, -96, 34, 108, 14, grad(c, -16, -96, 18, 12, [[0, '#7ee0c8'], [1, '#2e8f86']]));
  rr(c, -19, -104, 40, 18, 7, '#ffd166'); rr(c, -8, 8, 18, 22, 6, '#2b2135');
  circ(c, 1, -95, 11, '#bfefff'); c.restore();
  person(c, 492, 458, 0.95, '#5e3a7a', '#f2c49b', '#ffd98a', -1);
  // campfire + logs + mug + backpack
  shadow(c, 316, 458, 58);
  for (const a of [0.5, 2.2, 4.0]) line(c, 316 + Math.cos(a) * 30, 452 + Math.sin(a) * 7, 316 - Math.cos(a) * 30, 452 - Math.sin(a) * 7, '#6e4526', 10);
  glow(c, 316, 420, 74, 'rgba(255,150,60,0.5)');
  const fl = (x, y, s, col) => poly(c, [[x - 16 * s, y], [x, y - 52 * s], [x + 16 * s, y]], col);
  fl(316, 450, 1, '#e56b2d'); fl(306, 450, 0.72, '#ffb347'); fl(328, 450, 0.62, '#ffd166');
  for (let i = 0; i < 9; i++) circ(c, 296 + (i * 37) % 44, 398 - (i * 23) % 44, 2.2, '#ffcf87');
  rr(c, 238, 428, 44, 34, 9, v.has('pack') ? '#c94f4f' : '#2e6f8e');
  rr(c, 248, 442, 24, 16, 5, 'rgba(0,0,0,0.25)'); line(c, 248, 428, 248, 418, '#2b2135', 4); line(c, 272, 428, 272, 418, '#2b2135', 4);
  if (!v.has('mug')) { rr(c, 366, 440, 20, 16, 4, '#ffd166'); c.beginPath(); c.arc(389, 448, 6, -1.2, 1.2); c.strokeStyle = '#ffd166'; c.lineWidth = 3.4; c.stroke(); }
  // owl on a branch
  line(c, 540, 330, 640, 306, '#241a30', 10);
  if (!v.has('owl')) {
    ell(c, 588, 292, 21, 27, '#7a5a8c'); ell(c, 588, 300, 13, 17, '#e8d9f5');
    circ(c, 580, 282, 7.5, '#fff'); circ(c, 596, 282, 7.5, '#fff');
    circ(c, 580, 282, 3.4, '#1c1420'); circ(c, 596, 282, 3.4, '#1c1420');
    poly(c, [[584, 290], [592, 290], [588, 297]], '#ffb347');
    poly(c, [[570, 272], [576, 258], [582, 270]], '#7a5a8c'); poly(c, [[594, 270], [600, 258], [606, 272]], '#7a5a8c');
  }
  vignette(c);
}

function rooftop(c, v, t) {
  sky(c, [[0, '#5e7a9e'], [0.55, '#93aec4'], [1, '#c9c2ae']]);
  cloud(c, 140, 74, 1.2, 'rgba(240,244,248,0.95)'); cloud(c, 420, 56, 1.05, 'rgba(230,238,245,0.92)');
  cloud(c, 580, 118, 0.8, 'rgba(220,230,240,0.9)');
  for (let i = 0; i < 7; i++) building(c, -30 + i * 104, 196 - (i % 3) * 34, 92, 190, ['#7a8aa6', '#8c7a96', '#6e86a0'][i % 3], '#4a5468', 71 + i * 7);
  c.fillStyle = grad(c, 0, 368, 0, H, [[0, '#8a7a68'], [1, '#5e5044']]); c.fillRect(0, 368, W, 112);
  for (let x = 0; x < W; x += 80) line(c, x, 368, x - 30, 480, 'rgba(0,0,0,0.22)', 4);
  line(c, 0, 368, W, 368, '#4a4038', 6);
  // puddles with reflections
  ell(c, 190, 448, 86, 15, 'rgba(180,215,240,0.75)');
  ell(c, 190, 446, 60, 9, 'rgba(255,255,255,0.5)');
  if (!v.has('puddle')) { ell(c, 492, 460, 64, 12, 'rgba(180,215,240,0.75)'); ell(c, 492, 458, 42, 7, 'rgba(255,255,255,0.5)'); }
  // greenhouse
  rr(c, 420, 236, 196, 142, 8, 'rgba(190,230,220,0.55)');
  poly(c, [[412, 240], [518, 182], [624, 240]], 'rgba(170,220,210,0.65)');
  c.strokeStyle = '#3e6e5e'; c.lineWidth = 6;
  c.beginPath(); c.roundRect(420, 236, 196, 142, 8); c.stroke();
  line(c, 518, 184, 518, 378, '#3e6e5e', 5); line(c, 420, 306, 616, 306, '#3e6e5e', 5);
  line(c, 412, 240, 518, 182, '#3e6e5e', 6); line(c, 624, 240, 518, 182, '#3e6e5e', 6);
  if (v.has('door')) rr(c, 486, 292, 62, 86, 6, 'rgba(60,90,80,0.85)');
  else rr(c, 486, 292, 62, 86, 6, 'rgba(210,240,230,0.5)');
  circ(c, 538, 338, 4, '#ffd166');
  roundTree(c, 462, 372, 0.72, ['#3e8f5a', '#57b57a', '#2e7a4a']);
  roundTree(c, 578, 374, 0.6, ['#57b57a', '#3e8f5a', '#7cc47f']);
  // planter boxes with tomatoes / flowers
  const planter = (x, y, fruit, n) => {
    rr(c, x, y, 150, 40, 6, grad(c, x, y, x, y + 40, [[0, '#a06844'], [1, '#7a4a2c']]));
    for (let i = 0; i < 5; i++) {
      const px = x + 18 + i * 29;
      line(c, px, y + 4, px + (i % 2 ? 7 : -7), y - 44, '#3e7a4a', 4);
      ell(c, px - 9, y - 30, 12, 6.4, '#57b57a', -0.6); ell(c, px + 10, y - 40, 12, 6.4, '#3e8f5a', 0.6);
      ell(c, px, y - 52, 13, 7, '#7cc47f');
    }
    for (let i = 0; i < n; i++) circ(c, x + 22 + i * 27, y - 24 - (i % 2) * 17, 8.4, fruit);
  };
  planter(36, 404, '#e53b3b', v.has('tomatoes') ? 3 : 5);
  planter(212, 418, '#ffb347', 5);
  // person with umbrella
  person(c, 330, 458, 1.05, '#e5a13c', '#f2c49b', null);
  line(c, 330, 402, 330, 348, '#4a3a2c', 4.4);
  c.beginPath(); c.arc(330, 352, 74, Math.PI, 0); c.closePath();
  c.fillStyle = v.has('umbrella') ? '#7a4fa3' : '#d94f6a'; c.fill();
  for (let i = 0; i < 6; i++) {
    const a = Math.PI + i * Math.PI / 5;
    line(c, 330, 352, 330 + Math.cos(a) * 74, 352 + Math.sin(a) * 74, 'rgba(255,255,255,0.45)', 2.4);
  }
  for (let i = 0; i < 6; i++) ell(c, 268 + i * 25, 354, 13, 7, v.has('umbrella') ? '#7a4fa3' : '#d94f6a');
  // watering can, snail, bike wheel, string lights
  if (!v.has('can')) {
    rr(c, 404, 430, 42, 32, 7, '#2e8f86');
    poly(c, [[404, 438], [376, 420], [382, 412], [406, 428]], '#2e8f86');
    ell(c, 378, 414, 10, 6, '#ffd166', -0.7);
    c.beginPath(); c.arc(425, 428, 15, Math.PI, 0); c.strokeStyle = '#256f68'; c.lineWidth = 5; c.stroke();
  }
  if (!v.has('snail')) {
    ell(c, 118, 466, 26, 9, '#c9b896'); circ(c, 142, 458, 8, '#c9b896');
    circ(c, 104, 452, 17, '#e58a5e'); circ(c, 104, 452, 10, '#c96a3c'); circ(c, 104, 452, 4.6, '#a34f28');
    line(c, 146, 452, 152, 438, '#c9b896', 3); circ(c, 153, 437, 3.4, '#2b2135');
  }
  c.beginPath(); c.arc(598, 428, 34, 0, 7); c.strokeStyle = '#2b3a4a'; c.lineWidth = 6; c.stroke();
  for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; line(c, 598, 428, 598 + Math.cos(a) * 32, 428 + Math.sin(a) * 32, '#8a93a6', 2.4); }
  circ(c, 598, 428, 6, '#ffd166');
  stringLights(c, 16, 196, 404, 178, 46, 8, ['#ffd98a', '#ffb347', '#ff8fab'], t);
  // rain
  const r = rng(83); c.strokeStyle = 'rgba(230,242,255,0.55)'; c.lineWidth = 1.8; c.lineCap = 'round';
  for (let i = 0; i < 90; i++) { const x = r() * W, y = r() * H; line(c, x, y, x - 5, y + 15, 'rgba(230,242,255,0.5)', 1.8); }
  vignette(c);
}

export const SCENES = [
  { id: 'market', name: 'Lantern Night Market', paint: nightMarket, time: 150, diffs: [
    { id: 'moon', x: 545, y: 62, r: 40, label: 'The moon turned into a crescent' },
    { id: 'sign', x: 134, y: 232, r: 52, label: 'The noodle sign changed its dish' },
    { id: 'lamp', x: 272, y: 266, r: 34, label: 'A red lantern glows teal' },
    { id: 'window', x: 570, y: 187, r: 30, label: 'A lit window went dark' },
    { id: 'jar', x: 556, y: 292, r: 30, label: 'A spice jar vanished' },
    { id: 'hat', x: 262, y: 392, r: 36, label: 'A market-goer lost their hat' },
    { id: 'cat', x: 472, y: 430, r: 40, label: 'The black cat slipped away' },
    { id: 'pumpkin', x: 86, y: 440, r: 42, label: 'One pumpkin is missing' },
  ] },
  { id: 'reef', name: 'Coral Reef Cove', paint: reef, time: 140, diffs: [
    { id: 'hat', x: 406, y: 118, r: 38, label: 'The turtle lost its party hat' },
    { id: 'fish', x: 128, y: 128, r: 44, label: 'The orange fish turned purple' },
    { id: 'stripes', x: 196, y: 190, r: 38, label: 'A fish grew an extra stripe' },
    { id: 'arms', x: 197, y: 420, r: 46, label: 'The octopus tucked an arm away' },
    { id: 'chest', x: 338, y: 412, r: 50, label: 'The treasure chest popped open' },
    { id: 'star', x: 470, y: 446, r: 36, label: 'The starfish wandered off' },
    { id: 'bubbles', x: 320, y: 220, r: 90, label: 'Half the bubbles popped' },
  ] },
  { id: 'station', name: 'Autumn Maple Station', paint: station, time: 150, diffs: [
    { id: 'sign', x: 496, y: 137, r: 44, label: 'The station sign changed streets' },
    { id: 'clock', x: 496, y: 196, r: 36, label: 'The station clock jumped hours' },
    { id: 'passenger', x: 275, y: 312, r: 34, label: 'A passenger left the train' },
    { id: 'smoke', x: 52, y: 196, r: 52, label: 'The steam puffs vanished' },
    { id: 'bird', x: 300, y: 146, r: 38, label: 'The bird flew away' },
    { id: 'cat', x: 500, y: 386, r: 38, label: 'The bench cat is gone' },
    { id: 'case', x: 412, y: 434, r: 36, label: 'A suitcase changed colour' },
    { id: 'lamp', x: 578, y: 340, r: 36, label: 'The platform lamp went out' },
  ] },
  { id: 'bakery', name: 'The Cosy Bakery', paint: bakery, time: 140, diffs: [
    { id: 'menu', x: 320, y: 52, r: 58, label: 'Cake day became pie day' },
    { id: 'loaf', x: 290, y: 202, r: 38, label: 'A loaf left the shelf' },
    { id: 'cat', x: 478, y: 244, r: 42, label: 'The window cat moved on' },
    { id: 'tiers', x: 140, y: 282, r: 52, label: 'The pink cake lost a tier' },
    { id: 'cherry', x: 320, y: 264, r: 38, label: 'A cherry was eaten' },
    { id: 'teapot', x: 232, y: 318, r: 42, label: 'The teapot turned purple' },
  ] },
  { id: 'camp', name: 'Observatory Camp', paint: observatory, time: 160, diffs: [
    { id: 'ring', x: 520, y: 96, r: 58, label: 'The planet lost its ring' },
    { id: 'star', x: 330, y: 88, r: 34, label: 'A constellation star went out' },
    { id: 'flag', x: 166, y: 314, r: 34, label: 'The tent flag changed colour' },
    { id: 'tent', x: 150, y: 410, r: 52, label: 'The tent door opened' },
    { id: 'scope', x: 430, y: 348, r: 56, label: 'The telescope swung lower' },
    { id: 'pack', x: 260, y: 444, r: 38, label: 'The backpack turned red' },
    { id: 'mug', x: 378, y: 448, r: 30, label: 'The cocoa mug vanished' },
    { id: 'owl', x: 588, y: 290, r: 42, label: 'The owl flew off its branch' },
  ] },
  { id: 'roof', name: 'Rainy Rooftop Garden', paint: rooftop, time: 160, diffs: [
    { id: 'umbrella', x: 330, y: 322, r: 74, label: 'The umbrella changed colour' },
    { id: 'tomatoes', x: 96, y: 382, r: 62, label: 'Two tomatoes were picked' },
    { id: 'door', x: 517, y: 334, r: 52, label: 'The greenhouse door closed' },
    { id: 'can', x: 404, y: 430, r: 46, label: 'The watering can is gone' },
    { id: 'puddle', x: 492, y: 458, r: 58, label: 'A puddle dried up' },
    { id: 'snail', x: 118, y: 456, r: 44, label: 'The snail inched away' },
  ] },
];
