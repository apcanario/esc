# Lean report: esc

Measured 2026-12-22. Stack: TypeScript/JavaScript, Python. This report changes no code; the test gate proves each deletion.

Tools: knip 6.53.0, jscpd 5.4.3, size-limit 14.3.0, ruff 0.17.6 (F401, F811, F841), vulture 2.16, deptry 0.25.1 (only those that fit the stack).
Duplication threshold: the jscpd default, a clone of at least 5 lines and 50 tokens (mild mode, no percent limit).

## Findings

priority = (impact + risk) x (6 - effort). Each score is 1 to 5, set by rule for the kind of finding. Risk is the harm of keeping the code.

| what | where | lines | impact | risk | effort | priority |
|---|---|---:|---:|---:|---:|---:|
| unused export `liveVoices` | engine/pan.js:64 | 1 | 2 | 2 | 1 | 20 |
| duplicate block (copy of engine/haptic.js:3-11) | test/haptic.test.mjs:4-5 | 2 | 2 | 4 | 3 | 18 |
| unused variable: Local variable `g` is assigned to but never used | tools/make_icon.py:99 | 1 | 1 | 2 | 1 | 15 |
| unused export `bgGain` (drop `export` only) | engine/ambient.js:11 | 0 | 1 | 2 | 1 | 15 |
| unused export `LEVEL` (drop `export` only) | engine/ambient.js:7 | 0 | 1 | 2 | 1 | 15 |
| unused export `pattern` (drop `export` only) | engine/breath.js:14 | 0 | 1 | 2 | 1 | 15 |
| unused export `MIN_STEP` (drop `export` only) | engine/breath.js:55 | 0 | 1 | 2 | 1 | 15 |
| unused export `DURATION` (drop `export` only) | engine/capture.js:8 | 0 | 1 | 2 | 1 | 15 |
| unused export `SEED` (drop `export` only) | engine/capture.js:8 | 0 | 1 | 2 | 1 | 15 |
| unused export `exhaleStep` (drop `export` only) | engine/gen.js:30 | 0 | 1 | 2 | 1 | 15 |
| unused export `LEVELS` (drop `export` only) | engine/haptic.js:13 | 0 | 1 | 2 | 1 | 15 |
| unused export `hz` (drop `export` only) | engine/pan.js:13 | 0 | 1 | 2 | 1 | 15 |
| unused export `MAX_VOICES` (drop `export` only) | engine/pan.js:62 | 0 | 1 | 2 | 1 | 15 |
| unused export `RENAMED` (drop `export` only) | engine/store.js:20 | 0 | 1 | 2 | 1 | 15 |
| unused export `FADE` (drop `export` only) | engine/visual.js:17 | 0 | 1 | 2 | 1 | 15 |

## Totals

- Lines of code (non-blank, TypeScript/JavaScript, Python): 2354
- Lines flagged: 4
- Duplicate blocks: 1
- Unused dependencies: 0
- Full test run: not available (no .gate/ledger.json)

## Likely false positives

Not counted above. Check each one before any deletion.

- unused method 'log_message' (60% sure) at `tools/look.py:19`: its class has a base class, so the method may override one the base calls.
- unused method 'log_message' (60% sure) at `tools/make_store.py:28`: its class has a base class, so the method may override one the base calls.

Files loaded by HTML, a worker or a worklet. knip got them as entry points for this run. To make that permanent, add an `entry` (not an ignore) to the knip config:

```json
{"entry": ["engine/main.js"]}
```

- `engine/main.js`, loaded by `index.html`

## Proposed budgets

Today's value plus 5 %, for `.agent/profile.toml`. A budget stops growth; cutting comes later.

```toml
[budget]
code_lines = 2472
# full_minutes: not proposed, no full-run time
```

## Notes

- Not counted: `docs/`, build output, vendored and minified files; lines in HTML, CSS and other languages.
- size-limit: not applicable, the repository builds no bundle (no bundler and no size-limit config).
- deptry: not applicable, no pyproject.toml or requirements.txt at the root.

## Checked by hand (2026-12-22)

- **False positive, priority 20:** unused export `liveVoices` (`engine/pan.js`). `tools/look.py` imports it in the script that it runs in the page (lines 31 and 45). The tools do not read JavaScript inside a Python string.
- **Not checked further:** the findings under priority 20.
