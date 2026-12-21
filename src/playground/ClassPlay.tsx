import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { games, puzzle, emptyPads, press, gradePads } from "./rounds";
import "./arena.css";
type Turn = ReturnType<typeof puzzle> & {
  scores: boolean[];
  answers: string[];
  game: string;
};
const squads = ["Tigers", "Falcons", "Cobras", "Dolphins"];
const instructions = [
  "Work out the total.",
  "Find the missing number.",
  "Find the next number.",
];
function Mascot({ falcon }: { falcon: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" className="cxTeam">
      <g
        stroke="#1b2545"
        strokeWidth="4"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {falcon ? (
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
        ) : (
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
        )}
      </g>
    </svg>
  );
}
export function ClassPlay() {
  const [phase, go] = useState<"setup" | "play" | "break" | "report">("setup");
  const [hard, level] = useState(false),
    [choice, choose] = useState(-1),
    [seconds, duration] = useState(120);
  const [round, start] = useState(0),
    [left, tick] = useState(120),
    [paused, pause] = useState(false);
  const [q, show] = useState(() => puzzle(0, 0, false)),
    [log, record] = useState<Turn[]>([]);
  const [count, resize] = useState(2),
    [pads, setPads] = useState(() => emptyPads(2));
  const teams = squads.slice(0, count);
  const reveal = left === 0 || pads.every((p) => p.locked);
  const scores = gradePads(pads, q.answer);
  const answers = pads.map((p) => (p.locked ? p.digits : "No answer"));
  const game = choice < 0 ? round : choice;
  useEffect(() => {
    if (phase !== "play" || paused || reveal || !left) return;
    const timer = setTimeout(() => tick((x) => Math.max(x - 1, 0)), 1000);
    return () => clearTimeout(timer);
  }, [phase, left, paused, reveal]);
  function begin(n: number) {
    if (n === 0) record([]);
    start(n);
    tick(seconds);
    pause(false);
    setPads(emptyPads(count));
    show(puzzle(choice < 0 ? n : choice, n, hard));
    go("play");
  }
  function next(action: "more" | "end" | "report") {
    if (reveal || pads.some((p) => p.locked))
      record((old) => [...old, { ...q, game: games[game], scores, answers }]);
    setPads(emptyPads(count));
    if (action === "report") go("report");
    else if (!left || action === "end") go(round === 2 ? "report" : "break");
    else show(puzzle(game, round, hard));
  }
  const totals = teams.map(
    (_, i) =>
      log.filter((t) => t.scores[i]).length +
      Number(phase === "play" && reveal && scores[i]),
  );
  const leaders = teams.filter((_, i) => totals[i] === Math.max(...totals));
  const played = log.length + Number(phase === "play" && reveal);
  const time = Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0");
  const marks = (
    <div className={"cxSides cxCount" + count}>
      {teams.map((name, i) => (
        <section key={name}>
          <strong>
            <Mascot falcon={i % 2 === 1} /> {name} · {totals[i]}
          </strong>
          {played > 0 && (
            <div
              className="cxTrack"
              aria-label={totals[i] + " of " + played + " correct"}
            >
              <div style={{ width: (100 * totals[i]) / played + "%" }} />
            </div>
          )}
          {phase === "play" &&
            (reveal ? (
              <p>
                {answers[i]} · {scores[i] ? "+1 point" : "0 points"}
              </p>
            ) : (
              <>
                <output aria-label={name + " answer"}>
                  {paused
                    ? "Paused"
                    : pads[i].locked
                      ? "✓ Locked"
                      : pads[i].digits || "—"}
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
                    "lock",
                  ].map((k) => (
                    <button
                      key={k}
                      type="button"
                      aria-label={name + " " + k}
                      disabled={
                        paused ||
                        pads[i].locked ||
                        (!pads[i].digits && ["lock", "erase"].includes(k))
                      }
                      onPointerDown={event=>{
                        if(event.pointerType==="touch" && !event.currentTarget.disabled) {
                          event.preventDefault()
                          setPads(prev=>press(prev,i,k))
                        }
                      }}
                      onClick={event=>{
                        if((event.nativeEvent as PointerEvent).pointerType!=="touch")setPads(prev=>press(prev,i,k))
                      }}
                    >
                      {k === "erase" ? "⌫" : k === "lock" ? "Lock" : k}
                    </button>
                  ))}
                </div>
              </>
            ))}
        </section>
      ))}
    </div>
  );
  return (
    <section className="cxArena">
      <Link to="/schools">← Schools</Link>
      {phase === "setup" ? (
        <>
          <div className="cxPitch">
            <small>CLASS PLAY　 /　 ONE SCREEN</small>
            <h1>
              <Mascot falcon={false} /> Team challenge <Mascot falcon />
            </h1>
            <p>One screen. Three rounds. Each team gets a keypad.</p>
          </div>
          <div className="cxSetup">
            <div>
              <h2>How many teams?</h2>
              {[2, 3, 4].map((n) => (
                <button
                  key={n}
                  aria-pressed={n === count}
                  onClick={() => resize(n)}
                >
                  {n} teams
                </button>
              ))}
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
              {["Warm-up", "Stretch"].map((x, i) => (
                <button
                  key={x}
                  aria-pressed={hard === !!i}
                  onClick={() => level(!!i)}
                >
                  {x}
                </button>
              ))}
              <h3>Thinking time per round</h3>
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
              <h2>Run it in one period</h2>
              <p>
                1. Give each team a side of the screen. Use a multi-touch
                display for simultaneous taps.
              </p>
              <p>
                2. Enter a number and tap Lock. Only locked answers count.
                Everyone gets the same time.
              </p>
              <p>
                3. Answers appear when all teams lock or time runs out. Each
                correct answer earns one point. Swap players after each
                question.
              </p>
              <small>
                Allow 15 minutes with discussion. The clock stops for review.
              </small>
              <button className="primary" onClick={() => begin(0)}>
                Start round 1 →
              </button>
            </div>
          </div>
        </>
      ) : phase === "play" ? (
        <>
          <div className="cxClock">
            <b>
              Round {round + 1} / 3 · {games[game]}
            </b>
            <strong>{time}</strong>
            {!reveal && left > 0 && (
              <button onClick={() => pause(!paused)}>
                {paused ? "Resume" : "Pause"}
              </button>
            )}
          </div>
          <div className="cxPitch" aria-live="polite">
            {paused ? (
              <h2>Paused</h2>
            ) : (
              <>
                <p>
                  {game === 2
                    ? round === 2
                      ? "Two jumps repeat. What comes next?"
                      : "Use equal jumps. Find the missing number."
                    : instructions[game]}
                </p>
                <div className="cxSum">{q.text}</div>
                {reveal ? (
                  <>
                    <h2>Answer · {q.answer}</h2>
                    <p>{q.why}</p>
                  </>
                ) : (
                  <p>
                    {pads.filter((p) => p.locked).length} of {count} locked
                  </p>
                )}
              </>
            )}
          </div>
          {marks}
          <div className="cxActions">
            {reveal && left > 0 && (
              <button className="primary" onClick={() => next("more")}>
                Next question →
              </button>
            )}
            <button onClick={() => next("end")}>End round</button>
            <button onClick={() => next("report")}>Review scores</button>
          </div>
        </>
      ) : phase === "break" ? (
        <>
          <h2>Round {round + 1} complete</h2>
          {marks}
          <p>
            Swap speakers. Can someone show another way to solve the last
            question?
          </p>
          <button className="primary" onClick={() => begin(round + 1)}>
            Start round {round + 2} →
          </button>
          <button onClick={() => go("report")}>Finish and review</button>
        </>
      ) : (
        <>
          <h1>Team review</h1>
          {marks}
          <h2>
            {!log.length
              ? "No questions marked yet"
              : leaders.length > 1
                ? "Tie · " + leaders.join(" & ")
                : leaders[0] + " win!"}
          </h2>
          <p>
            {log.length} questions marked · All teams solved{" "}
            {log.filter((t) => t.scores.every(Boolean)).length}. These results
            describe team answers, not individual pupils.
          </p>
          {[...new Set(log.map((t) => t.skill))].map((skill) => {
            const group = log.filter((t) => t.skill === skill);
            return (
              <div key={skill} className="cxSkill">
                <b>{skill}</b>
                {teams.map((team, i) => (
                  <span key={team}>
                    {team} {group.filter((t) => t.scores[i]).length}/
                    {group.length}
                  </span>
                ))}
              </div>
            );
          })}
          <h3>Try together again</h3>
          {log.every((t) => t.scores.every(Boolean)) && (
            <p>Ask each team to invent a question for the other team.</p>
          )}
          {log
            .filter((t) => !t.scores.every(Boolean))
            .map((t, i) => (
              <details key={i}>
                <summary>
                  {t.text} · {teams.filter((_, j) => !t.scores[j]).join(" & ")}
                </summary>
                {t.answer} · {t.why}
                <p>
                  {teams
                    .map((team, i) => team + " " + t.answers[i])
                    .join(" · ")}
                </p>
              </details>
            ))}
          <p>
            Use the examples to plan a follow-up. This report stays on this
            screen until you leave or restart.
          </p>
          <button onClick={() => window.print()}>Print / Save PDF</button>
          <button onClick={() => go("setup")}>New game</button>
        </>
      )}
    </section>
  );
}
