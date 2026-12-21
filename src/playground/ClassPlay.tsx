import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Volume2, VolumeX } from "lucide-react";
import {
  games,
  levelPuzzle,
  checkInstant,
  type GradeBand,
  type RoundQuestion,
} from "./rounds";
import "./arena.css";

type MissedItem = {
  team: string;
  text: string;
  entered: string;
  answer: number;
  why: string;
  skill: string;
};

type TeamLane = {
  digits: string;
  score: number;
  solved: number;
  wrong: number;
  streak: number;
  bestStreak: number;
  level: number;
  flash: "none" | "hit" | "miss";
  flashTick: number;
  q: RoundQuestion;
};

const defaultSquads = ["Tigers", "Falcons", "Cobras", "Dolphins"];
const instructions = [
  "Solve fast — auto-checks instantly!",
  "Find the missing number.",
  "Find the next number.",
];

function playTone(kind: "hit" | "miss", enabled: boolean) {
  if (!enabled || typeof AudioContext === "undefined") return;
  try {
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const t = ctx.currentTime;
    if (kind === "hit") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(523, t);
      osc.frequency.exponentialRampToValueAtTime(784, t + 0.09);
      gain.gain.setValueAtTime(0.09, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      osc.connect(gain).connect(ctx.destination);
      osc.onended = () => void ctx.close();
      osc.start(t);
      osc.stop(t + 0.17);
    } else {
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(190, t);
      osc.frequency.linearRampToValueAtTime(140, t + 0.11);
      gain.gain.setValueAtTime(0.05, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.13);
      osc.connect(gain).connect(ctx.destination);
      osc.onended = () => void ctx.close();
      osc.start(t);
      osc.stop(t + 0.14);
    }
  } catch {
    /* ignore audio errors on restricted browsers */
  }
}

function Mascot({ index }: { index: number }) {
  const variant = index % 4;
  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" className="cxTeam">
      <g
        stroke="#1b2545"
        strokeWidth="4"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {variant === 0 ? (
          <>
            <circle cx="20" cy="26" r="14" fill="#f79449" />
            <circle cx="80" cy="26" r="14" fill="#f79449" />
            <rect x="10" y="16" width="80" height="74" rx="32" fill="#ffaf49" />
            <path
              fill="#1b2545"
              d="M46 17L50 35L54 17ZM11 45L25 52L11 54ZM89 45L75 52L89 54Z"
            />
            <ellipse cx="50" cy="69" rx="24" ry="15" fill="#fff4da" />
            <path
              d="M32 44v6M68 44v6M44 60h12l-6 5ZM40 69q5 6 10 0q5 6 10 0"
              fill="#172144"
            />
          </>
        ) : variant === 1 ? (
          <>
            <path
              fill="#66d7cd"
              d="M10 68Q31 44 22 13L38 22L42 6Q81 20 79 54L93 68L60 71L37 92L35 76Z"
            />
            <path fill="#fff" d="M24 70L48 42L80 48L72 70L39 83L49 67Z" />
            <path fill="#ffc554" d="M70 49Q95 48 91 72L63 61Z" />
            <circle cx="59" cy="43" r="8" fill="#172144" />
            <path d="M45 32L73 40" />
          </>
        ) : variant === 2 ? (
          <>
            <path
              fill="#a38cf8"
              d="M50 12C24 12 18 38 24 58C30 78 24 88 50 90C76 88 70 78 76 58C82 38 76 12 50 12Z"
            />
            <path
              fill="#e9e2ff"
              d="M50 30C36 30 34 50 40 68C44 80 56 80 60 68C66 50 64 30 50 30Z"
            />
            <circle cx="38" cy="40" r="6" fill="#172144" />
            <circle cx="62" cy="40" r="6" fill="#172144" />
            <path d="M50 56v12l-6 7m6-7l6 7" fill="none" stroke="#d94664" />
          </>
        ) : (
          <>
            <path
              fill="#58b4ff"
              d="M12 64Q22 18 68 24Q92 28 88 56Q84 74 60 76L38 88L42 70Q18 76 12 64Z"
            />
            <path fill="#eef7ff" d="M26 62Q46 52 72 60Q64 74 44 74Z" />
            <circle cx="64" cy="44" r="6" fill="#172144" />
            <path d="M12 64L4 54L18 50Z" fill="#2c84d6" />
          </>
        )}
      </g>
    </svg>
  );
}

