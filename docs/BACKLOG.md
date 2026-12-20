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
- Now: listen to 0.24 (the voice: thump, twang, longer tail). Say what is too much or too little: thump, twang, tail.
- Now: listen to 0.23 (the mood formulas). Say if the melodies are better, and if they are consistent now (row M2 depends on it).
- Now: listen to 0.25. Is the Background slider at a good default (70)? Does any crackle remain? If yes: say which sounds were on, and try once with all sounds off.
- After bundle 12: listen to each mood for 2 minutes on the phone. Report: is the pace right, does the melody hold.
- Before bundle 13: your own words for how you use esc (the `why` is given: `portfolio/why.md`). No chat writes that line.

## Queue (v1 MVP)

### Bundle 12 — phone test fixes (Pedro's test of 0.22, 20 Dec 2026)
His words: "the melodies in their slowest settings are too slow, too slow. It's like a note every second or two. It needs to be much faster, like at least double that, like two beats per minute on the slowest setting. The melodies are not consistent." "either the ambient sounds are lower because they are very loud on the mix, or there should be a mix fader". "I've noticed some crackles and pops". "Two beats per minute" is read as two notes a second. These rows change `docs/SPEC.md` where they say so; that is his decision, not a reopened one.

- **M1. Note pace.** Since 0.23 (SPEC §12) the note grid is the breath cycle divided by the mood's steps (Calm: 10 s / 16 = 0.625 s) and `density` sets the pulses of the Euclidean rhythm. Measured: 0.53 (Sleep) to 1.11 (Energy) notes a second. No control sets the note speed; the slider sets only how often the phrase changes. Change: for each mood and each breath pattern, the mean of notes and dings in the `play` parts of a cycle is 2 a second or more for the slowest mood (Sleep) and more for the others, in the order Sleep, Mystic, Relax, Calm, Happy, Energy. The handles are `steps` and `density` in `engine/moods.js`; keep each mood's group, and check `minGap` and `clashWindow` again at the new step length. Holds stay as they are. The breath still shapes the loudness. `npm test` proves the note rate of each mood with each pattern over 50 seeds. Update SPEC §12 and the README.
- **M2. Consistent melody.** Row G1 (0.23) may have answered this: a phrase is now one fixed base read as A, A', A, B, and A returns. Work this row only if Pedro, after he listens to 0.23, says the melody is still not consistent; then his words on what is wrong are the row. If he says it holds, remove the row.

### Bundle 13 — case study
- **P1. Portfolio folder.** `portfolio/case.toml`, `case.md`, `shots/`, from `docs/HISTORY.md`, `portfolio/notes.md` and the changelog, to the contract in `apcanario/portfolio` (`docs/CASE-PROMPT.md`, `docs/CONTRACT.md`, `docs/TONE.md`). `why` comes from `portfolio/why.md`, cleaned only of typing noise and marked for his approval. `[outcome].use` is his own words; if he has not given it, leave it marked pending.

## Carried

Known and not a row of its own.

- D Akebono is not fully verified (`docs/scales.md`).
- The Freesound recordings are preview files, about 180 kbps.
- No CC0 set of handpan notes exists in the repo. The voice is synthesised.
- Energy is D Hijaz played denser and brighter. Pedro has not judged it.
