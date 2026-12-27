# ES-9 (the download link and the store checks): DONE on `sprint/ES-9`, one pull request
Ran in: C-cloud
Did: a change of `fastlane/` alone runs `npm test` and the listing check, and starts no deploy and no APK; `apk.yml` keeps the release `latest` and replaces its file; a test runs that step.
Evidence: docs/CHANGELOG.md, 2026-12-27, row ES-9; `npm test`; `python3 .agent/gate.py plan --base origin/main`.
Not verified: the publish step at GitHub: the run of `apk.yml` that the merge starts must be green, and the download must answer. From before (ICON, STORE): nobody saw the icon on a phone; nothing was uploaded to the Play Console.
Rulings: `test` is a part of the gate and `unit.full` is gone, so `npm test` runs one time for each change. From before: no favicon and no web manifest; the 10-inch pictures are upright; captions only from the listing.
For Pedro: row 04 (is the note pulse seen, 1 minute) and row 13.
NEXT: row 21: read the minutes of the check of the pull request of KS-NAME or of ICON, which both changed the app. Close the row when the check ended within 5.
Where: C-cloud | Model: strong | Other place: none
Paste:
  Read AGENTS.md, docs/NEXT.md and row 21 of backlog/. Read the minutes of the check of the last pull request that changed the app, and close row 21 when it ended within 5.
Notes:
