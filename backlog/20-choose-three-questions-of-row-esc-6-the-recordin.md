---
id: 20-choose-three-questions-of-row-esc-6-the-recordin
type: code
size: S
state: done
blocked_by: []
touches: engine/ambient.js, engine/main.js, style.css, test/front/
needs_pedro: Three questions, one letter each: 1 the recordings of rain and waves, 2 the light of a note, 3 the memory of the other recordings.
place: phone
model:
done_when: Pedro said a letter for each, and a row does what he chose
claim:
closed: 2026-12-25
---

# Choose: three questions of row ESC-6 (the recordings, the light of a note, the memory)

What a person hears or sees in another way is Pedro's to choose. Measured in the row ESC-6 (docs/CHANGELOG.md, 2026-12-25; the scripts in docs/archive/2026-12-25-esc-6/).

1. **Rain and waves never play their recordings** when play is the first touch of the page. The synthesised stand-ins start at once, and a layer that has started never changes to its recording, also when it is there after a second. So the rain and the waves that were heard until now are the synthesised ones. Leaves, birds and river do play their recordings when they are chosen after the load. (a, recommended) the recording takes over with a slow cross-fade when it is there. (b) the synthesised rain and waves stay for good, and their two files (2.6 MB) leave the app.
2. **The light of a struck note** is the largest work of the browser while the music plays: 0.57 s of drawing in each second, for it draws the pan and the page again in each frame. With `opacity:1` in the first step of `@keyframes hit` (style.css) each lit field is a layer of its own while it is lit, and that is 0.18 s. At rest each pixel is equal. While a note is lit, up to 50 pixels at the edges differ by at most 10 of 255. (a, recommended) take it, and the proof gets a rule for these pictures with a limit on how many pixels and how much. (b) leave it.
3. **Leaves, birds and river stand ready in the memory all the time** (94 MB), also for a person who never chooses them. They can be made ready when the settings open. Then a sound that is chosen in the first moment after that (0.3 s here; about 1 s on a slow phone, an estimate) comes in that much later. (a, recommended) take it. (b) leave it.

**Answers.**
- Question 1, Pedro, 25 December 2026, 21:49 UTC, on a question card, through the conductor. "Should esc play the real rain and wave recordings?": "Fade in the real ones". So (a).
- Questions 2 and 3: (a) for both, decided by the run and not by Pedro. Each is easy to undo: question 2 is `opacity:1` in `@keyframes hit` (style.css) with its rule `pictures` in test/front/known.json; question 3 is the list that `boot()` gives to `amb.load()` (engine/main.js).
- Built in docs/CHANGELOG.md, 2026-12-25, the first entry.

## For Pedro
Device: phone
App: a chat on apcanario/esc
Button: None. It is one letter for each question.
Paste: esc, answers of row ESC-6: 1 <a/b>, 2 <a/b>, 3 <a/b>
You see: The three questions above this line, each with its recommended answer.
Minutes: 3
