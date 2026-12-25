---
id: 21-run-the-proof-of-the-front-end-on-three-machines
type: code
size: S
state: waiting
blocked_by: []
touches: .agent/gate.toml
needs_pedro:
place:
model:
done_when: the check gate of a pull request that changes the app ends within 5 minutes
claim:
waits_for: esc: a yes to a change of .agent/gate.toml, which is a guarded file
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
"front:looks-1" = 130
"front:looks-2" = 130
"front:rest" = 150
```

Tried in a copy: `gate.py split --public` shares them over three machines, 150 s for the longest. The seconds are 1.2 times those of that row; the log of the first run prints the measured ones.
