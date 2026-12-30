# esc: specification for v1

Settled with Pedro on 20 Dec 2026. Sources of the research: `docs/scales.md`, `docs/archive/2026-12-20-plan-breath-visual/index.html`.

## 1. Purpose
Instant anxiety relief (Pedro, 20 Dec 2026): "it's not just the handpan. It's the handpan, playing over the backing track for stimming/fidgeting/occupying the brain, doing breath work to calm anxiety, use visualizers to relax the eyes by focusing the sight in something soothing as well as the sound."

Why (Pedro, 20 Dec 2026, full text in `portfolio/why.md`): handpan music relaxes him in panic moments and playing music helps; he wanted something free and always available; and he wants to share it free, because such apps "usually are expensive and they shouldn't be. Mental health help should be available to everyone."

So esc is free: no price, no ads, no purchases, no account, no data leaving the phone. It is "made by one user, for everybody to use" (Pedro, 20 Dec 2026, his rule for every app of his). Every decision is made for any person who opens it, not for one phone.

Four channels: ears (melody and ambient), hands (the pad), breath (the guide), eyes (the scene).

Design rule: in a bad moment the user cannot choose. One tap starts the relief. All choices are optional.

## 2. What exists (version 0.4)
- Handpan voice by modal synthesis, tuned to one measured real note. Six scales, one for each melody mood: Calm D Kurd, Relax D Celtic, Happy D SaBye, Energy D Hijaz, Mystic D Akebono, Sleep F Low Pygmy.
- Generative melody: one motif for each breath cycle; it repeats, mutates, and a phrase clock replaces it. One rate slider and a "next" button.
- Six ambient layers in any mix: rain, leaves, birds, river, waves (recordings), brown (synthesised).
- Pad: tap circle and slide bands. Listen = melody plays and the pad plays on top. Play = melody stops. On the circle a finger that slides into the next field plays it, a little softer, and keys play (Pedro, 24 Dec 2026: the handpan of the shared library).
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
- The melody phrase is one cycle. Steps in a cycle = the mood's steps × cycle ÷ 10, rounded to the nearest multiple of the mood's group (3 or 4, §12), at least two groups. With no group given the old rule holds: rounded to an even number. Loudness follows "size". In a hold phase only a ding at its start may sound.
- The ambient swell follows "size": the drawn waves do. The recorded waves keep their own pace, and since 25 December 2026 they are what one hears after the first seconds (§14.3).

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

## 8. Feel: motion, light and haptics (Pedro, 20 Dec 2026)
His words: "The app needs sophisticated interaction animations when every button or slide is clicked. Slides and smooth motion, maybe even light and shadows effects, bokeh. Haptics!! Haptics!!!"

This section is a standing rule: every control that any row adds follows it.

### Haptics (`engine/haptic.js`, `navigator.vibrate`)
| Event | Pattern (ms) |
|---|---|
| Chip or button tap | 10 |
| Toggle on / off | 12 / 8 |
| Play | 20 |
| Pause | 10, pause 40, 10 |
| Switch state (Listen, Play, Breathe) | 15 |
| Slider: each 10% crossed | 5 |
| Pad note, by the user's own touch | 8 to 18, by velocity |
| Pad ding (centre) | 22 |
| Breath phase change | 15 |
| Sheet open / close | 12 / 8 |

- Notes that the engine plays by itself give no vibration. Only the user's touch and the breath guide do.
- One setting: Haptics off, light (lengths halved), full. Default full.
- All calls go through one function inside try/catch. Where `navigator.vibrate` does not exist, nothing happens and nothing breaks.

### Motion
- Press: the surface sinks (scale 0.96, the raised shadow becomes the pressed shadow) in 120 ms. Release: it springs back in 260 ms, `cubic-bezier(.2,.9,.3,1.2)`.
- A chip that becomes selected gets one sweep of light across it, 400 ms.
- The bottom switch has one thumb that slides between the positions, 280 ms.
- Slider: the thumb grows to 1.15 while held and the fill glows.
- Play button: the triangle and the bars morph, 220 ms, and one ring of light expands from it.
- Mood change: the title slides up and fades in, 300 ms. The colours cross-fade (built).
- State or layout change: parts slide and fade, 320 ms. The stage changes size smoothly.
- A pad note: the field flashes (built) and one ring of light leaves it.

### Light and bokeh
- Raised surfaces keep one highlight. On press it dims; on release it returns.
- Bokeh: six to eight soft discs of light that drift slowly behind the glass, a little brighter for a moment at each pad note. Until row V1 they are a CSS layer (radial gradients, transform only). In V1 they move into the canvas as the base layer of every scene.

### Limits
- Animate transform and opacity only. The one exception is the stage size.
- No blur filter, no backdrop blur, no animated box-shadow (cross-fade two layers instead).
- Nothing longer than 320 ms, except colour and bokeh drift.
- `prefers-reduced-motion` and the low motion setting: no springs, no sweeps, no bokeh drift; fades only.
- An animation never delays a sound.

### Taps and notes that arrive (row ESC-4, 24 Dec 2026)
- A target is 44 px high or more; the control is drawn as before (`.reach` in `front/parts.css`).
- A view that leaves takes no touch from the moment it leaves. The tap is for what the person sees next.
- When a tap moved something, a second tap at that place within 0.35 s does not go to another control. The same control hears each tap.
- In See, the touch that brings the controls back does nothing else, and nothing goes away under a finger that is down.
- A note of the hand sounds in full, also while the music fades out after a pause. The first note of a page sounds when the finger lifts: a browser gives no audio before that.
- Each pause has its whole fade, also after a fast pause and play (Pedro, 24 Dec 2026).
- When the system took the audio while the music plays (a phone call), the first tap on play brings the music back, and the next one pauses (Pedro, 24 Dec 2026).
- For a screen reader the play button says what a tap does: "Play" or "Pause" (Pedro, 24 Dec 2026).

### Play layout
In the Play state the "Pattern change" card slides out and gives its space to the stage. The pan grows to fill the free space (limit: the screen width less the side padding), so the tone fields are larger targets. On return to Listen the card slides back.

## 9. Not in v1
Video clips. WebGL. 432 Hz or binaural beats. Sampled handpan. Background playback. Tracking of sessions. A custom colour picker.

## 10. Files
```
engine/breath.js   the clock (pure, tested)
engine/gen.js      melody (pure, tested)
engine/pan.js      handpan voice, scales, bus
engine/ambient.js  ambient layers
engine/moods.js    melody moods, scene name
engine/visual.js   the six scenes, and what a frame of them gets; the canvas loop is lib/instruments/scenes.js
engine/scenes/     one file for each scene
engine/capture.js  the capture hook, loaded only with ?capture=1
engine/look.js     what a theme of the page can say, with the answer of esc for each; a theme can have settings under a key of its own
engine/rows.js     the settings as rows, for a theme that asks for it
front/theme.js     the theme of esc: empty
engine/theme.js    palettes
engine/store.js    settings
engine/haptic.js   vibration patterns
engine/main.js     wiring only: the steps of the breath's cycle, the sound, what each part says
engines/           clock, sound start, stage, haptics, pitch, wake lock, random: shared with other apps, no look (copies)
lib/               behaviour with no look (copies): choices, the sheet, sliders with their tenths, the eye, the pan, the breath ring and
                   the halo, the slide view (bands), the canvas of the scenes, the hidden controls of See, from apcanario/toolkit with its lock
front/parts.css    the look of the parts; style.css has the look of the page
```


## 11. Simpler esc (Pedro, 20 Dec 2026, evening)
His words: "Someone in panic needs a simple fix, not a circuit board." Mock-ups he approved ("Incredible!"): `docs/archive/2026-12-20-mock-simplify/`. Plan: `docs/archive/2026-12-20-plan-simplify/index.html`. Where this section and an earlier section disagree, this section applies.

### 11.1 Home
- Top row: the word "esc" (a label, not a button), a settings button (round raised glass, sliders icon, `aria-label="Settings"`), the eye button.
- Then: title, scale line, the pan, the mood row, the bottom switch and the play button. Nothing else.
- Moved into the settings sheet: the ambient chips, the Pattern change slider with its word and "next", the pad layout (Tap or Slide).
- Removed from the screen: the breath pill in the top row.
- The stage takes the freed space in all three states. The Play layout of §8 stays.

