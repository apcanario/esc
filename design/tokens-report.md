# Token report: esc

Second report, step G4 (2026-12-22). The first one, with the 143 values before it, is `docs/archive/2026-12-22-g4-tokens/tokens-report-before.md`.

`design/tokens.json` is the source. `npm run tokens` writes `tokens.css`; `npm test` fails when the two differ. The set `base` prints on `:root`. `bg` prints on `body` and `sheet-bg` on `#sheet`: `engine/main.js` sets the palette slots on `body`, and a `var()` is worked out where the token stands.

The six slots, `bg` and `sheet-bg` are **not inherited**. A palette fade changes them each frame, and an inherited value gives each element of the page a new style each frame. An element that needs one asks for it: `--c1: inherit` from its parent, or `--bg: inherit`. The kit's `--ks-bg` must follow the same rule, or a fade gets slow again.

## Tokens and their names in the kit

The kit is `ui/` of `apcanario/toolkit` (`contract.json`). A name with an equal meaning is the kit's name without its prefix. "new" means that the kit has no such meaning at its semantic level; the reason is the `$description` in `tokens.json`. A name after "new" is where the value fits.

| Token | Tier | Kit | Reads in style.css |
|---|---|---|---:|
| `c1` | semantic | none (the picked palette) | by a token |
| `c2` | semantic | none | by a token |
| `c3` | semantic | none | by a token |
| `c4` | semantic | none | by a token |
| `b1` | semantic | none | by a token |
| `b2` | semantic | none | by a token |
| `fg` | semantic | --ks-fg | 7 |
| `muted-opacity` | semantic | --ks-muted (as `rgba(255,255,255,.82)`) | 2 |
| `accent` | semantic | --ks-accent | 4 |
| `line` | semantic | --ks-line | 2 |
| `line-sunk` | semantic | new; --k-tabs-border | 2 |
| `surface` | semantic | --ks-surface | 1 |
| `surface-sunk` | semantic | new; --k-choice-track-bg, --k-field-bg | 2 |
| `shadow` | semantic | --ks-shadow | 2 |
| `shadow-sunk` | semantic | new; --k-field-shadow | 1 |
| `shadow-pressed` | semantic | new; --k-chip-on-shadow | 1 |
| `scrim` | semantic | --k-scrim | 1 |
| `font` | semantic | --ks-font, --ks-font-text | 1 |
| `font-display` | semantic | new | 6 |
| `text-s` | semantic | new | 4 |
| `text-m` | semantic | --k-control-size | 4 |
| `text-l` | semantic | new | 3 |
| `control-weight` | semantic | --k-control-weight | 7 |
| `display-weight` | semantic | new | 5 |
| `radius` | semantic | --ks-radius | 1 |
| `radius-pill` | semantic | --k-button-radius, --k-choice-track-radius, --k-tab-radius | 7 |
| `border` | semantic | --ks-border | 5 |
| `gap` | semantic | --k-gap | 5 |
| `gap-wide` | semantic | new | 3 |
| `page-gap` | semantic | new | 1 |
| `page-width` | semantic | new | 1 |
| `sheet-width` | semantic | --k-sheet-width | 1 |
| `press-scale` | semantic | --k-press-scale | 2 |
| `disabled-opacity` | semantic | --k-disabled-opacity | 1 |
| `ease-slide` | semantic | new | 2 |
| `time-press` | semantic | new | 6 |
| `time-release` | semantic | new | 2 |
| `time-morph` | semantic | new | 5 |
| `time-slide` | semantic | new | 4 |
| `time-state` | semantic | new | 29 |
| `time-palette` | semantic | new | 6 |
| `motion-release` | semantic | --ks-ease, --k-motion-release | 5 |
| `motion-sheet` | semantic | --k-motion-sheet | 2 |
| `chip-on-bg` | component | --k-chip-on-bg | 1 |
| `chip-on-border` | component | --k-chip-on-border | 1 |
| `seg-on-bg` | component | --k-chip-on-bg in .k-seg | 1 |
| `seg-on-shadow` | component | --k-chip-on-shadow in .k-seg | 1 |
| `button-pad` | component | --k-button-pad | 1 |
| `card-radius` | component | --k-card-radius | 1 |
| `sheet-radius` | component | --k-sheet-radius | 1 |
| `sheet-height` | component | --k-sheet-height | 1 |
| `more-radius` | component | --k-more-radius | 1 |
| `more-pad` | component | --k-more-pad | 1 |
| `slider-fill` | component | --k-slider-fill | 1 |
| `slider-track` | component | --k-slider-track | 1 |
| `slider-track-size` | component | --k-slider-track-size | 2 |
| `slider-track-radius` | component | --k-slider-track-radius | 2 |
| `slider-track-shadow` | component | --k-slider-track-shadow | 1 |
| `slider-thumb` | component | --k-slider-thumb | 1 |
| `slider-thumb-size` | component | --k-slider-thumb-size | 4 |
| `slider-thumb-border` | component | --k-slider-thumb-border | 2 |
| `slider-thumb-shadow` | component | --k-slider-thumb-shadow | 1 |
| `bg` | semantic | --ks-bg | 1 |
| `sheet-bg` | semantic | --k-sheet-bg | 1 |

