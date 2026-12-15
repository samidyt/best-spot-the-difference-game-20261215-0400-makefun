// paint.js — shared drawing toolkit for every Twinlight scene.
// All scenes are painted procedurally on an 800x600 canvas; a seeded
// random source keeps texture (stars, bricks, leaves) identical on
// both twins, so the only differences are the ones designed in.

export const W = 800;
export const H = 600;

/** Deterministic random generator (mulberry32) seeded per scene. */
export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Vertical linear gradient fill over a rectangle. */
export function skyGrad(ctx, stops, y0 = 0, y1 = H) {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, y0, W, y1 - y0);
}

export function circ(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}

export function ell(ctx, x, y, rx, ry, color, rot = 0) {
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); ctx.fill();
}

export function rect(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

export function rrect(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill();
}

export function poly(ctx, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath(); ctx.fill();
}

export function stroke(ctx, points, color, width, cap = 'round') {
  ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = cap; ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.stroke();
}

export function ring(ctx, x, y, r, color, width) {
  ctx.strokeStyle = color; ctx.lineWidth = width;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
}

/** Soft radial glow (lamps, sun, moon, string lights). */
export function glow(ctx, x, y, r, color) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}

/** Puffy cloud made of overlapping ellipses. */
export function cloud(ctx, x, y, s, color) {
  ell(ctx, x, y, 46 * s, 20 * s, color);
  ell(ctx, x - 34 * s, y + 6 * s, 32 * s, 15 * s, color);
  ell(ctx, x + 36 * s, y + 6 * s, 34 * s, 16 * s, color);
  ell(ctx, x + 4 * s, y - 13 * s, 30 * s, 17 * s, color);
}

/** Five-pointed star centred on (x, y). */
export function star(ctx, x, y, r, color, rot = -Math.PI / 2) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = rot + (i * Math.PI) / 5;
    pts.push([x + Math.cos(a) * rad, y + Math.sin(a) * rad]);
  }
  poly(ctx, pts, color);
}

/** Scatter of tiny stars in a sky band, identical for a given seed. */
export function starfield(ctx, seed, count, yMax, color = '#ffffff') {
  const rand = rng(seed);
  for (let i = 0; i < count; i++) {
    const x = rand() * W, y = rand() * yMax, r = 0.8 + rand() * 1.9;
    ctx.globalAlpha = 0.35 + rand() * 0.65;
    circ(ctx, x, y, r, color);
  }
  ctx.globalAlpha = 1;
}

/** A little flying bird: two arcs for wings. */
export function bird(ctx, x, y, s, color) {
  ctx.strokeStyle = color; ctx.lineWidth = 2.6 * s; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x - 9 * s, y, 9 * s, Math.PI * 1.08, Math.PI * 1.92);
  ctx.arc(x + 9 * s, y, 9 * s, Math.PI * 1.08, Math.PI * 1.92);
  ctx.stroke();
}

/** Pine tree: layered triangles on a trunk. */
export function pine(ctx, x, y, s, dark = '#1d4a38', light = '#2a6b4e') {
  rect(ctx, x - 4 * s, y - 16 * s, 8 * s, 18 * s, '#5a3d24');
  for (let i = 0; i < 3; i++) {
    const wHalf = (34 - i * 8) * s, top = y - (96 - i * 26) * s, base = y - (34 - i * 24) * s;
    poly(ctx, [[x - wHalf, base], [x + wHalf, base], [x, top]], i % 2 ? light : dark);
  }
}

/** Round leafy tree with a few highlight blobs. */
export function leafyTree(ctx, x, y, s, greens = ['#2e7d46', '#3c9a58', '#57b96e']) {
  stroke(ctx, [[x, y], [x - 4 * s, y - 44 * s]], '#5a3d24', 9 * s);
  stroke(ctx, [[x - 2 * s, y - 34 * s], [x - 26 * s, y - 58 * s]], '#5a3d24', 5 * s);
  stroke(ctx, [[x - 2 * s, y - 38 * s], [x + 24 * s, y - 62 * s]], '#5a3d24', 5 * s);
  circ(ctx, x, y - 78 * s, 40 * s, greens[0]);
  circ(ctx, x - 32 * s, y - 58 * s, 28 * s, greens[1]);
  circ(ctx, x + 32 * s, y - 60 * s, 29 * s, greens[1]);
  circ(ctx, x - 12 * s, y - 92 * s, 24 * s, greens[2]);
  circ(ctx, x + 16 * s, y - 84 * s, 20 * s, greens[2]);
}

