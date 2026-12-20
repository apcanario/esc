# Backlog

Nothing is worked that is not a row here, and no done row stays in the queue. Pedro adds the rows; a chat never proposes any. How a chat works a bundle: `docs/RUN.md`.

## Starter prompt (the same for each bundle; it also resumes a stopped chat)

```
Clone apcanario/esc (shallow), with push access.
RULE: record everything in the repo. Changelog entry in the same commit; every artifact saved dated under docs/archive/; nothing lives only in a chat.
esc, next bundle: read CLAUDE.md and docs/RUN.md, then work the first bundle in the Queue of docs/BACKLOG.md. Main chat Sonnet 5.5, thin; one fresh Opus 5.5 agent for each row, in sequence.
```

## For Pedro

- Listen to version 0.4 on the phone. Report what sounds wrong (voice, a recording, a mood). No agent can hear.
- After bundle 1: feel the haptics and the motion on the phone. Use the live page in the phone browser: https://apcanario.github.io/esc/ Report what is too weak, too strong or too slow.
- After bundle 4: use See on the phone for 5 minutes with sound. Report any crackle. Bundle 5 adds four more scenes on the same engine.
- Before bundle 7: your own words for how you use esc (the `why` is given: `portfolio/why.md`). No chat writes that line.

## Queue (v1 MVP)

### Bundle 1 — feel
- **F1. Play layout.** SPEC §8 "Play layout": in Play the pattern card slides out and the pan grows into the space. Measure and write in the changelog the tone-field diameter in CSS pixels before and after, at 390 × 844.
- **F2. Motion, light and haptics on what exists.** SPEC §8 in full for every control of version 0.4: `engine/haptic.js` with the table, the press and release motion, the chip sweep, the sliding switch thumb, the slider, the play morph and ring, the title change, the pad ring, the CSS bokeh layer. The Haptics setting itself comes with row S1; until then haptics are full.

### Bundle 2 — breath
- **B1. Breath clock.** `engine/breath.js` as in SPEC §3, with node tests (each pattern: phase order, lengths, "size" continuous from 0 to 1 and back). The melody and the ambient swell read it. With `settle` the app must sound as before. No change on screen.
- **B2. Breathe state.** SPEC §4 in full: third switch state, ring, word, count, pattern chips, length, sound on or off, vibration, end of session.

### Bundle 3 — settings and colour
- **S1. Store, settings sheet, start routine.** SPEC §5 in full plus the Haptics setting of SPEC §8, `engine/store.js`. The sheet uses the glass and relief look.
- **S2. Palettes.** SPEC §6, `engine/theme.js`, the Colour setting.

### Bundle 4 — visual engine
- **V1. Canvas engine, Tide and Ripples, See.** SPEC §7: `engine/visual.js`, two scenes, the eye button, the Visuals settings. The bokeh moves from CSS into the canvas (SPEC §8). In Breathe the scene follows "size". Measure and write in the changelog: frames a second and script time for each frame in headless Chrome with the sound on.

### Bundle 5 — the other scenes
- **V2. Light and Dunes.**
- **V3. Ink and Drift.** Sleep uses Night and Drift by default.

### Bundle 6 — ship
- **A1. APK.** A Capacitor Android wrap of the live page's files (GitHub Pages already deploys `main`), full screen, screen kept on while playing, vibration confirmed in the APK (if `navigator.vibrate` is too weak there, say so in the changelog; a haptics plugin is a dependency and needs its own row), as in `apcanario/rdr` (read its workflow and `capacitor.config.json`; copy the method, not its rules). `docs/INSTALL.md`. If a workflow file cannot be pushed, save it under `docs/archive/` and add a line to "For Pedro".
- **A2. Play Store kit.** As in rdr's `store/` and `tools/make_icon.py`, `tools/make_store.py`: icon set, feature graphic, phone screenshots taken from the built app, short and full description, a free listing with no ads and no purchases, a privacy text that says no data leaves the phone, and the line that esc is not a medical device. All in `store/`.

### Bundle 7 — case study
- **P1. Portfolio folder.** `portfolio/case.toml`, `case.md`, `shots/`, from `docs/HISTORY.md`, `portfolio/notes.md` and the changelog, to the contract in `apcanario/portfolio` (`docs/CASE-PROMPT.md`, `docs/CONTRACT.md`, `docs/TONE.md`). `why` comes from `portfolio/why.md`, cleaned only of typing noise and marked for his approval. `[outcome].use` is his own words; if he has not given it, leave it marked pending.

## Carried

Known and not a row of its own.

- D Akebono is not fully verified (`docs/scales.md`).
- The Freesound recordings are preview files, about 180 kbps.
- No CC0 set of handpan notes exists in the repo. The voice is synthesised.
- Energy is D Hijaz played denser and brighter. Pedro has not judged it.
