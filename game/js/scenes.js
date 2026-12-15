// scenes.js — the six twin scenes of the Twinlight Atlas.
// Each painter draws the same picture twice: once plain (the Original)
// and once with every difference switched on (the Twin). A difference
// is a named toggle `v('id')`; its click target lives beside the art so
// coordinates can never drift away from what is painted.

import {
  W, H, rng, skyGrad, circ, ell, rect, rrect, poly, stroke, ring, glow,
  cloud, star, starfield, bird, pine, leafyTree, lampPost, windowLit,
  cat, clockFace, bookRow, flower, grassTufts, festoon, bunting,
} from './paint.js';

/* ================================================================
   Scene 1 — Harbor Dawn (gentle, 6 differences)
   ================================================================ */
function paintHarborDawn(ctx, v) {
  skyGrad(ctx, [[0, '#7fb2e0'], [0.45, '#f6c98b'], [0.72, '#ffb37a']], 0, 350);
  // sun + its possible cloud hat
  glow(ctx, 648, 104, 120, 'rgba(255,214,130,0.75)');
  circ(ctx, 648, 104, 40, '#fff3c4');
  circ(ctx, 648, 104, 33, '#ffe08a');
  if (v('sun-cloud')) cloud(ctx, 648, 92, 1.05, '#fdf3e3');
  cloud(ctx, 170, 84, 0.9, 'rgba(255,244,226,0.92)');
  cloud(ctx, 420, 58, 0.65, 'rgba(255,244,226,0.85)');
  cloud(ctx, 740, 196, 0.7, 'rgba(255,238,214,0.8)');
  // gulls — the middle one vanishes in the twin
  bird(ctx, 392, 118, 1.1, '#33506e');
  if (!v('gull')) bird(ctx, 478, 138, 1.25, '#33506e');
  bird(ctx, 556, 104, 0.95, '#33506e');
  bird(ctx, 300, 160, 0.8, '#46688c');
  // far headland
  poly(ctx, [[0, 350], [150, 268], [320, 322], [470, 282], [640, 330], [800, 296], [800, 356], [0, 356]], '#6d7fa8');
  poly(ctx, [[0, 356], [220, 306], [430, 344], [800, 322], [800, 362], [0, 362]], '#54678f');
  // sea
  skyGrad(ctx, [[0, '#f2a56b'], [0.25, '#5e93b8'], [1, '#2e5f86']], 350, 528);
  const sparkle = rng(41);
  ctx.strokeStyle = 'rgba(255,226,170,0.75)'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  for (let i = 0; i < 46; i++) {
    const x = 560 + sparkle() * 190, y = 362 + sparkle() * 150, len = 12 + sparkle() * 30;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + len, y); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(220,240,255,0.4)';
  for (let i = 0; i < 40; i++) {
    const x = sparkle() * 560, y = 366 + sparkle() * 148, len = 10 + sparkle() * 24;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + len, y); ctx.stroke();
  }
  // lighthouse on its rock (left)
  poly(ctx, [[18, 528], [60, 452], [140, 446], [182, 528]], '#4c4a5e');
  poly(ctx, [[52, 470], [150, 464], [168, 528], [36, 528]], '#5d5a70');
  for (let i = 0; i < 5; i++) {
    const y = 448 - i * 46, wHalf = 30 - i * 3.4;
    poly(ctx, [[96 - wHalf, y], [96 + wHalf, y], [96 + wHalf - 3.4, y - 46], [96 - wHalf + 3.4, y - 46]],
      i % 2 ? '#f4ead8' : '#d94f4f');
  }
  rect(ctx, 70, 196, 52, 26, '#33455c');                       // gallery
  if (!v('lighthouse-lamp')) {
    glow(ctx, 96, 188, 62, 'rgba(255,220,140,0.85)');
    poly(ctx, [[96, 188], [330, 128], [330, 196]], 'rgba(255,230,160,0.30)');
  }
  rrect(ctx, 80, 168, 32, 34, 4, v('lighthouse-lamp') ? '#3c4a5e' : '#ffe9a8');
  poly(ctx, [[72, 170], [120, 170], [96, 138]], '#33455c');   // cap
  circ(ctx, 96, 134, 6, '#d94f4f');
  windowLit(ctx, 88, 330, 16, 22, true, '#7c3a3a');
  // main fishing boat, centre — its sail changes colour
  ell(ctx, 332, 492, 96, 13, 'rgba(20,50,80,0.35)');
  stroke(ctx, [[332, 300], [332, 462]], '#5a3d24', 7);
  poly(ctx, [[340, 312], [340, 448], [428, 448]], v('sail') ? '#1f9e97' : '#d94f4f');
  poly(ctx, [[324, 330], [324, 448], [252, 448]], '#fdf3e0');
  stroke(ctx, [[332, 300], [428, 448]], 'rgba(60,44,30,0.7)', 2.4);
  stroke(ctx, [[332, 300], [252, 448]], 'rgba(60,44,30,0.7)', 2.4);
  poly(ctx, [[332, 300], [368, 310], [332, 322]], '#f2b84b');  // pennant
  poly(ctx, [[238, 452], [432, 452], [398, 492], [272, 492]], '#7a4a2b');
  rect(ctx, 238, 452, 194, 10, '#96603a');
  circ(ctx, 300, 472, 8, '#f4ead8'); circ(ctx, 340, 472, 8, '#f4ead8'); circ(ctx, 380, 472, 8, '#f4ead8');
  // little rowboat + buoy
  poly(ctx, [[486, 486], [576, 486], [556, 508], [504, 508]], '#2e7d6b');
  rect(ctx, 486, 480, 90, 8, '#3c9a7d');
  stroke(ctx, [[530, 480], [530, 442]], '#5a3d24', 5);
  poly(ctx, [[534, 446], [534, 478], [566, 478]], '#ffd98a');
  circ(ctx, 612, 500, 13, '#d94f4f'); rect(ctx, 600, 494, 24, 7, '#f4ead8');
  // harbour cottage on the right shore
  poly(ctx, [[596, 528], [640, 452], [800, 446], [800, 528]], '#5d5a70');
  rect(ctx, 632, 392, 132, 92, '#f7ead2');
  poly(ctx, [[618, 396], [698, 336], [778, 396]], '#b0513f');
  rect(ctx, 726, 348, 20, 40, '#8a8a96');
  ell(ctx, 738, 332, 12, 9, 'rgba(255,255,255,0.75)');
  ell(ctx, 748, 314, 16, 11, 'rgba(255,255,255,0.6)');
  windowLit(ctx, 648, 414, 30, 38, true);
  windowLit(ctx, 706, 414, 30, 38, !v('cottage-window'));
  rrect(ctx, 684, 446, 28, 38, 12, '#2e7d6b');
  circ(ctx, 706, 466, 3.4, '#ffd98a');
  flower(ctx, 640, 492, 0.8, '#ff7a8a'); flower(ctx, 758, 494, 0.8, '#b18cff');
  // pier planks along the bottom, barrels and crates
  rect(ctx, 0, 528, W, 72, '#6e4f30');
  for (let x = 0; x < W; x += 64) rect(ctx, x, 528, 4, 72, '#5a3f24');
  rect(ctx, 0, 528, W, 8, '#86643c');
  const barrel = (x, color) => {
    rrect(ctx, x - 21, 516, 42, 58, 9, color);
    rect(ctx, x - 21, 530, 42, 6, 'rgba(40,26,14,0.55)');
    rect(ctx, x - 21, 552, 42, 6, 'rgba(40,26,14,0.55)');
    ell(ctx, x, 518, 20, 6, 'rgba(255,240,210,0.35)');
  };
  barrel(478, '#96603a');
  barrel(524, v('barrel') ? '#2e8b6e' : '#a86a3c');
  barrel(570, '#96603a');
  rrect(ctx, 196, 526, 52, 48, 4, '#b0814e');
  stroke(ctx, [[196, 526], [248, 574]], '#86643c', 5);
  stroke(ctx, [[248, 526], [196, 574]], '#86643c', 5);
  cat(ctx, 292, 572, 0.85, '#2c2c38');
  lampPost(ctx, 120, 574, 0.92, true);
}

/* ================================================================
   Scene 2 — The Night Bookshop (cosy, 7 differences)
   ================================================================ */
function paintBookshop(ctx, v) {
  skyGrad(ctx, [[0, '#3d2c50'], [1, '#2a1e3e']], 0, 470);
  rect(ctx, 0, 470, W, 130, '#4a3220');
  for (let x = -40; x < W; x += 92) stroke(ctx, [[x, 600], [x + 60, 470]], '#3c2817', 4);
  const spines = ['#b0513f', '#2e7d6b', '#e0a458', '#4a6fa5', '#7d4a8c', '#c9b458', '#8c3a4a', '#3f7d8c'];
  const shelfUnit = (x, seed) => {
    rect(ctx, x, 84, 236, 402, '#5a3d24');
    rect(ctx, x + 8, 92, 220, 386, '#3c2817');
    for (let row = 0; row < 4; row++) {
      const baseY = 188 + row * 96;
      bookRow(ctx, x + 16, baseY, 204, seed + row * 7, spines, 72);
      rect(ctx, x + 8, baseY, 220, 9, '#6e4f30');
    }
  };
  shelfUnit(28, 101);
  shelfUnit(536, 202);
  // one tall book on the left shelves changes its jacket
  rrect(ctx, 238, 216, 26, 68, 3, v('book') ? '#2e6fd8' : '#d93a3a');
  rect(ctx, 242, 228, 18, 4, '#ffe9a8'); rect(ctx, 242, 262, 18, 4, '#ffe9a8');
  star(ctx, 251, 248, 7, '#ffe9a8');
  // arched window in the middle, night street beyond
  const win = () => { ctx.beginPath(); ctx.moveTo(330, 392); ctx.lineTo(330, 208);
    ctx.quadraticCurveTo(330, 128, 400, 128); ctx.quadraticCurveTo(470, 128, 470, 208);
    ctx.lineTo(470, 392); ctx.closePath(); };
  win(); ctx.fillStyle = '#16263f'; ctx.fill();
  ctx.save(); win(); ctx.clip();
  starfield(ctx, 77, 60, 300);
  if (!v('moon')) { glow(ctx, 432, 196, 52, 'rgba(240,240,210,0.6)'); circ(ctx, 432, 196, 21, '#f7f0d0'); circ(ctx, 424, 190, 4, '#ddd2ac'); }
  poly(ctx, [[322, 392], [322, 322], [380, 300], [438, 322], [478, 306], [478, 392]], '#0f1c2e');
  windowLit(ctx, 344, 336, 14, 18, true, '#0a1420');
  windowLit(ctx, 404, 344, 14, 18, true, '#0a1420');
  windowLit(ctx, 446, 330, 12, 16, false, '#0a1420');
  ctx.restore();
  win(); ctx.strokeStyle = '#6e4f30'; ctx.lineWidth = 12; ctx.stroke();
  stroke(ctx, [[400, 132], [400, 392]], '#6e4f30', 7);
  stroke(ctx, [[330, 268], [470, 268]], '#6e4f30', 7);
  // curtains
  poly(ctx, [[318, 140], [352, 140], [344, 400], [318, 400]], '#7d2e44');
  poly(ctx, [[482, 140], [448, 140], [456, 400], [482, 400]], '#7d2e44');
  rect(ctx, 310, 128, 180, 10, '#c9a24d');
  // wall clock above the window — it tells a different time
  if (v('clock')) clockFace(ctx, 400, 70, 40, 7, 35);
  else clockFace(ctx, 400, 70, 40, 4, 5);
  // framed picture, top right of the window
  rect(ctx, 612, 96, 92, 72, '#c9a24d'); rect(ctx, 620, 104, 76, 56, '#bfe0ea');
  if (v('picture')) { poly(ctx, [[620, 160], [652, 116], [678, 144], [696, 124], [696, 160]], '#4a6fa5'); circ(ctx, 640, 120, 8, '#ffd23e'); }
  else { rect(ctx, 620, 140, 76, 20, '#2e6f9e'); poly(ctx, [[648, 140], [648, 114], [672, 140]], '#d94f4f'); poly(ctx, [[644, 140], [644, 120], [628, 140]], '#fdf3e0'); circ(ctx, 634, 116, 7, '#ffd23e'); }
  // rug, armchair and reading lamp (left)
  ell(ctx, 400, 536, 250, 46, '#7d2e44');
  ell(ctx, 400, 536, 214, 36, '#93395a');
  ell(ctx, 400, 536, 150, 24, '#7d2e44');
  rrect(ctx, 84, 408, 128, 96, 26, '#2e6b5e');
  rrect(ctx, 70, 452, 40, 72, 18, '#35806e');
  rrect(ctx, 190, 452, 40, 72, 18, '#35806e');
  rrect(ctx, 104, 470, 94, 34, 14, '#3f9a80');
  rrect(ctx, 122, 424, 58, 48, 12, '#e0a458');
  stroke(ctx, [[150, 520], [150, 338]], '#c9a24d', 6);
  glow(ctx, 150, 322, 66, 'rgba(255,205,110,0.55)');
  poly(ctx, [[112, 340], [188, 340], [168, 290], [132, 290]], v('lamp') ? '#8c4ad8' : '#2e9e6b');
  ell(ctx, 150, 516, 30, 7, '#8a6a20');
  // side table with teapot (right of centre) — the pot vanishes
  ell(ctx, 522, 452, 56, 12, '#6e4f30');
  stroke(ctx, [[522, 458], [522, 522]], '#5a3d24', 8);
  ell(ctx, 522, 526, 34, 7, '#5a3d24');
  rrect(ctx, 488, 424, 34, 26, 3, '#b0513f'); rrect(ctx, 492, 402, 30, 24, 3, '#4a6fa5');
  if (!v('teapot')) {
    ell(ctx, 548, 434, 24, 17, '#d94f6b');
    poly(ctx, [[568, 428], [588, 418], [570, 440]], '#d94f6b');
    ctx.strokeStyle = '#d94f6b'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(526, 432, 13, Math.PI * 0.6, Math.PI * 1.55); ctx.stroke();
    circ(ctx, 548, 416, 6, '#93395a');
    stroke(ctx, [[544, 404], [540, 392]], 'rgba(255,255,255,0.75)', 3.4);
    stroke(ctx, [[556, 404], [554, 390]], 'rgba(255,255,255,0.6)', 3.4);
  }
  // ladder against the right shelves, plant on top
  stroke(ctx, [[676, 486], [706, 120]], '#8a5f36', 8);
  stroke(ctx, [[724, 486], [742, 120]], '#8a5f36', 8);
  for (let i = 0; i < 6; i++) {
    const t = i / 5;
    stroke(ctx, [[680 + 26 * t, 440 - 300 * t], [726 + 14 * t, 440 - 300 * t]], '#a8763f', 6);
  }
  poly(ctx, [[586, 84], [622, 84], [616, 56], [592, 56]], '#b0513f');
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i - 3) * 0.42;
    ell(ctx, 604 + Math.cos(a) * 26, 52 + Math.sin(a) * 24, 17, 7, i % 2 ? '#3c9a58' : '#2e7d46', a);
  }
  // the shop cat on the rug — ginger in one world, grey in the other
  cat(ctx, 612, 540, 1.25, v('cat') ? '#8a93a6' : '#e08a3c');
  circ(ctx, 620, 478, 4, '#2c2c38'); circ(ctx, 632, 478, 4, '#2c2c38');
  stroke(ctx, [[648, 540], [686, 540]], '#d94f6b', 4);
  circ(ctx, 694, 538, 11, '#d94f6b');
  ctx.strokeStyle = '#93395a'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(694, 538, 7, 0.4, 4.4); ctx.stroke();
}

