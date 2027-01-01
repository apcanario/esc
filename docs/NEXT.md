# DT-4 (the desktop layout): DONE on `run/DT-4`, one pull request
Ran in: C-cloud
Did: from a window of 900 x 560 px the pan is larger, the controls stand in one row, the settings are wider, and no text is under 14 px. The phone looks the same. The slide view has keys.
Evidence: docs/CHANGELOG.md, 2026-12-27, row DT-4; docs/SPEC.md §11.7; `npm test`; `npm run front`; the check `gate`.
Not verified: no real computer and no other browser than Chromium. From before (ES-9), seen 1 January 2027: `apk.yml` is green on `main`, and the release `latest` is no draft and has its file.
Rulings: the layout also needs a height of 560 px, so that a phone on its side keeps its own view. The bands of the slide view are buttons now, on the phone too.
For Pedro: look at the pictures in the pull request. Row 04 (is the note pulse seen, 1 minute), row 12 (the mood Energy) and row 32 (one word on the privacy page). Row 13 waits with Google Play.
NEXT: row 30, first in `apcanario/toolkit`, then its copy here. Row 31 comes after the MVP of armory. Row 21 is closed, and esc is live in hikite as escape (HK-42.5).
Where: C-cloud | Model: strong | Other place: the toolkit, for row 30
Paste:
  Read AGENTS.md, docs/NEXT.md and row 30 of backlog/. Repair the part `bands` in apcanario/toolkit, take the copy here, and close row 30.
Notes:
