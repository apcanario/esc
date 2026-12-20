Before making any edits, read `CLAUDE.md`, `docs/SPEC.md`, `engine/breath.js`, `engine/moods.js`, `engine/gen.js`, `engine/pan.js`, `engine/main.js`, `test/breath.test.mjs`, `test/gen.test.mjs`, and any `pan` tests.

Preserve every `SPEC §14` behavior already in the codebase:
- `MAX_VOICES = 16` and `liveVoices()` in `pan.js`
- The two-stage body decay (`0.38` at `t + attack + 0.3`), `thump`, and 10 ms delayed `twang` in `pan.js`
- `AHEAD = 0.6`, click-safe scheduling (`Math.max(..., ctx.currentTime + 0.02)`), `C.bg`, and `amb` connected to `bus.master` (after the compressor) in `main.js`
- Pure, deterministic `breath.js` and `gen.js` (no DOM, no Web Audio, no `Math.random()`) and all breath-hold rules (`'ding'` on first hold step, zero events on `'rest'`)

We are upgrading the `SPEC §12` melody engine to fix four musical issues:
1. **Sluggish tempo floor and ceiling:** `12–16` steps per 10s cycle (`625–833 ms/step`) is too slow to carry a handpan groove even at the fast end. Real handpan grooves operate on 16th-note subdivisions (`125–210 ms/step`, ~72–120 BPM).
2. **"Four on the floor" feel:** `E(k, 16)` on a 16-step grid lands on dead-even on-beat hits (e.g., `E(8,16)` = `[0,2,4,6,8,10,12,14]`) instead of syncopated handpan bar cells.
3. **Lack of polyphony:** Dyads currently fire on `< 1` step per 10s cycle, and step `0` is always a solo Ding. Real handpan playing layers a repeating syncopated left-hand bass/percussion groove with frequent two-hand strikes (Ding + upper melody, and opposite-hand consonant dyads) and sub-beat rolls.
4. **Insufficient contrast between moods:** All 6 moods still share the same single-line onset generator, reverb wet level (`0.42`), and `6.5s–9s` note decay.

Implement these changes across 5 files:

---

### 1. `engine/breath.js`
- Update `steps(moodSteps, id, group = 2)` so `group` accepts `2, 3, 4, 6, 8` (`[3, 4, 6, 8].includes(group) ? group : 2`), snapping to the nearest multiple of `group` with minimum `2 * group` (when `group > 2`).
- Enforce a maximum step ceiling so `cycle(id) / steps` never drops below `0.12` seconds (120 BPM 16ths ceiling), snapped down to a multiple of `group`.

---

### 2. `engine/moods.js`
Keep all existing fields (`name`, `scene`, `title`, `scale`, `bright`, `tone`, `pan`, `palette`) and each mood's existing harmonic fields (`chords`, `stable`, `contour`, `intervalWeights`, `chordBias`, `clashWindow`). Update each mood's base `steps` and `formula` to 16th-note / compound-16th groove resolution (per 10s `settle` cycle) with distinct rhythmic cells, polyphony rates, roll styles, speed ranges, and reverb/decay envelopes:

- **`calm`** (`D Kurd`, `steps: 48`, `span: 8`) — 208 ms/step (~72 BPM 16ths)
  - `group: 8`, `bar: 16`, `style: 'tresillo'`
  - `bassCell: [0, 6, 12]` (true 16th-note 3-3-2 tresillo anchor)
  - `melodyCell: [3, 8, 10, 14]` (syncopated off-beat answers)
  - `tapCell: [4, 12]` (soft pulse marker)
  - `dyadProb: 0.48`, `dingDyadProb: 0.55`, `strumMs: 16`
  - `rollProb: 0.25`, `rollStyle: 'pickup'` (2-note grace approach into strong beats)
  - `ghostProb: 0.16`, `speedRange: [0.75, 1.50]`
  - `wet: 0.44`, `decayScale: 0.80`, `attack: 0.005`, `tapGain: 0.34`

