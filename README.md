# Twinlight Atlas — Spot the Difference

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/samidyt/best-spot-the-difference-game-20261215-0400-makefun/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/samidyt/best-spot-the-difference-game-20261215-0400-makefun/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)

Six scenes, each painted twice — and the twin always lies. Ring every
difference before the light runs out.

## The game

Twinlight Atlas is a spot-the-difference game with six hand-painted
(procedurally drawn on canvas) twin scenes of rising difficulty:

1. **Harbor Dawn** — 6 differences, gentle
2. **The Night Bookshop** — 7 differences, cosy
3. **Mountain Observatory** — 8 differences, starlit
4. **Rainy Market Street** — 9 differences, bustling
5. **The Glasshouse** — 10 differences, lush
6. **Festival of the Clocktower** — 12 differences, fiendish

Differences are designed, not random: a sail changes colour, a gull
flies away, a clock tells a different time, a cat changes its coat,
a paper boat sinks. Each one is a named toggle in the scene painter,
with its click target declared beside the art.

## How to play

- Click a difference on **either** picture; it rings on both twins
  with a pop, a chime and a burst of sparks.
- Chain finds for **streak bonuses** (the chime climbs a pentatonic
  scale as your streak grows).
- Wrong guesses cost **5 seconds** and break your streak.
- **Hint** (H) pulses a golden ring around one hiding difference,
  for 10 seconds of light. Three per scene.
- **Blink compare** (B) flashes the twin back to the original three
  times. Twice per scene — spend it when you are truly stuck.
- **Magnifier** (M) zooms 2.3× under your cursor.
- Keyboard: arrow keys aim the crosshair, Enter marks, P pauses,
  R restarts, 1–6 jump between scenes.
- Clear a scene for a time bonus, a flawless bonus and up to
  **3 stars**, kept in the atlas between visits.

The HUD always shows how many differences are **still hiding**, your
progress dots, the draining light bar (it pulses red under 15
seconds, with tick sounds under 10), score and streak.

## Run it

Static files, no build step, no network:

```sh
cd game && python3 -m http.server 8080
# open http://localhost:8080
```

## Layout

- `game/index.html` — page shell and HUD
- `game/styles.css` — gallery-at-dusk styling
- `game/js/scenes.js` — the six scene painters and their differences
- `game/js/paint.js` — shared drawing toolkit (seeded texture so
  both twins match except where designed)
- `game/js/game.js` — engine: markers, timer, hints, scoring, input
- `game/js/audio.js` — WebAudio synth; no audio files
- `main.ts` — copies `game/` and `screenshots/` out and writes the
  dossier with the kit library in `vendor/makefun-game.ts`

## License

MIT — see [LICENSE](LICENSE).
