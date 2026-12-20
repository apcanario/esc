Before making any edits, read `CLAUDE.md`, `docs/SPEC.md`, `docs/scales.md`, `engine/breath.js`, `engine/moods.js`, `engine/gen.js`, `engine/pan.js`, `engine/main.js`, `test/breath.test.mjs`, and `test/gen.test.mjs`.

We are refactoring the generative handpan music engine so that each of the 6 moods has its own deterministic musical formula (rhythm, harmonic progression, contour, semitone avoidance, gestures, and timbre) instead of sharing one generic random walk.

Preserve all existing public module contracts, pure-function separation (`breath.js` and `gen.js` must remain pure and Node-testable with no DOM or Web Audio dependencies), breath-clock integration, and existing passing tests.

Implement the following changes across 5 files:

---

### 1. `engine/breath.js`
- Update `steps(moodSteps, id, group = 2)` to accept an optional 3rd parameter `group` (defaulting to `2` so all existing callers and tests behave identically).
- When `group` is `3` or `4`, snap the computed step count to the nearest multiple of `group` (minimum `group * 2`) so ternary moods (`Relax`, `Mystic`) keep a multiple of 3 steps and binary moods (`Calm`, `Happy`, `Energy`, `Sleep`) keep a multiple of 4 steps across all breath patterns (`settle`, `sigh`, `small`, `box`, `478`).

---

### 2. `engine/moods.js`
Keep all existing fields (`name`, `scene`, `title`, `scale`, `steps`, `density`, `span`, `bright`, `tone`, `pan`, `palette`) and add a declarative `formula` object to each mood. Update `sleep` from `steps: 8, density: 0.34, span: 5` to `steps: 16, density: 0.22, span: 6` so it can place sparse phrases and soft pickups without a rigid 1.25s grid.

Use these exact mood profiles (chord tone indices reference `SCALES[scale].notes`, where `-1` is the Ding and `0..7` are the 8 tone fields):

- **`calm`** (`D Kurd`, `steps: 16`, `density: 0.40`, `span: 8`)
  - `group: 4`
  - `chords: [[-1, 0, 3, 5, 7], [1, 3, 5], [2, 4, 6], [-1, 0, 3, 5]]` (Dm → Bb → C → Dm)
  - `stable: [-1, 0, 3]`
  - `contour: 'arch'` (rises across inhale, descends across exhale)
  - `intervalWeights: { 0: 0.08, 1: 0.42, 2: 0.32, 3: 0.13, 4: 0.05 }`
  - `chordBias: 2.3`, `clashWindow: 2.0`, `minGap: 1`
  - `dyadProb: 0.18`, `ghostProb: 0.08`, `pickupProb: 0.15`
  - `swing: 0`, `attack: 0.005`, `tapGain: 0.40`

- **`relax`** (`D Celtic`, `steps: 12`, `density: 0.35`, `span: 8`)
  - `group: 3`
  - `chords: [[-1, 0, 1, 2, 4, 6], [1, 2, 3, 5, 7]]` (Dm7 ↔ Cadd9 rocking)
  - `stable: [-1, 0, 2]`
  - `contour: 'pendulum'` (gentle oscillation centered on indices 2..5)
  - `intervalWeights: { 0: 0.06, 1: 0.46, 2: 0.34, 3: 0.10, 4: 0.04 }`
  - `chordBias: 2.2`, `clashWindow: 1.8`, `minGap: 1`
  - `dyadProb: 0.25`, `ghostProb: 0.05`, `pickupProb: 0.10`
  - `swing: 0.012`, `attack: 0.006`, `tapGain: 0.35`

- **`happy`** (`D SaBye`, `steps: 16`, `density: 0.52`, `span: 8`)
  - `group: 4`
  - `chords: [[-1, 1, 4, 6, 7], [0, 2, 4], [2, 4, 6], [1, 3, 5, 7]]` (D → G → Bm → A)
  - `stable: [-1, 1, 4, 7]`
  - `contour: 'ascend'` (rises into upper register 4..7 on inhale, gentle sparkling return on exhale)
  - `intervalWeights: { 0: 0.05, 1: 0.35, 2: 0.38, 3: 0.16, 4: 0.06 }`
  - `chordBias: 2.5`, `clashWindow: 1.2`, `minGap: 1`
  - `dyadProb: 0.22`, `ghostProb: 0.14`, `pickupProb: 0.20`
  - `swing: 0.008`, `attack: 0.004`, `tapGain: 0.45`

