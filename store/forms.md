# esc: the answers for the forms of Google Play

Play Console: **Monitor and improve > Policy and programs > App content**. The words of a form can differ from these; the facts stay the same.

| Form | Answer |
|---|---|
| Privacy policy | `https://apcanario.github.io/esc/privacy.html` |
| Ads | **No**, the app has no ads |
| App access | **All functionality is available** without special access (no login) |
| Target audience and content | **18 and over** only (proposal, as for rlx) |
| Data safety: does the app collect or share any of the required user data types? | **No** |
| Data safety, if it asks more | Nothing is sent, so nothing is encrypted on its way; nothing is kept by me, so there is nothing to delete |
| Advertising ID | **No** |
| Government app | **No** |
| Financial features | **None** of these |
| Health | **Stress management, relaxation, mental acuity**; none of the medical ones |
| News app, if asked | **No** |
| Permissions | `VIBRATE`, for the short buzzes, and `INTERNET`, from the framework; nothing uses the second |
| Health, see above | esc guides breathing for calm, and its text has a card for panic. Google asks each app what health features it has: tick **Stress management, relaxation, mental acuity**. The listing ends with "It is not a medical device", which Google asks for |
| Backup | `allowBackup` is **true** in the manifest: Android can copy the storage of the app (the settings) into the Google account of the person. That is not data that I collect. But the privacy page says that they stay on the phone only: set it to `false`, as grv has it, before the first bundle |
| Type, price | App, **Free**, no purchases in the app |
| Category | **Music & Audio** (the other choice: Health & Fitness) |
| Tags | relaxation, ambient, breathing |
| Contact e-mail (public) | `pedro.canario.92@gmail.com`, the address on the other privacy pages |

**Target age.** Each age group under 18 brings more rules, and a group under 13 brings the Families policy. The age group is not the content rating: the rating stays "for everyone". Leave **Restrict Minor Access** without a tick. The other choice is 13 and over.

## Content rating (IARC)
**Content rating > Start**: your e-mail address, category **All other app types**.

| Question | Answer |
|---|---|
| Violence, fear | No |
| Sexuality, nudity | No |
| Bad language | No |
| Drugs, alcohol, tobacco | No |
| Gambling, or a game like it | No |
| Users can talk, or see content of others in the app | No. A file goes out only when the person saves or shares it |
| Shares the place of the user | No |
| Sells digital goods | No |
| Is a web browser or a search engine | No |

Music, breathing and slow pictures. The card "Panic" is a slow breath, and nothing in it frightens. Expected: the lowest rating in each region (PEGI 3, ESRB Everyone).

## The proof, from the code (26 December 2026)

| Claim | How it was checked |
|---|---|
| No request to a server | `engine/ambient.js` fetches the recordings of the app itself (`audio/`). No other way to make a request in `dist/`, and no address with http |
| No request in use | The built page, played on a phone and two tablet sizes in a browser: each request was for a file of the app |
| What is stored | `localStorage`, one key with the settings. No database, no cookie |

Look at this again each time a library or a permission is added. It was read from the code and seen in a browser.
