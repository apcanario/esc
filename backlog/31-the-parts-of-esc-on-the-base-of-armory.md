---
id: 31-the-parts-of-esc-on-the-base-of-armory
type: code
size: M
state: inbox
blocked_by: []
touches: lib/, engines/, index.html, engine/main.js, front/, style.css, test/front/
needs_pedro:
place:
model:
done_when: lib/ is the armory with the base (after toolkit AR-22.4), the markup of esc has no class of its own for a part, the look of esc is a theme of armory, and npm run front finds no difference that is not meant
claim:
---

# The parts of esc on the base of armory

From HK-42.5 (hikite), 30 December 2026. Large: split it before it starts. esc has two themes now, but its lib/ is of toolkit 1b80b05, before the base: the look of each part stands in classes (front/parts.css), and the theme of hikite draws the same parts again in its style.css. Parts of the work: 1. take lib/ again and mend what changed in the contracts; 2. the markup of button, choice, slider, sheet, handpan, bands and breath-ring without classes; 3. front/parts.css becomes a theme of armory (toolkit ui/fronts/esc is a start); 4. the record of the front end, read difference by difference; 5. what armory lacks: a row of the settings that shows its value (engine/rows.js), a level in the breath ring, a plate as the hit of a field, a choice of many with a picture.

**1 January 2027.** The base is there: `apcanario/toolkit` has AR-22.4, and its TK-66 brought the four things of point 5. `lib/` here is still of 1b80b05. This is also row HK-42.6 of hikite: work it here. It comes after the MVP of armory, and item 30 comes first, so that the new copy has it.
