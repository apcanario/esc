---
id: 27-es-9-the-download-link-and-the-store-checks
type: code
size: S
state: done
blocked_by: []
touches: .agent/gate.toml, .github/workflows/apk.yml, .github/workflows/pages.yml, test/latest.test.mjs, package.json
needs_pedro:
place: C-cloud
model:
done_when: a change of fastlane/ alone runs npm test and the listing check, and starts no page and no app; apk.yml keeps the release latest and replaces its file, and is red when the download does not answer; a test runs that step as it stands
claim:
closed: 2026-12-27
---

# ES-9 the download link and the store checks

A change of the store listing alone ran only a part of its checks, and its merge deployed the page and built the APK for nothing. And the APK build deleted the release `latest` with its tag on each run: in groovebox the likely cause of a release that became a draft, so that the download gave 404. The pattern is pull request 36 of `apcanario/rdr`.