- **`relax`** (`D Celtic`, `steps: 48`, `span: 8`) — 208 ms/step (compound 6/8 sway)
  - `group: 6`, `bar: 12`, `style: 'waltz68'`
  - `bassCell: [0, 6]` (dotted-quarter beat 1 and beat 2 sway)
  - `melodyCell: [2, 4, 7, 9, 11]` (rolling 6/8 arpeggio flow)
  - `tapCell: [3, 9]`
  - `dyadProb: 0.55`, `dingDyadProb: 0.65`, `strumMs: 22`
  - `rollProb: 0.30`, `rollStyle: 'arp3'` (flowing 3-note melodic wave)
  - `ghostProb: 0.10`, `speedRange: [0.75, 1.35]`
  - `wet: 0.50`, `decayScale: 0.88`, `attack: 0.006`, `tapGain: 0.28`

- **`happy`** (`D SaBye`, `steps: 64`, `span: 8`) — 156 ms/step (~96 BPM 16ths)
  - `group: 8`, `bar: 16`, `style: 'groove16'`
  - `bassCell: [0, 3, 6, 10, 12]` (bouncy syncopated 16th-note groove)
  - `melodyCell: [2, 5, 8, 11, 14, 15]` (bright upper-register off-beats)
  - `tapCell: [4, 7, 12, 14]` (crisp backbeat ghost taps on beats 2 & 4)
  - `dyadProb: 0.48`, `dingDyadProb: 0.52`, `strumMs: 12`
  - `rollProb: 0.35`, `rollStyle: 'upRun'` (upward 2-to-3-note rapid arpeggio fill)
  - `ghostProb: 0.34`, `speedRange: [0.75, 1.35]`
  - `wet: 0.28`, `decayScale: 0.58`, `attack: 0.004`, `tapGain: 0.46`

