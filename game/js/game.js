// game.js — Twinlight Atlas engine: state, input, markers, scoring.
// The two panels are pre-rendered twins from scenes.js; this file owns
// everything that moves: rings, particles, the timer, hints, blinks,
// the magnifier lens and the keyboard crosshair.

import { SCENES, renderTwin } from './scenes.js';
import {
  setSoundEnabled, soundEnabled, playFind, playWrong, playHint,
  playBlink, playTick, playClick, playFanfare, playTimeUp,
} from './audio.js';

const $ = (id) => document.getElementById(id);
const els = {
  left: $('canvas-left'), right: $('canvas-right'), lens: $('lens'),
  stage: $('stage'), overlay: $('overlay'), overlayCard: $('overlay-card'),
  sceneKicker: $('scene-kicker'), sceneTitle: $('scene-title'),
  foundCount: $('found-count'), totalCount: $('total-count'),
  leftCount: $('left-count'), dots: $('progress-dots'),
  timerText: $('timer-text'), timerBar: $('timer-bar'),
  scoreText: $('score-text'), streakText: $('streak-text'),
  mistakeText: $('mistake-text'), announcer: $('announcer'),
  btnHint: $('btn-hint'), btnBlink: $('btn-blink'), btnLens: $('btn-lens'),
  btnPause: $('btn-pause'), btnRestart: $('btn-restart'),
  btnSound: $('btn-sound'), btnMenu: $('btn-menu'),
  hintNote: $('hint-note'), blinkNote: $('blink-note'),
  panelLeft: $('panel-left'), panelRight: $('panel-right'),
};

const state = {
  sceneIndex: 0,
  mode: 'menu',           // menu | playing | paused | complete | timeout
  original: null, twin: null,
  found: new Set(),
  score: 0, scoreAtSceneStart: 0, sceneFindPoints: 0,
  streak: 0, bestStreak: 0, mistakes: 0,
  hintsLeft: 3, hintsUsed: 0, blinksLeft: 2,
  timeLeft: 0, timeTotal: 0, lastTickSecond: -1,
  hintId: null, hintUntil: 0,
  blinkStart: 0, blinkUntil: 0,
  reveal: false,
  particles: [], floaters: [], wrongMarks: [], popAt: new Map(),
  crosshair: { x: 400, y: 300, side: 'left', visible: false },
  lensOn: false, mouse: null,
  stars: loadStars(),
};

function loadStars() {
  try { return JSON.parse(localStorage.getItem('twinlight-stars') || '{}'); }
  catch { return {}; }
}
function saveStars() {
  try { localStorage.setItem('twinlight-stars', JSON.stringify(state.stars)); } catch { /* private mode */ }
}

const scene = () => SCENES[state.sceneIndex];
const remaining = () => scene().diffs.filter((d) => !state.found.has(d.id));
const now = () => performance.now();

function announce(text) { els.announcer.textContent = text; }

function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

/* ---------------- scene lifecycle ---------------- */

function startScene(index, keepScore = true) {
  state.sceneIndex = index;
  if (!keepScore) state.score = 0;
  state.scoreAtSceneStart = state.score;
  state.original = renderTwin(scene(), false);
  state.twin = renderTwin(scene(), true);
  state.found = new Set();
  state.sceneFindPoints = 0;
  state.streak = 0; state.bestStreak = 0; state.mistakes = 0;
  state.hintsLeft = 3; state.hintsUsed = 0; state.blinksLeft = 2;
  state.timeTotal = scene().seconds;
  state.timeLeft = scene().seconds;
  state.lastTickSecond = -1;
  state.hintId = null; state.blinkUntil = 0; state.reveal = false;
  state.particles = []; state.floaters = []; state.wrongMarks = [];
  state.popAt = new Map();
  state.mode = 'playing';
  hideOverlay();
  buildDots();
  updateHud();
  announce(`${scene().title}. Find ${scene().diffs.length} differences.`);
}

function buildDots() {
  els.dots.innerHTML = '';
  for (const d of scene().diffs) {
    const dot = document.createElement('i');
    dot.dataset.id = d.id;
    els.dots.appendChild(dot);
  }
}

function completeScene() {
  state.mode = 'complete';
  const timeBonus = Math.round(state.timeLeft) * 10;
  const flawless = state.mistakes === 0 ? 250 : 0;
  const streakBonus = state.bestStreak >= 4 ? state.bestStreak * 25 : 0;
  state.score += timeBonus + flawless + streakBonus;
  const frac = state.timeLeft / state.timeTotal;
  const stars = frac > 0.32 && state.mistakes <= 2 ? 3 : frac > 0.14 ? 2 : 1;
  const prev = state.stars[scene().id] || 0;
  if (stars > prev) { state.stars[scene().id] = stars; saveStars(); }
  playFanfare();
  burstConfetti();
  updateHud();
  const isLast = state.sceneIndex === SCENES.length - 1;
  const totalStars = SCENES.reduce((n, s) => n + (state.stars[s.id] || 0), 0);
  showOverlay(`
    <h2>${isLast ? 'The Atlas is complete!' : 'Scene cleared!'}</h2>
    <div class="stars-big" aria-label="${stars} of 3 stars">${'★'.repeat(stars)}<span class="off">${'★'.repeat(3 - stars)}</span></div>
    <p>${scene().title} — every lie found with ${formatTime(state.timeLeft)} of light to spare.
    ${isLast ? `You hold ${totalStars} of 18 stars across the atlas.` : 'The next twin is already waiting.'}</p>
    <table class="score-table">
      <tr><td>Finds (${scene().diffs.length} differences)</td><td>${state.sceneFindPoints}</td></tr>
      <tr><td>Time bonus</td><td>+${timeBonus}</td></tr>
      ${flawless ? `<tr><td>Flawless — no wrong guesses</td><td>+${flawless}</td></tr>` : ''}
      ${streakBonus ? `<tr><td>Best streak ×${state.bestStreak}</td><td>+${streakBonus}</td></tr>` : ''}
      <tr class="total"><td>Total score</td><td>${state.score}</td></tr>
    </table>
    <div class="found-list">${scene().diffs.map((d) => `<span>✓ ${d.label}</span>`).join('')}</div>
    ${isLast
      ? '<button class="big-btn" data-act="atlas">Back to the atlas</button>'
      : '<button class="big-btn" data-act="next">Next scene →</button>'}
    <button class="ghost-btn" data-act="replay">Replay</button>
    <button class="ghost-btn" data-act="atlas">Atlas</button>
  `);
  announce(`Scene cleared. ${stars} stars. Score ${state.score}.`);
}

function timeOut() {
  state.mode = 'timeout';
  state.timeLeft = 0;
  state.reveal = true;
  playTimeUp();
  updateHud();
  const missed = remaining();
  showOverlay(`
    <h2>The light ran out</h2>
    <p>You found ${state.found.size} of ${scene().diffs.length} differences in ${scene().title}.
    The ${missed.length} still hiding ${missed.length === 1 ? 'was' : 'were'}:</p>
    <div class="found-list">${missed.map((d) => `<span>◐ ${d.label}</span>`).join('')}</div>
    <p>They are ringed in rose behind this card — peek, memorise, and try again.</p>
    <button class="big-btn" data-act="replay">Try again</button>
    <button class="ghost-btn" data-act="peek">Peek at answers</button>
    <button class="ghost-btn" data-act="atlas">Atlas</button>
  `);
  announce(`Time up. You found ${state.found.size} of ${scene().diffs.length}.`);
}

function showAtlas() {
  state.mode = 'menu';
  const totalStars = SCENES.reduce((n, s) => n + (state.stars[s.id] || 0), 0);
  showOverlay(`
    <h2>The Twinlight Atlas</h2>
    <p>Six scenes, each painted twice — and the twin always lies. Ring every difference
    before the light runs out. ${totalStars ? `You hold ${totalStars} of 18 stars.` : 'Clear a scene to earn its stars.'}</p>
    <div class="scene-grid" id="scene-grid"></div>
    <button class="big-btn" data-act="play-first">▶ Start with Harbor Dawn</button>
  `);
  const grid = $('scene-grid');
  SCENES.forEach((s, i) => {
    const card = document.createElement('button');
    card.className = 'scene-card';
    card.type = 'button';
    const stars = state.stars[s.id] || 0;
    card.innerHTML = `<h3>${i + 1}. ${s.title}</h3>
      <p class="meta">${s.mood} · ${s.diffs.length} differences · ${formatTime(s.seconds)}</p>
      <p class="meta">${s.blurb}</p>
      <span class="stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</span>`;
    const thumb = renderTwin(s, false);
    thumb.style.width = '100%';
    card.prepend(thumb);
    card.addEventListener('click', () => { playClick(); startScene(i, false); });
    grid.appendChild(card);
  });
}