/* ================================================================
   Scene 3 — Mountain Observatory (starlit, 8 differences)
   ================================================================ */
function paintObservatory(ctx, v) {
  skyGrad(ctx, [[0, '#0b1533'], [0.55, '#1c2c5c'], [1, '#33477e']], 0, 430);
  starfield(ctx, 909, 190, 400);
  // milky way band
  const mw = rng(55);
  for (let i = 0; i < 130; i++) {
    const t = mw();
    const x = 60 + t * 620, y = 330 - t * 300 + (mw() - 0.5) * 74;
    ctx.globalAlpha = 0.12 + mw() * 0.4;
    circ(ctx, x, y, 1 + mw() * 2.6, '#dfe9ff');
  }
  ctx.globalAlpha = 1;
  // moon — full, or bitten into a crescent
  glow(ctx, 676, 96, 84, 'rgba(240,242,210,0.55)');
  circ(ctx, 676, 96, 38, '#f7f0d0');
  circ(ctx, 662, 84, 7, '#e2d6ae'); circ(ctx, 690, 110, 5, '#e2d6ae'); circ(ctx, 684, 80, 4, '#e2d6ae');
  if (v('moon')) circ(ctx, 700, 84, 33, '#131f45');
  // comet — tail and all, or just another star
  if (!v('comet')) {
    const g = ctx.createLinearGradient(196, 60, 300, 92);
    g.addColorStop(0, 'rgba(160,220,255,0)');
    g.addColorStop(1, 'rgba(190,235,255,0.85)');
    ctx.fillStyle = g;
    poly(ctx, [[300, 92], [196, 52], [206, 76]], g);
    glow(ctx, 302, 92, 30, 'rgba(190,235,255,0.8)');
  }
  circ(ctx, 302, 92, 6, '#eaf7ff');
  // a little constellation, one star short in the twin
  const con = [[128, 150], [168, 116], [214, 128], [238, 84], [282, 104]];
  const shown = v('constellation') ? con.filter((_, i) => i !== 2) : con;
  stroke(ctx, shown, 'rgba(180,205,255,0.55)', 2);
  for (const [x, y] of con) {
    if (v('constellation') && x === 214) continue;
    star(ctx, x, y, 9, '#fff3c4');
  }
  // snowy peaks and the hill
  poly(ctx, [[0, 430], [120, 300], [250, 392], [380, 286], [520, 396], [660, 318], [800, 404], [800, 440], [0, 440]], '#2c3c66');
  poly(ctx, [[96, 330], [120, 300], [146, 332], [130, 326], [118, 338], [108, 324]], '#e8eefc');
  poly(ctx, [[356, 316], [380, 286], [406, 318], [390, 310], [378, 324], [366, 310]], '#e8eefc');
  poly(ctx, [[0, 600], [0, 452], [240, 408], [520, 414], [800, 462], [800, 600]], '#22345c');
  poly(ctx, [[0, 600], [0, 500], [300, 452], [800, 508], [800, 600]], '#1a2a4c');
  const snow = rng(31);
  for (let i = 0; i < 70; i++) {
    ctx.globalAlpha = 0.25 + snow() * 0.6;
    circ(ctx, snow() * W, 440 + snow() * 150, 1.4 + snow() * 2, '#dfe9ff');
  }
  ctx.globalAlpha = 1;
  // observatory: stone drum, dome, telescope through the slit
  rect(ctx, 318, 330, 188, 118, '#8d93a8');
  for (let y = 344; y < 448; y += 22) rect(ctx, 318, y, 188, 3, 'rgba(40,48,74,0.4)');
  for (let x = 344; x < 506; x += 38) rect(ctx, x, 330, 3, 118, 'rgba(40,48,74,0.3)');
  ctx.fillStyle = '#c7cede';
  ctx.beginPath(); ctx.arc(412, 332, 104, Math.PI, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(90,102,134,0.7)'; ctx.lineWidth = 3;
  for (const dx of [-70, -36, 36, 70]) {
    ctx.beginPath(); ctx.arc(412 + dx, 332, Math.sqrt(104 * 104 - dx * dx), Math.PI, 0); ctx.stroke();
  }
  rect(ctx, 392, 224, 40, 110, '#141f3c');                       // slit
  ctx.save();
  ctx.translate(412, 322); ctx.rotate(-0.62);
  rrect(ctx, -13, -128, 26, 128, 9, v('telescope') ? '#c7cede' : '#c9962e');
  rrect(ctx, -17, -140, 34, 22, 6, v('telescope') ? '#8d93a8' : '#8a6420');
  circ(ctx, 0, -129, 9, '#bfe0ea');
  rrect(ctx, -8, -6, 16, 26, 5, '#5a4a3a');
  ctx.restore();
  rrect(ctx, 392, 388, 40, 60, 16, '#4a3421');
  circ(ctx, 424, 420, 4, '#ffd98a');
  windowLit(ctx, 338, 366, 24, 30, true, '#4c5878');
  windowLit(ctx, 462, 366, 24, 30, true, '#4c5878');
  // astronomer's cabin (right) — one window goes dark
  rect(ctx, 600, 408, 132, 78, '#6e4f30');
  for (let y = 420; y < 486; y += 16) rect(ctx, 600, y, 132, 3, 'rgba(40,26,14,0.5)');
  poly(ctx, [[586, 412], [666, 356], [746, 412]], '#4c5878');
  poly(ctx, [[600, 400], [666, 356], [732, 400], [712, 398], [666, 368], [620, 398]], '#e8eefc');
  rect(ctx, 700, 366, 18, 34, '#7a7f92');
  ell(ctx, 710, 352, 11, 8, 'rgba(255,255,255,0.7)');
  ell(ctx, 720, 334, 15, 10, 'rgba(255,255,255,0.5)');
  windowLit(ctx, 620, 428, 28, 32, !v('cabin-window'), '#3c2817');
  rrect(ctx, 676, 432, 30, 54, 12, '#2e5e6b');
  // pines, with an owl keeping watch on the left one
  pine(ctx, 84, 512, 1.5); pine(ctx, 168, 532, 1.15); pine(ctx, 248, 512, 0.9);
  pine(ctx, 756, 530, 1.3); pine(ctx, 560, 500, 0.95);
  stroke(ctx, [[84, 428], [140, 414]], '#3c2817', 7);
  if (!v('owl')) {
    ell(ctx, 128, 396, 17, 21, '#8a6a4a');
    circ(ctx, 128, 374, 14, '#a07a52');
    poly(ctx, [[116, 364], [118, 350], [126, 362]], '#8a6a4a');
    poly(ctx, [[140, 364], [138, 350], [130, 362]], '#8a6a4a');
    circ(ctx, 122, 374, 6.4, '#fdf3e0'); circ(ctx, 134, 374, 6.4, '#fdf3e0');
    circ(ctx, 122, 374, 3, '#221a10'); circ(ctx, 134, 374, 3, '#221a10');
    poly(ctx, [[124, 381], [132, 381], [128, 387]], '#f2a03c');
    ell(ctx, 128, 400, 10, 13, '#c9ab7d');
  }
  // winding path with lanterns — the middle one is out in the twin
  stroke(ctx, [[412, 452], [400, 512], [452, 556], [430, 600]], 'rgba(220,230,250,0.28)', 30);
  const lantern = (x, y, lit) => {
    stroke(ctx, [[x, y], [x, y - 34]], '#2c2c38', 5);
    if (lit) glow(ctx, x, y - 44, 36, 'rgba(255,205,110,0.65)');
    rrect(ctx, x - 9, y - 56, 18, 22, 4, lit ? '#ffd98a' : '#454e66');
    poly(ctx, [[x - 13, y - 56], [x + 13, y - 56], [x, y - 68]], '#2c2c38');
  };
  lantern(368, 512, true);
  lantern(492, 548, !v('lantern'));
  lantern(388, 584, true);
  // a fox crossing the snow — gone in the twin
  if (!v('fox')) {
    ell(ctx, 262, 532, 34, 16, '#e07a2e');
    circ(ctx, 296, 520, 13, '#e07a2e');
    poly(ctx, [[288, 510], [290, 494], [298, 508]], '#e07a2e');
    poly(ctx, [[300, 508], [306, 494], [310, 510]], '#e07a2e');
    poly(ctx, [[306, 524], [322, 530], [306, 534]], '#fdf3e0');
    circ(ctx, 300, 518, 2.8, '#221a10');
    poly(ctx, [[230, 524], [192, 506], [198, 534], [232, 540]], '#e07a2e');
    poly(ctx, [[192, 506], [206, 512], [198, 534]], '#fdf3e0');
    stroke(ctx, [[244, 544], [242, 562]], '#b35a1e', 6);
    stroke(ctx, [[282, 544], [284, 562]], '#b35a1e', 6);
  }
}

/* ================================================================
   Scene 4 — Rainy Market Street (bustling, 9 differences)
   ================================================================ */
function paintRainyMarket(ctx, v) {
  skyGrad(ctx, [[0, '#5a6b8c'], [0.5, '#8b93a8'], [1, '#c9b8a3']], 0, 420);
  // clock tower at the end of the street
  rect(ctx, 362, 150, 76, 250, '#7a6a72');
  poly(ctx, [[352, 154], [448, 154], [400, 84]], '#3f5a6e');
  circ(ctx, 400, 76, 7, '#f2b84b');
  clockFace(ctx, 400, 196, 27, 5, 50);
  windowLit(ctx, 388, 268, 24, 34, true, '#4a3c44');
  rrect(ctx, 382, 344, 36, 56, 16, '#3c2c34');
  // buildings left and right
  const building = (x, w, color, roof, seed) => {
    rect(ctx, x, 130, w, 300, color);
    poly(ctx, [[x - 8, 134], [x + w + 8, 134], [x + w - 26, 96], [x + 26, 96]], roof);
    const rand = rng(seed);
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < Math.floor(w / 64); col++) {
        windowLit(ctx, x + 22 + col * 64, 158 + row * 78, 34, 46, rand() > 0.3, '#3c3444');
      }
    }
  };
  building(0, 250, '#a86a52', '#5e3c34', 12);
  building(550, 250, '#7d7a9e', '#45405e', 23);
  // a plant on one left windowsill — gone in the twin
  if (!v('window-plant')) {
    poly(ctx, [[104, 204], [136, 204], [130, 182], [110, 182]], '#b0513f');
    for (let i = 0; i < 6; i++) {
      const a = -Math.PI / 2 + (i - 2.5) * 0.5;
      ell(ctx, 120 + Math.cos(a) * 22, 178 + Math.sin(a) * 20, 15, 6, i % 2 ? '#3c9a58' : '#2e7d46', a);
    }
    flower(ctx, 120, 196, 0.55, '#ff7a8a');
  }
  // hanging shop sign (right) — fish one day, bread the next
  stroke(ctx, [[612, 168], [684, 168]], '#2c2c38', 6);
  stroke(ctx, [[648, 168], [648, 186]], '#2c2c38', 4);
  rrect(ctx, 606, 186, 84, 56, 10, '#3c2c34');
  rrect(ctx, 612, 192, 72, 44, 7, '#f7ead2');
  if (v('sign')) {
    ell(ctx, 648, 216, 24, 13, '#d99a4a');
    stroke(ctx, [[634, 206], [642, 216]], '#a86a2e', 4);
    stroke(ctx, [[648, 204], [656, 214]], '#a86a2e', 4);
  } else {
    ell(ctx, 642, 214, 22, 12, '#2e8bb8');
    poly(ctx, [[660, 214], [678, 202], [678, 226]], '#2e8bb8');
    circ(ctx, 632, 210, 3.4, '#12303e');
    stroke(ctx, [[646, 204], [646, 224]], '#1f6a8c', 4);
  }
  // festoon lights across the street — one bulb is out in the twin
  const lit = [true, true, true, true, true, !v('bulb'), true, true, true, true, true];
  festoon(ctx, 40, 128, 760, 108, 11, lit, 46);
  // wet street with reflections
  skyGrad(ctx, [[0, '#5e5a72'], [1, '#3e3a52']], 420, 600);
  const refl = rng(64);
  for (let i = 0; i < 60; i++) {
    ctx.globalAlpha = 0.1 + refl() * 0.3;
    ell(ctx, refl() * W, 436 + refl() * 150, 16 + refl() * 46, 3.4, refl() > 0.5 ? '#ffd98a' : '#bfe0ea');
  }
  ctx.globalAlpha = 1;
  // market stalls
  const stall = (x, awningA, awningB, goods) => {
    rect(ctx, x, 392, 210, 14, '#5a3d24');
    rect(ctx, x + 8, 406, 12, 96, '#4a3220');
    rect(ctx, x + 190, 406, 12, 96, '#4a3220');
    stroke(ctx, [[x + 14, 392], [x + 14, 300]], '#4a3220', 7);
    stroke(ctx, [[x + 196, 392], [x + 196, 300]], '#4a3220', 7);
    for (let i = 0; i < 7; i++) {
      poly(ctx, [[x - 6 + i * 32, 302], [x + 26 + i * 32, 302], [x + 18 + i * 32, 342], [x - 14 + i * 32, 342]],
        i % 2 ? awningB : awningA);
    }
    goods(x);
  };
  stall(36, v('awning') ? '#8c4ad8' : '#1f9e97', '#fdf3e0', (x) => {
    // crates of fruit — oranges become green apples
    for (let c = 0; c < 3; c++) {
      rrect(ctx, x + 14 + c * 66, 438, 58, 40, 4, '#96603a');
      for (let i = 0; i < 6; i++) {
        circ(ctx, x + 28 + c * 66 + (i % 3) * 18, 434 - Math.floor(i / 3) * 15, 10,
          c === 1 && v('fruit') ? '#7dc24a' : ['#f28c28', '#e07a2e', '#f2a03c'][i % 3]);
      }
    }
    for (let i = 0; i < 5; i++) circ(ctx, x + 30 + i * 40, 404, 12, ['#d94f4f', '#7dc24a', '#f2d13c', '#b18cff', '#ff7a8a'][i]);
  });
  stall(554, '#d94f6b', '#fdf3e0', (x) => {
    for (let i = 0; i < 6; i++) {
      rrect(ctx, x + 16 + i * 32, 402, 24, 40, 5, ['#e0a458', '#b0513f', '#2e7d6b', '#4a6fa5', '#c9b458', '#8c3a4a'][i]);
      rect(ctx, x + 20 + i * 32, 414, 16, 12, '#fdf3e0');
    }
    for (let c = 0; c < 3; c++) {
      rrect(ctx, x + 14 + c * 66, 452, 58, 34, 4, '#7a5a36');
      flower(ctx, x + 30 + c * 66, 456, 0.75, ['#ff7a8a', '#ffd23e', '#b18cff'][c]);
      flower(ctx, x + 52 + c * 66, 456, 0.65, ['#ffd23e', '#ff7a8a', '#3fd0c9'][c]);
    }
  });
  // shoppers with umbrellas
  const shopper = (x, y, s, coat, umbrella) => {
    ctx.fillStyle = umbrella;
    ctx.beginPath(); ctx.arc(x, y - 96 * s, 56 * s, Math.PI, 0); ctx.closePath(); ctx.fill();
    for (let i = 0; i < 5; i++) circ(ctx, x - 44 * s + i * 22 * s, y - 96 * s, 11 * s, umbrella);
    stroke(ctx, [[x, y - 96 * s], [x, y - 40 * s]], '#2c2c38', 4 * s);
    circ(ctx, x, y - 72 * s, 13 * s, '#e8b88a');
    poly(ctx, [[x - 17 * s, y], [x + 17 * s, y], [x + 12 * s, y - 62 * s], [x - 12 * s, y - 62 * s]], coat);
    stroke(ctx, [[x - 6 * s, y], [x - 9 * s, y + 26 * s]], '#2c2c38', 7 * s);
    stroke(ctx, [[x + 6 * s, y], [x + 11 * s, y + 26 * s]], '#2c2c38', 7 * s);
    ell(ctx, x, y + 30 * s, 30 * s, 5 * s, 'rgba(190,220,240,0.35)');
  };
  shopper(330, 516, 1.0, '#4a6fa5', '#3f7d8c');
  shopper(560, 492, 1.08, '#7d2e44', v('umbrella') ? '#f2d13c' : '#d93a3a');
  shopper(452, 448, 0.72, '#2e6b5e', '#8c4ad8');
  // bicycle with a flower basket, leaning mid-street
  ring(ctx, 420, 512, 27, '#22222e', 5);
  ring(ctx, 492, 512, 27, '#22222e', 5);
  stroke(ctx, [[420, 512], [452, 470], [492, 512], [446, 512], [420, 512]], '#b03a4a', 5);
  stroke(ctx, [[452, 470], [488, 462]], '#b03a4a', 5);
  stroke(ctx, [[488, 462], [492, 512]], '#8c2e3c', 5);
  stroke(ctx, [[446, 512], [452, 470]], '#b03a4a', 5);
  rrect(ctx, 438, 448, 30, 14, 6, '#2c2c38');
  poly(ctx, [[492, 462], [524, 462], [518, 490], [496, 490]], '#96603a');
  flower(ctx, 502, 466, 0.7, v('basket') ? '#3fd0c9' : '#ff5d8a');
  flower(ctx, 516, 466, 0.6, v('basket') ? '#ffd23e' : '#ffb3c9');
  // puddle with a paper boat, and the stall cat
  ell(ctx, 300, 560, 86, 17, 'rgba(160,200,235,0.5)');
  ell(ctx, 300, 557, 70, 12, 'rgba(200,230,250,0.55)');
  if (!v('paper-boat')) {
    poly(ctx, [[282, 552], [322, 552], [312, 564], [290, 564]], '#fdf3e0');
    poly(ctx, [[302, 552], [302, 530], [318, 552]], '#ffffff');
    poly(ctx, [[300, 552], [300, 536], [288, 552]], '#e8dcc0');
  }
  if (!v('stall-cat')) cat(ctx, 676, 540, 0.95, '#3a3a48');
  lampPost(ctx, 268, 500, 0.95, true);
  // rain
  const rain = rng(808);
  ctx.strokeStyle = 'rgba(210,230,250,0.4)'; ctx.lineWidth = 2; ctx.lineCap = 'round';
  ctx.beginPath();
  for (let i = 0; i < 130; i++) {
    const x = rain() * W, y = rain() * H;
    ctx.moveTo(x, y); ctx.lineTo(x - 5, y + 17);
  }
  ctx.stroke();
}