- **`energy`** (`D Hijaz`, `steps: 16`, `density: 0.64`, `span: 8`)
  - `group: 4`
  - `chords: [[-1, 0, 2, 4, 6], [-1, 1, 3, 5, 7]]` (D Hijaz ↔ Cm/D modal drive)
  - `stable: [-1, 0, 2]`
  - `contour: 'ostinato'` (alternates low anchor notes 0..2 with active upper runs 3..7; boost transitions between indices 3 and 4, the Eb–F# augmented second signature)
  - `intervalWeights: { 0: 0.10, 1: 0.36, 2: 0.28, 3: 0.18, 4: 0.08 }`
  - `chordBias: 1.9`, `clashWindow: 0.7`, `minGap: 1`
  - `dyadProb: 0.15`, `ghostProb: 0.28`, `pickupProb: 0.25`
  - `swing: 0.015`, `attack: 0.003`, `tapGain: 0.55`

- **`mystic`** (`D Akebono`, `steps: 12`, `density: 0.30`, `span: 8`)
  - `group: 3`
  - `chords: [[-1, 0, 2, 5, 7], [1, 4, 6], [-1, 2, 3, 5]]` (open 5th/4th voicings that separate semitone pairs)
  - `stable: [-1, 0, 2, 5]`
  - `contour: 'wide'` (favors open intervals and sparse high/low separation)
  - `intervalWeights: { 0: 0.05, 1: 0.18, 2: 0.44, 3: 0.23, 4: 0.10 }`
  - `chordBias: 2.8`, `clashWindow: 2.5`, `minGap: 2`
  - `dyadProb: 0.30`, `ghostProb: 0.0`, `pickupProb: 0.08`
  - `swing: 0`, `attack: 0.009`, `tapGain: 0.22`

- **`sleep`** (`F Low Pygmy`, `steps: 16`, `density: 0.22`, `span: 6`)
  - `group: 4`
  - `chords: [[-1, 2, 4, 5], [1, 2, 3, 4], [-1, 2, 4], [-1, 0, 2, 3]]` (explicitly separates index 0 G3 and index 1 Ab3 into different cycles)
  - `stable: [-1, 2, 4]`
  - `contour: 'descend'` (begins mid-register on inhale, gradually settles toward Ding/C4 on exhale)
  - `intervalWeights: { 0: 0.05, 1: 0.28, 2: 0.48, 3: 0.15, 4: 0.04 }`
  - `chordBias: 3.5`, `clashWindow: 3.5`, `minGap: 2`
  - `dyadProb: 0.12`, `ghostProb: 0.0`, `pickupProb: 0.25`
  - `swing: 0`, `attack: 0.014`, `tapGain: 0.14`

---

### 3. `engine/gen.js`
Keep `rng`, `newMotif`, `mutate`, `repeatsFor`, and `Stream` exported and 100% deterministic (no `Math.random()`). Add optional `off` (micro-timing offset in seconds) on emitted events `{ s, n, v, off }`.

Replace the uniform `onsets() + walk() + mutate()` logic with:
1. **Breath-aligned anchors:** Compute `exhaleStep` from `breath.curve(breathId)` (the step where the first `out` phase starts) instead of hardcoding `steps / 2`. Always place a Ding (`n: -1`) at `s = 0` and optionally place a soft Ding or consonant dyad at `exhaleStep` when `mark[exhaleStep] === 'play'`. Preserve `mark[s] === 'ding'` (hold start) and `mark[s] === 'rest'` (silent hold steps) exactly as required by `breath.js` and `SPEC.md`.
2. **Euclidean rhythm generation (Bjorklund's algorithm):** Distribute `k` pulses evenly across the playable steps using `E(k, steps)` with deterministic rotation constrained to strong group boundaries, then filter out non-`'play'` hold slots and enforce `minGap`. Optionally add a soft 1-step pickup note (`s - 1`) before a strong accent according to `pickupProb` (especially useful for `sleep` and `mystic`).
3. **Scale-aware weighted pitch selection:** Accept the scale's MIDI array (`midiNotes`, e.g., `SCALES[scale].notes`; fall back to a default array if omitted in unit tests). At each onset step `s`, compute weights for candidate indices `p` in `0..span-1`:
   - Multiply by `chordBias` if `p` is in the active chord, else `1 / chordBias` (clamped so passing tones stay rare in `sleep`/`mystic` and moderate in `energy`).
   - Multiply by `intervalWeights[Math.min(4, Math.abs(p - prev))]`.
   - **Gap-fill rule:** If the previous interval was a leap (`>= 3`), multiply candidates moving in the opposite direction by 1 or 2 steps by `2.0`.
   - **Contour gravity:** Bias pitches toward the mood's target register curve (`arch`, `pendulum`, `ascend`, `ostinato`, `wide`, `descend`) as a function of cycle progress `s / steps` and breath `size`. For `energy`, apply a modest boost (`1.6x`) when transitioning between indices `3` and `4`.
   - **Semitone clash guard:** Track recent notes with their time in seconds (`step * cycleSec / steps`). If `Math.abs(midiNotes[p] - midiNotes[recent.n]) === 1` and elapsed time `< clashWindow`, multiply `p`'s weight by `0.02`.
   - **Cadence resolution:** On the final melodic onset of a `B` cycle (every 4th cycle), strongly boost `stable` tones so the phrase resolves cleanly.
4. **Physical handpan gestures:**
   - **Consonant opposite-hand dyads:** On strong beats or `exhaleStep`, with probability `dyadProb`, add a second simultaneous note on the opposite side of the shell (`(n2 % 2) !== (n1 % 2)`) whose MIDI interval from `n1` is consonant (`3, 4, 5, 7, 12` semitones), at ~75% of the primary note's velocity and a deterministic `+0.014s` flam offset.
   - **Ghost taps (`n: -2`):** Instead of randomly replacing melody notes with ghost taps, place ghost taps on empty weak steps immediately preceding a strong melodic strike (probability `ghostProb`, velocity `0.18..0.32`).
5. **Non-destructive `A → A' → A → B` phrasing in `Stream`:**
   - Fix `Stream.set(opts)` so changing mood, scale, density, steps, span, or breath immediately resets the active phrase (`this.motif = null`, `this.base = null`, `this.cycleIdx = 0`) instead of only checking `steps`, `span`, and `breath`.
   - Keep an immutable `base` rhythm/contour motif across each phrase period rather than mutating `this.motif` destructively in place.
   - Advance `chordIdx = this.cycleIdx % chords.length` on every cycle so the harmonic progression moves across 2–4 breath cycles.
   - Derive variations cleanly from `base`:
     - `cycleIdx % 4 === 0` (`A`): base motif on chord 0.
     - `cycleIdx % 4 === 1` (`A'`): same rhythm re-harmonized to chord 1, subtle variation on the last 1–2 notes.
     - `cycleIdx % 4 === 2` (`A`): return to base motif on chord 2 (or chord 0 for 2-chord moods) with optional light ornament/dyad.
     - `cycleIdx % 4 === 3` (`B`): cadential variation resolving cleanly to `stable`.
   - Preserve `repeatsFor(rate)`, `skip()`, and the periodic sparse breath cycle (`[{ s: 0, n: -1, v: 0.7 }]`) when transitioning to a completely new base motif.
6. **Deterministic micro-timing (`off`):** Compute `off` using the seeded PRNG (`0` on step `0`, slight mood `swing` on odd steps, plus `[-0.004, +0.010]` humanization).

---

### 4. `engine/pan.js`
- Extend `strike(ctx, out, midi, t, vel = 0.7, opts = {})` with optional parameters: `pan = 0`, `attack = 0.004`, `tapGain = 0.5`.
- Route voice gain `g` through a `StereoPannerNode` (when `ctx.createStereoPanner` is available) set to `pan` before connecting to `out`.
- Attenuate upper partials (`ratio 3` and `ratio 4`) on higher MIDI notes (`midi >= 67`, scaling smoothly down to `0.55` at MIDI `74`) so high tone fields stay warm on phone speakers.
- Use `attack` for the partial attack ramp (`t + attack`) and `vel * tapGain` for the strike transient `tap()`.

---

### 5. `engine/main.js`
- Update `mood()` to pass `id: S.mood`, `steps: B.steps(MOODS[S.mood].steps, S.breath, MOODS[S.mood].group)`, `midiNotes: SCALES[MOODS[S.mood].scale].notes`, `breath: S.breath`, and the mood's `formula` fields to `stream`.
- Update `tick()` to remove `Math.random() * 0.024` and schedule each event at `t + (e.off ?? 0)`.
- Update `hit(n, t, v)` to pass physical left/right stereo pan (`n < 0 ? 0 : (n % 2 ? 1 : -1) * 0.32`), `attack: mood().formula.attack`, and `tapGain: mood().formula.tapGain` into `strike()`.
- Ensure `notes` (visual canvas feed) and `flash(n)` handle simultaneous dyads cleanly without errors.

---

### Verification
1. Run the full existing test suite (`npm test` / `node --test`) and ensure every existing test passes.
2. Expand `test/gen.test.mjs` and `test/breath.test.mjs` with tests covering:
   - Exact determinism across 8 cycles for identical seeds on every mood.
   - Mood-switch reset: switching from `calm` to `happy` or `energy` (same `steps` and `span`) produces a fresh motif immediately on the next cycle.
   - Semitone guard: `sleep` and `mystic` do not emit back-to-back 1-semitone clashes within their `clashWindow` across 20 generated cycles.
   - Breath-hold compliance: `box` and `478` still emit only `'ding'` on the first hold step and zero events during `'rest'` steps across all 6 moods.
   - `B.steps()` grouping: ternary moods produce multiples of 3 and binary moods produce multiples of 4 across all 5 breath patterns.
3. Run a quick one-off Node inspection command (do not commit the script) printing 4 cycles of step grids and note names for all 6 moods on `settle` so I can review the rhythmic and harmonic output before listening.
