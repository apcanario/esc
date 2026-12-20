# History

The story of how and why esc was built, for the case study. Times are Lisbon time. Each part names the chat and the model.

## Part one: one afternoon, one chat (20 Dec 2026, Fable 5.2, Learning Project)

**14:27. The question.** Pedro asked for research on Malte Marten and on artists who use the handpan and "frequency activation" to calm the nervous system. He wanted an engine and app "like rdr" that is generative, with handpan sounds, frequency therapy "if proven", ambient sounds, and a pad to play on top. He asked: is it feasible, how heavy, can the ambient be a switchboard, can we work with frequencies, can generative models make the loops and decide when to move on. And: "Grill me to understand exactly what I want."

**The answer before the questions.** Feasible, about the size of rdr. A handpan is the easy case for a generative engine: one fixed scale, no chord changes. The research cut the "frequency" idea down: binaural beats have small to medium effects in reviews, 432 Hz only small pilot trials, and Marten's "1111 Hz" labels have no trial behind them. Rules, not a neural model, for the melodies.

**Two rounds of grilling, eight questions.** New app on the rdr idea, lean. Long listening with the screen on. Synthesised handpan first. Recordings for the ambient. Mood buttons only. Of the frequency features he chose only slow-breath pacing. Both pad layouts. The engine changes the pattern, one rate slider.

**15:14. Name and look.** "App name will be esc... Esc from escape." He wanted a look "radically different from our previous": a Calm-app feel, blue, aqua and green gradients, iOS glass, new skeuomorphism, a neo-grotesque with a serif for details. He asked for three or four JPEG proposals "different from each other so that we can cover ground and narrow after". Four were made: lagoon glass, soft relief, horizon, mood tiles.

**15:23. The mix.** He sent back two of them: "I like the glass and colors on one, and the depth and shadows of the other. Can you mix?" In the same message: build the engine now. Version 0.1 was in the repo and playing about six minutes later: modal-synthesis handpan, the generative melody with its phrase clock, breath pacing, five moods, four ambient layers, both pads, the mixed look. The mix was delivered as screenshots of the running app, not as a mockup.

**What the AI got wrong or could not do.** It could not reach the sound archives, so stand-in sounds played. It did not reuse rdr's code and said so. It cannot hear: every sound claim in the record is a measurement.

**15:35. Three corrections that changed the model.** The look "looks great". Then: the ambient sounds must be cumulative ("forest leaves and a river, birds and a beach"), which ended "mood buttons only" for that side. Moods belong to the melody and "tie into different scales". And the Eastern scales had to be researched and verified. Version 0.2: six melody moods, each a scale with its sources, and six ambient toggles in any mix. One scale, Akebono, stayed marked as not fully verified because the sources disagree on one note.

**15:44 to 16:11. The recordings.** Pedro allowed two sound sites for the workspace, then a third. Nine CC0 files were fetched and checked page by page; five went in (rain, birds, river, leaves, ocean). A wind file was rejected by measurement: too gusty. Only one CC0 handpan note exists there. It could not make an instrument, so it was measured instead, and the synthesised voice was tuned to its partials. One spacing fault he saw on the phone ("It's glued together") was fixed.

**16:03. The purpose.** "Before I forget": breathing exercises for anxiety and panic, colours that fit the mood, a visualizer mode where the UI disappears. Then the sentence that renamed the project: "the app's purpose is to be an instant anxiety relief source, it's not just the handpan." He asked how the AI would go about it before any code.

**The plan.** One breath clock drives the melody, the ambient swell, the visuals and the guide, so breath work is the same engine with the guide on. No new screens. One tap starts the relief. One generative scene for each mood; no video. The research set the presets: slow breathing at six a minute and the cyclic sigh have the support; box and 4-7-8 are popular with thin support; for panic, small and slow breaths with no holds, because a deep breath can make it worse.

**16:14. The hand-over.** "I like the plan." He asked for the build to leave Fable: a thin Sonnet chat with Opus agents, from a backlog, with everything recorded for the case study and the second brain, and the Play Store kit at the end of v1. This file, `CLAUDE.md`, `docs/SPEC.md`, `docs/RUN.md` and `docs/BACKLOG.md` are that hand-over.

**16:18. The feel.** Four minutes later: "Haptics!! Haptics!!!" He wanted motion on every control, light and shadow, bokeh, and the pan to grow when he plays it. It went into the specification as a standing rule and became the first bundle of the build, ahead of the breath work.

**16:21. The why.** "i love handpan music and it relaxes me in my panic moments, and playing music also helps. I wanted something free, and always available that i could use for those moments." And for other people, free: "Mental health help should be available to everyone." The app had been written as one user, one phone. The AI corrected that to "his first, published for anyone", and he corrected the correction a minute later: "every app is 'made by one user, for everybody to use'".

## Numbers from part one
- First question to a playing version 0.1 in the repo: about 62 minutes (14:27 to about 15:29).
- Four versions in one afternoon (0.1 to 0.4), each a commit on `main`.
- Engine at 0.4: five files in `engine/`. Runtime dependencies: 0.
- Look proposals: four, then one mix.
- Recordings: nine fetched, five used, all CC0.