- **`energy`** (`D Hijaz`, `steps: 64`, `span: 8`) — 156 ms/step (~96 BPM 16ths, up to 120 BPM fast)
  - `group: 8`, `bar: 16`, `style: 'ostinato'`
  - `bassCell: [0, 3, 6, 8, 11, 14]` (driving syncopated Hijaz pedal)
  - `melodyCell: [2, 5, 9, 12, 13, 15]` (active modal runs; keep `3↔4` Eb–F# boost)
  - `tapCell: [4, 7, 10, 12, 15]` (driving percussive tak pattern)
  - `dyadProb: 0.38`, `dingDyadProb: 0.48`, `strumMs: 8`
  - `rollProb: 0.50`, `rollStyle: 'fastRoll'` (rapid `L-R-L` alternating ornament bursts)
  - `ghostProb: 0.48`, `speedRange: [0.75, 1.40]`
  - `wet: 0.20`, `decayScale: 0.46`, `attack: 0.003`, `tapGain: 0.58`

- **`mystic`** (`D Akebono`, `steps: 48`, `span: 8`) — 208 ms/step (sparse rubato, zero steady beat)
  - `group: 6`, `bar: 24`, `style: 'rubato'`
  - `bassCell: [0, 11]` (asymmetric sparse anchors, never regular 4/4)
  - `melodyCell: [5, 11, 17, 21]` (uneven open harmonic blooms)
  - `tapCell: []`
  - `dyadProb: 0.75`, `dingDyadProb: 0.70`, `strumMs: 28`
  - `rollProb: 0.45`, `rollStyle: 'cascade'` (sudden rapid 3-to-4-note grace cascade spaced `0.095s` apart, followed by silence)
  - `ghostProb: 0.0`, `speedRange: [0.75, 1.15]`
  - `wet: 0.62`, `decayScale: 1.05`, `attack: 0.009`, `tapGain: 0.18`

- **`sleep`** (`F Low Pygmy`, `steps: 32`, `span: 6`) — 312 ms/step (ambient rolled chords only, zero groove)
  - `group: 8`, `bar: 16`, `style: 'swell'`
  - `bassCell: [0]` (Ding + slow rolled chord on inhale start; optional soft anchor at exhale start)
  - `melodyCell: [5, 11]` (sparsely gated so only 2–4 chord/melody moments sound per 10s cycle)
  - `tapCell: []`
  - `dyadProb: 0.85`, `dingDyadProb: 0.85`, `strumMs: 48` (slow two-hand rolled chords)
  - `rollProb: 0.15`, `rollStyle: 'echo'` (single ultra-soft upper echo after a rolled chord)
  - `ghostProb: 0.0`, `speedRange: [0.75, 1.15]`
  - `wet: 0.68`, `decayScale: 1.15`, `attack: 0.018`, `tapGain: 0.08`

---

### 3. `engine/gen.js`
Keep all existing exports (`rng`, `exhaleStep`, `newMotif`, `mutate`, `repeatsFor`, `Stream`) and the frozen-base `makeBase` + `realize` (`A → A' → A → B`) structure, upgrading it into **three concurrent hand layers** emitting deterministic `{ s, n, v, off, decay }` events:

1. **Layer 1 — Left-Hand Foundation (`bassCell` + `tapCell`):**
   - Tile `bassCell` across `0..steps-1` in increments of `bar` (only where `mark[s] === 'play'`).
   - Step `0` and `exhaleStep` carry primary structural weight (`Ding` `-1` or low chord root `0..2`). Other tiled `bassCell` positions probabilistically trigger a softer Ding (`-1`, velocity `0.45–0.65`), a low chord root/5th (`0..2`), or rest cleanly based on `density` and phrase position so the groove breathes without sounding mechanical.
   - Tile `tapCell` for percussive shell taps (`n: -2`, velocity `0.18–0.36`, `decay: 0.55`) gated by `ghostProb`, never replacing a melodic note.

2. **Layer 2 — Syncopated Melodic Counter-Line (`melodyCell`):**
   - Tile `melodyCell` across the cycle, activating a deterministic subset stored in the frozen `base` so the groove repeats coherently across `A → A' → A → B` instead of jumping randomly.
   - Keep `sleep` strictly sparse (at most 2–4 pitched accent moments per cycle) and `mystic` strictly asymmetric.
   - Keep the existing scale-aware weighted pitch scorer (`chordBias`, `intervalWeights`, gap-fill after leaps `>= 3`, `target()` contour gravity, `3↔4` Hijaz boost, cadential resolution to `stable` on `B` cycles, and `clashWindow` semitone guard checked across the cycle boundary).
   - Bias melodic counter-line pitches toward mid/upper fields (`2..span-1`) when a low bass/Ding note is sounding on or near the same beat, creating true bass-versus-melody separation.

3. **Layer 3 — Two-Hand Polyphony (Double Strikes) & Sub-Beat Rolls:**
   - **Ding + Melody Double Strikes:** On step `0`, `exhaleStep`, and strong `bassCell` Ding hits, with probability `dingDyadProb`, pair the Ding (`-1`) with a consonant upper chord tone (`2..span-1`) passing the semitone clash guard, at `off = baseOff + strumSec` (`strumMs / 1000`, plus slight deterministic variance) and `v * 0.82`.
   - **Opposite-Hand Harmonic Dyads:** On accented melody hits (not just `s % group === 0`, also syncopated primary accents in `melodyCell`), with probability `dyadProb`, add a second note on the opposite hand (`p % 2 !== n % 2`) whose MIDI interval from `n` is consonant (`[3, 4, 5, 7, 8, 9, 12]`) and passes `clash()`. Emit at `off = baseOff + strumSec` with `v * 0.80`.
   - **Sub-Beat Rolls (`rollStyle`):** On eligible bar accents where `mark[s] === 'play'` and `mark[Math.min(steps - 1, s + 1)] === 'play'` (never spilling into a breath hold `'rest'`), compute `rollStep = Math.max(0.075, dt * 0.5)`:
     - `'pickup'`: soft approaching chord/step tone at `off = -rollStep` (`v * 0.55`, `decay: 0.70`).
     - `'arp3'`: smooth 3-note melodic wave across chord tones.
     - `'upRun'` / `'fastRoll'`: 1–2 rapid `rollStep`-spaced hand-alternating notes (`p % 2 !== prev % 2`, `decay: 0.60`), ascending across chord tones (or crossing `3↔4` in `energy`).
     - `'cascade'`: for `mystic`, emit a rapid 3-to-4-note chord-tone arpeggio at `off = 0, 0.095, 0.19, 0.285`, tapering velocity (`0.72 → 0.58 → 0.46 → 0.36`), and suppress melodic slots for the next 4–6 steps so the cascade rings into silence.
     - `'echo'`: for `sleep`, emit a single ultra-soft upper chord tone (`v: 0.24–0.34`, `decay: 1.15`) offset after a rolled chord.

4. **Velocity & Decay Hierarchy:**
   - Give Ding anchors and primary dyads `decay: 1.0–1.1`, inner off-beat answers `decay: 0.85`, and fast roll notes `decay: 0.58–0.68`.
   - Modulate velocity gently with breath `size` while keeping clear groove accent contrast (downbeat > syncopated accent > off-beat answer > ghost tap).
   - Keep `PLAIN` defaults in `gen.js` updated with fallback `bar`, `bassCell`, `melodyCell`, `tapCell`, `dingDyadProb`, `strumMs`, `rollProb`, `rollStyle` so legacy unit tests calling `newMotif(r)` without a mood formula still pass cleanly.

---

### 4. `engine/pan.js`
- Extend `strike(ctx, out, midi, t, vel = 0.7, opts = {})` to accept `decay = 1`.
- Scale each partial's decay duration by `clamp(decay, 0.35, 1.5)`, while clamping every `body` partial's `dec` to `Math.max(attack + 0.4, rawDec * decayScale)` so the `SPEC §14` two-stage body ramp (`t + attack + 0.3`) never exceeds `t + dec`.
- Keep `MAX_VOICES = 16`, `liveVoices`, stereo panning, high-note partial warmth rolloff, `thump`, and `twang` intact.

---

### 5. `engine/main.js`
- **Tempo / Speed Wiring:** Check if a dedicated speed/tempo control already exists in the current working tree (`index.html`, `store.js`, `main.js`).
  - If a dedicated speed control exists, map its normalized `0..1` value across `m.formula.speedRange = [minMult, maxMult]`.
  - If no separate speed slider exists (only `#rate` / `S.rate`), map `S.rate` (`0..1`) across `m.formula.speedRange` as well as `repeatsFor(S.rate)` so moving the slider from `still` to `restless` scales groove tempo from slow to fast in addition to phrase turnover.
  - Compute `steps = B.steps(m.steps * mult, S.breath, m.formula.group)` inside `mood()`. Whenever the slider changes `steps`, call `stream.set(mood())` so the new tempo takes effect cleanly at the next cycle boundary without jumping mid-bar.
- **Per-Mood Reverb & Speed-Coupled Decay:**
  - In `applyMood()`, automate reverb wet send: `bus.wet.gain.setTargetAtTime(m.formula.wet ?? 0.42, t, 0.5)`.
  - In `tick()`, compute `speedTighten = clamp(Math.sqrt(dur / 0.21), 0.60, 1.15)` and pass `decay = (e.decay ?? 1) * (m.formula.decayScale ?? 1) * speedTighten` into `hit()`. This keeps fast 16th-note polyphony crisp and prevents hitting `MAX_VOICES = 16` voice-stealing prematurely.

---

### Verification
1. Run the full test suite (`npm test` / `node --test`) and ensure every existing test (`SPEC §12` and `SPEC §14`, including `MAX_VOICES = 16` / `liveVoices`) passes.
2. Add or update tests in `test/gen.test.mjs` and `test/breath.test.mjs` verifying:
   - **Polyphony:** Every mood emits two-hand strikes (2+ pitched notes on the same step or within `65 ms`) across 4 cycles, with `mystic` and `sleep` exceeding 50% polyphonic accents.
   - **Syncopation:** `calm`, `happy`, and `energy` emit pitched notes on syncopated off-beat 16th steps (including odd step indices), not just even quarter-note downbeats.
   - **Speed scaling & ceiling:** Slow vs. fast settings produce distinct step counts while preserving `group` multiples and keeping `dur >= 0.12s` across all 5 breath patterns.
   - **Mood divergence:** Across 4 cycles on `settle`, the 6 moods produce measurably different event counts, percussive tap counts (`energy > happy > calm`, `sleep === 0`), and average inter-onset intervals.
   - **Hold compliance:** Zero events—including dyads, pickups, and cascades—land inside `'rest'` steps on `box` or `478`.
   - **Semitone guard:** `sleep` and `mystic` emit zero 1-semitone clashes within `clashWindow` across 20 cycles.
3. Run a temporary one-off Node inspection script (do not commit it) printing 2 consecutive cycles of timestamps, step indices, note names, and `[DYAD]` / `[ROLL]` / `[TAP]` tags for all 6 moods on `settle` at default speed so I can inspect the polyphony and groove before listening.
