# CubitX • Level 1 pilot

The English track replaces the 150 scheduled slots on this branch. Original versions remain in Git. Existing task IDs stay stable for sync and the learner’s place in the calendar. Edition and title distinguish attempts. Earlier completions still count for that slot, so the map can open after Day 1 for a returning child. Earlier badge logic is archived, with original records retained. Marathi and Hindi still open their original Day 1 activities. General missions and chapter sheets remain separate.

## How to run
Use Node 24, npm ci, npm run dev -- --host 127.0.0.1 --port 5151. Visit /dev/missions for the 30-day, no-save preview. It uses the paid deck locally. /home?day=1 is public. Days 2–30 check the parent, consent, class and entitlement on the server. Test migrations, offline retry and child switching in a staging Supabase project before release. No schema change is required. Use npm run build, then CHROMIUM_BIN=/path/to/chromium python tests/browser/trail.py with Python Playwright installed and Vite running. Browser paths use solution data for reachability. The separate adversarial tests use fixed strategies.

## Unified release gate
The earlier MISSION-QUALITY checks remain regression tests for the archived programme. This edition uses the following single checklist. Run node scripts/trail-release.mjs --list for the current activity fingerprints. In tests/trail-reviews.json key reviews by d1m1 etc. Record hash, reviewer, reviewRef (an internal approval reference without child identifiers) and the boolean checks below only after actual review. Review the change to this file as part of the PR. Protect the branch and require the release command in CI. A shared code or content change invalidates the edition conservatively. This file cannot authenticate a reviewer.

| Check | Block approval if |
|---|---|
| clearGoal | The child cannot show what to do without explanation. |
| simpleEnglish | More than two short instructional lines compete for attention. Show quantities on objects. |
| sequence | A choice needs facts available only later, unless finding missing facts is the task. |
| meaningfulChoice | A fixed sequence works across every change of conditions. |
| worldFairness | Rules, quantities, assumptions or visual evidence disagree. |
| decoyFairness | A misleading idea cannot be disproved from available evidence. For decoys, check the flaw is findable with at least five children. |
| alternatives | A valid arrangement, reversed comparison or justified impossibility is rejected. |
| feedback | A missed check provides no useful direction or a hint makes an independent result look unaided. |
| evidence | A tap, a quick answer, guessing or absent data yields a skill judgement. |
| shortcuts | First option, select all, repeated answer, all hints or a replay creates an undeserved skill claim. |
| accessibility | Touch, keyboard, legibility, 320 px layout or a low-end phone fails. |
| progression | The demand changes unpredictably or extra vocabulary supplies the difficulty. |
| transfer | An application task is just a repeat with new names. |
| teacherReview | An educator has not checked content accuracy, model limits and language. |
| childPilot | The activity still needs direct observation or a blocking issue remains. |

Use node scripts/trail-release.mjs --release for a strict preflight. The Vercel production build runs the strict check automatically. Do not merge while pending. Preview builds run without forged approvals.

## Appendix D • three initial experiments
All three have one primary opportunity, no scored trait, no timer, no free-text grading and a visible final record. Tap a control to begin. After 12 idle seconds a nudge invites a reversible tap. Check gives specific feedback. Reset applies within a round and preserves hints and earlier checks. Interactive controls also work by keyboard. A hint or retry is recorded as support. Difficulty is human-set during the pilot. Stay on the same round after a miss. Use the hint for a guided retry. Move on after a valid solution. If stuck, leave through Missions without a penalty. Reopening starts a fresh attempt.

### Meera’s garden • B2 • fair comparison
Appeal — change two pots and catch what is unfair. Tap either pot's water, sun or soil controls. Same starting plants, pots, duration and all other factors assumed. The water comparison needs unequal water, equal sunlight and equal soil. Accept either orientation. Show both differences if the child changes more than one variable. On Day 1 only sunlight is adjustable at first. Then the child corrects a soil difference, then creates a sunlight comparison from two identical pots. Across the first week keep the target fixed for the first round. On later boards the second arrangement may already be fair. The final round asks about a different factor. Only the design is checked. No growth curves or biological conclusions are generated. A teacher needs to review units, terminology and the limits of the simplified setup. For a later transfer check use a different interface and an unfamiliar context.

### Ratnagiri mangoes • B1 • factors
Appeal — fit every mango and discover when it cannot be done. Pick a shorter side of at least two. Leftovers remain visible. A rotated rectangle has the same shorter side. Both sides must be at least two. The shorter side cannot exceed the square root of the total. Day 1 uses 12, 15 and 16 mangoes. Accept any displayed row count with no leftovers. Later trays may require proving that no rectangle fits. Trying every size may be mechanical. Review the child's explanation separately and never convert it into a reasoning score.

### School trip • C1 • constraints
Appeal — find room for a camera. Tap items or drag them into the bag. One bottle replaces the other. For this simplified weight puzzle ignore the empty bottle mass. The 2 kg limit includes lunch (500 g), a raincoat (400 g), water (800 g or 400 g), camera (500 g) and optional book (300 g). Initially require lunch, raincoat and 800 g water. Both 1700 g and 2000 g are valid. Refilling makes 400 g sufficient and the camera is now required. Accept any valid result. Ask what changed. A correct combination can be accidental.

## Evidence and data
Trail 1 captures an attempt ID, slot, title, board, primary opportunity, thread, current selections, hint state, first and final check summaries, number of checks and an optional note. Existing consent-gated cx_record_work stores bounded snapshots under the child UUID. The pending queue expires after 24 hours. No guest or local preview writes. No new third-party analytics. Review actual server retention and deletion policy before rollout. Never put child data in the review file.

Version 1 records a completed first check, supported/retried completion or no observation. No skill level, rank or proven transfer is inferred. A first-check run could be luck. Collection badges recognise the stated activity pattern over three distinct programme days, with separate participation and retry badges. Records are client-reported and unsuitable for prizes. Validate server-side before competitive use.

## Pilot and progression
Observe 3–5 children with consent on the old Days 1, 3 and 7 first. Then watch 5–10 children try the three reference activities in varied order on phones. Do not demonstrate the answers. Ask what the goal was, what changed and why. Record anonymous error categories, help requested, unprompted retries and voluntary returns. Stop for confusion or discomfort. Correct and retest blockers. These are usability checks, not learning-effect estimates.

V1.2 section 6.2 guides weekly discussion. Days 1–7 use reasons and evidence. Days 8–14 ask questions and identify missing facts. Days 15–21 consider weak claims and trade-offs. Days 22–30 revisit plans and reflect. One suggested activity per day, up to four optional. Test about five weekly, no streak penalties. The same six boards recur. A1 questioning and C3 reflection are optional prompts, not assessed skills. The fair-comparison thread includes Days 2, 6, 13, 21 and 30. Replaying the same controls in another context is near practice. To assess transfer, ask for an unprompted design away from the board.

Days 31–60 remain a plan pending observation. Days 31–37 repeat a useful question with less guidance. Days 38–44 introduce one irrelevant clue. Days 45–51 let children challenge an impossible request. Days 52–58 revisit evidence after a change. Days 59–60 use a new interface and an offline teacher check. Keep each extra difficulty separate.
