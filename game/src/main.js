// main.js — boot, plus deterministic ?shot=<name> staging so the
// screenshots are real renders of this code in known states:
// cover (market, 3 found), reef (hint ring), camp, menu.
import { initGame, startScene, showMenu, state, draw, updateHud, toast } from './game.js';

initGame();
const shot = new URLSearchParams(location.search).get('shot');
function stage(sceneIdx, foundIds, opts = {}) {
  startScene(sceneIdx);
  state.frozen = true;
  state.found = new Set(foundIds);
  state.score = opts.score ?? 1240;
  state.hearts = opts.hearts ?? 3;
  state.hints = opts.hints ?? 2;
  state.timeLeft = opts.time ?? 96;
  state.hintId = opts.hint || null;
  state.particles = [];
  const cols = ['#FFD166', '#7CFC9B', '#FF8FAB', '#7EE0FF'];
  (opts.burstAt || []).forEach(([x, y], b) => {
    for (let i = 0; i < 18; i++) {
      const a = i / 18 * Math.PI * 2;
      state.particles.push({ x: x + Math.cos(a) * (18 + i % 5 * 7),
        y: y + Math.sin(a) * (14 + i % 4 * 6), vx: 0, vy: 0,
        r: 2.4 + i % 3, life: 0.95, col: cols[(i + b) % 4] });
    }
  });
  document.getElementById('toast').classList.remove('show');
  updateHud(); draw(2400);
}
if (shot === 'cover') stage(0, ['moon', 'lamp', 'cat'], { burstAt: [[272, 266]], score: 1380, time: 104 });
else if (shot === 'reef') stage(1, ['hat', 'fish', 'star'], { hint: 'chest', burstAt: [[406, 118]], score: 1120, time: 88 });
else if (shot === 'camp') stage(4, ['ring', 'tent', 'owl'], { burstAt: [[150, 410]], score: 1490, time: 121 });
else if (shot === 'station') stage(2, ['clock', 'cat'], { score: 860, time: 110 });
else if (shot === 'bakery') stage(3, ['menu', 'tiers'], { score: 940, time: 102 });
else if (shot === 'roof') stage(5, ['umbrella', 'snail'], { score: 1010, time: 118 });
else if (shot === 'menu') { state.frozen = true; startScene(0); state.frozen = true; showMenu(); draw(2400); }
else showMenu();
