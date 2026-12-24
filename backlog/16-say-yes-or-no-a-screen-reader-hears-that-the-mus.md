---
id: 16-say-yes-or-no-a-screen-reader-hears-that-the-mus
type: code
size: S
state: done
blocked_by: []
touches:
needs_pedro: May the play button say "pressed" to a screen reader while the music plays? Yes or no.
place: desk
model:
done_when: Pedro said yes (aria-pressed is on the play button) or no
claim:
closed: 2026-12-24
---

# Say yes or no: a screen reader hears that the music plays

The play button has two states and says neither to a screen reader. The button of the library says them with aria-pressed. That is a new word for a screen reader, so it waits. The diff is two lines: docs/CHANGELOG.md, 2026-12-24, row ESC-2.

**Answer of Pedro, 24 December, through the conductor:** neither yes nor no, a third way: the button is called "Play" or "Pause", for what a tap does. Built in docs/CHANGELOG.md, 2026-12-24.

## For Pedro
Device: phone
App: a chat on apcanario/esc
Button: None. It is a yes or a no.
Paste: esc play button says pressed to a screen reader: <yes/no> (send it in a chat on apcanario/esc)
You see: Nothing changes on the screen. With TalkBack on, the play button says "pressed" while the music plays.
Minutes: 1
