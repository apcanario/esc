ESC-2 (esc on the shared library): DONE on the branch `restructure/ESC-2`. The app looks, sounds and feels as before; one repair: a key brings the controls back in See.
Ran in: C-cloud
Did: the six engines with the lock; five parts in the form of the library (`slider-ticks`, `hidden-controls`, `breath-ring` with the halo, `bands`, `scenes`), each with contract, bare markup and guide in `docs/plans/esc-2/lib/` and a plain copy in `lib/`; the eye on the `button` of the library; the round pan on the handpan of the library as the last commit of a second branch, `restructure/ESC-2-pan`, with no pull request.
Evidence: docs/CHANGELOG.md, 2026-12-24, the first entry; `npm run front`; `node docs/plans/esc-2/check.mjs`; docs/archive/2026-12-24-esc-2/.
Not verified: a phone, the APK, Safari, Firefox, a screen reader; the five parts in the toolkit's own checks and on its board.
Rulings: in the changelog entry.
For Pedro: (1) rows 15 and 16 of the backlog: a yes or a no to the pan of the library, and to "pressed" on the play button. (2) A yes for the lines in `.agent/gate.toml` that the changelog entry names.
NEXT: the conductor brings `docs/plans/esc-2/lib/` into the toolkit (`ui/lib/` and `ui/lib/instruments/`, `instruments.css` for the bands). Then in esc: `python3 <toolkit>/ui/take.py button choice sheet slider slider-ticks hidden-controls breath-ring bands scenes --into lib` (each file must be equal, byte for byte), and the plain copies have the lock.
Where: C-cloud | Model: strong | Other place: none
Paste:
  Read AGENTS.md and docs/NEXT.md. Take the five parts from the toolkit with the lock; then `docs/plans/esc-2/lib/` and its test in `test/lib.test.mjs` go.
Notes:
