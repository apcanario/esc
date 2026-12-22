P12 (the shared pipeline): DONE
Ran in: C-cloud, Sonnet
Did: template, guard, board, gate and release files of toolkit v0.26.1; 13 rows in backlog/; store listing in fastlane/; `release: page ready`; versionName without the run number. One pull request from restructure/P12.
Evidence: docs/CHANGELOG.md, 2026-12-22; docs/archive/2026-12-22-v29-before-pipeline/.
Not verified: the APK and the page on a phone; a release (none was opened); the check `guard` on GitHub (it reports after the merge and the ruleset script).
Rulings: in the changelog entry.
For Pedro: (1) merge the pull request. (2) On the laptop, once, from a clone of apcanario/toolkit: `sh guard/ruleset.sh --apply esc`. (3) `python3 .agent/board.py next` gives the rows that wait for you, one at a time (9 now).
NEXT: nothing is ready on the board. It waits for Pedro's answers.
Where: phone, https://apcanario.github.io/esc/ | Model: none | Other place: none
Paste:
  Read AGENTS.md. What I heard in esc: <thump, twang, tail, Background, crackle>
Notes:
