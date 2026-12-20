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
- After bundle 7: check on the phone that the settings button is found at once and that the note pulse is seen.
- After bundle 8: run each of the four Breathe cards once. Report any card whose words or pace feel wrong.
- After bundle 10: use See on the phone for 5 minutes on each scene. Report any that stutters, heats the phone or does not hold the eye.
- Before bundle 12: your own words for how you use esc (the `why` is given: `portfolio/why.md`). No chat writes that line.

## Queue (v1 MVP)

### Bundle 7 — simple
- **H1. Home and settings.** SPEC §11.1 and §11.2: the wordmark becomes a label, the settings button, the ambient chips, pace slider, "next" and pad layout move into the sheet, the breath pill goes, the sheet gets its new order and the "More" fold. Every moved control keeps its haptic and press motion (§8). Reference: `docs/archive/2026-12-20-mock-simplify/esc-mock-01.jpg` and `-03.jpg` (ignore the scene drawn behind the controls there; §11.4 removes it).
- **F3. See only, and the note pulse.** SPEC §11.4: the canvas and bokeh run only in See; the line ring on every note. `tools/look.py` gets a way to shoot See.

### Bundle 8 — breathe
- **B3. Breathe by need.** SPEC §11.3: the four cards, fixed lengths, the running view, "again", Sleep's fade and Night, the settings keys removed from `engine/store.js` with their tests. Reference: `esc-mock-02.jpg`.

### Bundle 9 — colour
- **S3. Palettes.** SPEC §11.5: three or four colours a palette, each with its own base; Sunset, Reef, Aurora; the mood defaults; the swatch grid; `CLAUDE.md` look rule. Every `% 3` and `c[2]` in `engine/scenes/` and `style.css` follows the palette length.

### Bundle 10 — scenes
- **V4. Tide, Rings, Light.** SPEC §11.6, with the draw-time print in `tools/look.py`. Reference: `esc-mock-04.jpg`.
- **V5. Wind, Ink, Drift.** SPEC §11.6. Reference: `esc-mock-04.jpg`.

### Bundle 11 — ship again
- **A3. Store kit again.** Run `tools/make_icon.py` and `tools/make_store.py` on the new app; new screenshots (Listen, Play, Breathe cards, See, settings); `store/README.md` text where the app changed; APK built as in row A1.

### Bundle 12 — case study
- **P1. Portfolio folder.** `portfolio/case.toml`, `case.md`, `shots/`, from `docs/HISTORY.md`, `portfolio/notes.md` and the changelog, to the contract in `apcanario/portfolio` (`docs/CASE-PROMPT.md`, `docs/CONTRACT.md`, `docs/TONE.md`). `why` comes from `portfolio/why.md`, cleaned only of typing noise and marked for his approval. `[outcome].use` is his own words; if he has not given it, leave it marked pending.

## Carried

Known and not a row of its own.

- D Akebono is not fully verified (`docs/scales.md`).
- The Freesound recordings are preview files, about 180 kbps.
- No CC0 set of handpan notes exists in the repo. The voice is synthesised.
- Energy is D Hijaz played denser and brighter. Pedro has not judged it.
