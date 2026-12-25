# The fresh reader of row ESC-6, 25 December 2026

A fresh agent with the first version of the change and the order to break it. It ran old and new side by side in Chromium, against a server that delays the files (`reader/`: `t.mjs` is the server and the log of the sound sources, `a.mjs` fourteen orders of events, `c.mjs` two visits; they want a clone with a built `dist/` in `reader/old` and `reader/new`).

| What it found | What was done |
|---|---|
| Second visit, a note on the pan and then play: the old app plays the recordings of rain and waves, the new one the synthesised waves. The fetch that was stopped never came into the browser's cache. Proved. | True, and the text of the changelog was wrong. The change was taken out. Now each file is loaded and decoded as before, and only not kept when its stand-in plays. `c.mjs` again: the same recordings, nothing asked of the network. |
| First visit on a slow line: River, chosen at 7 s, played the recording where the old app plays the stand-in, because the line was free. Proved. | Gone with the same repair: 2 of 2 the same. |
| Five sounds chosen, then play: the second fade came 4 s earlier. One run. | Gone with the same repair: 3.6 and 3.7 s after the start in the two. |
| Forced colours: the settings button has other pixels by chance, with the old picture (1 of 24) and more with the new one (9 of 24). | True, and older than this row: the browser takes the mark of the pointer from a button behind the open sheet some milliseconds after a layout. The picture waits for that state now: 24 of 24 equal alone and 24 of 24 with eight at once. |
| No test runs the page that the build makes. | `test/engines.test.mjs` builds it and compares its list with the scripts that the page loads. |
| The build, the shares, the wheel: nothing found. | |

After the repair, the fourteen orders again: 11 the same, 3 not, with 28 pages at once. In these three a sound is chosen in the moment when its file comes. Alone on a quiet machine (`quiet.mjs`), old and new two times each: the same in all three.
