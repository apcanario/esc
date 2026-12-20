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
- After bundle 12: listen to each mood for 2 minutes on the phone with your usual sounds on. Report: is the pace right, does the melody hold, is the Background slider at a good default, and does any crackle remain (say which sounds were on, whether See was open, and whether it was the page or the APK).
- Before bundle 13: your own words for how you use esc (the `why` is given: `portfolio/why.md`). No chat writes that line.

## Queue (v1 MVP)

### Bundle 12 — phone test fixes (Pedro's test of 0.22, 20 Dec 2026)
His words: "the melodies in their slowest settings are too slow, too slow. It's like a note every second or two. It needs to be much faster, like at least double that, like two beats per minute on the slowest setting. The melodies are not consistent." "either the ambient sounds are lower because they are very loud on the mix, or there should be a mix fader". "I've noticed some crackles and pops". "Two beats per minute" is read as two notes a second. These rows change `docs/SPEC.md` where they say so; that is his decision, not a reopened one.

- **M1. Note pace.** Today the note grid is the breath cycle divided by the mood's `steps` (Calm: 10 s / 16 = 0.625 s) and `density` leaves about one note every 1 to 3 s. No control sets the note speed; the slider sets only how often the pattern changes. Change: for each mood and each breath pattern, the mean of pitched notes and dings in the `play` parts of a cycle is 2 a second or more for the slowest mood (Sleep) and more for the others, in the order Sleep, Mystic, Relax, Calm, Happy, Energy. The handles are `steps` and `density` in `engine/moods.js` and the 0.7 limit in `onsets` (`engine/gen.js`). Holds stay as they are (one ding at the start). The breath still shapes the loudness. `npm test` proves the note rate of each mood with each pattern over 50 seeds. Update SPEC §2 and the README.
- **M2. Consistent melody.** Reading of "not consistent": the ear does not get the same phrase again, because one motif is as long as the breath cycle, the onsets are random with no steady pulse, and a note can change in each cycle. Change in `engine/gen.js`: the motif is a short cell of 1 to 2 s that repeats through the cycle on a steady pulse; the breath changes only its loudness; the cell changes only when the phrase clock says so (Pace of change), and a mutation comes at most once in 4 cycles at the slowest pace of change. The start jitter of a note goes down to 8 ms at most. Tests prove: the cell repeats inside the cycle; two cycles in sequence at pace of change 0 are the same. If Pedro gives another meaning for "not consistent" before this row runs, his meaning replaces this reading. Update SPEC §2.
- **X1. Background level.** One slider "Background" in Sounds of the settings sheet, under the six chips. It sets one gain for all ambient layers together (one new gain node between the layers and `bus.pre`). Value 0 to 100, level = (value / 100)², default 60 (0.36 of the level of 0.22, about -9 dB), 100 = the level of 0.22, 0 = no background. Saved in `engine/store.js`. Feel as the other slider (SPEC §8: thumb, glow, haptic at each 10%). This is the one fader of the app; "no faders" stays for the rest. Update SPEC §11.2, the README and `store/README.md` if the listing names the settings.
- **X2. Crackles and pops.** Find the cause by measurement first; do not guess. Add a check to `tools/look.py` that records 60 s of the output for each mood with all six layers on and with the busiest mood, and counts samples over 0.98 and steps between two samples over 0.3; it prints the count and fails over 0. Suspects, in order: (1) the layers enter the same compressor as the pan (`bus.pre`), which has automatic make-up gain and a 3 ms attack, so a ding over loud layers can pass the limit before the gain falls, and the layers pump; (2) late scheduling: `tick` runs each 60 ms with 0.3 s of look-ahead, and a note whose time has passed starts with a cut attack; clamp each start to `ctx.currentTime + 0.02` and raise the look-ahead; (3) load on a phone: 6 oscillators a note with tails of 3 to 5.5 s, more after M1, plus a 3.4 s stereo convolver; count the live oscillators, give them a limit (drop the oldest tail with a 30 ms fade, never a cut) and stop a partial when it is under -60 dB; (4) a recording that crackles by itself (the Freesound previews are about 180 kbps): look at each file's waveform for clipped samples. Fix what the measurement shows; write in the changelog what was measured and what was not found. No agent can hear a phone: say so.

### Bundle 13 — case study
- **P1. Portfolio folder.** `portfolio/case.toml`, `case.md`, `shots/`, from `docs/HISTORY.md`, `portfolio/notes.md` and the changelog, to the contract in `apcanario/portfolio` (`docs/CASE-PROMPT.md`, `docs/CONTRACT.md`, `docs/TONE.md`). `why` comes from `portfolio/why.md`, cleaned only of typing noise and marked for his approval. `[outcome].use` is his own words; if he has not given it, leave it marked pending.

## Carried

Known and not a row of its own.

- D Akebono is not fully verified (`docs/scales.md`).
- The Freesound recordings are preview files, about 180 kbps.
- No CC0 set of handpan notes exists in the repo. The voice is synthesised.
- Energy is D Hijaz played denser and brighter. Pedro has not judged it.
