---
id: 18-take-hidden-controls-js-from-the-toolkit-with-th
type: code
size: S
state: done
blocked_by: []
touches: lib/, docs/plans/esc-2/, test/lib.test.mjs, README.md, docs/SPEC.md, AGENTS.md
needs_pedro:
place:
model:
done_when: python3 <toolkit>/ui/take.py --check lib is green with no line, and npm run front is EQUAL
claim:
closed: 2026-12-25
waits_for: toolkit: the two repairs of hidden-controls.js in main (step LIB-SWIPE)
---

# Take hidden-controls.js from the toolkit with the lock

lib/hidden-controls.js is the one file of lib/ that lib/lock.json does not name. The file in the toolkit (81103dd) does not have the two repairs of row ESC-4: the touch that brings the controls back in See presses nothing, and nothing goes away under a finger that is down. When main of the toolkit has them (its step LIB-SWIPE): python3 <toolkit>/ui/take.py hidden-controls --into lib, after a delete of the file here if the call says that it was edited by hand. Then docs/plans/esc-2/lib/ and its two tests in test/lib.test.mjs go, and the texts in README.md, docs/SPEC.md and AGENTS.md that name the exception. In the same step: draws() in engine/main.js can go when noThrow() of the library does the same. It must keep a finger that went away until it lifts, also when it comes back to its start; it must work for a part with data-controlled; and a pan with touch-action: none on its shell must have it there too. The strokes of npm run front say if it can.

**Prepared in row ESC-6 (25 December), not begun.** At 5acf253 the file of the toolkit still has none of the two repairs; noThrow() has a new third argument (side) and still lets a finger go that comes back.
1. `python3 <toolkit>/ui/take.py hidden-controls --into lib` with the merge commit; the call stops at the file here, so delete lib/hidden-controls.js first. core.js and the other parts come with it. Then `python3 <toolkit>/ui/take.py --check lib`: no line.
2. Compare: `git diff lib/hidden-controls.js` must keep `fingers`, `lift` and `noClick`, or the same by other names; the cases 'see: the touch', 'see: with a card' and 'see: a finger that stays' say it.
3. Delete docs/plans/esc-2/lib/hidden-controls.js with its two tests in test/lib.test.mjs, and the exception in AGENTS.md, README.md and docs/SPEC.md. docs/plans/esc-2/check.mjs reads that folder: look at it in the same step.
4. Take the two calls of draws() out of engine/main.js, then the function, and run `npm run front -- --what strokes` (all 7: 0 lost) and `npm run front -- plant --only 'a stroke,the pan speaks,nobody speaks,a finger that comes back'`. Those four plants name draws(): they need the new place of the repair. If one stroke is lost, draws() stays for that place.
5. `npm test`, `npm run front`: EQUAL, no record written.