64 tokens. The set `desktop` gives eight of them another value from 900 px by 560 px (SPEC §11.7): the three text sizes, `gap`, `gap-wide`, `page-gap`, `page-width`, `sheet-width`. The kit's names with no value in esc: `--ks-on-accent`, `--ks-danger`, `--k-hit` and the focus ring (esc has no text on its accent, no error, no least size of a control, and the browser's own focus ring).

Not tokens: `--at`, `--n` and `--i` (the slider's place, the count and the place of the mode bar). `lib/slider.js` sets the first, `engine/main.js` the others; they are state.

## The palettes are data

The nine palettes of `engine/theme.js` stay there. The user picks one, a mood picks one, the scenes draw with them, and `test/theme.test.mjs` proves them. They are not design values of the page. The token file holds only the six slots (`c1` to `c4`, `b1`, `b2`) with the values before the script runs, which are Lagoon. An `@property` rule cannot read a token, so `style.css` states these six again; `test/tokens.test.mjs` fails when the token file, the `@property` rules and Lagoon differ.

## Values that stay in style.css (and in front/parts.css, since 2026-12-23)

79 distinct values that equal no token (143 before). `extract.py` finds them; its count of lengths does not see a padding that happens to equal a token, for example the 12 px of the `next` button.

| Group | Values | Why they stay |
|---|---:|---|
| Colours of one drawing: the pan, the ding, the breath ring, the tone band, the glow, the sweep, a hit | 27 | Used once, or equal by chance with another meaning |
| Shadows of the same drawings | 15 | Each with its own depth. Two (alpha .4 and .45) are near, not equal, so they do not merge |
| Lengths: paddings, icon sizes, single text sizes, offsets inside a shadow | 33 | Used once, or equal by chance |
| Times: 4 s and 6 s of the halo, 1.4 s of a hit | 3 | The breath and the sound set them, not the look |
| Weight 600 of the word "esc" | 1 | Used once |

Also literal, and not in the count: `.96` of the halo and of a hidden pan (the size at rest, not a press), opacities .55 to .86 used once or twice, `50%`, and `#cfeee9` inside the token `slider-thumb`. Outside `style.css`: the times and rings that `engine/main.js` gives to `animate()`, the mood swatch, the colours of the scenes, the splash and icon colours of Android.

<details><summary>The list</summary>

| Type | Value | Count | Properties | Lines |
|---|---|---:|---|---|
| color | `rgba(200,255,245,.14)` | 2 | box-shadow | 61, 166 |
| color | `rgba(255,255,255,.5)` | 2 | border, box-shadow | 51, 172 |
| color | `rgba(255,255,255,.6)` | 2 | box-shadow, background | 50, 57 |
| color | `rgba(3,40,55,.14)` | 2 | background | 49, 171 |
| color | `#9ff3df` | 1 | filter | 107 |
| color | `#eaf8f5` | 1 | background | 81 |
| color | `rgba(160,255,230,.7)` | 1 | text-shadow | 92 |
| color | `rgba(170,255,232,.75)` | 1 | box-shadow | 84 |
| color | `rgba(180,255,235,.6)` | 1 | box-shadow | 58 |
| color | `rgba(190,255,245,.14)` | 1 | box-shadow | 172 |
| color | `rgba(190,255,245,.16)` | 1 | box-shadow | 50 |
| color | `rgba(210,255,240,.85)` | 1 | border | 131 |
| color | `rgba(220,255,245,.5)` | 1 | background | 129 |
| color | `rgba(220,255,245,.8)` | 1 | border | 170 |
| color | `rgba(225,255,246,.95)` | 1 | background | 58 |
| color | `rgba(255,255,255,.07)` | 1 | background | 171 |
| color | `rgba(255,255,255,.08)` | 1 | background | 49 |
| color | `rgba(255,255,255,.12)` | 1 | background | 57 |
| color | `rgba(255,255,255,.26)` | 1 | background | 171 |
| color | `rgba(255,255,255,.3)` | 1 | box-shadow | 209 |
| color | `rgba(255,255,255,.9)` | 1 | box-shadow | 84 |
| color | `rgba(3,30,45,.4)` | 1 | box-shadow | 61 |
| color | `rgba(3,30,45,.45)` | 1 | box-shadow | 166 |
| color | `rgba(3,30,45,.5)` | 1 | box-shadow | 172 |
| color | `rgba(3,30,45,.6)` | 1 | box-shadow | 50 |
| color | `rgba(3,35,50,.26)` | 1 | background | 61 |
| color | `rgba(3,40,55,.2)` | 1 | box-shadow | 50 |
| dimension | `2px` | 9 | box-shadow, border, margin-bottom, margin, outline, outline-offset, gap | 50, 131, 170, 172, 198, 200, 210, 210 … |
| dimension | `4px` | 8 | box-shadow, margin-bottom, padding, margin | 61, 84, 93, 95, 166, 200, 211, 219 |
| dimension | `10px` | 7 | gap, box-shadow, padding, margin-top, width, margin | 41, 58, 60, 74, 98, 201, 219 |
| dimension | `14px` | 6 | border-radius, box-shadow, transform, padding, font-size, margin-top | 61, 84, 159, 199, 200, 213 |
| dimension | `5px` | 6 | padding, left, top, bottom, margin-left, gap | 94, 98, 98, 98, 105, 208 |
| dimension | `22px` | 5 | padding, box-shadow, height, font-size | 32, 50, 107, 162, 172 |
| dimension | `-2px` | 4 | box-shadow | 61, 61, 166, 166 |
| dimension | `3px` | 4 | box-shadow, margin-top | 61, 84, 163, 166 |
| dimension | `8px` | 4 | box-shadow, margin, margin-top | 61, 166, 200, 211 |
| dimension | `-1px` | 3 | inset | 116, 131, 133 |
| dimension | `11px` | 3 | padding, font-size, border-radius | 95, 202, 209 |
| dimension | `20px` | 3 | border-left, width, padding | 105, 107, 160 |
| dimension | `34px` | 3 | font-size, border-radius | 43, 60, 162 |
| dimension | `36px` | 3 | box-shadow, height | 58, 172, 209 |
| dimension | `7px` | 3 | padding | 164, 199, 208 |
| dimension | `-.5px` | 2 | letter-spacing | 42, 43 |
| dimension | `-10px` | 2 | box-shadow | 50, 50 |
| dimension | `-8px` | 2 | box-shadow | 172, 172 |
| dimension | `1.6px` | 2 | border-right, border-bottom | 215, 215 |
| dimension | `11.5px` | 2 | font-size | 163, 201 |
| dimension | `21px` | 2 | width, height | 228, 228 |
| dimension | `26px` | 2 | font-size, box-shadow | 42, 50 |
| dimension | `40px` | 2 | width, height | 227, 227 |
| dimension | `44px` | 2 | box-shadow, font-size | 50, 173 |
| dimension | `66px` | 2 | width, height | 102, 102 |
| dimension | `-18px` | 1 | box-shadow | 50 |
| dimension | `-4px` | 1 | margin-top | 45 |
| dimension | `1.5px` | 1 | border | 133 |
| dimension | `10.5px` | 1 | font-size | 208 |
| dimension | `12.5px` | 1 | font-size | 164 |
| dimension | `13.5px` | 1 | font-size | 163 |
| dimension | `132px` | 1 | max-height | 160 |
| dimension | `46px` | 1 | font-size | 43 |
| duration | `4s` | 2 | transition | 52, 52 |
| duration | `6s` | 2 | transition | 53, 53 |
| duration | `1.4s` | 1 | animation | 59 |
| fontWeight | `600` | 1 | font-weight | 42 |
| shadow | `inset -2px -2px 6px rgba(200,255,245,.14)` | 2 | box-shadow | 61, 166 |
| shadow | `-10px -10px 26px rgba(190,255,245,.16)` | 1 | box-shadow | 50 |
| shadow | `-8px -8px 22px rgba(190,255,245,.14)` | 1 | box-shadow | 172 |
| shadow | `0 0 12px rgba(160,255,230,.7)` | 1 | text-shadow | 92 |
| shadow | `0 0 14px 3px rgba(170,255,232,.75)` | 1 | box-shadow | 84 |
| shadow | `0 0 36px 10px rgba(180,255,235,.6)` | 1 | box-shadow | 58 |
| shadow | `0 0 4px rgba(255,255,255,.9)` | 1 | box-shadow | 84 |
| shadow | `12px 18px 36px rgba(3,30,45,.5)` | 1 | box-shadow | 172 |
| shadow | `16px 22px 44px rgba(3,30,45,.6)` | 1 | box-shadow | 50 |
| shadow | `inset 0 -18px 30px rgba(3,40,55,.2)` | 1 | box-shadow | 50 |
| shadow | `inset 0 0 0 1px rgba(255,255,255,.3)` | 1 | box-shadow | 209 |
| shadow | `inset 0 2px 1px rgba(255,255,255,.5)` | 1 | box-shadow | 172 |
| shadow | `inset 0 2px 1px rgba(255,255,255,.6)` | 1 | box-shadow | 50 |
| shadow | `inset 3px 4px 8px rgba(3,30,45,.4)` | 1 | box-shadow | 61 |
| shadow | `inset 3px 4px 8px rgba(3,30,45,.45)` | 1 | box-shadow | 166 |

</details>

## Contrast (`contrast.py`, exit 1)

Same colours and same ratios as before this step; only the names changed (`white` is `fg`, `mint` is `accent`).

| text | ground | ratio |
|---|---|---:|
| fg | b1 | 12.62 |
| fg | b2 | 8.12 |
| fg | c1 | **4.16** |
| fg | c2 | **2.59** |
| fg | c3 | **2.23** |
| accent | b1 | 11.38 |
| accent | b2 | 7.32 |
| accent | c1 | **3.75** |
| accent | c2 | **2.33** |
| accent | c3 | **2.01** |

`b1` and `b2` are the base gradient. `c1` to `c3` are the solid colours at the centre of the soft lights over it. The text lies on a moving gradient and on translucent glass, so these pairs are a near worst case, not a measurement. Not measured: text with an opacity below 1, and the eight other palettes. A repair is Pedro's choice.
