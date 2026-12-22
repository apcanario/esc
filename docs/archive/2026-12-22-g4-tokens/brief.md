# Brief of step G4 for esc (2026-12-22, from the conductor of the restructure run)

The app's design values come from `design/tokens.json`, one source. esc is the hard case: three custom properties, about 143 hard-coded values in `style.css`, palettes that `engine/theme.js` sets at run time. The step also gives esc its first real token names, because the next step puts the shared component kit in esc and the kit reads only semantic tokens.

1. Name the tokens so that they map onto the kit's names (`ui/` of `apcanario/toolkit`) where the meaning is equal; add names, with one line of reason, where esc has a meaning that the kit has not. A small set is better than 143 names. A value used once with no meaning of its own may stay; list it.
2. Keep the format of `design/tokens.json` valid (`extract.py --check`). Decide if the palettes are design tokens or data that the user picks.
3. Follow "Adopt step 2" of the toolkit's `tokens/README.md` at commit 5ca5644: `tools/tokens.mjs`, `npm run tokens`, the check in `npm test`, `tokens.css` not under `design/`, every copy, cache and package list has the file.
4. A page whose HTML misses the link to `tokens.css` fails a test.
5. JS that reads a custom property: an empty string gives no error per frame.

Nothing visible changes: no colour round, no contrast repair, near values do not merge.

Proof: `tokens/capture.mjs`, at least 14 states, 375 and 1280 px, reduced motion, main against main equal, then main against branch equal, and a control that differs. An update of an installed app with a warm cache, old page with new files and the opposite. Then the repo's tests. One pull request to `main`.
