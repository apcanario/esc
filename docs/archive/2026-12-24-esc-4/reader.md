# What a fresh agent found with its fingers (2026-12-24, row ESC-4)

A fresh agent that did not build the change used esc by touch emulation, on real time and with real audio, old (`3494495`) beside new, on three screen sizes. Two rounds; ten random sessions of 100 s with fixed seeds on the new versions, 2,149 touches, 1,255 of 1,267 notes right. Its scripts were in a scratch folder and are not kept. This is its report made short, and what was done.

## Found and repaired
| Fault | In the old one too | Repair |
|---|---|---|
| The first touch of a page on the pan is silent, and the second plays both notes | yes | the audio is asked again when the finger lifts |
| After Breathe, a tap on the pan within 0.32 s starts a card that fades out | yes | a view that fades out takes no touch |
| In See, the touch that brings the controls back presses what is under it | yes | the part stops the click of that touch |
| A slide that begins on the shell gives 0 or 1 notes | yes | `touch-action:none` on `#pan` |
| In See, the pan goes away under a finger that slides for 5 s | yes | the seconds begin when the finger leaves |
| A double tap on a card starts it and stops it | yes | the rule of the second tap |
| A double tap on More changes a chip, or moves the Background slider from 90 to 50 | yes | the same rule, for a slider too |
| A double tap on `done` or on the scrim acts on what is under it | no, new by the first repair | the same rule; the first shield is gone |
| The slide view hears nothing for 0.32 s after Play | yes | it fades in at once, as SPEC §8 says |
| Notes that waited for the audio sound in one heap | yes | only those of the last 0.25 s sound |

## Found, and it stays
- The first note after a pause is about 5 dB softer in its first 0.1 s. So is the first note of a page, in the old version too. A new limiter opens in about 0.3 s (measured with an offline render).
- A tap in the first 0.3 s after the settings button can hit a setting that comes by (a question for Pedro, backlog row 17).
- After a tap on Breathe, a tap on the pan that is still fading goes to the card that comes.
- A second finger on a button gives no click while the first one rests on the pan: the browser does that.
- A first touch that is held sounds when it lifts: the browser gives no audio before.
- When the system takes the audio while music plays, play needs two taps (row 17). Pause, play, pause within 1.5 s cuts the second fade (row 17).
- A finger that scrolls the settings and begins on a slider moves the slider.

## Tried, and held
Rolls of up to 20 taps a second with one, two and three fingers: one note and one vibration each. 13 controls in the 0.28 s after the settings close, by `done`, the scrim and Escape: 156 of 156 (old: 0 of 156). Notes at 19 delays from 0 to 3 s after pause. Fast play and pause. The targets of 44 px take nothing from a neighbour or from the scroll of the sheet. A phone that turns with a finger down. Enter, Space and the click of a screen reader right after a touch. No script error.

## Not tested
A real phone, its speaker and its delay; an iPhone; the APK; a page that is really hidden; how it sounds.
