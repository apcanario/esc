# The fresh reader of row ESC-7, 25 December 2026

A fresh agent with the change and the order to break it. It ran old (`main`) and new side by side in Chromium with the same touches, 12 ms apart, on a busy page (`reader/`; the scripts name the folder of that day).

| What it found | What was done |
|---|---|
| No stroke that the old code took and the new code does not: about 100 random plans with 1 to 3 fingers, about 500 different moves. | - |
| Two fingers that start slowly on the pan, then draw: the next tap was lost 4 of 4 in the old app, 0 of 4 in the new one. With two fingers the library takes the move from the first px. Measured. | Better, and not equal: named in the changelog. |
| See on a computer, auto-hide on, a right click whose release the page never gets (the browser's menu keeps it): the old app kept the controls, the new one hides them after 5 s. Measured with a simulated release that does not come. | Meant by the library: named in the changelog. |
| A finger on the pan and a second one on play that ends the stroke outside the pan: the next tap is lost 3 of 3, old and new. Measured. | Not of this row. Named as known. |
| `docs/NEXT.md` still sent the next chat to row 18, and the records were missing. | They were not written yet. |
| The two `.json` files of hidden-controls in `docs/plans/esc-2/lib/parts/` serve nothing now. | Not so: the last check of `docs/plans/esc-2/check.mjs` plays the examples of that guide. They stay. |
| The four new planted faults are each a real fault of its name. | - |

Not tried: Safari, Firefox, a phone, a real menu of a browser.
