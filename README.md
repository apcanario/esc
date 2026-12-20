# esc

esc, from "escape". A generative handpan soundscape for the phone: melodies in one handpan scale, ambient layers, slow-breath pacing, and a pad to play on top. Sibling of rdr. Lean: plain HTML, CSS and ES modules, Web Audio, no build step, no dependencies.

Run: serve the folder (`python3 -m http.server`) and open `index.html`. Test: `npm test`.

## Parts
| File | Job |
|---|---|
| `engine/pan.js` | Handpan voice (modal synthesis: fundamental, octave, fifth above), scales, reverb and limiter bus |
| `engine/gen.js` | Generative melody: motif, mutation, phrase clock. Pure data, tested in node |
| `engine/ambient.js` | Six ambient layers, any mix: recordings from `audio/`, or synthesised stand-ins |
| `engine/moods.js` | The melody moods: one scale each, melody shape, tone |
| `engine/main.js` | Clock, breath pacing, pad, screen |
| `style.css` | The look: lagoon glass + soft relief |

## How the melody works
One breath cycle is 10 s (6 breaths a minute): loudness rises for 4 s and falls for 6 s. A motif fills one cycle. It repeats, and sometimes one note changes. After N repeats the phrase clock makes a related motif (same rhythm or same notes). Each fourth change is a near-silent cycle and then a fully new motif. The "Pattern change" slider sets N from 30 repeats (5 minutes) to 2 repeats (20 seconds).

Scales and their sources: `docs/scales.md`. History: `docs/CHANGELOG.md`. Dated artifacts: `docs/archive/`.