/** Street lamp with a warm glowing head. */
export function lampPost(ctx, x, y, s, lit = true, iron = '#26303e') {
  stroke(ctx, [[x, y], [x, y - 96 * s]], iron, 6 * s);
  stroke(ctx, [[x, y - 96 * s], [x + 20 * s, y - 104 * s]], iron, 5 * s);
  if (lit) glow(ctx, x + 24 * s, y - 98 * s, 44 * s, 'rgba(255,196,86,0.55)');
  poly(ctx, [[x + 13 * s, y - 112 * s], [x + 35 * s, y - 112 * s], [x + 30 * s, y - 90 * s], [x + 18 * s, y - 90 * s]],
    lit ? '#ffd98a' : '#5b6675');
  rect(ctx, x + 11 * s, y - 116 * s, 26 * s, 5 * s, iron);
}

/** Lit window with cross frame. */
export function windowLit(ctx, x, y, w, h, lit = true, frame = '#3a2c20') {
  rect(ctx, x - 3, y - 3, w + 6, h + 6, frame);
  rect(ctx, x, y, w, h, lit ? '#ffd98a' : '#33455c');
  if (lit) {
    const g = ctx.createLinearGradient(x, y, x, y + h);
    g.addColorStop(0, 'rgba(255,255,255,0.35)');
    g.addColorStop(1, 'rgba(255,160,60,0.12)');
    ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  }
  rect(ctx, x + w / 2 - 1.5, y, 3, h, frame);
  rect(ctx, x, y + h / 2 - 1.5, w, 3, frame);
}

/** Simple sitting cat silhouette with tail curve and ear triangles. */
export function cat(ctx, x, y, s, color, tailUp = true) {
  ell(ctx, x, y - 16 * s, 17 * s, 20 * s, color);                 // body
  circ(ctx, x + 3 * s, y - 42 * s, 13 * s, color);                 // head
  poly(ctx, [[x - 8 * s, y - 50 * s], [x - 4 * s, y - 64 * s], [x + 2 * s, y - 52 * s]], color);
  poly(ctx, [[x + 6 * s, y - 52 * s], [x + 12 * s, y - 64 * s], [x + 15 * s, y - 49 * s]], color);
  ctx.strokeStyle = color; ctx.lineWidth = 6 * s; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 14 * s, y - 6 * s);
  if (tailUp) ctx.quadraticCurveTo(x - 34 * s, y - 12 * s, x - 30 * s, y - 44 * s);
  else ctx.quadraticCurveTo(x - 36 * s, y + 2 * s, x - 8 * s, y + 3 * s);
  ctx.stroke();
  ell(ctx, x + 8 * s, y - 2 * s, 13 * s, 5 * s, color);            // front paws
}

/** Clock face with hands at hour:minute. */
export function clockFace(ctx, x, y, r, hour, minute, face = '#fdf6e3', rim = '#7c5a1c') {
  circ(ctx, x, y, r, rim);
  circ(ctx, x, y, r * 0.88, face);
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    circ(ctx, x + Math.sin(a) * r * 0.72, y - Math.cos(a) * r * 0.72, r * 0.055, '#4a3a20');
  }
  const ha = ((hour % 12) + minute / 60) * (Math.PI / 6);
  const ma = minute * (Math.PI / 30);
  stroke(ctx, [[x, y], [x + Math.sin(ha) * r * 0.48, y - Math.cos(ha) * r * 0.48]], '#33270f', r * 0.11);
  stroke(ctx, [[x, y], [x + Math.sin(ma) * r * 0.7, y - Math.cos(ma) * r * 0.7]], '#33270f', r * 0.07);
  circ(ctx, x, y, r * 0.09, rim);
}

