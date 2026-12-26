# esc on Google Play

Everything the Play Console asks for in the store listing, ready to paste or upload. Method of `apcanario/rdr`'s `store/`. The icon and the feature graphic are written by `python3 tools/make_icon.py`; the screenshots by `python3 tools/make_store.py` after `npm run build`, from the built app in `dist/`. Rerun them when the look changes.

esc is free: no price, no ads, no in-app purchases, no account, no data leaving the phone.

## Graphics

| Play Console field | File | Spec |
|---|---|---|
| App icon | `../fastlane/metadata/android/en-US/images/icon.png` | 512 x 512 PNG, no alpha; Play rounds the corners |
| Feature graphic | `../fastlane/metadata/android/en-US/images/featureGraphic.png` | 1024 x 500 PNG, no alpha |
| Phone screenshots | `../fastlane/metadata/android/en-US/images/phoneScreenshots/01-listen.png` to `05-settings.png` | 5 of 1080 x 1920 (9:16) |
| 7-inch tablet screenshots | `../fastlane/metadata/android/en-US/images/sevenInchScreenshots/` | 2 of 1296 x 2304 (9:16) |
| 10-inch tablet screenshots | `../fastlane/metadata/android/en-US/images/tenInchScreenshots/` | 3 of 2560 x 1440 (16:9) |

The screenshots (0.29, 26 December 2026; the tablets show 01, 03 and 04): 01 Listen (Calm on Lagoon, the pan), 02 Play (Relax on Reef, the pan grown), 03 Breathe ("What do you need?" and the four cards, Happy on Sunset), 04 See (Energy, Wind, the controls hidden), 05 the settings sheet (sounds, background, pace of change, the colour swatches, scene; Mystic on Aurora). The scene shows only in See (SPEC §11.4), so 01 to 03 have the still gradient behind the glass.

The launcher icon in the APK is the same art: adaptive background (the lagoon gradient) and foreground (the pan), monochrome for themed icons, legacy square and round, every density, under `android/app/src/main/res/mipmap-*`.

## Store listing

The text is in `../fastlane/metadata/android/en-US/`, one file each: `title.txt` (30 characters), `short_description.txt` (80), `full_description.txt` (4,000). `python3 scripts/release/release.py listing` checks the lengths and the picture sizes.

**Category:** Music & Audio. **Tags:** relaxation, ambient, breathing.

**Pricing:** Free. **Contains ads:** No. **In-app purchases:** No.

## Privacy

The privacy text is `privacy.md`. Play needs it at a public address, and that is the page that the site serves: https://apcanario.github.io/esc/privacy.html (`privacy.html`, made from this text).

The answers for each form, with the proof from the code, are in `forms.md`: data safety, content rating, target age, health, ads, app access, category.

**Contact e-mail:** pedro.canario.92@gmail.com (public, the address of the other apps).

## What is missing

- **A signed bundle.** The APK on GitHub is debug-signed (`android/app/debug.keystore`, public) and must not go to the store. `release.yml` makes the bundle as soon as the four secrets are there (backlog row 13).
- **`android:allowBackup` is `true`** (`forms.md`, Backup). Set it to `false` before the first bundle.
- **The short description says "Free, no ads".** Google's rules for a listing advise against the price in it. A version without: `Handpan, slow breathing and calm visuals, one tap away.` The words are Pedro's to change. The feature graphic had a line of the same kind; it is out.
- **A way to the privacy page inside the app.** Google asks for it from every app. A line in the settings that opens the page is enough. Not built: this kit changes nothing in the app.

## Pedro's steps

1. **Secrets.** https://github.com/apcanario/esc/settings/secrets/actions: `ANDROID_KEYSTORE_B64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`, the upload key that the other apps have. `release.yml` reads these four names.
2. **Release.** A session opens the release pull request with `release.py`; his merge builds the signed bundle. It is `release-aab` at the bottom of the last run of `release`: https://github.com/apcanario/esc/actions
3. **Create the app.** https://play.google.com/console, *Create app*: the name, **App**, **Free**, accept the declarations. The package name `com.apcanario.esc` can never change after the first upload.
4. **Listing.** *Grow users > Store presence > Store listings*: the text and the pictures. *Store settings*: category, tags, contact e-mail.
5. **Forms.** *Monitor and improve > Policy and programs > App content*: copy `forms.md`.
6. **Closed test.** *Test and release > Testing > Closed testing > Create new release > Upload* the bundle, and accept Play App Signing. At least 12 testers, in for 14 days without a break (https://support.google.com/googleplay/android-developer/answer/14151465).
7. **Production.** *Dashboard > Apply for production*.
