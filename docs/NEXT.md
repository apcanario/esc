PL-8 and PL-21 (a link to the privacy policy in the settings; no Android backup): DONE on `sprint/PL-8`, one pull request.
Ran in: C-cloud
Did: the last line of the settings ends with "Privacy policy", which opens the published page in the browser; `android:allowBackup` is false; the store notes agree.
Evidence: docs/CHANGELOG.md, 2026-12-26, the first entry; docs/archive/2026-12-26-pl-8/; test/look.test.mjs; `npm run front`.
Not verified: a phone, the APK, the real Android backup.
Rulings: the record of the front end is written again from the commit of the link (in the changelog entry). That commit must stay in the history of main: merge with a merge commit, not a squash.
For Pedro: rows 01, 02, 04, 07 and 13, as before.
NEXT: row 21: read the minutes of the check in this pull request; it changes the app. Close the row when the check ends within 5.
Where: C-cloud | Model: strong | Other place: none
Paste:
  Read AGENTS.md, docs/NEXT.md and row 21 of backlog/. Read the minutes of the check of the last pull request that changed the app, and close row 21 when it ended within 5.
Notes:
