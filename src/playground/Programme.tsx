import {Surprise} from "./Surprise";
import { Trial, hasTrial } from "./Trials";
import { badgesFor } from "./badges";
import { Mixed, art } from "./Mixed";
import { Field } from "./Field";
import { Spin } from "./Spin";
import { ScenePhoto, MedalPhoto } from "./Photo";
import { CaseVisual } from "./CaseVisual";
import { useNavigate } from "react-router-dom";
import { Hands } from "./Hands";
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ArrowRight,
  Check,
  ScanSearch as SearchIcon,
  Lightbulb,
  BookOpen,
  Compass,
  RotateCcw,
  Footprints,
  Bell,
  Timer,
  Armchair,
  CloudRain,
  Sprout,
  Orbit,
  Thermometer,
  Plane,
  Cog,
  Route,
  Users,
  Bus,
  Theater,
  Vote,
  CloudSun,
  Clock,
  Medal,
  Waves,
  Flower2,
  Origami,
  GlassWater,
  Backpack,
  Box,
  Trees,
} from "lucide-react";
import { useAuth } from "../core/auth/AuthContext";
import { useChild } from "../core/auth/ChildContext";
import { Sync } from "./Sync";
import { first } from "./first";
import { DayList } from "./DayOne";
import "./programme.css";
const icons = [
  Origami,
  GlassWater,
  Backpack,
  Box,
  Trees,
  Footprints,
  Bell,
  Timer,
  Armchair,
  CloudRain,
  Sprout,
  Orbit,
  Thermometer,
  Plane,
  Cog,
  Route,
  Users,
  Bus,
  Theater,
  Vote,
  CloudSun,
  Clock,
  Medal,
  Waves,
  Flower2,
];
const themes = [
  "Look closely",
  "Follow the clues",
  "Make a fair test",
  "Make a plan",
  "Check the claim",
];
const copy = [
  [
    "Look closely",
    "Day",
    "My first guess",
    "I need more clues",
    "Check both clues",
    "What do you think now?",
    "What the clues show",
    "Next",
    "Back",
    "Try again",
    "Say it aloud or write here",
    "My question",
    "I think this because…",
    "Choose a mission",
  ],
  [
    "नीट पाहा",
    "दिवस",
    "माझा अंदाज",
    "अजून माहिती हवी",
    "दोन्ही कार्डांवर टॅप कर",
    "आता तुला काय वाटते?",
    "काय कळले?",
    "पुढे",
    "मागे",
    "पुन्हा कर",
    "बोलून सांग किंवा इथे लिही",
    "माझा प्रश्न",
    "मला असे वाटते कारण…",
    "एक मोहीम निवड",
  ],
  [
    "ध्यान से देखो",
    "दिन",
    "मेरा अंदाज़ा",
    "और जानकारी चाहिए",
    "दोनों कार्ड छुओ",
    "अब क्या लगता है?",
    "क्या पता चला?",
    "आगे",
    "पीछे",
    "फिर से",
    "बोलो या यहाँ लिखो",
    "मेरा सवाल",
    "मुझे ऐसा लगता है क्योंकि…",
    "एक मिशन चुनो",
  ],
];
function Advance({
  day,
  i,
  rows,
  l,
  go,
}: {
  day: number;
  i: number;
  rows: string[][];
  l: number;
  go: (m: number) => string;
}) {
  const next = rows[i + 1],
    last = day === 30 && !next;
  const url = next ? go(i + 2) : last ? go(0) : go(-1);
  const label = last
    ? "Back to missions"
    : next
      ? ["Next mission", "पुढची मोहीम", "अगला मिशन"][l]
      : ["Next day", "पुढचा दिवस", "अगला दिन"][l];
  return (
    <Link className="primary onward" to={url}>
      {label} <ArrowRight size={20} />
    </Link>
  );
}
function Mission({
  day,
  i,
  rows,
  l,
  go,
}: {
  day: number;
  i: number;
  rows: string[][];
  l: number;
  go: (m: number) => string;
}) {
  const [draft, record] = useState(""),
    [round, restart] = useState(0);
  const [result, report] = useState("");
  const [guess, predict] = useState(-1),
    [seen, open] = useState(0),
    [firstClue, setFirst] = useState(0),
    [answer, decide] = useState(-1),
    [why, reason] = useState(""),
    [ask, question] = useState(""),
    [done, end] = useState(false);
  const t = copy[l],
    r = rows[i],
    options = [r[2], r[3], t[3]],
    Icon = r[9]
      ? art(r[9])
      : day > 5
        ? [SearchIcon, Timer, Cog, Route, Medal][Math.floor((day - 6) / 5)]
        : icons[(day - 1) * 5 + i];
  const investigation = r[9] === "case";
  const [basis, pickBasis] = useState(-1);
  const [attempts, setAttempts] = useState<string[]>([]);
  const [feedback, explain] = useState("");
  const [order] = useState(() => {
    const cards = [0, 1, 2];
    for (let n = 2; n > 0; n--) {
      const j = Math.floor(Math.random() * (n + 1));
      [cards[n], cards[j]] = [cards[j], cards[n]];
    }
    return cards;
  });
  const [trial, setTrial] = useState("");
  const handsOn = investigation && hasTrial(day);
  const proof = investigation && !!r[16];
  function check() {
    if (!proof) return;
    if (answer < 0 || basis < 0) return;
    const match = answer === Number(r[6]);
    setAttempts([...attempts, options[answer] + " → " + r[14 + basis]]);
    if (match && basis === 0) {
      end(true);
      return;
    }
    explain(
      (match
        ? "That reason does not fit the facts."
        : "Read both facts again. Does your choice fit both?") +
        " " +
        r[12],
    );
    pickBasis(-1);
  }
  const finished = day === 1 ? !!result : done;
  useEffect(() => {
    if (finished)
      document.querySelector(".caseboard")?.scrollIntoView({ block: "start" });
  }, [finished]);
  const choice = (final: boolean) => (
    <div className="fieldAnswers">
      {options.map((x, k) => (
        <button
          key={k}
          aria-pressed={(final ? answer : guess) === k}
          disabled={final ? done : guess >= 0}
          onClick={() => (final ? (decide(k), pickBasis(-1)) : predict(k))}
        >
          <span>
            {(final ? answer : guess) === k ? (
              <Check size={18} />
            ) : k === 2 ? (
              "?"
            ) : (
              ["1", "2"][k]
            )}
          </span>
          {x === "A" || x === "B" ? "Option " + x : x}
        </button>
      ))}
    </div>
  );
  const detail = [
    "Case → " + r[0],
    investigation && "Activity → case",
    trial && "Test → " + trial,
    investigation && seen & 1 && "First clue → " + r[12],
    investigation && seen & 2 && "Other clue → " + r[4] + " " + r[5],
    firstClue && "First clue → " + r[firstClue === 1 ? 4 : 5],
    guess >= 0 && "First → " + options[guess],
    !investigation &&
      seen === 3 &&
      "Other clue → " + r[firstClue === 1 ? 5 : 4],
    "Clues → " + ((seen & 1) + ((seen & 2) >> 1)) + "/2",
    answer >= 0 && "After → " + options[answer],
    attempts.length && "First check → " + attempts[0],
    attempts.length && "Checks → " + attempts.length,
    proof && basis >= 0 && "Basis → " + r[14 + basis],
    done && "Evidence supports → " + options[Number(r[6])],
    why.trim().replace(/[\r\n]+/g, " ") &&
      "Reason → " + why.trim().replace(/[\r\n]+/g, " "),
    ask.trim().replace(/[\r\n]+/g, " ") &&
      "Question → " + ask.trim().replace(/[\r\n]+/g, " "),
  ]
    .filter(Boolean)
    .join("\n");
  return (
    <section
      className={"caseboard panel expedition tone" + i}
      lang={["en", "mr", "hi"][l]}
    >
      <div className="fieldBar">
        <Link to={go(0)}>← {t[8]}</Link>
        <Sync
          key={round}
          task={"d" + day + "m" + (i + 1)}
          detail={
            day === 1 ? result || draft : seen || guess >= 0 ? detail : ""
          }
          complete={day === 1 ? !!result : done}
        />
      </div>
      <div className="sceneHeading">
        <span>
          <Icon size={26} />
        </span>
        <h1>{r[0]}</h1>
        {!finished && day !== 1 && (
          <div className="trail" aria-label="Progress">
            {[guess >= 0, seen > 0, (seen & 2) !== 0, answer >= 0].map(
              (v, k) => (
                <i key={k} className={v ? "lit" : ""} />
              ),
            )}
          </div>
        )}
      </div>
      {finished ? (
        <div className="discovery">
          <div className="reward">
            <Compass size={32} />
            <h3>
              {day === 1
                ? ["What you found", "तुला काय कळले", "तुम्हें क्या पता चला"][l]
                : Number(r[6]) === 2
                  ? "We need one more clue"
                  : options[Number(r[6])]}
            </h3>
          </div>
          <p>
            {day === 1
              ? result
                  .split("\n")
                  .map((line) =>
                    line.includes(" → ")
                      ? line.split(" → ").slice(1).join(" → ")
                      : line,
                  )
                  .join("\n")
              : r[7]}
          </p>
          <div className="moves">
            <Advance {...{ day, i, rows, l, go }} />
            <button
              onClick={() => {
                record("");
                report("");
                restart(round + 1);
                setTrial("");
                predict(-1);
                open(0);
                setFirst(0);
                decide(-1);
                pickBasis(-1);
                setAttempts([]);
                explain("");
                end(false);
                reason("");
                question("");
              }}
            >
              <RotateCcw size={16} />
              {t[9]}
            </button>
          </div>
          {day === 1 && l === 0 && (
            <div className="proofWin">
              <MedalPhoto index={0} />
              First Flight · You finished a Day 1 mission!
            </div>
          )}
          {day !== 1 && (
            <>
              {proof && (
                <div className="proofWin">
                  <MedalPhoto index={attempts.length === 1 ? 1 : 3} />
                  <strong>
                    {badgesFor(
                      day,
                      options[guess],
                      options[answer],
                      attempts.length === 1,
                    ).join(" · ")}
                  </strong>
                  <br />
                  {attempts.length === 1
                    ? "You matched the facts and the reason."
                    : "You checked again and found a match."}
                </div>
              )}
              <div className="finding">
                {answer === guess ? (
                  <>You kept your first idea.</>
                ) : (
                  <>
                    You changed your mind from <b>{options[guess]}</b> to{" "}
                    <b>{options[answer]}</b>.
                  </>
                )}{" "}
                {answer !== Number(r[6]) && guess === answer && (
                  <>
                    You chose <b>{options[answer]}</b>.
                  </>
                )}
              </div>
              <details>
                <summary>{r[8]}</summary>
                <label>
                  {t[11]}
                  <textarea
                    maxLength={100}
                    value={ask}
                    onChange={(e) => question(e.target.value)}
                    placeholder={t[10]}
                  />
                </label>
              </details>
            </>
          )}
        </div>
      ) : day === 1 ? (
        <Hands {...{ i, l }} finish={report} record={record} />
      ) : (
        <>
          {investigation && (
            <>
              <ScenePhoto day={day} kind="case" />
              <CaseVisual day={day} revealed={(seen & 2) !== 0} />
              {r[13] && <p>{r[13]}</p>}
              <div className="startFacts">
                <div>{r[10]}</div>
                <div>{r[11]}</div>
              </div>
            </>
          )}
          <h3 className="prompt">{r[1]}</h3>
          {investigation ? (
            <>
              {choice((seen & 2) !== 0)}
              <div className="revealSteps">
                <button
                  disabled={!!(seen & 1)}
                  className={seen & 1 ? "opened" : ""}
                  onClick={() => {
                    open(seen | 1);
                  }}
                >
                  <Lightbulb /> <span>{seen & 1 ? r[12] : "Clue"}</span>
                </button>
                <button
                  disabled={(seen & 2) !== 0 || guess < 0 || !!(seen & 4)}
                  className={(seen & 2) !== 0 ? "opened" : ""}
                  onClick={() => {
                    open(seen | (handsOn ? 4 : 2));
                    decide(-1);
                  }}
                >
                  <BookOpen />
                  <span>{(seen & 2) !== 0 ? r[4] + "\n" + r[5] : "Facts"}</span>
                </button>
              </div>
              {handsOn && !!(seen & 4) && (
                <Trial
                  day={day}
                  update={(record, complete) => {
                    setTrial(record);
                    if (complete) open(seen | 2);
                  }}
                />
              )}
              <div className="cue" role="status">
                {seen & 4 && !(seen & 2)
                  ? "Try both sides to reveal the facts."
                  : (seen & 2) !== 0
                    ? answer < 0
                      ? "Read the facts. Pick your final answer above."
                      : proof
                        ? "Which reason fits your choice?"
                        : "Ready to check?"
                    : guess < 0
                      ? seen
                        ? "Pick your first idea to open the facts."
                        : "Pick your first idea or ask for a clue."
                      : "Open the facts to check your idea."}
              </div>
            </>
          ) : (
            <>
              <Field
                day={day}
                i={i}
                r={r}
                seen={seen}
                enabled={guess >= 0}
                inspect={(bit) => {
                  if (!seen) setFirst(bit);
                  open((old) => old | bit);
                }}
              />
              {!seen ? null : guess < 0 ? (
                <>
                  <div className="cue">What’s your first idea?</div>
                  {choice(false)}
                </>
              ) : seen !== 3 ? (
                <div className="cue" role="status">
                  You picked <b>{options[guess]}</b>. Check the other clue.
                </div>
              ) : (
                <>
                  <div className="cue">{t[5]}</div>
                  {choice(true)}
                </>
              )}
            </>
          )}
          {answer >= 0 && (
            <div
              className="finishLine"
              ref={(node) => {
                if (node && document.activeElement?.closest(".fieldAnswers"))
                  node.scrollIntoView({ block: "nearest" });
              }}
            >
              {proof && (
                <section className="proofCards">
                  <h3>Why did you pick “{options[answer]}”?</h3>
                  {feedback && (
                    <p role="alert">
                      {feedback} You can change your answer above.
                    </p>
                  )}
                  {attempts.length >= 2 && (
                    <p>
                      Look closely. {r[7]} Now match the idea and the reason.
                    </p>
                  )}
                  {order.map((n) => (
                    <button
                      key={n}
                      aria-pressed={basis === n}
                      onClick={() => pickBasis(n)}
                    >
                      {r[14 + n]}
                    </button>
                  ))}
                </section>
              )}
              <button
                className="primary"
                disabled={!proof || basis < 0}
                onClick={check}
              >
                Check my idea <ArrowRight size={18} />
              </button>
              <details>
                <summary>Add a reason (optional)</summary>
                <label>
                  {t[12]}
                  <textarea
                    value={why}
                    onChange={(e) => reason(e.target.value)}
                    placeholder={t[10]}
                    maxLength={125}
                  />
                </label>
              </details>
            </div>
          )}
        </>
      )}
    </section>
  );
}
const stages = [
  "Start here",
  "Look for details",
  "Compare fairly",
  "Change one thing",
  "Work within limits",
  "Question the claim",
];
export function Programme({ preview }: { preview?: string[][] } = {}) {
  const base = preview ? "/dev/missions" : "/home";
  const navigate = useNavigate();
  const { search } = useLocation();
  const params = new URLSearchParams(search);
  const day =
    Array.from({ length: 29 }, (_, k) => k + 2).find(
      (d) => String(d) === params.get("day"),
    ) ?? 1;
  const l =
    day === 1
      ? Math.max(0, ["en", "mr", "hi"].indexOf(params.get("lang") || ""))
      : 0;
  const i = Number(params.get("step")) - 1,
    t = copy[l];
  const { session, hasConsent } = useAuth(),
    { activeChild } = useChild();
  const token = session?.access_token,
    child = activeChild?.id;
  const [content, set] = useState<string[][]>([]),
    [msg, say] = useState("Opening…");
  const rows =
    day === 1
      ? first[l]
      : (preview ?? (child && token && hasConsent ? content : []));
  const go = (step: number, language = l) =>
    step === -1
      ? base + "?tier=1&day=" + (day + 1) + "&step=1"
      : base +
        "?tier=1&day=" +
        day +
        "&lang=" +
        ["en", "mr", "hi"][language] +
        (step ? "&step=" + step : "");
  useEffect(() => {
    if (preview || day === 1 || !child || !token || !hasConsent) return;
    const controller = new AbortController();
    fetch(
      "/api/programme?mix=1&day=" + day + "&child=" + encodeURIComponent(child),
      {
        signal: controller.signal,
        headers: { Authorization: "Bearer " + token },
      },
    )
      .then(async (res) => {
        if (!res.ok) throw Error();
        const data = await res.json();
        if (!controller.signal.aborted) {
          set(data.rows);
          say(
            data.limited
              ? "Only two missions are available while access is checked."
              : "",
          );
        }
      })
      .catch(() => {
        if (!controller.signal.aborted)
          say("Could not open these missions. Refresh to try again.");
      });
    return () => controller.abort();
  }, [day, child, token, hasConsent, preview]);
  return (
    <div className="programme">
      {!rows[i] && (
        <>
          <label className="monthPick">
            Level 1 · Classes 5–7
            <select
              aria-label="Choose day"
              value={day}
              onChange={(e) => navigate(base + "?tier=1&day=" + e.target.value)}
            >
              {Array.from({ length: 30 }, (_, k) => (
                <option key={k} value={k + 1}>
                  Day {k + 1} · {themes[k] || stages[Math.floor(k / 5)]}
                </option>
              ))}
            </select>
          </label>
          <div className="tools days">
            {Array.from(
              { length: 5 },
              (_, i) => Math.floor((day - 1) / 5) * 5 + i,
            ).map((k) => (
              <Link
                aria-current={day === k + 1 ? "page" : undefined}
                key={k}
                to={base + "?tier=1&day=" + (k + 1)}
              >
                {t[1]} {k + 1}
              </Link>
            ))}
          </div>
        </>
      )}
      {day >= 1 && day <= 10 && !rows[i] && (
        <Link
          to={"/labs?day=" + day}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 10,
            background: "linear-gradient(90deg, #142033, #312e81)",
            color: "#fff",
            padding: "12px 16px",
            borderRadius: 16,
            marginBottom: 14,
            fontWeight: 800,
            fontSize: 14,
            textDecoration: "none",
          }}
        >
          <span>✨ New: Play Day {day} as 10 One-Screen Missions (English · मराठी · हिन्दी)</span>
          <span>Open →</span>
        </Link>
      )}
      {day === 1 && !rows[i] && (
        <>
          <div className="tools languages">
            {["English", "मराठी", "हिन्दी"].map((x, k) => (
              <Link
                key={x}
                aria-current={l === k ? "true" : undefined}
                to={go(rows[i] ? i + 1 : 0, k)}
              >
                {x}
              </Link>
            ))}
          </div>
          <p className="cxLangNote">
            Day 1 is available in English, मराठी &amp; हिन्दी · Days 2–30 are currently in English (more languages coming soon).
          </p>
        </>
      )}
      {rows[i] ? (
        rows[i][9] && !["spin", "case"].includes(rows[i][9]) ? (
          <Mixed
            key={day + "-" + i}
            r={rows[i]}
            day={day}
            task={"d" + day + "m" + (i + 1)}
            next={<Advance {...{ day, i, rows, l, go }} />}
          />
        ) : day === 3 && i === 1 ? (
          <section className="caseboard panel">
            <Link to={go(0)}>← Back</Link>
            <h1>The long spin</h1>
            <Spin next={<Advance {...{ day, i, rows, l, go }} />} />
          </section>
        ) : (
          <Mission key={day + "-" + i + "-" + l} {...{ day, i, rows, l, go }} />
        )
      ) : (
        <>
          <div className="journey cxSky">
            <ScenePhoto day={1} index={day === 1 ? 0 : 4} />
            <small>
              {t[1]} {day}　 /　 30
            </small>
            <h1>
              {day === 1
                ? t[0]
                : themes[day - 1] || stages[Math.floor((day - 1) / 5)]}
            </h1>
            {!!rows.length && <p>{t[13]}</p>}
            {preview ? null : !session && day > 1 ? (
              <Link to="/signin" className="primary">
                Sign in for Day {day} →
              </Link>
            ) : day > 1 && (!child || !hasConsent) ? (
              <Link to="/switch">Choose your profile →</Link>
            ) : day > 1 && msg ? (
              <p role="status">{msg}</p>
            ) : null}
          </div>
          <div className="missionGrid cxDeck">
            {rows.map((r, j) => {
              return (
                <Link key={j} to={go(j + 1)} className="caseLink">
                  <div className="cxScene">
                    <ScenePhoto day={day} index={j} kind={r[9]} />
                    <small>0{j + 1}</small>
                  </div>
                  <h3>{r[0]}</h3>
                  <span>{r[1]}</span>
                  <b>
                    {["Play", "खेळा", "खेलें"][l]} <ArrowRight size={18} />
                  </b>
                </Link>
              );
            })}
          </div>

          {!!rows.length && !l && <Surprise key={day} day={day}/>}
          {!preview && day === 1 && l === 0 && (
            <details>
              <summary>Extra practice · The picnic</summary>
              <DayList />
            </details>
          )}
        </>
      )}
    </div>
  );
}
