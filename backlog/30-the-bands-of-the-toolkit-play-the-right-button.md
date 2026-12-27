---
id: 30-the-bands-of-the-toolkit-play-the-right-button
type: code
size: S
state: inbox
blocked_by: []
touches: lib/instruments/bands.js (a copy of apcanario/toolkit), engine/main.js
needs_pedro:
place:
model:
done_when: the part bands of the toolkit hears the first button of a mouse alone, esc has that copy, and the line in buildPan() that stops the other buttons is gone
claim:
---

# The bands of the toolkit play the right button

Found by the review of DT-4, 27 December 2026. The part `handpan` leaves the other buttons of a mouse alone (`if (!part || e.button) return`) and ends a stroke when no button is down (`if (!e.buttons) return lift(e)`). The part `bands` has neither: a right press plays a note, and when the menu of the browser takes the release, moves with no button down go on playing (simulated, not seen with a real menu). esc stops the press itself in `buildPan()` of `engine/main.js`; another app that takes the part does not.
