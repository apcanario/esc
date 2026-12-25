# The old library in the app of this row, 25 December 2026

`core.js`, `hidden-controls.js`, `instruments/handpan.js` and `instruments/bands.js` of the toolkit at 81103dd, in the tree of this row (no `draws()`).

`npm run front -- --what strokes`:
```
DIFFERENT a tap after a quick stroke is lost
  stroke: from the shell of the pan: 8 of 8 taps after it did nothing
  stroke: over the bands: 8 of 8 taps after it did nothing
  stroke: back, on the pan: 8 of 8 taps after it did nothing
  stroke: back, on the bands: 8 of 8 taps after it did nothing
  stroke: from the edge of the slide view: 8 of 8 taps after it did nothing
DIFFERENT: 0 states (1 s), 0 pictures as in the record, 0 cases of behaviour, 0 long runs with 0 notes, 7 of 7 strokes with a tap after each; 80 s; Chromium 159.0.8154.112
rc 1
```
`npm run front -- --what cases --only see:` (first 60 lines):
```
DIFFERENT behaviour
  3 cases: see: the touch that brings the controls back presses nothing | see: with a card, a tap on the ring brings the controls back, the next one stops the card | see: a finger that stays on the pan keeps the controls
  ## see: the touch that brings the controls back presses nothing
  was     moves #halo opacity 4000ms ease · #moods opacity 320ms ease · #pan opacity 320ms ease · #scene opacity 320ms ease · #sub opacity 320ms ease · #title opacity 320ms ease · body/1/0 opacity 320ms ease · body/1/5 opacity 320ms ease
  was     audio 80 calls, afc79ad13b
  was     vibrates 8 before the sound
  was     audio 72 calls, e249c2c086
  was     vibrates 12 before the sound
  was     moves #eye scale 120ms ease-out · #eye::after opacity 120ms ease · #eye::after opacity 260ms ease · #eye::before opacity 120ms ease · #eye::before opacity 260ms ease · #halo opacity 94.4781869657218ms ease · #halo visibility 0ms after 320ms ease · #moods opacity 320ms ease · #moods visibility 0ms after 320ms ease · #pan opacity 320ms ease · #pan visibility 0ms after 320ms ease 
  was     audio 72 calls, ee8fb0904b
  was     moves #halo opacity 4000ms ease · #moods opacity 320ms ease · #pan opacity 320ms ease · #scene opacity 320ms ease · #sub opacity 320ms ease · #title opacity 320ms ease · body/1/0 opacity 320ms ease · body/1/5 opacity 320ms ease
  was     audio 72 calls, b3ae23f1e5
  was     vibrates 8 before the sound
  was     audio 72 calls, f412fdba7a
  was     vibrates 12 before the sound
  was     moves #eye scale 120ms ease-out · #eye::after opacity 120ms ease · #eye::after opacity 260ms ease · #eye::before opacity 120ms ease · #eye::before opacity 260ms ease · #halo opacity 94.4781869657218ms ease · #halo visibility 0ms after 320ms ease · #moods opacity 320ms ease · #moods visibility 0ms after 320ms ease · #pan opacity 320ms ease · #pan visibility 0ms after 320ms ease 
  was     audio 80 calls, a6ba98242d
  was     moves #halo opacity 4000ms ease · #moods opacity 320ms ease · #pan opacity 320ms ease · #scene opacity 320ms ease · #sub opacity 320ms ease · #title opacity 320ms ease · body/1/0 opacity 320ms ease · body/1/5 opacity 320ms ease
  was     audio 144 calls, 248099513b
  was     vibrates 12 before the sound
  was     moves #eye scale 120ms ease-out · #eye::after opacity 120ms ease · #eye::after opacity 260ms ease · #eye::before opacity 120ms ease · #eye::before opacity 260ms ease · #halo opacity 94.4781869657218ms ease · #halo visibility 0ms after 320ms ease · #moods opacity 320ms ease · #moods visibility 0ms after 320ms ease · #pan opacity 320ms ease · #pan visibility 0ms after 320ms ease 
  was     notes light up 8 places
  was     audio 80 calls, 7b50c54a83
  was     moves #halo opacity 6000ms ease · #moods opacity 320ms ease · #pan opacity 320ms ease · #scene opacity 320ms ease · #sub opacity 320ms ease · #title opacity 320ms ease · body/1/0 opacity 320ms ease · body/1/5 opacity 320ms ease
  was     audio 72 calls, fe8bf75dfc
  was     vibrates 8 before the sound
  was     audio 72 calls, 9f243db86e
  was     vibrates 12 before the sound
  was     moves #eye scale 120ms ease-out · #eye::after opacity 120ms ease · #eye::after opacity 260ms ease · #eye::before opacity 120ms ease · #eye::before opacity 260ms ease · #halo opacity 48.775548883930576ms ease · #halo visibility 0ms after 320ms ease · #moods opacity 320ms ease · #moods visibility 0ms after 320ms ease · #pan opacity 320ms ease · #pan visibility 0ms after 320ms eas
  was     audio 72 calls, 0de078c7da
  was     moves #halo opacity 6000ms ease · #moods opacity 320ms ease · #pan opacity 320ms ease · #scene opacity 320ms ease · #sub opacity 320ms ease · #title opacity 320ms ease · body/1/0 opacity 320ms ease · body/1/5 opacity 320ms ease
  was     audio 72 calls, e3f3cd59ae
  was     vibrates 8 before the sound
  was     audio 152 calls, 3cb506f634
  now     vibrates [10,40,10] after the sound
  now     sound: plays -> off
  now     moves #go/0 opacity+transform 220ms ease · #go/1 opacity+transform 220ms ease · #go/2 ring · #halo opacity 4000ms ease · #moods opacity 320ms ease · #pan opacity 320ms ease · #scene opacity 320ms ease · #sub opacity 320ms ease · #title opacity 320ms ease · body/1/0 opacity 320ms ease · body/1/5 opacity 320ms ease
  now     wake off
  now     audio 9 calls, e40e6da587
  now     moves #eye scale 120ms ease-out · #eye::after opacity 120ms ease · #eye::after opacity 260ms ease · #eye::before opacity 120ms ease · #eye::before opacity 260ms ease · #halo visibility 0ms after 320ms ease · #moods opacity 320ms ease · #moods visibility 0ms after 320ms ease · #pan opacity 320ms ease · #pan visibility 0ms after 320ms ease · #scene opacity 320ms ease · #sub opac
  now     vibrates 15 before the sound
  now     mode: Listen -> Play
  now     moves #mode/0 transform 280ms cubic-bezier(0.3, 0.8, 0.3, 1) · #mode/1 opacity 280ms ease · #mode/2 opacity 280ms ease · #moods opacity 320ms ease · #pan opacity 320ms ease · #scene opacity 320ms ease · #sub opacity 320ms ease · #title opacity 320ms ease · body/1/0 opacity 320ms ease · body/1/5 opacity 320ms ease
  now     audio 1 calls, f516e6c264
  now     moves #eye scale 120ms ease-out · #eye::after opacity 120ms ease · #eye::after opacity 260ms ease · #eye::before opacity 120ms ease · #eye::before opacity 260ms ease · #halo visibility 0ms after 320ms ease · #moods opacity 320ms ease · #moods visibility 0ms after 320ms ease · #pan opacity 320ms ease · #pan visibility 0ms after 320ms ease · #scene opacity 320ms ease · #sub opac
  now     vibrates 15
  now     mode: Play -> Listen
  now     moves #mode/0 transform 280ms cubic-bezier(0.3, 0.8, 0.3, 1) · #mode/1 opacity 280ms ease · #mode/2 opacity 280ms ease · #moods opacity 320ms ease · #pan opacity 320ms ease · #scene opacity 320ms ease · #sub opacity 320ms ease · #title opacity 320ms ease · body/1/0 opacity 320ms ease · body/1/5 opacity 320ms ease
  now     moves #eye scale 120ms ease-out · #eye::after opacity 120ms ease · #eye::after opacity 260ms ease · #eye::before opacity 120ms ease · #eye::before opacity 260ms ease · #halo visibility 0ms after 320ms ease · #moods opacity 320ms ease · #moods visibility 0ms after 320ms ease · #pan opacity 320ms ease · #pan visibility 0ms after 320ms ease · #scene opacity 320ms ease · #sub opac
  now     sheet: closed -> open
  now     scrim: none -> shown
  now     focus: nothing -> #done
  now     told: sheet hidden: true -> false
  now     told: settings expanded: false -> true
  now     moves #menu::after opacity 260ms ease · #menu::before opacity 260ms ease · #moods opacity 320ms ease · #pan opacity 320ms ease · #scene opacity 320ms ease · #scrim opacity 320ms ease · #sheet transform 320ms cubic-bezier(0.3, 0.8, 0.3, 1) · #sub opacity 320ms ease · #title opacity 320ms ease · body/1/0 opacity 320ms ease · body/1/5 opacity 320ms ease
  now     sheet: open -> closed
  now     scrim: shown -> none
  now     focus: #done -> #menu
  now     told: sheet hidden: false -> true
  now     told: settings expanded: true -> false
```
The planted faults (`plant --only ...`) with the new library:
```

> esc@0.29.0 front
> node test/front/front.mjs plant --only a stroke,the pan speaks,nobody speaks,a finger that comes back,the touch that,the controls go,a key does not

found: a key does not bring the hidden controls back
  was     see: true/true -> true/false
  was     moves #moods opacity 320ms ease · #pan opacity 320ms ease · #scene opacity 320ms ease · #sub opacity 320ms ease · #title opacity 320ms ease · body/1/0 opacity 320ms ease · body/1/5 opacity 3...
found: the controls go after six seconds and not after five
  was     moves #moods opacity 172.00000000000003ms ease · #pan opacity 172.00000000000003ms ease · #scene opacity 172.00000000000003ms ease · #sub opacity 172.00000000000003ms ease · #title opacity 1...
  was     vibrates 8
found: the controls go away under a finger
  was     audio 72 calls, 37192c7648
found: the touch that brings the controls back presses what is under it
  was     moves #halo opacity 4000ms ease · #moods opacity 320ms ease · #pan opacity 320ms ease · #scene opacity 320ms ease · #sub opacity 320ms ease · #title opacity 320ms ease · body/1/0 opacity 320...
  was     audio 80 calls, afc79ad13b
found: a stroke on the pan takes the next tap
  stroke: from a tone field: 8 of 8 taps after it did nothing
  stroke: from the ding: 8 of 8 taps after it did nothing
found: the pan speaks for its fields alone and not for its shell
  stroke: from the shell of the pan: 8 of 8 taps after it did nothing
found: nobody speaks for the slide view, which the app draws
  stroke: over the bands: 8 of 8 taps after it did nothing
  stroke: from the edge of the slide view: 8 of 8 taps after it did nothing
found: a finger that comes back to where it began takes the next tap
  stroke: back, on the pan: 8 of 8 taps after it did nothing
  stroke: back, on the bands: 8 of 8 taps after it did nothing
8 found, 0 not found; 99 s
rc 0
```
All of `npm run front` with the new library:
```

> esc@0.29.0 front
> node test/front/front.mjs

EQUAL: 388 states (174 s), 388 pictures as in the record, 130 cases of behaviour, 14 long runs with 4078 notes, 7 of 7 strokes with a tap after each; 274 s; Chromium 159.0.8154.112
rc 0
```
