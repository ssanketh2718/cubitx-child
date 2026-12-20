import { Spin } from "./Spin";
import { League } from "./League";
import { useNavigate } from "react-router-dom";
import { Hands } from "./Hands";
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ArrowRight,
  ScanSearch,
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
    "Tap both cards to look closer",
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
    [answer, decide] = useState(-1),
    [why, reason] = useState(""),
    [ask, question] = useState(""),
    [done, end] = useState(false);
  const t = copy[l],
    r = rows[i],
    options = [r[2], r[3], t[3]],
    Icon = icons[((day - 1) * 5 + i) % icons.length];
  const choice = (final: boolean) => (
    <div className="tools">
      {options.map((x, k) => (
        <button
          key={k}
          aria-pressed={(final ? answer : guess) === k}
          disabled={final ? done : guess >= 0}
          onClick={() => (final ? decide(k) : predict(k))}
        >
          {x}
        </button>
      ))}
    </div>
  );
  const detail = [
    "Case → " + r[0],
    guess >= 0 && "First → " + options[guess],
    "Clues → " + ((seen & 1) + (seen >> 1)) + "/2",
    answer >= 0 && "After → " + options[answer],
    done && "Evidence supports → " + options[Number(r[6])],
    why.trim().replace(/[\r\n]+/g, " ") &&
      "Reason → " + why.trim().replace(/[\r\n]+/g, " "),
    ask.trim().replace(/[\r\n]+/g, " ") &&
      "Question → " + ask.trim().replace(/[\r\n]+/g, " "),
  ]
    .filter(Boolean)
    .join("\n");
  return (
    <section className="caseboard panel" lang={["en", "mr", "hi"][l]}>
      <Link to={go(0)}>← {t[8]}</Link>
      <Sync
        key={round}
        task={"d" + day + "m" + (i + 1)}
        detail={day === 1 ? result || draft : guess >= 0 ? detail : ""}
        complete={day === 1 ? !!result : done}
      />
      <div className="caseTitle">
        <Icon size={40} />
        <div>
          <small>
            {t[1]} {day}　·　{i + 1} / {rows.length}
          </small>
          <h1>{r[0]}</h1>
        </div>
      </div>
      {day === 1 ? (
        result ? (
          <div className="resultCard">
            <p style={{ whiteSpace: "pre-line" }}>
              {l
                ? result
                    .split("\n")
                    .map((line) => line.split(" → ").slice(1).join(" → "))
                    .join("\n")
                : result}
            </p>
            <div className="tools">
              <Link
                className="primary"
                to={i < 4 ? go(i + 2) : "/home?tier=1&day=2"}
              >
                {t[7]} →
              </Link>
              <button
                onClick={() => {
                  record("");
                  report("");
                  restart(round + 1);
                }}
              >
                {t[9]}
              </button>
            </div>
          </div>
        ) : (
          <Hands {...{ i, l }} finish={report} record={record} />
        )
      ) : (
        <>
          <h3>{r[1]}</h3>
          {guess === -1 ? (
            <>
              <p>{t[2]}</p>
              {choice(false)}
            </>
          ) : (
            <p>
              {t[2]} · <b>{options[guess]}</b>
            </p>
          )}
          {!done && guess >= 0 && seen !== 3 && <b>{t[4]}</b>}
          <div className="cluePair">
            {[0, 1].map((b) => {
              const found = !!(seen & (1 << b));
              return (
                <button
                  key={b}
                  disabled={guess < 0 || found}
                  onClick={() => open(seen | (1 << b))}
                >
                  {<ScanSearch size={24} />}
                  <span>
                    {found
                      ? r[4 + b]
                      : day === 1 && i !== 3
                        ? r[2 + b]
                        : ["Open clue 1", "Open clue 2"][b]}
                  </span>
                </button>
              );
            })}
          </div>
          {seen === 3 && !done && (
            <>
              <h3>{t[5]}</h3>
              {choice(true)}
              {answer >= 0 && (
                <>
                  <label>
                    {t[12]}
                    <textarea
                      value={why}
                      onChange={(e) => reason(e.target.value)}
                      placeholder={t[10]}
                      maxLength={125}
                    />
                  </label>
                  <button className="primary" onClick={() => end(true)}>
                    {t[6]} →
                  </button>
                </>
              )}
            </>
          )}
          {done && (
            <div className="resultCard" role="status">
              <p>
                {t[5]} · {options[answer]}
              </p>
              <h3>
                {t[6]} · {options[+r[6]]}
              </h3>
              <p>{r[7]}</p>
              <b>{r[8]}</b>
              <label>
                {t[11]}
                <textarea
                  maxLength={100}
                  value={ask}
                  onChange={(e) => question(e.target.value)}
                  placeholder={t[10]}
                />
              </label>
              <div className="tools">
                <Link
                  className="primary"
                  to={
                    i + 1 < rows.length
                      ? go(i + 2)
                      : day < 30
                        ? "/home?tier=1&day=" + (day + 1)
                        : go(0)
                  }
                >
                  {i + 1 === rows.length && day === 30 ? t[8] : t[7]}{" "}
                  <ArrowRight />
                </Link>
                <button
                  onClick={() => {
                    restart(round + 1);
                    predict(-1);
                    open(0);
                    decide(-1);
                    end(false);
                    reason("");
                    question("");
                  }}
                >
                  {t[9]}
                </button>
              </div>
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
export function Programme() {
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
    day === 1 ? first[l] : child && token && hasConsent ? content : [];
  const go = (step: number, language = l) =>
    "/home?tier=1&day=" +
    day +
    "&lang=" +
    ["en", "mr", "hi"][language] +
    (step ? "&step=" + step : "");
  useEffect(() => {
    if (day === 1 || !child || !token || !hasConsent) return;
    const controller = new AbortController();
    fetch("/api/programme?day=" + day + "&child=" + encodeURIComponent(child), {
      signal: controller.signal,
      headers: { Authorization: "Bearer " + token },
    })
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
  }, [day, child, token, hasConsent]);
  return (
    <div className="programme">
      {!rows[i] && (
        <>
          <label className="monthPick">
            Foundation · Classes 5–7
            <select
              aria-label="Choose day"
              value={day}
              onChange={(e) => navigate("/home?tier=1&day=" + e.target.value)}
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
                to={"/home?tier=1&day=" + (k + 1)}
              >
                {t[1]} {k + 1}
              </Link>
            ))}
          </div>
        </>
      )}
      {day === 1 && (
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
      )}
      {rows[i] ? (
        day === 3 && i === 1 ? (
          <section className="caseboard panel">
            <Link to={go(0)}>← Day 3</Link>
            <h1>The long spin</h1>
            <Spin />
            <Link to={rows[2] ? go(3) : "/home?day=4"}>Continue →</Link>
          </section>
        ) : (
          <Mission key={i + "-" + l} {...{ day, i, rows, l, go }} />
        )
      ) : (
        <>
          <div className="journey">
            <small>
              {t[1]} {day}　 /　 30
            </small>
            <h1>
              {day === 1
                ? t[0]
                : themes[day - 1] || stages[Math.floor((day - 1) / 5)]}
            </h1>
            {!!rows.length && <p>{t[13]}</p>}
            {!session && day > 1 ? (
              <Link to="/signin" className="primary">
                Sign in for Day {day} →
              </Link>
            ) : day > 1 && (!child || !hasConsent) ? (
              <Link to="/switch">Choose your profile →</Link>
            ) : day > 1 && msg ? (
              <p role="status">{msg}</p>
            ) : null}
          </div>
          <div className="missionGrid">
            {rows.map((r, j) => {
              const Icon = icons[((day - 1) * 5 + j) % icons.length];
              return (
                <Link key={j} to={go(j + 1)} className="caseLink">
                  <div>
                    <Icon size={43} />
                    <small>0{j + 1}</small>
                  </div>
                  <h3>{r[0]}</h3>
                  {r[1]}
                  <ArrowRight />
                </Link>
              );
            })}
          </div>
          {child && session && hasConsent && <League />}
          {day === 1 && l === 0 && (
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