function buildLanes(count: number, mode: number, startLevel: number, band: GradeBand): TeamLane[] {
  const usedAns = new Set<number>();
  const usedTexts = new Set<string>();
  return Array.from({ length: count }, () => {
    const q = levelPuzzle(mode, startLevel, band, Math.random, usedAns, usedTexts);
    usedAns.add(q.answer);
    usedTexts.add(q.text);
    return {
      digits: "",
      score: 0,
      solved: 0,
      wrong: 0,
      streak: 0,
      bestStreak: 0,
      level: startLevel,
      flash: "none",
      flashTick: 0,
      q,
    };
  });
}

export function ClassPlay() {
  const [phase, go] = useState<"setup" | "play" | "report">("setup");
  const [band, setBand] = useState<GradeBand>("5-7");
  const [hard, setHard] = useState(false);
  const [choice, choose] = useState(-1);
  const [seconds, duration] = useState(120);
  const [left, tick] = useState(120);
  const [paused, pause] = useState(false);
  const [sound, setSound] = useState(true);
  const [count, resize] = useState(2);
  const [customNames, setCustomNames] = useState<string[]>([...defaultSquads]);
  const [lanes, setLanes] = useState<TeamLane[]>(() => buildLanes(2, 0, 1, "5-7"));
  const [missed, setMissed] = useState<MissedItem[]>([]);
  const timers = useRef<Record<number, number>>({});

  const teams = customNames
    .slice(0, count)
    .map((n, i) => n.trim() || defaultSquads[i]);

  useEffect(() => {
    const allTimers = timers.current;
    return () => {
      Object.values(allTimers).forEach((id) => window.clearTimeout(id));
    };
  }, []);

  useEffect(() => {
    if (phase !== "play" || paused) return;
    if (left <= 0) {
      go("report");
      return;
    }
    const timer = window.setTimeout(() => tick((x) => Math.max(x - 1, 0)), 1000);
    return () => window.clearTimeout(timer);
  }, [phase, left, paused]);

  function startGame() {
    Object.values(timers.current).forEach((id) => window.clearTimeout(id));
    timers.current = {};
    const mode = choice < 0 ? 0 : choice;
    const startLvl = hard ? 2 : 1;
    setLanes(buildLanes(count, mode, startLvl, band));
    setMissed([]);
    tick(seconds);
    pause(false);
    go("play");
  }

  function nextModeFor(currentSolved: number) {
    if (choice >= 0) return choice;
    // Rotate through Number rally, Find the gap, Pattern race as each team solves more!
    return Math.floor(currentSolved / 2) % 3;
  }

  function tapKey(teamIdx: number, key: string) {
    if (phase !== "play" || paused || left <= 0) return;

    let soundKind: "hit" | "miss" | null = null;
    let missEntry: MissedItem | null = null;

    setLanes((prev) => {
      const lane = prev[teamIdx];
      if (!lane) return prev;

      if (key === "clear") {
        if (!lane.digits) return prev;
        return prev.map((l, i) => (i === teamIdx ? { ...l, digits: "" } : l));
      }

      if (key === "erase") {
        if (!lane.digits) return prev;
        return prev.map((l, i) =>
          i === teamIdx ? { ...l, digits: l.digits.slice(0, -1) } : l,
        );
      }

      if (!/^[0-9]$/.test(key)) return prev;

      // If previous wrong flash was showing, start fresh immediately on next tap
      const base = lane.flash === "miss" ? "" : lane.digits;
      if (base.length >= 4) return prev;
      const nextDigits = (base === "0" ? "" : base) + key;

      const verdict = checkInstant(nextDigits, lane.q.answer);

      if (verdict === "typing") {
        return prev.map((l, i) =>
          i === teamIdx ? { ...l, digits: nextDigits, flash: "none" } : l,
        );
      }

      if (verdict === "correct") {
        soundKind = "hit";
        const newSolved = lane.solved + 1;
        const newStreak = lane.streak + 1;
        const bonus = newStreak >= 3 ? 1 : 0;
        const newLevel = Math.min(6, (hard ? 2 : 1) + Math.floor(newSolved / 2));
        const usedAns = new Set(prev.map((l) => l.q.answer));
        const usedTexts = new Set(prev.map((l) => l.q.text));
        const nextQ = levelPuzzle(
          nextModeFor(newSolved),
          newLevel,
          band,
          Math.random,
          usedAns,
          usedTexts,
        );
        return prev.map((l, i) =>
          i === teamIdx
            ? {
                ...l,
                digits: "",
                score: l.score + 1 + bonus,
                solved: newSolved,
                streak: newStreak,
                bestStreak: Math.max(l.bestStreak, newStreak),
                level: newLevel,
                flash: "hit",
                flashTick: l.flashTick + 1,
                q: nextQ,
              }
            : l,
        );
      }

      // Wrong complete-length guess: instant red shake & auto-clear
      soundKind = "miss";
      missEntry = {
        team: teams[teamIdx],
        text: lane.q.text,
        entered: nextDigits,
        answer: lane.q.answer,
        why: lane.q.why,
        skill: lane.q.skill,
      };
      return prev.map((l, i) =>
        i === teamIdx
          ? {
              ...l,
              digits: "",
              wrong: l.wrong + 1,
              streak: 0,
              flash: "miss",
              flashTick: l.flashTick + 1,
            }
          : l,
      );
    });

    if (soundKind) {
      playTone(soundKind, sound);
      window.clearTimeout(timers.current[teamIdx]);
      timers.current[teamIdx] = window.setTimeout(() => {
        setLanes((curr) =>
          curr.map((l, i) => (i === teamIdx ? { ...l, flash: "none" } : l)),
        );
      }, 360);
    }
    if (missEntry) {
      const entry = missEntry;
      setMissed((old) => [entry, ...old].slice(0, 20));
    }
  }

  const maxScore = Math.max(1, ...lanes.map((l) => l.score));
  const topScore = Math.max(0, ...lanes.map((l) => l.score));
  const leaders = teams.filter((_, i) => (lanes[i]?.score ?? 0) === topScore);
  const time = Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0");

  return (
    <section className="cxArena">
      <Link to="/schools">← Schools</Link>
      {phase === "setup" ? (
        <>
          <div className="cxPitch">
            <small>CLASS PLAY　 /　 LIVE MULTI-TEAM RACE</small>
            <h1>
              <Mascot index={0} /> Team Challenge <Mascot index={1} />
            </h1>
            <p>
              No Submit button. Every team gets different numbers at the same
              level. Solve fast to level up!
            </p>
          </div>
          <div className="cxSetup">
            <div>
              <h2>Class group</h2>
              {(["5-7", "8-10"] as const).map((b) => (
                <button
                  key={b}
                  aria-pressed={band === b}
                  onClick={() => setBand(b)}
                >
                  {"Classes " + b}
                </button>
              ))}
              <h3>How many teams?</h3>
              {[2, 3, 4].map((n) => (
                <button
                  key={n}
                  aria-pressed={n === count}
                  onClick={() => resize(n)}
                >
                  {n} teams
                </button>
              ))}
              <h3>Team names</h3>
              <div className="cxTeamInputs">
                {Array.from({ length: count }, (_, i) => (
                  <label key={i}>
                    Team {i + 1}
                    <input
                      type="text"
                      maxLength={16}
                      value={customNames[i]}
                      onChange={(e) =>
                        setCustomNames((prev) =>
                          prev.map((v, j) => (j === i ? e.target.value : v)),
                        )
                      }
                      placeholder={defaultSquads[i]}
                    />
                  </label>
                ))}
              </div>
              <h3>Pick a game</h3>
              {["Mix all three", ...games].map((v, i) => (
                <button
                  key={v}
                  aria-pressed={choice === i - 1}
                  onClick={() => choose(i - 1)}
                >
                  {v}
                </button>
              ))}
              <h3>Starting difficulty</h3>
              {["Warm-up", "Challenge"].map((x, i) => (
                <button
                  key={x}
                  aria-pressed={hard === !!i}
                  onClick={() => setHard(!!i)}
                >
                  {x}
                </button>
              ))}
              <h3>Match timer</h3>
              {[60, 120, 180].map((s) => (
                <button
                  key={s}
                  aria-pressed={seconds === s}
                  onClick={() => duration(s)}
                >
                  {s / 60} min
                </button>
              ))}
            </div>
            <div>
              <h2>How it plays</h2>
              <p>
                1. <b>Instant auto-check:</b> Just tap the digits — no Submit or
                Lock button! The moment the right answer is entered, it scores
                and jumps straight to the next question.
              </p>
              <p>
                2. <b>Zero copying:</b> Every team gets different numbers with
                the exact same difficulty level, so nobody can copy off another
                side.
              </p>
              <p>
                3. <b>Level up as you solve:</b> Every 2 right answers raises
                that team’s level automatically. Get a streak of 3+ for a{" "}
                <b>+1 bonus point</b>!
              </p>
              <small>
                Best on a smartboard or tablet with multi-touch. Every team can
                tap at the exact same instant.
              </small>
              <button className="primary" onClick={startGame}>
                Start race →
              </button>
            </div>
          </div>
        </>
      ) : phase === "play" ? (
        <>
          <div className="cxClock">
            <b>
              {"Classes " + band} · {choice < 0 ? "Mixed race" : games[choice]}
            </b>
            <strong className={left <= 10 ? "cxUrgent" : ""}>{time}</strong>
            <div className="cxClockTools">
              <button
                type="button"
                aria-label={sound ? "Mute sound" : "Enable sound"}
                onClick={() => setSound((v) => !v)}
              >
                {sound ? <Volume2 size={18} /> : <VolumeX size={18} />}
              </button>
              <button onClick={() => pause(!paused)}>
                {paused ? "Resume" : "Pause"}
              </button>
              <button onClick={() => go("report")}>End & review</button>
            </div>
          </div>
          <div className="cxRaceBar" aria-label="Live race progress">
            {teams.map((name, i) => (
              <div key={i} className={"cxLaneBar cxT" + i}>
                <span>
                  {name} · <b>{lanes[i].score}</b>
                </span>
                <div>
                  <i
                    style={{
                      width: (100 * lanes[i].score) / maxScore + "%",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className={"cxSides cxCount" + count}>
            {teams.map((name, i) => {
              const lane = lanes[i];
              return (
                <section
                  key={i}
                  data-team={i}
                  data-flash={lane.flash}
                  className="cxFastLane"
                >
                  <div className="cxLaneHead">
                    <strong>
                      <Mascot index={i} /> {name}
                    </strong>
                    <span className="cxScorePill">{lane.score} pts</span>
                  </div>
                  <div className="cxMeta">
                    <span>Lv {lane.level}</span>
                    {lane.streak >= 2 && (
                      <span className="cxStreak">🔥 {lane.streak}</span>
                    )}
                    <small>{lane.q.skill}</small>
                  </div>
                  <div className="cxTeamQ" aria-live="polite">
                    {paused ? "Paused" : lane.q.text}
                  </div>
                  <output
                    key={lane.flashTick + "-" + lane.flash}
                    aria-label={name + " answer"}
                    data-flash={lane.flash}
                  >
                    {lane.flash === "hit"
                      ? "✓ Next!"
                      : lane.flash === "miss"
                        ? "✗ Try again"
                        : lane.digits || "—"}
                  </output>
                  <div className="cxPad">
                    {[
                      "1",
                      "2",
                      "3",
                      "4",
                      "5",
                      "6",
                      "7",
                      "8",
                      "9",
                      "erase",
                      "0",
                      "clear",
                    ].map((k) => (
                      <button
                        key={k}
                        type="button"
                        aria-label={name + " " + k}
                        disabled={
                          paused ||
                          (!lane.digits && (k === "erase" || k === "clear"))
                        }
                        onPointerDown={(event) => {
                          if (
                            event.pointerType === "touch" &&
                            !event.currentTarget.disabled
                          ) {
                            event.preventDefault();
                            tapKey(i, k);
                          }
                        }}
                        onClick={(event) => {
                          if (
                            (event.nativeEvent as PointerEvent).pointerType !==
                            "touch"
                          )
                            tapKey(i, k);
                        }}
                      >
                        {k === "erase" ? "⌫" : k === "clear" ? "C" : k}
                      </button>
                    ))}
                  </div>
                  <small className="cxHintNote">
                    {instructions[choice < 0 ? Math.floor(lane.solved / 2) % 3 : choice]}
                  </small>
                </section>
              );
            })}
          </div>
        </>
      ) : (
        <>
          <h1>Team Review</h1>
          <div className="cxSides cxCount" style={{ gridTemplateColumns: `repeat(${Math.min(count, 4)}, minmax(0, 1fr))` }}>
            {teams.map((name, i) => {
              const lane = lanes[i];
              const attempts = lane.solved + lane.wrong;
              const acc = attempts ? Math.round((100 * lane.solved) / attempts) : 0;
              return (
                <section key={i} className="cxFastLane">
                  <strong>
                    <Mascot index={i} /> {name}
                  </strong>
                  <div className="cxBigScore">{lane.score} pts</div>
                  <p>
                    {lane.solved} solved · {acc}% accuracy
                    <br />
                    Max Level {lane.level} · Best streak {lane.bestStreak}
                  </p>
                </section>
              );
            })}
          </div>
          <h2>
            {topScore === 0
              ? "Warm-up complete — try another race!"
              : leaders.length > 1
                ? "Tie · " + leaders.join(" & ")
                : leaders[0] + " win!"}
          </h2>
          <p>
            These scores reflect team speed and accuracy across escalating
            levels, not individual students.
          </p>
          {missed.length > 0 && (
            <>
              <h3>Questions to discuss together</h3>
              {missed.slice(0, 8).map((m, idx) => (
                <details key={idx}>
                  <summary>
                    {m.team} · {m.text} (typed {m.entered}, answer {m.answer})
                  </summary>
                  <p>{m.why}</p>
                </details>
              ))}
            </>
          )}
          <div className="cxActions">
            <button className="primary" onClick={startGame}>
              Play again →
            </button>
            <button onClick={() => go("setup")}>Change settings</button>
            <button onClick={() => window.print()}>Print / Save PDF</button>
            <a
              className="cxWaBtn"
              href={
                "https://wa.me/?text=" +
                encodeURIComponent(
                  `Our class just played a live CubitX maths race (Classes ${band})! Try a free challenge at home: https://www.cubitx.in/${band === "8-10" ? "challenge" : "home?tier=1&day=1&step=1"}`,
                )
              }
              target="_blank"
              rel="noopener noreferrer"
            >
              Share with parents on WhatsApp
            </a>
          </div>
        </>
      )}
    </section>
  );
}
