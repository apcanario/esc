# Review by play: quick strokes and the tap after them (ESC-5)

24 Dec 2026. Fresh reviewer. Real Chromium, touch emulation, real time. OLD and NEW got the same strokes.
A tap is lost when there is a pointerup on the button and no click in the wait (mostly 2.5 s; 1 to 1.5 s in the return tests and the second slider test).

## Result

The fault is repaired for strokes that end away from their start. It is **not repaired for a stroke that comes back to its start**.
So the claim "no tap is lost any more" is not true yet.

## Fault 1: a stroke that ends within 5 px of where it began still takes the next tap

Steps: mode Play. Put a finger on the ding. Move 60 px left and quickly back, and lift within 5 px of the start while the finger still moves. Tap a mood at once.
The mood does not change.

| Stroke, then a tap on a mood | NEW lost | OLD lost |
| --- | --- | --- |
| Ding: 60 px out and straight back, ends 2 px from the start | 3 of 3, again 3 of 3 | 3 of 3, again 3 of 3 |
| Ding: ends 3 px on the other side of the start | 3 of 3, again 3 of 3 | 3 of 3, again 3 of 3 |
| Ding: one round circle, radius 40 px | 3 of 3 | 3 of 3 |
| Ding: rub to and fro two times, ends at the start | 3 of 3 | 3 of 3 |
| Slide view: the same four strokes | 12 of 12 | 12 of 12 |
| Slide view: up 60 px and back, ends 1 px from the start | 3 of 3 | 3 of 3 |
| Same as the first, but ends 6 or 8 px from the start (ding and slide view) | 0 of 12 | 12 of 12 |
| Random circles on the pan that end at most 5 px from the start | 7 of 14 | 7 of 14 |
| Random circles that end more than 5 px from the start | 0 of 4 | 2 of 4 |

Not each such stroke loses the tap: some that came back more slowly at the end lost none, in OLD and NEW.

Cause: `noThrow()` in `lib/core.js` asks for each move "is the finger more than 5 px from its start now?". When the finger is back near the start the answer is no.
The last move is then not stopped, and the browser makes a throw of it.
Test of the cause: I changed the rule in memory only (a finger that went more than 5 px once counts as gone until it lifts). The same strokes, on the ding, a field and the slide view: 0 lost of 63.
The checks in `test/front/strokes.mjs` have no stroke that comes back, so they do not see this.

## What I tried and found no fault in NEW

- Random strokes, 5 to 350 px, all directions, 1 to 5 moves, 4 to 25 ms apart; then a tap on a mood, play, mode, settings, eye, a field or the ding. Pan: 0 lost of 60 (OLD 30 of 60). Slide view: 0 of 30 (OLD 15 of 30). In OLD no stroke of 5 to 12 px lost a tap, from 18 px most did.
- Named strokes, 3 times each: one big move, over the edge of the screen, out of the pan over other controls, 4 strokes in a row, a slow start, a cancelled stroke. NEW 0 lost.
- Two fingers (one holds, one lifts first, both stroke, one on the title, one comes back): NEW 0 lost. OLD lost some.
- A stroke that begins on the title, a free place or a mood and goes over the pan: 0 lost in OLD and NEW.
- 844x390, and 320x568 with music: 0 lost in NEW (2 times each stroke). OLD lost most.
- See: a stroke with hidden controls, then a mood: 3 of 3 work in both. With controls shown, then play: NEW 3 of 3 work, OLD 0 of 3. Then the eye: NEW 1 of 1, OLD 0 of 1.
- To Breathe right after a stroke, strokes on the ring, a stroke right after the change back to Play: NEW all work (3 times each).
- Taps that tremble 1 to 10 px on a field, the ding and a mood: one note or one click each, OLD and NEW the same (42 taps each).
- Notes: the same in OLD and NEW in all 90 random strokes, the 18 circles and the named strokes. Vibrations: the same, except that a tap which works in NEW gives its own.
- Scrolling: the sheet scrolls from a heading, a chip and a slider, the same in both (one 1 px difference). The Breathe cards need a scroll only on a very low screen: at 320x440 they scroll 97 px in both. At 320x568 and 844x390 there is nothing to scroll.
- No script error.

## The two sliders: I did not see the fault in esc

- A quick stroke along the slider, then a chip, next or done: 0 lost of 40 in NEW and 0 of 40 in OLD. The value moved each time, 30 to 71.
- Random strokes (40 to 260 px, both ways, also slanted, busy page), then next or a chip: 0 lost of 36 in NEW and 0 of 36 in OLD. The value moved in all 36.
- So "a native range has the same fault" is not shown for esc by my strokes. That does not prove that it can never happen.
- Another thing: a quick stroke down that starts on a slider, or a throw of the sheet, with More open on a low screen, and a tap at once: no click, OLD and NEW the same (8 of 8 each). I think this is the normal stop of a scroll that still runs, but I did not test the cause.

## Not tried

- A real phone, the APK, Safari and Firefox.
- How it looks, sounds or feels: I compared only notes, their strength, vibration calls and clicks.
- Return strokes with music, in See and on the other screen sizes.
- Pinch, more than two fingers, and a screen reader.
