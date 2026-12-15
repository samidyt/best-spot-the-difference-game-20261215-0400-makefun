// audio.js — tiny WebAudio synth for Twinlight Atlas.
// No audio files: every chime, buzz and fanfare is an oscillator,
// so the game stays a handful of static files with no network loads.

let ctx = null;
let master = null;
let enabled = true;

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.5;
    master.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

export function setSoundEnabled(on) {
  enabled = on;
  if (on) ensureContext();
}

export function soundEnabled() {
  return enabled;
}

/** One soft sine/triangle note with a gentle decay envelope. */
function note(freq, { at = 0, dur = 0.35, type = 'sine', vol = 0.5, slideTo = null } = {}) {
  if (!enabled || !ensureContext()) return;
  const t0 = ctx.currentTime + at;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  gain.gain.setValueAtTime(0, t0);
  gain.gain.linearRampToValueAtTime(vol, t0 + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain).connect(master);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

/** Rising pentatonic chime; climbs with the player's streak. */
export function playFind(streak) {
  const scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51];
  const base = scale[Math.min(streak, scale.length - 1)];
  note(base, { dur: 0.4, vol: 0.55 });
  note(base * 1.5, { at: 0.07, dur: 0.45, vol: 0.4 });
  note(base * 2, { at: 0.14, dur: 0.55, vol: 0.28 });
}

/** Low double buzz for a wrong guess. */
export function playWrong() {
  note(160, { dur: 0.22, type: 'sawtooth', vol: 0.16, slideTo: 110 });
  note(120, { at: 0.1, dur: 0.26, type: 'sawtooth', vol: 0.14, slideTo: 84 });
}

/** Sparkly hint arpeggio. */
export function playHint() {
  [880, 1108.73, 1318.51, 1760].forEach((f, i) =>
    note(f, { at: i * 0.08, dur: 0.4, type: 'triangle', vol: 0.32 }));
}

/** Soft whoosh-blip for the blink compare. */
export function playBlink() {
  note(320, { dur: 0.3, type: 'triangle', vol: 0.3, slideTo: 940 });
  note(940, { at: 0.34, dur: 0.3, type: 'triangle', vol: 0.24, slideTo: 320 });
}

/** Urgent tick for the last ten seconds. */
export function playTick() {
  note(1180, { dur: 0.07, type: 'square', vol: 0.1 });
}

/** Button click. */
export function playClick() {
  note(660, { dur: 0.09, type: 'triangle', vol: 0.22 });
}

/** Level-complete fanfare. */
export function playFanfare() {
  [523.25, 659.25, 783.99, 1046.5].forEach((f, i) =>
    note(f, { at: i * 0.13, dur: 0.6, vol: 0.45 }));
  [659.25, 783.99, 1046.5, 1318.51].forEach((f, i) =>
    note(f, { at: 0.55 + i * 0.11, dur: 0.8, vol: 0.36 }));
  note(1567.98, { at: 1.05, dur: 1.1, vol: 0.3 });
}

/** Time-up descending sigh. */
export function playTimeUp() {
  [392, 329.63, 261.63].forEach((f, i) =>
    note(f, { at: i * 0.22, dur: 0.55, type: 'triangle', vol: 0.4 }));
}
