# Tier 1 pilot release

Day 1 offers five open activities in English, Marathi and Hindi. Days 2–30 use the mixed English catalogue in content/mix.mjs. The browser requests mix=1. The old pack stays available to earlier client versions under the same access checks. Existing task IDs identify a daily slot, so a previously completed slot stays completed when its activity changes. Use the case title and activity type to interpret old answers.

## Local developer catalogue

Run `npm run dev` and open the local address printed by Vite with `/dev/missions`. Select a day or open `/dev/missions?day=2&step=3` for the rangoli. The preview loads content locally. It does not require sign-in, record work or run the retry queue. Never expose the development server publicly. The production build excludes the preview catalogue. For real sync tests, use /home with a consenting test account.

## How to evaluate the new mix

Each day after the opener includes a short investigation, a number task, a spatial task, a hands-on test and a listening or invention activity. The free pair rotates. Investigations show two observations and three choices. A hint can be opened without making a prediction. Facts unlock after a prediction. The last choice can differ from the first. Listening and invention are open activities. Finishing one provides no evidence of empathy, originality or the quality of speech. In a small supervised pilot, ask children to show what changed on the board and why. Check which kinds they freely choose again over a week. Record whether they needed adult help and distinguish voluntary visits from assigned practice before claiming any change in engagement.

## Deployment order

1. In the intended Supabase project inspect applied migrations. Apply only missing migrations in order from 202612200001 through 202612200007_family_realtime.sql. Never rerun applied files. The fourth migration assumes the third and adds cx_record_work, draft state, version and tasks through day 30. The production schema and prior migration status were unavailable during development.
2. Verify with two consenting test households in staging. Use separate accounts. Check the first guess, interrupted answer, final answer and child question. Confirm one row per attempt, a new row for replay and isolation between households. Verify that a draft never counts for school participation. tests/roles.sql is a disposable local fixture only.
3. Verify the app environment, paid and free receipts, logout, account switching, storage disabled, slow network and reconnect. Confirm a returning user can see saved answers on another device. Deploy the branch only after database checks. Roll back the frontend first if required, retaining the additional columns and saved work.
4. Test unassisted with children in each class before scaling. Observe time to first interaction, scrolling, misread words, repeated guesses, independent explanations and transfer to a new context. Test Marathi and Hindi with native readers.

## Interpretation and privacy

The journal shows a child's response. Free summaries show seven days. Complete adds date windows, evidence agreement before and after viewing clues, changes, a question collection and printing. The last 500 entries are considered. No reliable percentile, trait or cognitive level can be inferred. Explanations are optional. For manual review look for the observation, how it supports the idea, and what could change the conclusion. Record insufficient evidence when a child skips writing. No external language model receives text.

Guests remain unsaved. Signed-in profiles with consent use a UUID per attempt. Pending work is buffered on the device in local storage for retries for up to 24 hours, cleaned on sync passes, or memory only when storage is blocked. Pending text is accessible to users of that browser profile. Avoid shared devices for sensitive entries. Clearing storage, closing a memory-only tab, expiration or failure before the first write can lose unsynced work. A synced draft is visible in the journal, not a resumable simulation. Existing picnic and syllabus players save completed work only. The earlier standalone guided library and profile pages remain legacy surfaces.

## Parent and league update

The new spinning-top activity replaces Day 3 case 2 with an interactive model. Class 5–7 profiles now stay in the junior library. A whole-month selector stays outside active missions. The parent overview includes checked outcomes, a seven-day activity chart and an example from recent work. A completed mission and a solved case are separate measures.

Run 202612200005_league.sql after the first four migrations. It seeds four consecutive rounds starting Monday of the migration week in India. Plan the cutover accordingly. The first round may be shorter than a week. Extend the catalogue with reviewed non-overlapping rounds before week five. The league is an unsupervised practice competition, unsuitable for prizes. It has one server-scored entry per consenting paid child per round, three questions, private grade standings after close and ties at the same rank. No inter-school tournament is scheduled.

Student IDs are random public labels generated on first league/profile access. They are neither credentials nor location codes. A trusted administrator must enrol pupils and assign staff to classes. Staff see only profiles with explicit reporting permission in their own classes. Class standings use those eligible pupils from the last closed round. Review adult reauthentication before launch. The parent UI gate is a convenience on shared devices, not independent proof of adult identity on the database server. All permission updates use the authenticated household session. Verify child consent, staff onboarding, reporting approval and revocation in production-like accounts before enabling real school use.

Screenshots in docs/pilot show synthetic data from a local browser test. No production account is pictured.

## Family and school reports

Apply 202612200006_class_weeks.sql after the league migration. It replaces the school progress function in one transaction. Test a staff account, an unassigned account and a revoked pupil before release. The four rolling weeks run oldest to newest. A blank week predates enrolment. A partial week includes only activity since enrolment. A repeated task can appear in two weeks but counts once in the 30-day total.

Open /schools for the sample before signing in. Use /teacher for staff. For families, /history and /parent redirect to /family#skills. Switch siblings at /switch and verify the selection survives a reload. The journal reads up to 500 latest records. Earlier guided work is device-specific. Skill counts include practice opportunities and recorded actions. They cannot establish mastery, transfer or independent performance. Verify blocked storage, failed requests and clean profiles before roll-out.

## Live family updates

Apply 202612200007_family_realtime.sql after the class migration. It adds only public.cx_work to the existing supabase_realtime publication if missing. Keep household RLS enabled. Open a consenting test household in two browsers. In one, select a child in Family and open Journal. In the other, start a new mission as that child, save a draft and finish. Confirm the same attempt updates without reloading, then check a sibling and a second household cannot see the answer. Reconnect and verify the journal refreshes. Deletions on other devices require a refocus or reload. School staff use permission-checked reporting functions on load, with no direct answer stream.
