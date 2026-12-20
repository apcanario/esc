# esc: specification for v1

Settled with Pedro on 20 Dec 2026. Sources of the research: `docs/scales.md`, `docs/archive/2026-12-20-plan-breath-visual/index.html`.

## 1. Purpose
Instant anxiety relief (Pedro, 20 Dec 2026): "it's not just the handpan. It's the handpan, playing over the backing track for stimming/fidgeting/occupying the brain, doing breath work to calm anxiety, use visualizers to relax the eyes by focusing the sight in something soothing as well as the sound."

Four channels: ears (melody and ambient), hands (the pad), breath (the guide), eyes (the scene).

Design rule: in a bad moment the user cannot choose. One tap starts the relief. All choices are optional.

## 2. What exists (version 0.4)
- Handpan voice by modal synthesis, tuned to one measured real note. Six scales, one for each melody mood: Calm D Kurd, Relax D Celtic, Happy D SaBye, Energy D Hijaz, Mystic D Akebono, Sleep F Low Pygmy.
- Generative melody: one motif for each breath cycle; it repeats, mutates, and a phrase clock replaces it. One rate slider and a "next" button.
- Six ambient layers in any mix: rain, leaves, birds, river, waves (recordings), brown (synthesised).
- Pad: tap circle and slide bands. Listen = melody plays and the pad plays on top. Play = melody stops.
- Long listening with the screen on. No background audio service.

## 3. The breath clock (`engine/breath.js`, pure)
A pattern is a list of phases. A phase has a kind (`in`, `hold`, `out`), a length in seconds and a word.

| Id | Name | Phases (seconds) | Words | Cycle |
|---|---|---|---|---|
| `settle` | Settle | in 4, out 6 | in / out | 10 s |
| `sigh` | Sigh | in 2.5, in 1, out 6.5 | in / a little more / long out | 10 s |
| `small` | Small | in 3, out 5 | small in / slow out | 8 s |
| `box` | Box | in 4, hold 4, out 4, hold 4 | in / hold / out / hold | 16 s |
| `478` | 4-7-8 | in 4, hold 7, out 8 | in / hold / out | 19 s |

- `settle` is the default and is what the music already uses.
- `small` is the panic preset: small breaths through the nose, no holds. Do not tell the user to take a deep breath.
- `box` and `478` carry the label "optional".
- The module answers, for a pattern and a time: the phase index, the progress in the phase (0 to 1), the kind, the word, and a "size" from 0 to 1 (rises in `in`, stays in a hold, falls in `out`).
- The melody phrase is one cycle. Steps in a cycle = the mood's steps × cycle ÷ 10, rounded to an even number. Loudness follows "size". In a hold phase only a ding at its start may sound.
- The ambient swell follows "size".

## 4. Breathe (third state of the bottom switch: Listen · Play · Breathe)
- The tone fields leave the stage. One ring grows and shrinks with "size". The word of the phase and a count of its seconds sit in the centre.
- Controls: pattern (five chips), length (1, 3, 5, 10 minutes, open), sound on or off (off = melody and ambient fade out, the guide stays).
- A short vibration (`navigator.vibrate(15)`) at each phase change, if the setting is on.
- At the end of the length: the guide stops, the state returns to Listen, the sound continues.
- The mood row and the ambient row stay usable.

## 5. Settings (one sheet, opened from the "esc" wordmark)
- Start routine: what the play button starts. Sound · sound + Breathe · sound + Breathe + See.
- Breath: default pattern, default length, vibration, words.
- Colour: follow mood, or one palette.
- Visuals: scene follows mood or one fixed scene; motion low or normal; auto-hide the controls after 5 s in See.
- End: stop after N minutes (off, 10, 20, 30, 60) with a 20 s fade.
- One line of text: "esc guides a pace. It is not a medical device."
- Saved in `localStorage` under one key, read and written inside try/catch (`engine/store.js`). No account. No data leaves the phone.

## 6. Colour (`engine/theme.js`)
A palette is three gradient colours. "Follow mood" uses the mood's own three (built). Palettes: Lagoon, Deep sea, Forest, Dusk, Sand, Night. Night is near black; Sleep uses it by default. The scenes read the same three colours.

## 7. Visuals (`engine/visual.js`, `engine/scenes/`)
- One canvas behind the glass, always drawing while the sound plays. The eye button (top right) is "See": the controls fade out; a tap brings them back.
- A scene is one function of: time, "size", the three colours, the recent notes (index, start time, velocity; at most 24), and the motion setting. No memory beyond that list.
- 30 frames a second at most. Canvas at half the screen resolution. No blur, no shadow blur, no video. `prefers-reduced-motion` and the low setting halve the speeds.
- Nothing flickers or strobes. All motion is slow.

| Mood | Scene | What it draws |
|---|---|---|
| Calm | Tide | Layered wave lines that rise with "size" |
| Relax | Ripples | Still water; each note is a ring that spreads |
| Happy | Light | A soft sun that swells; slow colour bands |
| Energy | Dunes | Particles that follow a wind field |
| Mystic | Ink | One hand-drawn line that draws itself |
| Sleep | Drift | Dark colour fields that move very slowly and dim |

## 8. Not in v1
Video clips. WebGL. 432 Hz or binaural beats. Sampled handpan. Background playback. Tracking of sessions. A custom colour picker.

## 9. Files
```
engine/breath.js   the clock (pure, tested)
engine/gen.js      melody (pure, tested)
engine/pan.js      handpan voice, scales, bus
engine/ambient.js  ambient layers
engine/moods.js    melody moods, scene name
engine/visual.js   canvas loop
engine/scenes/     one file for each scene
engine/theme.js    palettes
engine/store.js    settings
engine/main.js     wiring only
```
