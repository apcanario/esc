---
id: 21-run-the-proof-of-the-front-end-on-three-machines
type: code
size: S
state: done
blocked_by: []
touches: .agent/gate.toml
needs_pedro:
place:
model:
done_when: the check gate of a pull request that changes the app ends within 5 minutes
claim:
waits_for: esc: the next pull request that changes the app, to read the minutes of its check
closed: 2027-01-01
---

# Run the proof of the front end on three machines

The check of a pull request took 7 min 52 s (run 51663704867), and 7 min 15 s of it are `npm run front` on one machine. Since row ESC-6 the proof has three shares, `npm run front:looks-1`, `front:looks-2` and `front:rest`, 109 to 124 s each on the machine of that row; a test holds that they leave nothing out (test/look.test.mjs). The gate runs them side by side with these lines in `.agent/gate.toml`:

```
[smoke]
parts = ["release", "front:looks-1", "front:looks-2", "front:rest"]

[split.seconds]
"typecheck" = 1
"unit" = 2
"release" = 1
"front:looks-1" = 125
"front:looks-2" = 125
"front:rest" = 195
```

Tried in a copy: `gate.py split --public` shares them over three machines. The seconds come from the check of pull request #23 on one machine (run of 5859bf5: 250 s for the looks, 195 s for the rest, 8 min 13 s from the start to the end). So the whole check would take about 4 minutes, an estimate; the log of the first run prints the measured seconds.

The lines are in `.agent/gate.toml` since 25 December 2026, on Pedro's yes. A change of that file alone starts no test, so the minutes on GitHub are not measured yet: read them in the next pull request that changes the app.

**Done, 1 January 2027.** Each of the last five checks that ran all shares ended within 5 minutes, each the whole run: 3 min 36 s to 4 min 30 s. DT-4: run 52166678776, 3 min 44 s. HK-42.5: run 52752096026, 3 min 36 s.
