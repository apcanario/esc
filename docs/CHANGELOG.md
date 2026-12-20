# Changelog

## 0.1 — 2026-12-20 — first engine
Chat: Learning Project, model Fable 5.2 (one chat, no agents).

Decided by Pedro
- Name esc, from "escape". New app, same lean rule as rdr.
- Long listening with the screen on. No background audio service.
- Handpan synthesised first, samples later. Ambient layers from CC0 recordings.
- Mood buttons only. Slow-breath pacing only (no 432 Hz switch, no binaural beats).
- Two pad layouts with one toggle. The engine changes the pattern; one rate slider.
- Look: Calm-app feel. From four proposals he asked for a mix: the glass and colours of A (lagoon glass) with the depth and shadows of B (soft relief).

Built
- Handpan voice by modal synthesis, D Kurd and E Amara, reverb, limiter.
- Generative melody with phrase clock, breath pacing, five moods.
- Ambient layers rain, forest, waves, brown noise: file loader with crossfade loop, synthesised stand-ins.
- Pad: tap circle and slide bands. In Listen the pad plays over the melody; in Play the melody stops.
- Screen in the mixed look.

Checked
- `npm test`: 5 of 5 pass.
- Offline render, 40 s for each mood, fastest change rate: peak 0.39 to 0.55, no clipping.
- Headless Chrome at 390 x 844: no script errors.

Not done, and why
- No recordings and no handpan samples in the repo: the build workspace cannot reach the sound archives. Stand-ins play.
- rdr code not reused: a struck modal voice and a one-scale melody share no sound path with rdr's rings and chords. The lessons were kept (limiter, short envelopes, no backdrop blur).
- C# Pygmy scale left out: its note layout was not verified.
- Not tested on a real phone. No APK.

Rejected
- A neural model for the melodies: rules are reliable and lean.
- Backdrop blur for the glass: the background is a smooth gradient, so blur costs frames and shows nothing.

Archive: `docs/archive/2026-12-20-look-proposals/` (A to D, and the mix).
