---
id: 23-pl-21-no-android-backup-of-the-settings
type: code
size: S
state: done
blocked_by: []
touches: android/app/src/main/AndroidManifest.xml, store/
needs_pedro:
place:
model:
done_when: android:allowBackup is false in the manifest and the store notes agree
claim:
closed: 2026-12-26
---

# PL-21 no Android backup of the settings

With `allowBackup` true Android can copy the settings into the Google account of the person, and the privacy page says that they stay on the phone. False before the first bundle. Ordered by the conductor of the pipeline, 26 December 2026. Built in docs/CHANGELOG.md, 2026-12-26.
