ESC-4 (taps that were lost, a note that was cut, row 14 of the backlog): in `main` (pull request #20); its three answers of Pedro (rows 16 and 17): DONE on the same branch, a second pull request.
Ran in: C-cloud
Did: the faults of row 14, and what a fresh agent found when it tried to lose taps and notes on real time; a case and a planted fault for each; the record of the looks and the behaviour written again from `23d8d51`.
Evidence: docs/CHANGELOG.md, 2026-12-24, the first entry; `npm run front`; docs/archive/2026-12-24-esc-4/.
Not verified: a phone, the APK, Safari, Firefox (the old value of a slider is simulated), a screen reader; how it sounds.
Rulings: in the changelog entry.
For Pedro: (1) on the phone: reload the page, and let the first touch be on the pan; then a note right after pause; then a double tap on a Breathe card; then a phone call while the music plays, and one tap on play.
NEXT: the conductor brings `docs/plans/esc-2/lib/` into the toolkit; `hidden-controls.js` changed in this row (a touch that brings the controls back presses nothing; nothing goes away under a finger); `slider-ticks` goes into `slider.js` there. Then in esc: `python3 <toolkit>/ui/take.py --into lib` with each part by name, each file equal byte for byte, and `docs/plans/esc-2/lib/` with its test goes.
Where: C-cloud | Model: strong | Other place: none
Paste:
  Read AGENTS.md and docs/NEXT.md. Take the five parts from the toolkit with the lock; then `docs/plans/esc-2/lib/` and its test in `test/lib.test.mjs` go.
Notes:
