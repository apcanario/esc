# esc

esc, from "escape". An instant anxiety relief source for the phone. Four channels: a generative handpan over ambient recordings (ears), a pad to fidget on (hands), guided breathing (breath), calm generative visuals (eyes). Sibling of rdr. Lean: plain HTML, CSS and ES modules, Web Audio, no build step, no dependencies.

Live: https://apcanario.github.io/esc/

## State
Version 0.8 plays: six melody moods (one handpan scale each), six ambient layers in any mix, two pads (in Play the pattern card slides away and the pan grows), slow-breath pacing in the music, from one breath clock (`engine/breath.js`, five patterns). Version 0.8 adds Breathe, the third state of the bottom switch: one ring grows and shrinks with the breath, the word and a count of the phase in its centre, five patterns (Box and 4-7-8 marked optional), a length (1, 3, 5, 10 minutes or open, time left in the header), sound on or off, a short vibration at each phase change; at the end it returns to Listen and the sound goes on. Every control has a press motion and a vibration where the phone supports it (only the user's touch vibrates, never the engine's notes); soft bokeh drifts behind the glass. Version 0.9 adds the settings sheet, opened from the "esc" wordmark: what play starts (sound, or sound and Breathe), the default breath pattern and length, the guide's vibration and words, haptics off, light or full, and stop after 10 to 60 minutes with a 20 s fade. Settings stay on the phone in one `localStorage` key; nothing leaves it. Version 0.10 adds Colour in the sheet: follow the mood's own colours (Sleep turns near black, Night), or one of six palettes for every mood: Lagoon, Deep sea, Forest, Dusk, Sand, Night. Version 0.11 adds the visuals: one canvas behind the glass draws the soft bokeh and a scene while the sound plays, at most 30 frames a second. Calm shows Tide (layered wave lines that rise with the breath), Relax shows Ripples (still water, each note a ring that spreads); the other moods show Tide until their scenes are built. In Breathe the scene follows the breath in full, elsewhere gently. The eye button (top right) is See: the controls fade out, a tap brings them back, and they hide again after 5 s. The sheet gains Visuals: the scene follows the mood or one fixed scene, motion normal or low (half speed, no bokeh drift), auto-hide on or off; "+ See" in Play starts sound, Breathe and See together. Version 0.12 adds two scenes: Happy shows Light (a soft sun that swells with the breath over slow bands of colour that turn from one palette colour to the next), Energy shows Dunes (particles that drift left to right along one wind field over low dune ridges, lifting with the breath); the sheet's scene row gains Light and Dunes. Version 0.13 adds the last two scenes: Mystic shows Ink (one hand-drawn line that draws itself over about 35 s, holds, fades, and a new line begins), Sleep shows Drift (four dark colour fields that move very slowly, dim a little on each out-breath and grow darker over the first ten minutes); Sleep keeps Night as its colours by default. The sheet's scene row gains Ink and Drift; every mood now has its own scene. Version 0.14 is also an Android app: a Capacitor wrap of the same files, full screen, upright on phones, the screen kept on while esc plays, vibration allowed; a debug APK is built on every push (`docs/INSTALL.md`). Version 0.15 has its own icon (the pan seen from above on the lagoon gradient, with a monochrome layer for themed icons) and a Play Store kit in `store/`: icon, feature graphic, five phone screenshots from the built app, the listing text, and the privacy text (no data leaves the phone). Not on the store yet: that needs a release key.

## Why and how it was built
- Why, in Pedro's words (`portfolio/why.md`): "i love handpan music and it relaxes me in my panic moments, and playing music also helps. I wanted something free, and always available that i could use for those moments." And to share it free: "Mental health help should be available to everyone."
- It began as a relaxing handpan soundscape in the style of Malte Marten. The purpose he then named: instant anxiety relief, "not just the handpan".
- How: research first, then questions, then the build. The first four versions were made in one afternoon in one Fable 5.2 chat. From v1 on, a thin Sonnet 5.5 chat runs one fresh Opus 5.5 agent for each backlog row (`docs/RUN.md`).
- Research that shaped it: frequency claims (432 Hz, binaural beats, "1111 Hz") did not hold up and were left out; slow breathing did and is the core. Scales are in only with checked sources (`docs/scales.md`). Recordings are CC0 with a source row each (`audio/README.md`).
- The full story: `docs/HISTORY.md`. Every decision and version: `docs/CHANGELOG.md`. Notes for the case study: `portfolio/notes.md`.

Run: serve the folder (`python3 -m http.server`) and open `index.html`. Test: `npm test`. Look: `python3 tools/look.py`. Android: `docs/INSTALL.md`; the APK is on the release `latest`: https://github.com/apcanario/esc/releases/tag/latest

## Parts
| File | Job |
|---|---|
| `engine/pan.js` | Handpan voice (modal synthesis, tuned to one measured real note), six scales, reverb and limiter bus |
| `engine/breath.js` | The breath clock (SPEC §3): five patterns; phase, word and "size" for any time. Pure, tested in node |
| `engine/gen.js` | Generative melody: motif, mutation, phrase clock. Pure data, tested in node |
| `engine/ambient.js` | Six ambient layers, any mix: recordings from `audio/`, or synthesised stand-ins |
| `engine/moods.js` | The melody moods: one scale each, melody shape, tone, scene |
| `engine/theme.js` | Colour (SPEC §6): six palettes of three colours, follow mood or one palette. Pure, tested in node |
| `engine/store.js` | Settings in one `localStorage` key, inside try/catch. Tested in node |
| `engine/main.js` | Wiring: scheduler, pad, screen |
| `engine/visual.js` | The canvas loop (SPEC §7): half resolution, 30 frames a second at most, bokeh then the scene; a failing scene is dropped, the sound goes on |
| `engine/scenes/` | One file for each scene (Tide, Ripples, Light, Dunes, Ink, Drift), the bokeh, shared colour maths. Pure functions of the frame, tested in node |
| `engine/haptic.js` | Vibration patterns (SPEC §8), one call inside try/catch. Tested in node |
| `style.css` | The look: lagoon glass + soft relief; press, slide and sweep motion, See |
| `tools/build.mjs` | Copies the app's files into `dist/` for Pages and the APK. Not a build step: nothing is changed |
| `tools/make_icon.py`, `tools/make_store.py` | The launcher icons, store icon and feature graphic; the store screenshots from `dist/` |
| `store/` | The Play Store kit: graphics, screenshots, listing text, `privacy.md` |
| `android/` | The Capacitor wrap: full screen, upright on phones, vibration permission, `ScreenPlugin.java` (screen on while playing) |

## How the melody works
A motif fills one cycle of the breath clock. With Settle (the default) a cycle is 10 s (6 breaths a minute) and loudness follows the clock's "size": it rises for 4 s and falls for 6 s. Another pattern changes the cycle length, the steps in a cycle (the mood's steps × cycle ÷ 10, even) and the loudness curve; in a hold only a ding at its start sounds. The synthesised waves stand-in swells with the same "size". It repeats, and sometimes one note changes. After N repeats the phrase clock makes a related motif (same rhythm or same notes). Each fourth change is a near-silent cycle and then a fully new motif. The "Pattern change" slider sets N from 30 repeats (5 minutes) to 2 repeats (20 seconds).

Rules for agents: `CLAUDE.md`. Specification: `docs/SPEC.md`. Queue: `docs/BACKLOG.md`. Scales and their sources: `docs/scales.md`. Dated artifacts: `docs/archive/`.
