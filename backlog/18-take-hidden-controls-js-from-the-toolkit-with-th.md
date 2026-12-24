---
id: 18-take-hidden-controls-js-from-the-toolkit-with-th
type: code
size: S
state: waiting
blocked_by: []
touches: lib/, docs/plans/esc-2/, test/lib.test.mjs, README.md, docs/SPEC.md, AGENTS.md
needs_pedro:
place:
model:
done_when: python3 <toolkit>/ui/take.py --check lib is green with no line, and npm run front is EQUAL
claim:
waits_for: toolkit: the two repairs of hidden-controls.js in main (step LIB-SWIPE)
---

# Take hidden-controls.js from the toolkit with the lock

lib/hidden-controls.js is the one file of lib/ that lib/lock.json does not name. The file in the toolkit (81103dd) does not have the two repairs of row ESC-4: the touch that brings the controls back in See presses nothing, and nothing goes away under a finger that is down. When main of the toolkit has them (its step LIB-SWIPE): python3 <toolkit>/ui/take.py hidden-controls --into lib, after a delete of the file here if the call says that it was edited by hand. Then docs/plans/esc-2/lib/ and its two tests in test/lib.test.mjs go, and the texts in README.md, docs/SPEC.md and AGENTS.md that name the exception. In the same step, if the library calls noThrow() for a part with data-controlled and for the whole pan: the line of esc's own in engine/main.js, buildPan(), can go; the strokes of npm run front say if it can.
