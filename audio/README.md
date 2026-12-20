# audio

Recordings for the ambient layers. CC0 files only (no attribution duty).

1. Put the file here: `rain.mp3`, `leaves.mp3`, `birds.mp3`, `river.mp3`, `waves.mp3` (mp3 or ogg, 45 to 120 s, stereo).
2. Name it in `files.json`: `{"rain":"rain.mp3","river":"river.mp3"}`.
3. Add one row to the table: file, source address, author, licence, date.

The engine loops each file with a 2 s crossfade. A layer with no file plays a synthesised stand-in. Brown noise is always synthesised.

| File | Source | Author | Licence | Added |
|---|---|---|---|---|
| `rain.mp3` | https://opengameart.org/content/rain-loopable (file 3 of "Rain OGG.zip") | Ylmir | CC0 | 2026-12-20 |
| `birds.mp3` | https://opengameart.org/content/park-ambiences (`park_ambience_birds.wav`, 13 s to 103 s) | Thimras | CC0 | 2026-12-20 |
| `river.mp3` | https://opengameart.org/content/park-ambiences (`park_ambience_river.wav`, 36 s to 126 s) | Thimras | CC0 | 2026-12-20 |
| `waves.mp3` | https://opengameart.org/content/sea-and-river-wave-sounds (`VistulaShort_0.mp3`, 145 s to 245 s) | RandomMind | CC0 | 2026-12-20 |

Processing: the steadiest section was cut by loudness analysis, then high-pass filter, loudness set to -24 LUFS, mp3. Nobody listened to the files before the commit.

Not found as CC0: leaves, handpan notes. `leaves` and `brown` are synthesised.

Handpan samples (later): `pan/<midi number>.ogg`. Not read by the engine yet.