### 11.2 Settings sheet
Order: Sounds (six chips, any mix) · Background (slider, its word; §14) · Pace of change (slider, word, "next") · Colour (swatches, 11.5) · Scene. Then one row "More" that unfolds: Pad (Tap, Slide), Haptics, Stop after, Play starts, Motion, Auto-hide in See. Removed: Breath pattern, Breath length, Breath guide. The medical-device line stays as the last line, and ends with a link, "Privacy policy" (row PL-8): it opens https://apcanario.github.io/esc/privacy.html in the browser, for Google asks for a way to it inside the app.

### 11.3 Breathe by need
Breathe shows one question, "What do you need?", and four cards. One tap on a card starts it. No pattern names, no length choice.

| Card | Line on the card | Pattern (§3) | Length |
|---|---|---|---|
| Panic | Small, slow breaths through the nose. No deep breath. | `small` | 5 min |
| Calm down | Two breaths in, one long breath out. | `sigh` | 5 min |
| Unwind | In for 4, out for 6. Slow and even. | `settle` | 5 min |
| Sleep | Long, slow out. The sound fades. | `settle` | 10 min |

- While it runs: the ring, the word, the card's name and the time left. A tap on the ring stops it and returns to the cards.
- At the end: the ring rests and shows one button, "again". It restarts the same card. The sound continues, except Sleep.
- Sleep: the colours cross-fade to Night at the start; in the last 60 s the sound fades out, then stops.
- On a stage too low for four cards one under the other (a phone on its side) they stand two by two over the width of the screen; lower still, they scroll.
- `box` and `478` stay in `engine/breath.js` and its tests. No control reaches them.
- Lengths: Balban et al. 2023 (5 minutes a day of cyclic sighing); Bentley et al. 2023 (sessions under 5 minutes were tied to no effect; longer than 5 minutes added nothing). The 10 minutes of Sleep is a design choice with no study behind it. No card makes a health claim.
- Settings keys `breath`, `len`, `vibrate`, `words` leave `engine/store.js`; saved values of them are ignored. The guide's vibration follows the Haptics setting. The words are always shown.

### 11.4 Scenes only in See; the note pulse
- With the controls visible, the canvas does not draw and no bokeh drifts. The background is the still gradient.
- The eye starts the scene and hides the controls. A tap brings the controls back and stops the scene (its last frame fades out in 320 ms).
- In See during Breathe, the ring and the word stay over the scene.
- Every note, from the engine or from a touch, sends one line ring out of its tone field: a 1.5 px white line, from the field's size to 2.4 times it, opacity 0.9 to 0, 700 ms, ease-out. Transform and opacity only. This is the one more exception to the 320 ms limit of §8. With low motion: opacity only, no growth. Haptics stay for the user's touch only.

