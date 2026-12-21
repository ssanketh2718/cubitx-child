import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { games, puzzle } from "./rounds";
import "./arena.css";
type Turn = ReturnType<typeof puzzle> & { scores: boolean[]; game: string };
const teams = ["Tigers", "Falcons"];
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
  const [reveal, open] = useState(false),
    [scores, mark] = useState<(boolean | null)[]>([null, null]);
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
    open(false);
    mark([null, null]);
    show(puzzle(choice < 0 ? n : choice, n, hard));
    go("play");
  }
  function next() {
    if (scores.includes(null)) return;
    record([...log, { ...q, game: games[game], scores: scores.map(Boolean) }]);
    mark([null, null]);
    open(false);
    if (!left) {
      go(round === 2 ? "report" : "break");
      return;
    }
    show(puzzle(game, round, hard));
  }
  const totals = teams.map((_, i) => log.filter((t) => t.scores[i]).length);
  const time = Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0");
  const marks = (
    <div className="cxSides">
      {teams.map((name, i) => (
        <section key={name}>
          <strong>
            <Mascot falcon={i === 1} /> {name} · {totals[i]}
          </strong>
          {log.length > 0 && (
            <div
              className="cxTrack"
              aria-label={totals[i] + " of " + log.length + " correct"}
            >
              <div style={{ width: (100 * totals[i]) / log.length + "%" }} />
            </div>
          )}
          {phase === "play" && reveal && (
            <div>
              {["Correct", "Missed"].map((v, k) => (
                <button
                  key={v}
                  aria-label={name + " " + v}
                  aria-pressed={scores[i] === (k === 0)}
                  onClick={() =>
                    mark(scores.map((s, j) => (i === j ? k === 0 : s)))
                  }
                >
                  {v}
                </button>
              ))}
            </div>
          )}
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
              <Mascot falcon={false} /> Tigers vs Falcons <Mascot falcon />
            </h1>
            <p>Two teams. Three rounds. Can both teams crack the last one?</p>
          </div>
          <div className="cxSetup">
            <div>
              <h2>Pick a game</h2>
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
                1. Form two mixed teams. Make groups of 3–5 inside each. Give
                each group paper and a pen.
              </p>
              <p>
                2. Everyone solves the same question. Rotate the group speaking
                for each team. Both hold up answers together.
              </p>
              <p>
                3. Reveal and mark both answers. Each correct answer earns one
                point. Ask a new speaker to explain.
              </p>
              <p>
                Allow about 15 minutes with two-minute rounds. The clock stops
                for marking. End early for a shorter class.
              </p>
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
                  <button onClick={() => open(true)}>
                    {left ? "Reveal answer" : "Time’s up · Reveal last answer"}
                  </button>
                )}
              </>
            )}
          </div>
          {marks}
          <div className="cxActions">
            {reveal ? (
              <button
                className="primary"
                disabled={scores.includes(null)}
                onClick={next}
              >
                {left ? "Next question →" : "Finish round"}
              </button>
            ) : (
              !paused && (
                <button onClick={() => go(round === 2 ? "report" : "break")}>
                  End round
                </button>
              )
            )}
            <button onClick={() => go("report")}>Review marked answers</button>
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
              : totals[0] === totals[1]
                ? "A draw!"
                : teams[Number(totals[1] > totals[0])] + " win!"}
          </h2>
          <p>
            {log.length} questions marked · Both teams solved{" "}
            {log.filter((t) => t.scores.every(Boolean)).length}. These results
            describe the two team answers, not individual pupils.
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
