# How a chat works a bundle

The general process (stages, hand-off shape) is in `apcanario/personal-assistant-vault`, `system/pipeline/`; the router is in `AGENTS.md`. This file holds what is special to esc. Close of a row: write `docs/NEXT.md`.

RULE: record everything in the repo. Changelog entry in the same commit; every artifact saved dated under `docs/archive/`; nothing lives only in a chat.

## Models
- Main chat: Claude Sonnet 5.5, thin. It reads `AGENTS.md`, this file and the board (`python3 .agent/board.py next --agent`). It writes no app code and reads no app code.
- Each row: one fresh Claude Opus 5.5 agent. The agents run in sequence, never two at once.
- No Fable. Record the models that actually ran.

## The main chat
1. Clone `apcanario/esc` (shallow), with push access.
2. Take the bundle that the task names, else the row that `board.py next --agent` gives. Work only that. A row in the state `done` is done: start at the first row that is not. That is how a stopped chat resumes.
3. For each row, in order, start one Opus 5.5 agent with this brief and nothing more: "Clone apcanario/esc (shallow), with push access. Read AGENTS.md, docs/RUN.md (section The agent) and docs/SPEC.md. Work row <ID> of backlog/ and only that row."
4. When the agent returns: pull, run `npm test`, and confirm that the row is `done` and that the commit is on the branch. If not, start one new agent for the same row with the fault stated. After two failed agents on one row, stop and report.
5. One pull request for the bundle. Its merge deploys the app to https://apcanario.github.io/esc/ by itself. Nothing else is published.
6. One reply at the end: one line for each row with its commit; what is not verified; what `board.py next` gives for Pedro; and, if a row is still open, the starter prompt from `backlog/README.md` in a code block.

## The agent
1. Read the row. Read only the files that the row touches.
2. Before changing the app, copy `index.html`, `tokens.css`, `style.css`, `front/` and `engine/` into `docs/archive/YYYY-MM-DD-vNN-name/` if that version is not archived yet, with a phone screenshot from `tools/look.py`.
3. Make the change. Follow `docs/SPEC.md` to the letter where it gives numbers or words.
4. `npm test` must pass. `python3 tools/look.py` must print no script error and no peak over 0.9. Look at the screenshot once. That is the whole check.
5. In the same commit: a short entry in `docs/CHANGELOG.md` (what, why, what was rejected, the model), the row closed (`board.py done <id>`, then `view`), `README.md` if what the app does changed, dated lines in `portfolio/notes.md`.
6. A row that changes anything stated in portfolio/ updates it in the same commit; a decision worth telling goes into portfolio/notes.md.
7. One commit, pushed to the branch, never to `main`.
8. Return at most ten lines: what was done, the commit, what could not be verified.

## Not allowed
Claim that a sound or a scene is good. Add a dependency without a changelog line. Reopen a decision of `docs/SPEC.md`. Leave a version unarchived. Change a recording without its row in `audio/README.md`.

Replaced on 22 Dec 2026 by Pedro's word, kept as a record: a chat was not allowed to "Propose rows or next steps. Bring in a process from outside this repo."
