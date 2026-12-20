# CubitX | Tier 1 editorial and release plan

## Release boundary

The first five days serve Classes 5–7. Day 1 has five hands-on activities in English, Marathi and Hindi. Days 2–5 are English case cards. Each has two clues, a first idea, another decision, an explanation and space for the child’s question. Learners can revisit any available day. Days indicate sequence, with no calendar lock. The annual plan below is an editorial roadmap. Do not advertise a completed year of content.

## Teaching sequence

| Day | Main move | What the author should look for |
|---|---|---|
| 1 | Observe a change | A child can show what happened when they altered a shape, a lid, a load or a viewpoint, or ask a question of their own |
| 2 | Follow the clues | A child distinguishes what they saw from what they inferred |
| 3 | Test fairly | A child notices when two things changed at once |
| 4 | Plan with limits | A child checks that a solution works for everyone affected |
| 5 | Check a claim | A child finds a counterexample, checks a denominator or identifies missing evidence |

Use the featured activity as a 3–5 minute invitation. Let a child stop without penalty. Keep the second free activity useful for transfer. Use the other three slots for a different approach, a design problem and a chance to ask a question. Day 1 is open. Signed-in profiles with consent get two activities per later day. Active family passes open five. Extra picnic practice and older challenges remain available.

## Year map

Follow one recurring question through the year. How can we know whether a change helped? Rotate contexts so the child has to recognise the underlying reasoning.

| Month | New demand | Example transfer task | Evidence to retain with permission |
|---|---|---|---|
| 1 | Observe before explaining | Compare two leaves | One observation and one question |
| 2 | Spot a relationship | Predict a bus arrival from an incomplete timetable | A possible rule and an exception |
| 3 | Predict an outcome | Change the supports on a bridge | Prediction before the change |
| 4 | Test assumptions | Investigate who left wet footprints | A missing clue |
| 5 | Separate coincidence from cause | Check whether a new lunch menu caused less waste | Another plausible cause |
| 6 | Design a fair test | Compare two ways of drying clothes | What stayed fixed |
| 7 | Take another perspective | Redesign a playground for two users | A need the first design overlooked |
| 8 | Balance competing needs | Allocate water during a shortage | A defended trade-off |
| 9 | Think about connected systems | Move a bus stop and trace consequences | A second-order effect |
| 10 | Audit information | Challenge a plausible AI answer or a cropped graph | The precise faulty step or a justified acceptance |
| 11 | Invent and improve | Reduce classroom noise under a budget | Alternative designs and a test |
| 12 | Investigate independently | Choose a local question and report findings | A claim, limitations and next question |

### How difficulty grows

Within each month use week 1 to model the move, week 2 to practise with one changing variable, week 3 to add competing clues and week 4 to apply it in an unfamiliar context. Four additional weeks across the year provide one project per quarter. Use the final day for a child-selected portfolio review. Revisit each new move after roughly 2, 7 and 28 learning days. Schedule by completed opportunities so missed days create no backlog.

Class 5 starts with concrete objects and one visible constraint. Class 6 compares two explanations and identifies what to hold steady. Class 7 evaluates incomplete evidence, trade-offs or a counterexample. These are future variants. The launch pack uses one common Tier 1 level. Increase reasoning demand before increasing reading load. After two unsupported explanations, offer a worked contrast and a simpler transfer task. After two independent demonstrations in different settings, remove one hint. Pilot these rules before enabling automation.

### Editorial production

1. Every week commission seven featured problems and 28 shorter variations. Maintain four reviewed weeks ahead of the next publication date. Plan 365 featured activities and 1,460 variations per year per tier only if production capacity permits.
2. The learning designer specifies the target behaviour, prerequisites, misconception, evidence and a second context. The writer supplies the shortest usable prompt, plausible alternatives, valid routes, hints, feedback and an open question.
3. The interaction designer selects a mechanism. Use construction for design, adjustable controls for experiments and evidence inspection for investigations. Label illustrative models and avoid implying fixed real-world measurements.
4. A subject reviewer independently solves the task and checks ambiguity. Native speakers check meaning and equivalent difficulty. Children try it without verbal coaching. Record time to meaningful action, confusing steps and whether a child can explain what happened.
5. Version the task, language, rubric and simulation together. Preview as guest, free, paid and school user on a small phone and a shared computer. Require editorial sign-off before release. Keep prior versions for saved work and rollback.
6. The current release uses code-reviewed content in src/playground/Hands.tsx, first.ts and content/week.mjs. Beyond day five, extend the API allowlist, task database constraint, reporting function, journal parser, navigation and tests together. Replace positional identifiers with a versioned catalogue before scaling.

### Academic strand and evidence

Keep syllabus work separate. For each board, edition and chapter, enumerate concepts, prerequisites, misconceptions and cross-chapter links. Require discovery, explanation, a mistake to investigate, a changed condition, application and an original question. Mark coverage complete only after checking every concept. The two Class 5 EVS packs are samples.

Show parents the child's own explanation, question and decisions. A changed answer alone provides no evidence of improvement. Keep dinner prompts independent. School reports count consented participation only. Do not report grades, ranks, compliance, diagnostic percentiles or psychological traits from these records.

### Commercial validation

Test ₹149 per calendar month or ₹999 per 365 days. Quote all profiles at purchase with 20% off each additional profile up to three. The implemented pass covers the household until expiry, including later additions. Track the effect of that concession before expansion. Renew manually. Test ₹299 per pupil per year in a four-week school pilot, subject to agreement. Offer one 35-minute lesson each week. Measure preparation time, independent use, repeat visits and performance on new matched tasks. Compare with baseline using a common rubric and separate language difficulty from reasoning. Review costs, refunds, consent and repeat purchase before expansion. Keep the league and prizes out of sales promises until fairness, privacy and eligibility are reviewed.

### Operations

Apply migrations in order through 202612200003_programme.sql in staging and production. Check existing households above the limit manually. Never remove profiles automatically. Test consent, sibling isolation, sign-out, the fourth-child constraint, pending orders, month end, webhook retry and expiry. Configure VITE_SUPABASE_URL and the public publishable or anon key for the app and programme endpoint. Checkout also needs SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, CX_ORIGIN, RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET and RAZORPAY_WEBHOOK_SECRET. Keep CX_BILLING and VITE_BILLING disabled until sandbox reconciliation and release approval. Verify a receipt after return through Check payment status. Avoid exposing service keys to the browser.