/* ================================================================
   Scene 5 — The Glasshouse (lush, 10 differences)
   ================================================================ */
function paintGlasshouse(ctx, v) {
  skyGrad(ctx, [[0, '#bfe6d8'], [0.55, '#e6f4da'], [1, '#f7ecc8']], 0, 470);
  // glass dome ribs and panes
  ctx.strokeStyle = 'rgba(90,140,130,0.55)'; ctx.lineWidth = 5;
  for (const r of [150, 240, 330, 420]) {
    ctx.beginPath(); ctx.arc(400, 470, r, Math.PI, 0); ctx.stroke();
  }
  for (let i = 0; i <= 8; i++) {
    const a = Math.PI + (i * Math.PI) / 8;
    stroke(ctx, [[400, 470], [400 + Math.cos(a) * 430, 470 + Math.sin(a) * 430]], 'rgba(90,140,130,0.4)', 4);
  }
  circ(ctx, 400, 52, 26, '#fff3c4');
  glow(ctx, 400, 52, 90, 'rgba(255,240,180,0.8)');
  cloud(ctx, 150, 110, 0.8, 'rgba(255,255,255,0.75)');
  cloud(ctx, 650, 88, 0.65, 'rgba(255,255,255,0.7)');
  // hanging lantern at the dome's heart — dark in the twin
  stroke(ctx, [[400, 52], [400, 104]], '#4a5a52', 4);
  if (!v('lantern')) glow(ctx, 400, 128, 58, 'rgba(255,205,110,0.75)');
  rrect(ctx, 382, 104, 36, 46, 10, v('lantern') ? '#7a8a82' : '#ffd98a');
  rect(ctx, 378, 100, 44, 8, '#4a5a52'); rect(ctx, 378, 148, 44, 8, '#4a5a52');
  // back planting beds
  ell(ctx, 130, 452, 170, 62, '#2e7d46');
  ell(ctx, 670, 452, 170, 62, '#2e7d46');
  ell(ctx, 400, 470, 240, 54, '#3c9a58');
  // giant monstera leaves, left — one loses its pale splash
  const monstera = (x, y, s, rot, splash) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    ell(ctx, 0, 0, 30 * s, 46 * s, '#1f7a44');
    ell(ctx, -6 * s, -10 * s, 20 * s, 34 * s, '#2e9e58');
    if (splash) { ell(ctx, 8 * s, -16 * s, 11 * s, 20 * s, '#cfe8b8'); ell(ctx, -14 * s, 8 * s, 8 * s, 14 * s, '#cfe8b8'); }
    stroke(ctx, [[0, 46 * s], [0, -44 * s]], '#17603a', 3.4 * s);
    ctx.restore();
  };
  monstera(96, 318, 1.25, -0.35, !v('monstera'));
  monstera(168, 356, 0.95, 0.3, true);
  monstera(64, 396, 0.85, -0.7, true);
  monstera(706, 330, 1.1, 0.4, true);
  monstera(640, 372, 0.85, -0.25, true);
  leafyTree(ctx, 238, 452, 0.95);
  leafyTree(ctx, 566, 452, 0.85, ['#2e7d5e', '#3c9a72', '#57b98a']);
  // fountain at the centre, bird on its finial, koi in the basin
  ell(ctx, 400, 478, 128, 30, '#9aa5b5');
  ell(ctx, 400, 470, 116, 25, '#7fc4d8');
  ell(ctx, 400, 468, 96, 19, '#a8dcec');
  if (!v('koi')) {
    ell(ctx, 362, 472, 17, 6.4, '#f28c28', 0.25);
    poly(ctx, [[346, 468], [334, 462], [336, 476]], '#f28c28');
    circ(ctx, 374, 470, 2.4, '#33270f');
    ell(ctx, 442, 462, 13, 5, '#fdf3e0', -0.3);
    circ(ctx, 438, 461, 3.4, '#d94f4f');
  }
  rect(ctx, 388, 356, 24, 104, '#aeb8c6');
  ell(ctx, 400, 362, 56, 15, '#9aa5b5');
  ell(ctx, 400, 357, 47, 11, '#a8dcec');
  rect(ctx, 394, 306, 12, 48, '#aeb8c6');
  circ(ctx, 400, 300, 13, '#c7cede');
  ctx.strokeStyle = 'rgba(200,240,252,0.9)'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
  for (const dx of [-44, -22, 22, 44]) {
    ctx.beginPath();
    ctx.moveTo(400, 296);
    ctx.quadraticCurveTo(400 + dx * 0.7, 318, 400 + dx, 356);
    ctx.stroke();
  }
  for (const dx of [-86, 86]) {
    ctx.beginPath();
    ctx.moveTo(400 + dx * 0.45, 360);
    ctx.quadraticCurveTo(400 + dx * 0.85, 396, 400 + dx, 458);
    ctx.stroke();
  }
  if (!v('fountain-bird')) {
    ell(ctx, 400, 276, 15, 11, '#2e8bb8', -0.3);
    circ(ctx, 413, 266, 8.4, '#3fa8d8');
    poly(ctx, [[420, 264], [432, 268], [420, 272]], '#f2a03c');
    circ(ctx, 415, 264, 2.2, '#12303e');
    poly(ctx, [[387, 280], [366, 292], [390, 288]], '#1f6a8c');
    ell(ctx, 402, 274, 10, 6, '#7fc4e8', -0.4);
  }
  // stone path to the viewer
  poly(ctx, [[352, 492], [448, 492], [520, 600], [280, 600]], '#d8c9a3');
  ell(ctx, 400, 520, 44, 11, '#c9b88e');
  ell(ctx, 392, 556, 58, 14, '#c9b88e');
  ell(ctx, 406, 592, 72, 15, '#c9b88e');
  rect(ctx, 0, 492, W, 108, 'rgba(46,110,64,0.0)');
  skyGrad(ctx, [[0, 'rgba(60,154,88,0)'], [1, 'rgba(38,110,62,0.55)']], 492, 600);
  grassTufts(ctx, 17, 60, 500, 596, '#2e8b52');
  // flower beds — the pink drift turns white
  const drift = (cx, cy, colors, seed) => {
    const rand = rng(seed);
    for (let i = 0; i < 9; i++) {
      flower(ctx, cx - 62 + rand() * 124, cy + rand() * 34, 0.72 + rand() * 0.4,
        colors[Math.floor(rand() * colors.length)]);
    }
  };
  drift(148, 486, v('flowerbed') ? ['#ffffff', '#fdf3e0', '#e8e4f4'] : ['#ff7a8a', '#ff5d8a', '#ffb3c9'], 21);
  drift(652, 486, ['#ffd23e', '#f2a03c', '#ffe98a'], 33);
  drift(268, 452, ['#b18cff', '#8c6ae0', '#d3bfff'], 45);
  // butterflies — the blue one turns orange
  const butterfly = (x, y, s, color) => {
    ell(ctx, x - 13 * s, y - 6 * s, 14 * s, 9 * s, color, -0.55);
    ell(ctx, x + 13 * s, y - 6 * s, 14 * s, 9 * s, color, 0.55);
    ell(ctx, x - 10 * s, y + 8 * s, 10 * s, 7 * s, color, 0.5);
    ell(ctx, x + 10 * s, y + 8 * s, 10 * s, 7 * s, color, -0.5);
    ell(ctx, x, y, 3.6 * s, 13 * s, '#33270f');
    stroke(ctx, [[x, y - 12 * s], [x - 9 * s, y - 24 * s]], '#33270f', 2.2 * s);
    stroke(ctx, [[x, y - 12 * s], [x + 9 * s, y - 24 * s]], '#33270f', 2.2 * s);
  };
  butterfly(214, 190, 1.15, v('butterfly') ? '#f28c28' : '#3f8ce0');
  butterfly(596, 160, 0.9, '#b18cff');
  butterfly(492, 238, 0.75, '#ff7a8a');
  // bench, watering can, labelled pots, mushrooms
  rrect(ctx, 96, 520, 118, 12, 5, '#8a5f36');
  rrect(ctx, 96, 492, 118, 10, 5, '#96683e');
  rect(ctx, 104, 502, 9, 44, '#4a5a52'); rect(ctx, 198, 502, 9, 44, '#4a5a52');
  const canColor = v('watering-can') ? '#2e6fd8' : '#d93a3a';
  rrect(ctx, 522, 516, 44, 36, 8, canColor);
  poly(ctx, [[522, 528], [492, 506], [486, 518], [520, 544]], canColor);
  ell(ctx, 488, 510, 10, 6, '#8d93a8', -0.7);
  ctx.strokeStyle = canColor; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(544, 514, 17, Math.PI, 0); ctx.stroke();
  const pot = (x, y, s, color, label) => {
    poly(ctx, [[x - 26 * s, y - 34 * s], [x + 26 * s, y - 34 * s], [x + 19 * s, y], [x - 19 * s, y]], color);
    rect(ctx, x - 29 * s, y - 42 * s, 58 * s, 10 * s, color);
    for (let i = 0; i < 6; i++) {
      const a = -Math.PI / 2 + (i - 2.5) * 0.48;
      ell(ctx, x + Math.cos(a) * 24 * s, y - 52 * s + Math.sin(a) * 20 * s, 15 * s, 6 * s,
        i % 2 ? '#3c9a58' : '#2e7d46', a);
    }
    if (label) {
      stroke(ctx, [[x + 14 * s, y - 40 * s], [x + 22 * s, y - 74 * s]], '#8a5f36', 3.4 * s);
      rrect(ctx, x + 6 * s, y - 96 * s, 34 * s, 24 * s, 4, '#fdf3e0');
      if (v('sign')) star(ctx, x + 23 * s, y - 84 * s, 8 * s, '#f2a03c');
      else { ell(ctx, x + 23 * s, y - 84 * s, 6 * s, 10 * s, '#2e9e58', 0.5); stroke(ctx, [[x + 19 * s, y - 76 * s], [x + 27 * s, y - 92 * s]], '#17603a', 2); }
    }
  };
  pot(652, 556, 1.05, v('pot') ? '#2e7d8c' : '#b0513f', true);
  pot(726, 566, 0.8, '#96603a', false);
  const mushroom = (x, y, s) => {
    rrect(ctx, x - 6 * s, y - 22 * s, 12 * s, 22 * s, 5, '#fdf3e0');
    ctx.fillStyle = '#d94f4f';
    ctx.beginPath(); ctx.arc(x, y - 20 * s, 19 * s, Math.PI, 0); ctx.closePath(); ctx.fill();
    circ(ctx, x - 8 * s, y - 30 * s, 3.6 * s, '#ffffff');
    circ(ctx, x + 7 * s, y - 36 * s, 3 * s, '#ffffff');
  };
  if (!v('mushroom')) mushroom(262, 562, 1.15);
  mushroom(300, 570, 0.8);
  mushroom(232, 574, 0.62);
}