function showPause() {
  if (state.mode !== 'playing') return;
  state.mode = 'paused';
  showOverlay(`
    <h2>Paused</h2>
    <p>${scene().title} — ${remaining().length} differences still hiding, ${formatTime(state.timeLeft)} of light left.
    The twins are holding still. Probably.</p>
    <button class="big-btn" data-act="resume">▶ Keep hunting</button>
    <button class="ghost-btn" data-act="replay">Restart scene</button>
    <button class="ghost-btn" data-act="atlas">Atlas</button>
  `);
}

function showOverlay(html) {
  els.overlayCard.innerHTML = html;
  els.overlay.classList.add('show');
  const first = els.overlayCard.querySelector('button');
  if (first) first.focus({ preventScroll: true });
}
function hideOverlay() { els.overlay.classList.remove('show'); }

els.overlayCard.addEventListener('click', (event) => {
  const act = event.target.dataset?.act;
  if (!act) return;
  playClick();
  if (act === 'next') startScene(state.sceneIndex + 1);
  else if (act === 'replay') { state.score = state.scoreAtSceneStart; startScene(state.sceneIndex); }
  else if (act === 'atlas') showAtlas();
  else if (act === 'play-first') startScene(0, false);
  else if (act === 'resume') { state.mode = 'playing'; hideOverlay(); }
  else if (act === 'peek') hideOverlay();
});

/* ---------------- guessing ---------------- */

function guess(side, x, y) {
  if (state.mode !== 'playing') return;
  const diffs = scene().diffs;
  let best = null, bestDist = Infinity;
  for (const d of diffs) {
    const dist = Math.hypot(d.x - x, d.y - y);
    if (dist < Math.max(d.r, 42) && dist < bestDist) { best = d; bestDist = dist; }
  }
  if (best && state.found.has(best.id)) {
    addFloater(x, y - 34, 'already found', '#bff3ef');
    announce(`Already found: ${best.label}.`);
    return;
  }
  if (best) {
    state.found.add(best.id);
    state.popAt.set(best.id, now());
    const points = 100 + state.streak * 30;
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    state.score += points;
    state.sceneFindPoints += points;
    if (state.hintId === best.id) state.hintId = null;
    playFind(state.streak - 1);
    burst(best.x, best.y);
    addFloater(best.x, best.y - best.r - 8, `+${points}`, '#ffd98a');
    const left = remaining().length;
    announce(`Found: ${best.label}. ${left} still hiding.`);
    updateHud();
    if (left === 0) setTimeout(completeScene, 650);
  } else {
    state.mistakes += 1;
    state.streak = 0;
    state.timeLeft = Math.max(0, state.timeLeft - 5);
    state.wrongMarks.push({ side, x, y, at: now() });
    const panel = side === 'left' ? els.panelLeft : els.panelRight;
    panel.classList.remove('shake');
    void panel.offsetWidth;
    panel.classList.add('shake');
    playWrong();
    addFloater(x, y - 30, '−5s', '#ff7a8a');
    announce(`No difference there. Minus five seconds. ${remaining().length} still hiding.`);
    updateHud();
    if (state.timeLeft <= 0) timeOut();
  }
}

function useHint() {
  if (state.mode !== 'playing' || state.hintsLeft <= 0) return;
  const left = remaining();
  if (!left.length) return;
  const target = left[Math.floor(Math.random() * left.length)];
  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  state.timeLeft = Math.max(0, state.timeLeft - 10);
  state.hintId = target.id;
  state.hintUntil = now() + 2600;
  playHint();
  announce('Hint: watch the pulsing ring.');
  updateHud();
  if (state.timeLeft <= 0) timeOut();
}

function useBlink() {
  if (state.mode !== 'playing' || state.blinksLeft <= 0) return;
  state.blinksLeft -= 1;
  state.blinkStart = now();
  state.blinkUntil = now() + 1900;
  playBlink();
  announce('Blink compare: the twin flashes back to the original.');
  updateHud();
}

/* ---------------- effects ---------------- */

function burst(x, y) {
  const colors = ['#ffd23e', '#3fd0c9', '#ff7a8a', '#fff3c4', '#b18cff'];
  for (let i = 0; i < 26; i++) {
    const a = Math.random() * Math.PI * 2;
    const speed = 60 + Math.random() * 190;
    state.particles.push({
      x, y, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed - 70,
      born: now(), life: 620 + Math.random() * 420,
      color: colors[i % colors.length], size: 2.6 + Math.random() * 3.6,
    });
  }
}

function burstConfetti() {
  for (const d of scene().diffs) burst(d.x, d.y);
}

function addFloater(x, y, text, color) {
  state.floaters.push({ x, y, text, color, born: now() });
}

/* ---------------- HUD ---------------- */

function updateHud() {
  const s = scene();
  els.sceneKicker.textContent = `Scene ${state.sceneIndex + 1} of ${SCENES.length} · ${s.mood}`;
  els.sceneTitle.textContent = s.title;
  els.foundCount.textContent = state.found.size;
  els.totalCount.textContent = s.diffs.length;
  els.leftCount.textContent = remaining().length;
  els.scoreText.textContent = state.score;
  els.streakText.textContent = state.streak >= 2 ? `🔥 streak ×${state.streak}` : '';
  els.mistakeText.textContent = state.mistakes
    ? `${state.mistakes} wrong guess${state.mistakes === 1 ? '' : 'es'} · −5s each`
    : 'wrong guesses cost 5 seconds';
  els.hintNote.textContent = `${state.hintsLeft} left · −10s`;
  els.blinkNote.textContent = `${state.blinksLeft} left`;
  els.btnHint.disabled = state.mode !== 'playing' || state.hintsLeft <= 0;
  els.btnBlink.disabled = state.mode !== 'playing' || state.blinksLeft <= 0;
  for (const dot of els.dots.children) {
    dot.classList.toggle('on', state.found.has(dot.dataset.id));
  }
  updateTimerHud();
}

function updateTimerHud() {
  els.timerText.textContent = formatTime(state.timeLeft);
  const frac = state.timeTotal ? Math.max(0, state.timeLeft / state.timeTotal) : 0;
  els.timerBar.style.width = `${frac * 100}%`;
  const danger = state.mode === 'playing' && state.timeLeft <= 15;
  els.timerBar.classList.toggle('danger', danger);
  els.timerText.parentElement.classList.toggle('danger', danger);
}

/* ---------------- rendering ---------------- */

function drawPanel(canvas, image, side) {
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 800, 600);
  if (image) ctx.drawImage(image, 0, 0);
  const t = now();

  // found rings, synced on both twins, with a pop-in
  for (const d of scene().diffs) {
    if (!state.found.has(d.id)) continue;
    const age = Math.min(1, (t - (state.popAt.get(d.id) || 0)) / 340);
    const ease = 1 - Math.pow(1 - age, 3);
    const r = d.r * (1.7 - 0.7 * ease);
    ctx.save();
    ctx.globalAlpha = 0.25 + 0.75 * ease;
    ctx.strokeStyle = '#12303e'; ctx.lineWidth = 9;
    ctx.beginPath(); ctx.arc(d.x, d.y, r, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#3fd0c9'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(d.x, d.y, r, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2;
    ctx.setLineDash([7, 8]);
    ctx.beginPath(); ctx.arc(d.x, d.y, r - 6, t / 900, t / 900 + Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    // check badge
    const bx = d.x + r * 0.72, by = d.y - r * 0.72;
    ctx.fillStyle = '#3fd0c9';
    ctx.beginPath(); ctx.arc(bx, by, 13, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#0b2b2e'; ctx.lineWidth = 3.4; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(bx - 6, by); ctx.lineTo(bx - 1.5, by + 5); ctx.lineTo(bx + 7, by - 5.5);
    ctx.stroke();
    ctx.restore();
  }

  // hint ring pulses around one hiding difference
  if (state.hintId && t < state.hintUntil && state.mode === 'playing') {
    const d = scene().diffs.find((x) => x.id === state.hintId);
    if (d && !state.found.has(d.id)) {
      const pulse = 1 + Math.sin(t / 130) * 0.16;
      ctx.save();
      ctx.strokeStyle = '#ffd23e'; ctx.lineWidth = 5;
      ctx.setLineDash([12, 9]); ctx.lineDashOffset = -t / 28;
      ctx.beginPath(); ctx.arc(d.x, d.y, d.r * 1.25 * pulse, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#ffd23e';
      ctx.font = 'bold 30px Georgia, serif'; ctx.textAlign = 'center';
      ctx.fillText('★', d.x, d.y - d.r * 1.25 * pulse - 12);
      ctx.restore();
    }
  }

  // revealed answers after time-up
  if (state.reveal) {
    for (const d of remaining()) {
      ctx.save();
      ctx.strokeStyle = '#ff7a8a'; ctx.lineWidth = 4.5;
      ctx.setLineDash([10, 8]); ctx.lineDashOffset = -t / 40;
      ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }
  }

  // wrong-guess X marks
  for (const mark of state.wrongMarks) {
    if (mark.side !== side) continue;
    const age = (t - mark.at) / 750;
    if (age >= 1) continue;
    ctx.save();
    ctx.globalAlpha = 1 - age;
    ctx.strokeStyle = '#ff5d73'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    const s = 17 + age * 9;
    ctx.beginPath();
    ctx.moveTo(mark.x - s, mark.y - s); ctx.lineTo(mark.x + s, mark.y + s);
    ctx.moveTo(mark.x + s, mark.y - s); ctx.lineTo(mark.x - s, mark.y + s);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,93,115,0.55)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(mark.x, mark.y, 14 + age * 34, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }

  // particles (drawn on both twins so the celebration syncs)
  for (const p of state.particles) {
    const age = (t - p.born) / p.life;
    if (age >= 1) continue;
    ctx.save();
    ctx.globalAlpha = 1 - age;
    ctx.fillStyle = p.color;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // floating score text
  for (const f of state.floaters) {
    const age = (t - f.born) / 1150;
    if (age >= 1) continue;
    ctx.save();
    ctx.globalAlpha = 1 - age * age;
    ctx.font = '800 30px "Avenir Next", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(18,12,34,0.85)';
    const y = f.y - age * 52;
    ctx.strokeText(f.text, f.x, y);
    ctx.fillStyle = f.color;
    ctx.fillText(f.text, f.x, y);
    ctx.restore();
  }

  // keyboard crosshair
  if (state.crosshair.visible && state.crosshair.side === side && state.mode === 'playing') {
    const { x, y } = state.crosshair;
    ctx.save();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3;
    ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 5;
    ctx.beginPath(); ctx.arc(x, y, 26, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - 38, y); ctx.lineTo(x - 14, y);
    ctx.moveTo(x + 14, y); ctx.lineTo(x + 38, y);
    ctx.moveTo(x, y - 38); ctx.lineTo(x, y - 14);
    ctx.moveTo(x, y + 14); ctx.lineTo(x, y + 38);
    ctx.stroke();
    ctx.fillStyle = '#ffd23e';
    ctx.beginPath(); ctx.arc(x, y, 3.6, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
}

let lastFrame = now();
function frame() {
  const t = now();
  const dt = Math.min(0.1, (t - lastFrame) / 1000);
  lastFrame = t;

  if (state.mode === 'playing') {
    state.timeLeft = Math.max(0, state.timeLeft - dt);
    const whole = Math.ceil(state.timeLeft);
    if (whole <= 10 && whole > 0 && whole !== state.lastTickSecond) {
      state.lastTickSecond = whole;
      playTick();
    }
    updateTimerHud();
    if (state.timeLeft <= 0) timeOut();
  }

  // particle physics
  state.particles = state.particles.filter((p) => t - p.born < p.life);
  for (const p of state.particles) {
    p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 340 * dt;
  }
  state.floaters = state.floaters.filter((f) => t - f.born < 1150);
  state.wrongMarks = state.wrongMarks.filter((m) => t - m.at < 800);

  const blinking = t < state.blinkUntil && state.mode === 'playing';
  const showOriginalOnRight = blinking && Math.floor((t - state.blinkStart) / 300) % 2 === 0;
  drawPanel(els.left, state.original, 'left');
  drawPanel(els.right, showOriginalOnRight ? state.original : state.twin, 'right');
  drawLens();
  requestAnimationFrame(frame);
}

/* ---------------- magnifier lens ---------------- */

function drawLens() {
  if (!state.lensOn || !state.mouse || state.mode !== 'playing') {
    els.lens.style.display = 'none';
    return;
  }
  const { side, x, y, clientX, clientY } = state.mouse;
  const stageRect = els.stage.getBoundingClientRect();
  els.lens.style.display = 'block';
  els.lens.style.left = `${clientX - stageRect.left - 110}px`;
  els.lens.style.top = `${clientY - stageRect.top - 110}px`;
  const ctx = els.lens.getContext('2d');
  const image = side === 'left' ? state.original : state.twin;
  const zoom = 2.3, view = 220 / zoom;
  ctx.clearRect(0, 0, 220, 220);
  if (image) {
    ctx.drawImage(image, x - view / 2, y - view / 2, view, view, 0, 0, 220, 220);
  }
  ctx.strokeStyle = 'rgba(255,210,62,0.9)'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(110, 110, 30, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#ffd23e';
  ctx.beginPath(); ctx.arc(110, 110, 3, 0, Math.PI * 2); ctx.fill();
}

/* ---------------- input ---------------- */

function canvasPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * 800,
    y: ((event.clientY - rect.top) / rect.height) * 600,
  };
}

for (const [canvas, side] of [[els.left, 'left'], [els.right, 'right']]) {
  canvas.addEventListener('pointerdown', (event) => {
    const p = canvasPoint(canvas, event);
    state.crosshair = { ...p, side, visible: false };
    guess(side, p.x, p.y);
  });
  canvas.addEventListener('pointermove', (event) => {
    const p = canvasPoint(canvas, event);
    state.mouse = { side, ...p, clientX: event.clientX, clientY: event.clientY };
  });
  canvas.addEventListener('pointerleave', () => { state.mouse = null; });
  canvas.addEventListener('focus', () => {
    // Crosshair appears when the player actually aims with arrows,
    // not merely because a click focused the panel.
    state.crosshair.side = side;
  });
}

els.btnHint.addEventListener('click', useHint);
els.btnBlink.addEventListener('click', useBlink);
els.btnPause.addEventListener('click', () => {
  if (state.mode === 'playing') showPause();
  else if (state.mode === 'paused') { state.mode = 'playing'; hideOverlay(); }
});
els.btnRestart.addEventListener('click', () => {
  playClick();
  state.score = state.scoreAtSceneStart;
  startScene(state.sceneIndex);
});
els.btnLens.addEventListener('click', () => toggleLens());
els.btnMenu.addEventListener('click', () => { playClick(); showAtlas(); });
els.btnSound.addEventListener('click', () => {
  setSoundEnabled(!soundEnabled());
  els.btnSound.textContent = soundEnabled() ? '♪ Sound on' : '♪ Sound off';
  els.btnSound.setAttribute('aria-pressed', String(soundEnabled()));
  if (soundEnabled()) playClick();
});

function toggleLens() {
  state.lensOn = !state.lensOn;
  els.btnLens.setAttribute('aria-pressed', String(state.lensOn));
  announce(state.lensOn ? 'Magnifier on. Hover a picture to zoom in.' : 'Magnifier off.');
}

document.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key === 'escape') { showAtlas(); return; }
  if (state.mode === 'paused' && (key === 'p' || key === 'enter')) {
    state.mode = 'playing'; hideOverlay(); return;
  }
  if (state.mode !== 'playing') return;
  const step = event.shiftKey ? 6 : 22;
  const ch = state.crosshair;
  if (key.startsWith('arrow')) {
    event.preventDefault();
    ch.visible = true;
    if (key === 'arrowleft') ch.x = Math.max(0, ch.x - step);
    if (key === 'arrowright') ch.x = Math.min(800, ch.x + step);
    if (key === 'arrowup') ch.y = Math.max(0, ch.y - step);
    if (key === 'arrowdown') ch.y = Math.min(600, ch.y + step);
  } else if (key === 'enter' || key === ' ') {
    if (document.activeElement?.tagName === 'BUTTON') return;
    event.preventDefault();
    ch.visible = true;
    guess(ch.side, ch.x, ch.y);
  } else if (key === 'tab') {
    // let focus move naturally; crosshair follows the focused panel
  } else if (key === 'h') useHint();
  else if (key === 'b') useBlink();
  else if (key === 'm') toggleLens();
  else if (key === 'p') showPause();
  else if (key === 'r') { state.score = state.scoreAtSceneStart; startScene(state.sceneIndex); }
  else if (key === 's') els.btnSound.click();
  else if (/^[1-6]$/.test(key)) startScene(Number(key) - 1, false);
});

/* ---------------- boot ---------------- */

// Paint the first twins behind the atlas so the stage is never empty.
state.original = renderTwin(SCENES[0], false);
state.twin = renderTwin(SCENES[0], true);
state.timeTotal = SCENES[0].seconds;
state.timeLeft = SCENES[0].seconds;
buildDots();
updateHud();
showAtlas();
requestAnimationFrame(frame);
