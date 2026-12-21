# Classes 5–7 · First 30 days

## Reading the results

All 150 slots are in the local developer catalogue. Run npm run dev and open /dev/missions on the local Vite address. The preview never writes pupil records. Day 1 supports English, Marathi and Hindi. Days 2–30 use English. The legacy pack remains for older clients.

| Activity | Slots | What the child must do | What to look for when observing a child |
|---|---:|---|---|
| Day 1 | 5 | Compare two bridges, compare open and covered cups, pack within a limit, turn a box, explore three scenes and choose a question | Can the child show what they changed? A chosen question is distinct from one they wrote. |
| Investigations | 29 | Predict, open facts, choose again, match the strongest reason | After an error, can they point to the fact they missed? |
| Number | 29 | Hit a target with balls, coins or single-use weights | Ask for another solution or a reason one is impossible. |
| Space | 29 | Reflect a pattern, plan a delivery or light a grid | Ask the child to predict one move before tapping. |
| Experiments | 29 | Compare spin times, reach two flags or work out a missing amount | Ask what stays the same when one thing changes. |
| Conversations | 15 | Choose an opening, read the reply and pick an action that fits | Both openings are valid. A matching response cannot establish empathy. |
| Design | 14 | Combine two objects and respond to a specific failure | Ask for a demonstration. The repair check cannot assess the whole invention. |

The free pair rotates. Each full day from Day 2 has one case, number task, spatial task, experiment and conversation or design task. Run the build and then node --test tests/*.mjs on Node 24. When changing the catalogue keep the two dialogue branches in secondMove.ts in sync with voices in mix.mjs.

## Release checks

- Try the wrong conclusion with the right reason. Try the right conclusion with a poor reason. Both must keep Next hidden. After two misses a worked clue appears. Check that the third tap alone cannot finish.
- Compare the first check, number of checks and final selected reason in the saved detail. First-check answer counts describe choices only. Badge logic requires both pieces to match on the first check for that play. Replays can earn badges. A corrected check earns Try Again Star. These are practice records, unsuitable for ranking or prizes.
- Verify that selecting a reason does not populate a child-written note. The parent Thinking Moments card uses completed investigations in the last seven days in the loaded journal (up to 500 rows). The family share preview excludes child names, school, free text and scores. Sending requires a parent action.
- With consent and a staging household, interrupt a save, reconnect, inspect the same attempt across devices and switch siblings. Do not use production student data for demonstrations.

## Child pilot

Observe children from each class independently. Avoid reading the rules for them. Ask “What are you trying to do?” before their first action. After completion change one fact and ask “What would you do now?” Record the exact phrase they misread, repeated guesses, help used and whether they could explain the changed case in their own language. Revise any item where two reasonable interpretations lead to different answers. A passing browser test says nothing about comprehension or long-term learning.

## Deployment rule

A mission must demand a decision that changes the outcome. Reading a card, touching all objects or matching a displayed total is insufficient. Before changing a release fingerprint:

1. State the thinking skill, available evidence, constraint, a tempting failure and what shows the child why that choice fails. A reviewer must solve the task without the answer key. Reject wording with a second defensible interpretation or an unstated assumption.
2. Test one successful path and two shortcuts. Try the first option repeatedly, a correct total that breaks a rule, or an answer with an unrelated reason. A new clue must change a decision, test a prediction or require application. A required text box is insufficient. Never assign personality traits or IQ from a click.
3. Check hint, undo, retry, language, keyboard and small-screen behaviour. Verify that an unfinished attempt stays a draft. Check both sibling profiles and reload a bookmarked link. Keep past attempts readable. For curriculum material check the current board, book, class and chapter before claiming coverage.
4. Run the matching browser suite and review any changed content with children before expanding a pilot. Record any help needed and a fresh problem they can solve afterwards. A build can verify a solution and reject a known shortcut. It cannot demonstrate learning.
5. Update only the reviewed entries in tests/reviewed-content.json using SHA-256 of the UTF-8 text with LF line endings. Register new source files and add a negative test for new mechanics. The production build runs the Node suite and rejects changed files without a matching review entry.

### Browser checks

Use a local checkout with Node 24, Python Playwright and Chromium. Set CHROMIUM_BIN if Chromium is installed outside Playwright. Build without production credentials for the mock accounts. Run npm run dev -- --host 127.0.0.1 --port 5190 --strictPort for the two local catalogue tests. Run each file in tests/browser with Python from the repository root. Grade and classroom tests load the built files and mock account data. These are separate from the build tests.

### Automated quality gate (`tests/mission-quality.test.mjs`)

Every production build (`npm run build`) automatically executes `tests/mission-quality.test.mjs` alongside `tests/release.test.mjs` and blocks deployment if any rule fails:

1. **Pack-a-Bag conditional resistance:** Rejects packing everything, enforces water requirement when no refill is available, enforces bottle swap on the refill brief, and blocks spoiled item lists in Brief 1.
2. **No click-to-win missions:** Enforces `<Reason>` numeric/transfer checks across Day 1, all five Picnic extras (`DayOne.tsx`), Level 2 & EVS games (`Games.tsx`), and `mirror`/`lights` in Days 2–30 (`Mixed.tsx`); enforces try budgets on `balance` and `ramp`; blocks answer-leaking hints in `orbit` and `lights`; reshuffles `listen`/`invent` follow-ups after misses; hides printed digits on Signal Tower target bars.
3. **No leaked conclusions before Facts:** Checks every Day 2–30 investigation so pre-fact comparison cards never spoil which test is fair before the pupil opens Facts.
4. **Strict class & board isolation:** Verifies every class (5–10) has at least 4 distinct CBSE vs Maharashtra State Board syllabus sheets (5 for Class 10), zero cross-board fallbacks, and Class 5 Maharashtra EVS strictly gated.
5. **Multi-team classroom safety:** Verifies Classes 5–7 and Classes 8–10 `ClassPlay` puzzle generation, 4-team isolated simultaneous pad state, masked anti-peeking digit entry, and unique mascots.

### Current scope

Day 1 requires an applicable check after exploration, all 4 quarter turns on the box, and rejects untestable decoy questions on the question tree. All five Picnic extras (`puddle`, `mango`, `shade`, `buddy`, `bill`) enforce reasoning or 2-step checks. Days 2–30 enforce budgets/limits on `runs`, `coins`, `scale`, `ramp`, and `route`, plus `<Reason>` checks on `mirror` and `lights`. Level 2 games (`lights`, `crossing`, `balance`) and Class 5 EVS (`earth`, `orbit`) all enforce `<Reason>` checks without spoiling exact answers. The maths Thinking Sheets library covers **4 sheets per grade (5–9)** and **5 sheets for Class 10**, with distinct CBSE (NCERT) and Maharashtra State Board (Balbharati) chapter mappings. Apply `supabase/migrations/202612210001_syllabus_sheets.sql` in Supabase to enable cloud sync on sheets 3–6. Full textbook coverage, independent teacher review and measured learning outcomes remain open.