/* ================================================================
   Scene 6 — Festival of the Clocktower (fiendish, 12 differences)
   ================================================================ */
function paintFestival(ctx, v) {
  skyGrad(ctx, [[0, '#241a4e'], [0.5, '#4a2c6e'], [0.82, '#a84a6e'], [1, '#e07a4a']], 0, 470);
  starfield(ctx, 606, 110, 300);
  circ(ctx, 724, 70, 24, '#f7f0d0');
  circ(ctx, 714, 62, 5, '#e2d6ae');
  // firework, top left — gold starburst or teal ring
  const burst = (x, y, color, ringShape) => {
    glow(ctx, x, y, 66, 'rgba(255,220,150,0.35)');
    for (let i = 0; i < 14; i++) {
      const a = (i * Math.PI) / 7;
      const r0 = ringShape ? 34 : 12, r1 = ringShape ? 44 : 52;
      stroke(ctx, [[x + Math.cos(a) * r0, y + Math.sin(a) * r0],
                   [x + Math.cos(a) * r1, y + Math.sin(a) * r1]], color, 4);
      circ(ctx, x + Math.cos(a) * (r1 + 6), y + Math.sin(a) * (r1 + 6), 3.6, color);
    }
    circ(ctx, x, y, 6, '#fff3c4');
  };
  burst(138, 104, v('firework') ? '#3fd0c9' : '#ffd23e', v('firework'));
  burst(612, 84, '#ff7a8a', false);
  // ferris wheel behind the rooftops (left)
  ring(ctx, 148, 318, 118, 'rgba(240,220,255,0.75)', 5);
  ring(ctx, 148, 318, 88, 'rgba(240,220,255,0.4)', 3);
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4 + 0.39;
    const x = 148 + Math.cos(a) * 118, y = 318 + Math.sin(a) * 118;
    stroke(ctx, [[148, 318], [x, y]], 'rgba(240,220,255,0.5)', 3);
    const cabinColor = i === 6 && v('ferris-cabin') ? '#3fd0c9'
      : ['#ff7a8a', '#ffd23e', '#b18cff', '#3fd0c9'][i % 4];
    rrect(ctx, x - 15, y - 4, 30, 24, 8, cabinColor);
    rect(ctx, x - 15, y - 10, 30, 8, '#33255c');
  }
  circ(ctx, 148, 318, 13, '#ffd98a');
  stroke(ctx, [[148, 318], [92, 470]], '#33255c', 10);
  stroke(ctx, [[148, 318], [204, 470]], '#33255c', 10);
  // rooftops either side of the tower
  const houses = (x0, seed) => {
    const rand = rng(seed);
    let x = x0;
    while (x < x0 + 250) {
      const w = 74 + rand() * 40, top = 330 + rand() * 46;
      rect(ctx, x, top, w, 470 - top, ['#4a3560', '#553c66', '#3e2c54'][Math.floor(rand() * 3)]);
      poly(ctx, [[x - 6, top], [x + w + 6, top], [x + w / 2, top - 40]], '#2c1e44');
      for (let r = 0; r < 2; r++) {
        for (let c = 0; c < 2; c++) {
          windowLit(ctx, x + 14 + c * (w / 2), top + 22 + r * 52, 20, 28, rand() > 0.35, '#241736');
        }
      }
      x += w + 6;
    }
  };
  houses(-16, 71);
  houses(540, 87);
  // annex beside the tower — its window goes dark in the twin
  rect(ctx, 476, 356, 66, 114, '#553c66');
  poly(ctx, [[468, 360], [550, 360], [509, 322]], '#2c1e44');
  windowLit(ctx, 496, 392, 26, 36, !v('window'), '#241736');
  // the clocktower itself
  rect(ctx, 340, 170, 120, 300, '#8a6a72');
  for (let y = 190; y < 470; y += 30) rect(ctx, 340, y, 120, 3, 'rgba(50,32,44,0.4)');
  rect(ctx, 328, 158, 144, 20, '#6e4f5e');
  poly(ctx, [[332, 162], [468, 162], [400, 74]], '#2e4a6e');
  stroke(ctx, [[400, 74], [400, 40]], '#f2b84b', 4);
  poly(ctx, [[400, 40], [400, 66], [436, 53]], v('tower-flag') ? '#3fd0c9' : '#d93a3a');
  if (v('clock')) clockFace(ctx, 400, 228, 44, 9, 20);
  else clockFace(ctx, 400, 228, 44, 11, 55);
  windowLit(ctx, 386, 300, 28, 40, true, '#4a3244');
  rrect(ctx, 378, 402, 44, 68, 20, '#3c2434');
  // star banner under the clock — a star goes missing
  rect(ctx, 344, 348, 112, 30, '#7d2e44');
  const starCount = v('banner-stars') ? 4 : 5;
  for (let i = 0; i < starCount; i++) {
    star(ctx, 362 + i * (76 / Math.max(1, starCount - 1)) * (starCount === 5 ? 1 : 1.24), 363, 9, '#ffd23e');
  }
  // bunting across the square
  const palette = ['#ff7a8a', '#ffd23e', '#3fd0c9', '#b18cff', '#ffb84d'];
  bunting(ctx, 24, 216, 776, 196, 14, palette, 40);
  bunting(ctx, 24, 286, 330, 262, 7, palette, 30);
  bunting(ctx, 470, 262, 776, 286, 7, palette, 30);
  // square ground
  skyGrad(ctx, [[0, '#4a3560'], [1, '#2c1e44']], 470, 600);
  const cobble = rng(99);
  for (let i = 0; i < 70; i++) {
    ctx.globalAlpha = 0.12 + cobble() * 0.2;
    ell(ctx, cobble() * W, 480 + cobble() * 112, 18 + cobble() * 30, 5, '#b18cff');
  }
  ctx.globalAlpha = 1;
  // carousel (right)
  poly(ctx, [[596, 356], [776, 356], [686, 282]], '#d94f6b');
  for (let i = 0; i < 6; i++) {
    poly(ctx, [[596 + i * 30, 356], [626 + i * 30, 356], [686, 282]], i % 2 ? '#fdf3e0' : '#d94f6b');
  }
  circ(ctx, 686, 278, 9, '#ffd23e');
  rect(ctx, 680, 356, 12, 118, '#c9a24d');
  rect(ctx, 600, 466, 172, 14, '#7d2e44');
  const horse = (x, y, color) => {
    ell(ctx, x, y, 30, 15, color);
    poly(ctx, [[x + 22, y - 8], [x + 38, y - 30], [x + 46, y - 24], [x + 32, y + 2]], color);
    poly(ctx, [[x + 30, y - 28], [x + 24, y - 40], [x + 38, y - 34]], color);
    stroke(ctx, [[x - 18, y + 10], [x - 26, y + 30]], color, 7);
    stroke(ctx, [[x + 16, y + 10], [x + 26, y + 28]], color, 7);
    poly(ctx, [[x - 28, y - 6], [x - 46, y + 12], [x - 26, y + 8]], '#8c4ad8');
    rrect(ctx, x - 12, y - 16, 26, 13, 5, '#3fd0c9');
    circ(ctx, x + 40, y - 26, 2.6, '#221a10');
  };
  horse(640, 424, v('carousel-horse') ? '#ff9ec4' : '#fdf3e0');
  horse(726, 434, '#c9ab7d');
  // balloon seller's bunch — the big red one turns green
  const balloons = [[588, 238, '#ffd23e'], [622, 222, '#b18cff'], [612, 262, '#3fd0c9'],
                    [578, 272, '#ff7a8a'], [646, 248, '#ffb84d']];
  for (const [x, y, c] of balloons) {
    stroke(ctx, [[612, 372], [x, y + 26]], 'rgba(240,230,255,0.6)', 2);
    ell(ctx, x, y, 21, 26, c);
    ell(ctx, x - 7, y - 9, 6, 10, 'rgba(255,255,255,0.45)');
  }
  stroke(ctx, [[612, 372], [612, 300]], 'rgba(240,230,255,0.6)', 2);
  ell(ctx, 612, 272, 24, 30, v('balloon') ? '#7dc24a' : '#d93a3a');
  ell(ctx, 604, 262, 7, 11, 'rgba(255,255,255,0.45)');
  circ(ctx, 612, 384, 12, '#e8b88a');
  poly(ctx, [[596, 470], [628, 470], [620, 398], [604, 398]], '#2e6b5e');
  // drummer (left foreground) — his drum changes colour
  circ(ctx, 268, 452, 14, '#c98a5e');
  poly(ctx, [[252, 540], [284, 540], [280, 468], [256, 468]], '#4a6fa5');
  ell(ctx, 268, 512, 34, 15, v('drum') ? '#2e9e6b' : '#d94f4f');
  rect(ctx, 234, 512, 68, 22, v('drum') ? '#257a52' : '#b03a3a');
  ell(ctx, 268, 534, 34, 9, '#8c2e2e');
  stroke(ctx, [[252, 478], [238, 500]], '#c98a5e', 8);
  stroke(ctx, [[284, 478], [300, 496]], '#c98a5e', 8);
  stroke(ctx, [[238, 500], [232, 482]], '#e8dcc0', 4);
  stroke(ctx, [[300, 496], [308, 478]], '#e8dcc0', 4);
  circ(ctx, 232, 480, 5, '#fdf3e0'); circ(ctx, 308, 476, 5, '#fdf3e0');
  poly(ctx, [[248, 440], [288, 440], [280, 420], [256, 420]], v('drummer-hat') ? '#1f9e97' : '#f2b84b');
  // stalls, lamps and the festival cat
  rrect(ctx, 44, 492, 150, 58, 6, '#5e3c34');
  for (let i = 0; i < 5; i++) {
    poly(ctx, [[40 + i * 32, 492], [72 + i * 32, 492], [64 + i * 32, 462], [32 + i * 32, 462]],
      i % 2 ? '#fdf3e0' : '#3fd0c9');
  }
  for (let i = 0; i < 6; i++) circ(ctx, 66 + i * 24, 512, 10, ['#f28c28', '#d94f4f', '#7dc24a'][i % 3]);
  lampPost(ctx, 96, 584, 1.0, !v('lamp'));
  lampPost(ctx, 508, 584, 1.0, true);
  if (!v('festival-cat')) cat(ctx, 436, 566, 0.95, '#e8e4f4');
  festoon(ctx, 210, 470, 596, 452, 9, null, 34);
}

/* ================================================================
   The atlas: scene order, difficulty, time and click targets.
   ================================================================ */
export const SCENES = [
  {
    id: 'harbor-dawn', title: 'Harbor Dawn', mood: 'Gentle', seconds: 120, paint: paintHarborDawn,
    blurb: 'Fishing boats, a lighthouse and one very smug cat.',
    diffs: [
      { id: 'sun-cloud', x: 648, y: 96, r: 52, label: 'the sun wears a cloud hat' },
      { id: 'sail', x: 382, y: 388, r: 52, label: 'the big sail changed colour' },
      { id: 'lighthouse-lamp', x: 96, y: 184, r: 46, label: 'the lighthouse lamp went out' },
      { id: 'gull', x: 478, y: 138, r: 42, label: 'a gull flew away' },
      { id: 'cottage-window', x: 721, y: 433, r: 42, label: 'a cottage window went dark' },
      { id: 'barrel', x: 524, y: 544, r: 42, label: 'the middle barrel turned green' },
    ],
  },
  {
    id: 'night-bookshop', title: 'The Night Bookshop', mood: 'Cosy', seconds: 135, paint: paintBookshop,
    blurb: 'Warm lamps, tall shelves and a cat who owns the rug.',
    diffs: [
      { id: 'clock', x: 400, y: 70, r: 48, label: 'the clock tells a different time' },
      { id: 'moon', x: 432, y: 196, r: 42, label: 'the moon slipped away' },
      { id: 'book', x: 251, y: 250, r: 44, label: 'one book changed its jacket' },
      { id: 'picture', x: 658, y: 132, r: 48, label: 'the picture swapped sea for mountains' },
      { id: 'lamp', x: 150, y: 316, r: 48, label: 'the reading lamp changed colour' },
      { id: 'teapot', x: 556, y: 430, r: 46, label: 'the teapot vanished' },
      { id: 'cat', x: 612, y: 500, r: 52, label: 'the cat changed its coat' },
    ],
  },
  {
    id: 'observatory', title: 'Mountain Observatory', mood: 'Starlit', seconds: 150, paint: paintObservatory,
    blurb: 'A brass telescope, a watchful owl and a fox in the snow.',
    diffs: [
      { id: 'moon', x: 676, y: 96, r: 50, label: 'the moon lost a bite' },
      { id: 'comet', x: 262, y: 78, r: 52, label: 'the comet lost its tail' },
      { id: 'constellation', x: 214, y: 128, r: 48, label: 'a constellation star went missing' },
      { id: 'telescope', x: 462, y: 238, r: 52, label: 'the telescope turned silver' },
      { id: 'owl', x: 128, y: 388, r: 48, label: 'the owl flew off' },
      { id: 'cabin-window', x: 634, y: 444, r: 44, label: 'a cabin window went dark' },
      { id: 'lantern', x: 492, y: 506, r: 44, label: 'a path lantern went out' },
      { id: 'fox', x: 262, y: 530, r: 56, label: 'the fox slipped away' },
    ],
  },
  {
    id: 'rainy-market', title: 'Rainy Market Street', mood: 'Bustling', seconds: 165, paint: paintRainyMarket,
    blurb: 'Wet cobbles, bright umbrellas and a paper boat at sea.',
    diffs: [
      { id: 'window-plant', x: 120, y: 182, r: 46, label: 'the windowsill plant is gone' },
      { id: 'sign', x: 648, y: 214, r: 48, label: 'the shop sign changed its trade' },
      { id: 'bulb', x: 400, y: 172, r: 42, label: 'one festoon bulb went out' },
      { id: 'awning', x: 141, y: 322, r: 54, label: 'the stall awning changed colour' },
      { id: 'umbrella', x: 560, y: 388, r: 56, label: 'an umbrella changed colour' },
      { id: 'fruit', x: 168, y: 428, r: 50, label: 'the oranges became green apples' },
      { id: 'basket', x: 508, y: 448, r: 44, label: 'the bicycle basket flowers changed' },
      { id: 'paper-boat', x: 302, y: 548, r: 48, label: 'the paper boat sank' },
      { id: 'stall-cat', x: 676, y: 508, r: 48, label: 'the stall cat wandered off' },
    ],
  },
  {
    id: 'glasshouse', title: 'The Glasshouse', mood: 'Lush', seconds: 180, paint: paintGlasshouse,
    blurb: 'A fountain, three butterflies and a very proud monstera.',
    diffs: [
      { id: 'lantern', x: 400, y: 127, r: 46, label: 'the hanging lantern went dark' },
      { id: 'butterfly', x: 214, y: 190, r: 46, label: 'the blue butterfly turned orange' },
      { id: 'monstera', x: 96, y: 318, r: 54, label: 'the monstera lost its pale splash' },
      { id: 'fountain-bird', x: 402, y: 272, r: 44, label: 'the fountain bird flew away' },
      { id: 'koi', x: 400, y: 468, r: 52, label: 'the koi hid from view' },
      { id: 'flowerbed', x: 148, y: 492, r: 58, label: 'the pink flower drift turned white' },
      { id: 'watering-can', x: 520, y: 524, r: 50, label: 'the watering can changed colour' },
      { id: 'sign', x: 678, y: 468, r: 38, label: 'the plant label swapped leaf for star' },
      { id: 'pot', x: 652, y: 532, r: 42, label: 'the big pot changed colour' },
      { id: 'mushroom', x: 262, y: 540, r: 46, label: 'the biggest mushroom vanished' },
    ],
  },
  {
    id: 'festival', title: 'Festival of the Clocktower', mood: 'Fiendish', seconds: 210, paint: paintFestival,
    blurb: 'Fireworks, a carousel and twelve quiet little lies.',
    diffs: [
      { id: 'tower-flag', x: 416, y: 53, r: 40, label: 'the tower flag changed colour' },
      { id: 'firework', x: 138, y: 104, r: 58, label: 'the firework changed shape and colour' },
      { id: 'clock', x: 400, y: 228, r: 52, label: 'the tower clock tells a different time' },
      { id: 'drummer-hat', x: 268, y: 430, r: 40, label: "the drummer's hat changed colour" },
      { id: 'balloon', x: 612, y: 272, r: 50, label: 'the big balloon turned green' },
      { id: 'ferris-cabin', x: 193, y: 218, r: 48, label: 'a ferris cabin changed colour' },
      { id: 'banner-stars', x: 400, y: 363, r: 50, label: 'a banner star went missing' },
      { id: 'window', x: 509, y: 410, r: 42, label: 'a window beside the tower went dark' },
      { id: 'carousel-horse', x: 646, y: 418, r: 54, label: 'the carousel horse turned pink' },
      { id: 'drum', x: 268, y: 516, r: 52, label: 'the drum changed colour' },
      { id: 'lamp', x: 120, y: 488, r: 48, label: 'the street lamp went out' },
      { id: 'festival-cat', x: 436, y: 534, r: 48, label: 'the festival cat slipped away' },
    ],
  },
];

/** Paint one twin of a scene onto a fresh 800x600 canvas. */
export function renderTwin(scene, altered) {
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d');
  scene.paint(ctx, () => altered);
  return canvas;
}
