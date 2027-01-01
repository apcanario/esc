---
id: 13-signing-secrets-under-the-names-release-yml-read
type: code
size: S
state: waiting
blocked_by: []
touches:
needs_pedro:
place: phone
model:
done_when: The four ANDROID_* secrets are in the repo settings, or Pedro says no signed bundle is wanted
claim:
waits_for: hikite: its MVP, then rlx on Google Play
---

# Signing secrets under the names release.yml reads

`release.yml` signs a bundle only with `ANDROID_KEYSTORE_B64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`. `apk.yml` reads `ESC_KEYSTORE_B64`, `ESC_KEYSTORE_PASSWORD`, `ESC_KEY_ALIAS`, `ESC_KEY_PASSWORD`. GitHub does not show a saved value: take the values from where you keep the key. An agent could not list the secrets of the repo, so it is not known if the `ESC_*` ones exist. Without the four `ANDROID_*`, a release is made and its bundle is not signed.

## For Pedro
Device: phone
App: browser, github.com/apcanario/esc, Settings, Secrets and variables, Actions
Button: New repository secret (once for each of the four names)
Paste: the names ANDROID_KEYSTORE_B64, ANDROID_KEYSTORE_PASSWORD, ANDROID_KEY_ALIAS, ANDROID_KEY_PASSWORD, each with its value from your own copy of the key
You see: the four names in the list of repository secrets
Minutes: 10

**Answered.** Pedro, 25 December 2026, on a card, "Does an app go on Google Play now?": "rlx first". Pedro, 1 January 2027: the Play Store waits at least until hikiteOS has its MVP. So nothing is asked of him now. Then write again `needs_pedro: Will you save the upload key values again under the four ANDROID_* secret names?`