/** Row of book spines with seeded heights and a palette. */
export function bookRow(ctx, x, y, width, seed, palette, height = 64) {
  const rand = rng(seed);
  let cx = x;
  while (cx < x + width - 10) {
    const bw = 11 + rand() * 13;
    const bh = height * (0.78 + rand() * 0.26);
    const color = palette[Math.floor(rand() * palette.length)];
    rrect(ctx, cx, y - bh, Math.min(bw, x + width - cx), bh, 2, color);
    rect(ctx, cx + 2, y - bh + 7, Math.min(bw, x + width - cx) - 4, 3, 'rgba(255,240,200,0.5)');
    cx += bw + 2.5;
  }
}

/** Flower: stem, leaves and a ring of petals. */
export function flower(ctx, x, y, s, petal, center = '#ffd23e') {
  stroke(ctx, [[x, y], [x, y - 30 * s]], '#2e7d46', 3.4 * s);
  ell(ctx, x - 8 * s, y - 14 * s, 9 * s, 4 * s, '#3c9a58', -0.6);
  ell(ctx, x + 8 * s, y - 20 * s, 9 * s, 4 * s, '#3c9a58', 0.6);
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    circ(ctx, x + Math.cos(a) * 9 * s, y - 38 * s + Math.sin(a) * 9 * s, 7.5 * s, petal);
  }
  circ(ctx, x, y - 38 * s, 6 * s, center);
}

/** Grass tufts scattered along a ground band. */
export function grassTufts(ctx, seed, count, y0, y1, color = '#3c9a58') {
  const rand = rng(seed);
  ctx.strokeStyle = color; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
  for (let i = 0; i < count; i++) {
    const x = rand() * W, y = y0 + rand() * (y1 - y0), s = 7 + rand() * 9;
    ctx.beginPath();
    ctx.moveTo(x, y); ctx.lineTo(x - 4, y - s);
    ctx.moveTo(x + 3, y); ctx.lineTo(x + 3, y - s - 3);
    ctx.moveTo(x + 6, y); ctx.lineTo(x + 10, y - s);
    ctx.stroke();
  }
}

/** String of festoon bulbs sagging between two points. */
export function festoon(ctx, x0, y0, x1, y1, bulbs, litMask = null, sag = 42) {
  const pts = [];
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    pts.push([x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * sag]);
  }
  stroke(ctx, pts, 'rgba(30,24,40,0.85)', 2.4);
  const colors = ['#ffd23e', '#ff7a8a', '#3fd0c9', '#ffb84d', '#b18cff'];
  for (let i = 0; i < bulbs; i++) {
    const t = (i + 0.5) / bulbs;
    const x = x0 + (x1 - x0) * t;
    const y = y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * sag;
    const lit = litMask === null || litMask[i % litMask.length];
    if (lit) glow(ctx, x, y + 9, 20, 'rgba(255,210,110,0.5)');
    circ(ctx, x, y + 9, 6, lit ? colors[i % colors.length] : '#4a4a58');
    rect(ctx, x - 2, y, 4, 5, '#2c2c38');
  }
}

/** Triangular bunting flags along a sagging line. */
export function bunting(ctx, x0, y0, x1, y1, flags, palette, sag = 36) {
  const pts = [];
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    pts.push([x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * sag]);
  }
  stroke(ctx, pts, 'rgba(30,24,40,0.8)', 2.2);
  for (let i = 0; i < flags; i++) {
    const t0 = i / flags, t1 = (i + 0.82) / flags;
    const px = (t) => x0 + (x1 - x0) * t;
    const py = (t) => y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * sag;
    poly(ctx, [[px(t0), py(t0)], [px(t1), py(t1)], [(px(t0) + px(t1)) / 2, py((t0 + t1) / 2) + 26]],
      palette[i % palette.length]);
  }
}