### 11.5 Colour
- A palette has three or four colours. Scenes and CSS use `c[i % c.length]`; never a fixed 3.
- New palettes: Sunset `#6a2c91 #e8457a #ff9a4a #ffd27a` (base `#2a1040` to `#5a1f2e`), Reef `#2f6fe0 #27c4c9 #f07fb0 #ff9e80` (base `#12285e` to `#17506a`), Aurora `#1f9c8f #5ad17a #8a5fd6` (base `#0a2433` to `#1a1f4a`). Each palette now carries its own two base colours; the fixed blue base under every palette goes.
- Follow mood: Calm Lagoon, Relax Reef, Happy Sunset, Energy Dusk, Mystic Aurora, Sleep Night.
- The Colour setting is a grid of swatches (the palette's gradient, its name under it), not text chips.
- The look rule "blue, aqua and green gradients" becomes "the palette's gradient". `CLAUDE.md` is updated in the same row.

### 11.6 Denser scenes
Rule for all six: the scene fills the screen; every mark is born, lives and fades, so the scene never fills up and never stops; where a mark is born comes from the seed and the time, so the maths stays pure. Budget: at most 4,000 line segments and 80 gradients a frame at half resolution; `tools/look.py` prints the mean draw time of each scene and a row fails over 12 ms on the build machine. No blur. Reference frames: `esc-mock-04.jpg`.

| Scene | What it draws now |
|---|---|
| Tide (Calm) | About 30 wave lines over the whole height, of varied weight and brightness, and about 70 short glints that fade in and out |
| Rings, was Ripples (Relax) | Each note is a set of 4 to 7 rings that spread and fade, with a bright core at birth; with few notes, seeded drops keep at least 6 sets alive |
| Light (Happy) | A sun with about 56 slow rays and 8 thin halo rings; below a horizon, about 230 glints on water that fade in and out |
| Wind, was Dunes (Energy) | Streaks along a wind field, each fades in and out along its length; as many as the budget allows (aim 250 streaks of 16 segments) |
| Ink (Mystic) | Five lines. Each draws itself for 60 % of its life, rests, then fades out; a new one is born as an old one ends. Width follows speed, like a brush; the head glows |
| Drift (Sleep) | About 150 stars and five aurora curtains that sway very slowly |

### 11.7 Desktop (row DT-4, 27 Dec 2026)
Pedro, 27 December: "add desktop layouts for each app to the plan". "The ux is the same always, the ui adapts": the same tasks, words and order as on a phone, and nothing new on the page.
- It begins at a window 900 px wide and 560 px high. Below that nothing changes. A phone on its side is wider than 900 px at times, but lower than 560, so it keeps its own view.
- The page is 1200 px wide at most, with an equal space on the left and on the right, on a grid of two equal halves. The controls stand in one row: the moods in the left half, the mode bar and play in the right half.
- The stage has the whole height above the controls. What is round (the pan, the ring) stands in its middle, 800 px at most, and never lies under the title. What is a rectangle (the four cards two by two, the slide view) begins under the title and takes the width.
- The settings are the same sheet from below, 880 px wide. The ten colours stand in one row, and the seven scenes too.
- No text is under 14 px.
- A mouse does what a finger does: it taps, slides over the pan and the slide view, and drags the sliders. All of it has keys too. The bands of the slide view are buttons now, as the fields of the pan: one stop of Tab, the arrows choose a note, Enter and Space play it. The other buttons of a mouse play nothing.
- The ring of a note (§11.4) leaves a wide band as far to the sides as up and down, so that it does not cross the whole page.

## 12. A formula for each mood (Pedro, 20 Dec 2026, 20:38)
Pedro was not satisfied with the melodies of 0.22, asked Gemini for a way to improve them, and ordered its brief to be followed as written: `docs/archive/2026-12-20-gemini-melody-brief.md`. That brief is the specification of this section; the numbers of each mood are in `engine/moods.js` (`formula`). This section replaces the melody line of §2 ("it repeats, mutates").

- Each mood has its own rules instead of one random walk: a beat group (Relax and Mystic count in threes, the others in fours), 2 to 4 chords, stable notes, a contour over the breath (arch, pendulum, ascend, ostinato, wide, descend), weights for how far a note moves, and its own gestures and attack.
- Rhythm: a Euclidean pattern over the steps of the breath, turned by whole groups; a ding on step 0; sometimes a soft ding where the out-breath starts; soft pickups one step before a strong note. Holds are as in §3.
- Notes: chosen by weight from the mood's scale. Chord notes are preferred; small moves are preferred; a leap is followed by a step back; the contour pulls; two notes a semitone apart are kept out of each other's time window (weight × 0.02, so it is rare, not impossible); Energy favours E♭ to F♯.
- Gestures: a second note with the other hand at a consonant interval (3, 4, 5, 7 or 12 semitones), 14 ms later; ghost taps only on an empty step before a strong note.
- Phrase: one base (rhythm and seeded numbers) is read four ways, A, A', A, B. The chord moves on each breath. A' and B vary the last two notes; B ends on a stable note. The base is never changed, so A returns. The pace-of-change slider still sets when a new base comes; each fourth change still has one near-silent breath first.
- Timing: each event has its own offset from the seed (the mood's swing on odd steps, plus -4 to +10 ms). `engine/main.js` uses no `Math.random()` for the melody.
- Voice: each tone field sounds on its side (even fields left, odd fields right, pan 0.32); the two highest partials are lower from G4 up (to 0.55 at D5); the attack time and the hand noise come from the mood.
- Sleep has 16 steps, density 0.22 and 6 tone fields (was 8, 0.34, 5).
- Not changed by this section: the note pace. It stayed near 0.5 to 1.1 notes a second (measured, `docs/archive/2026-12-20-g1-four-cycles.txt`). §15 changes it, and replaces the Rhythm and Gestures lines above.

## 13. The voice: thump, twang, tail (Pedro, 20 Dec 2026, 21:01)
His words: the handpan "needs more tail end"; "a bit more twang when it hits on the attack, so that it sounds a little bit more metallic on the way in"; "because it's played by hand, the attack needs to be a little bit muffled, but it needs to have a metallic twang that is kind of sharp cutting through it after that little muffled thump of the hit"; then "a tail end with some decay and some release", because "it's ending too abruptly and too early". The voice stays synthesised ("It's fine if we generate it with our engine").

A strike in `engine/pan.js` has three parts, in this order:
- Thump: noise under 600 Hz, 60 ms. It replaces the bright click of 0.23. Its level follows the mood's `tapGain`.
- Twang: two short tones that are not in tune with the note (5.4 × the note, kept between 1,800 and 5,200 Hz, and 1.47 × that), 10 ms after the thump, gone in 0.24 s and 0.15 s. Harder hits and brighter moods ring more.
- Tail: the two body tones last 6.5 s (9 s for the ding), were 3.8 s (5.5 s); they drop to 0.38 in the first 0.3 s and then ring out slowly. The upper tones last 3 to 3.6 s, were 2 to 3 s.
The numbers are a first setting from his words, not from a measurement. His ears decide.

## 14. Background level and clean sound (Pedro, 20 Dec 2026, 20:23 and 21:04)
His words after the phone test of 0.22: "either the ambient sounds are lower because they are very loud on the mix, or there should be a mix fader"; "I've noticed some crackles and pops". Both are built.

### 14.1 Background
- One slider "Background" in the settings sheet, under the sound chips, with a word: off, faint, soft, present, full. It is the one fader of the app; "no faders" stays for the rest.
- Value 0 to 100, saved (`bg` in `engine/store.js`). Gain of all layers together = (value / 100)². Default 70.
- The layers now enter after the limiter (`bus.master`), not through it. Measured in 0.24: the limiter raised the layers by about 5 dB and pressed their peaks (leaves: peak × 1.2 for level × 1.7), so the layers and the pan pumped each other.
- So 100 is about 5 dB under the level of 0.22 and the default 70 is about 11 dB under it. Louder than 100 is not offered: with no limiter the leaves recording would clip.
- Feel as the other slider (§8): the thumb grows, the fill glows, one short vibration for each 10 % crossed.

### 14.2 Clean sound
- A note of the engine never starts in the past: its time is at least 20 ms after the clock's now. The engine schedules 0.6 s ahead (was 0.3 s).
- A recording is a ring: its last 2 s are laid over its first 2 s with equal power, and the browser loops it. No timer has to be on time.
- At most 16 notes are alive at once (`MAX_VOICES`); the oldest fades in 30 ms and stops.
- `tools/look.py` renders each mood for 60 s with all layers at Background 100 and fails on a peak over 0.9, a sample over 0.98 or a step over 0.3 between two samples.
- What the check cannot show: a fault that only a phone has (a slow processor, its speaker, its audio driver). Rain and leaves are also sounds that crackle by nature.

### 14.3 The recordings fade in (Pedro, 25 Dec 2026: "Fade in the real ones")
- At play the drawn (synthesised) rain and waves start at once. When a recording is loaded and decoded, it fades in over 10 s while the drawn sound fades out, with equal power, and it stays. The drawn sound stops after the fade.
- The fade is before the gain of the layer, so a mood, a sound that goes or comes, and a pause in the middle change nothing in it.
- With no net the drawn sounds stay, as before.
- Leaves, birds and river are loaded when the settings open the first time (decided by the run, not by Pedro). One that is chosen before its recording is there starts drawn and fades over too.

## 15. Three hands, 16th-note grooves (Pedro, 20 Dec 2026, 21:27)
Pedro took the melody to Gemini a second time and ordered its second brief to be worked: `docs/archive/2026-12-20-gemini-groove-brief.md`. That brief is the specification of this section; each mood's numbers are in `engine/moods.js`. It names four faults of 0.23: the steps were too slow for a groove (625 to 833 ms), the Euclidean rhythm fell on the beat, almost nothing was played with two hands, and the moods differed too little. This section replaces the Rhythm and Gestures lines of §12 and the note pace of row M1. The rest of §12 (chords, contour, interval weights, semitone guard, A, A', A, B) and all of §13 and §14 stay.

- Steps are 16th notes. At speed 1 a 10 s breath has 48 steps (Calm, Relax, Mystic: 208 ms), 64 (Happy, Energy: 156 ms) or 32 (Sleep: 313 ms). A step is never shorter than 0.12 s. The count is a whole number of the mood's groups (6 or 8).
- Speed: there is one slider. It still sets how often the phrase changes, and it now also sets the speed: the mood's steps × its `speedRange`, the low end at "still", 1 at the slider's default (30), the high end at "restless". A new speed starts at the next breath, with a new phrase, never inside a bar.
- Left hand: `bassCell` repeats in each bar. Step 0 is the ding. The start of the out-breath is a second anchor. The other steps of the cell are a soft ding, a low tone (fields 0 to 2) or silent; the choice is fixed in the phrase. `tapCell` gives shell taps, as many as `ghostProb` lets through, never on a step with a note.
- Melody: a fixed part of `melodyCell`, so the groove returns in A, A', A, B. Over or next to a low note the melody stays on fields 2 and up. Sleep has 2 to 4 sounding steps in a breath. Mystic's second bar never repeats its first.
- Two hands: on step 0, the out-breath anchor and the first step of a bar, the ding often sounds with an upper chord tone (`dingDyadProb`); on a melody accent a second tone often sounds with the other hand at 3, 4, 5, 7, 8, 9 or 12 semitones (`dyadProb`). The second hand is `strumMs` late. Sleep rolls two or three chord tones on step 0.
- Rolls between the steps (`rollProb`, `rollStyle`): Calm one soft note before an accent; Relax a wave of chord tones; Happy and Energy one or two fast notes upward with the hands in turn (Energy crosses E♭ and F♯); Mystic three or four chord tones 95 ms apart, then 4 to 6 silent steps; Sleep one very soft high tone after a rolled chord. No roll note lands in a hold.
- The semitone guard is now a rule, not a weight: a tone a semitone from a tone inside the window is not chosen while any other tone is free. It also covers the second hand, the low tones and the rolls.
- Loudness: step 0 (0.85) > melody accent > off-beat answer > tap (0.18 to 0.36). The breath moves it a little.
- Tail: each event has `decay`: 1.0 to 1.1 for dings and two-hand notes, 0.85 for off-beat answers, 0.6 to 0.7 for roll notes. `engine/main.js` multiplies it by the mood's `decayScale` and by √(step ÷ 0.21 s), kept between 0.6 and 1.15; `engine/pan.js` multiplies every tone's length by the result, kept between 0.35 and 1.5. The body tones keep the two-stage tail of §13. So the lengths of §13 (6.5 s, 9 s) are now the lengths at decay 1.
- Room: the reverb level is the mood's `wet`: Energy 0.20, Happy 0.28, Calm 0.44, Relax 0.50, Mystic 0.62, Sleep 0.68 (was 0.42 for all).
- Measured at speed 1, Settle, 20 seeds × 20 breaths (`docs/archive/2026-12-20-g2-measured.txt`): events a second Sleep 0.7, Mystic 1.8, Calm 2.5, Relax 3.3, Happy 5.0, Energy 6.2. At the slow end: Sleep 0.7, Mystic 1.4, Calm 2.0, Relax 2.5, Happy 4.0, Energy 4.9. Sleep and Mystic are under the 2 a second of row M1 because the brief asks for them to be sparse.
- The numbers are the brief's, not from a measurement of a player. His ears decide.

