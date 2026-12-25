---
id: 19-the-case-of-the-mouse-wheel-is-red-by-chance-on
type: code
size: S
state: done
blocked_by: []
touches: test/front/cases.mjs
needs_pedro:
place:
model:
done_when: the case waits for the scroll itself and not for 3 s, and is still red with a sheet that does not scroll
claim:
closed: 2026-12-25
---

# The case of the mouse wheel is red by chance on a loaded machine

Found in row ESC-5. The case 'sheet: the wheel of a mouse' in test/front/cases.mjs waits at most 3 s of real time for the first scroll. With 32 pages at once the app of main (66823ad) missed it 3 times of 126, the app of ESC-5 0 times of 134; one full run of ESC-5 was red with other browsers beside it. It is the test and not the app. The test was not changed in that row.
