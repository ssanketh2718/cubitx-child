import { Reason } from "./Reason";
import { useState } from "react";
import {
  Sun,
  Moon,
  Undo2,
  RotateCcw,
  Wheat,
  Bird,
  Dog,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import { Lantern, Valley } from "./Art";
import { dayOne, First, isFirst } from "./DayOne";
export const activities = {
  ...dayOne,
  lights: [
    "Lantern Valley",
    "Light up all five lanterns.",
    "Patterns",
    "Which two switches change when you tap the end lantern?",
  ],
  crossing: [
    "The river rescue",
    "Ferry three friends across.",
    "Planning",
    "Why did someone need a ride back?",
  ],
  balance: [
    "The hidden weight",
    "Balance the beam to reveal a secret.",
    "Deduction",
    "How did you figure out what to remove from each side?",
  ],
  earth: [
    "Catch the daylight",
    "Turn Earth and follow the light.",
    "2 · Motions of the Earth",
    "If your town moves into darkness, did the Sun switch off?",
  ],
  orbit: [
    "Planet parade",
    "Build the solar system from the Sun outwards.",
    "1 · Our Earth and Our Solar System",
    "Which planet lies between Earth and Jupiter?",
  ],
};
export type Slug = keyof typeof activities;
export const syllabus = (id: Slug) =>
  id === "earth" || id === "orbit" || id.startsWith("math-");
export type Evidence = { task: Slug; detail: string };
type Finish = (detail: string) => void;
export function Game({ task, finish }: { task: Slug; finish: Finish }) {
  if (isFirst(task)) return <First id={task} finish={finish} />;
  return task === "lights" ? (
    <Lights finish={finish} />
  ) : task === "crossing" ? (
    <River finish={finish} />
  ) : task === "balance" ? (
    <Balance finish={finish} />
  ) : task === "earth" ? (
    <Earth finish={finish} />
  ) : (
    <Orbit finish={finish} />
  );
}
function Lights({ finish }: { finish: Finish }) {
  const [moves, set] = useState<number[]>([]),
    [round, choose] = useState(0),
    [proved, prove] = useState(false);
  const n = moves.reduce(
    (a, i) => a ^ (((7 << i) >> 1) & 31),
    [10, 17, 4][round],
  );
  return (
    <>
      <p>
        Tap a lantern to switch it and its neighbours. Can you light all five?
      </p>
      <div className="night stage">
        <Valley />
        <div className="wire">
          {Array.from({ length: 5 }, (_, i) => (
            <button
              key={i}
              disabled={n === 31}
              aria-label={"Lantern " + (i + 1)}
              aria-pressed={!!(n & (1 << i))}
              onClick={() => {
                set([...moves, i]);
              }}
            >
              <Lantern lit={!!(n & (1 << i))} />
            </button>
          ))}
        </div>
        <strong aria-live="polite">
          {n === 31
            ? "The valley is glowing!"
            : n.toString(2).replaceAll("0", "").length + " / 5 glowing"}
        </strong>
      </div>
      {n === 31 && !proved && (
        <Reason
          test={[
            "If you tap lantern 1 twice in a row, how many lanterns end up changed from the start?",
            0,
            "Each tap flips a lantern once. Two flips bring it back to where it started.",
          ]}
          pass={(x) => {
            prove(true);
            finish(
              "Lit all five in pattern " +
                (round + 1) +
                ". Switches used in order: " +
                moves.map((m) => m + 1).join(", ") +
                ". " +
                x,
            );
          }}
        />
      )}
      <div className="tools">
        <button
          disabled={!moves.length || proved}
          onClick={() => {
            set(moves.slice(0, -1));
            finish("");
          }}
        >
          <Undo2 />
          Undo
        </button>
        <button
          onClick={() => {
            choose((round + 1) % 3);
            set([]);
            prove(false);
            finish("");
          }}
        >
          Change pattern
        </button>
      </div>
      <details>
        <summary>Give me a clue</summary>Try an end lantern first. Only two
        lights change. Undo and compare that with a middle lantern.
      </details>
    </>
  );
}
const riders = ["Dog", "Hen", "Grain"];
function River({ finish }: { finish: Finish }) {
  const [history, set] = useState([0]),
    [msg, say] = useState("Choose a passenger or row alone."),
    [proved, prove] = useState(false);
  const now = history.at(-1)!,
    side = now >> 3;
  function row(i: number) {
    const next = now ^ 8 ^ (i === -1 ? 0 : 1 << i);
    const alone = next & 8 ? next ^ 15 : next;
    if ((alone & 3) === 3 || (alone & 6) === 6) {
      say(
        (alone & 3) === 3
          ? "The dog would chase the hen. Try another trip."
          : "The hen would eat the grain. Try another trip.",
      );
      return;
    }
    set([...history, next]);
    say(next === 15 ? "Everyone is safe! Answer the quick check below." : "Who should travel next?");
  }
  return (
    <>
      <p>
        Carry one at a time. Without you, the dog chases the hen and the hen
        eats the grain.
      </p>
      <div className="river stage">
        {[0, 1].map((s) => (
          <div key={s}>
            <b>{s ? "Far bank" : "Home"}</b>
            {[Dog, Bird, Wheat].map(
              (Icon, i) =>
                ((now >> i) & 1) === s && (
                  <button
                    key={i}
                    disabled={side !== s || now === 15}
                    onClick={() => row(i)}
                  >
                    <Icon />
                    {riders[i]}
                  </button>
                ),
            )}
            {side === s && now !== 15 && (
              <button onClick={() => row(-1)}>
                Row alone {s ? <ArrowLeft /> : <ArrowRight />}
              </button>
            )}
          </div>
        ))}
      </div>
      <p role="status">{msg}</p>
      {now === 15 && !proved && (
        <Reason
          test={[
            "What is the fewest total river crossings needed to bring all three safely?",
            7,
            "Count: hen across, return alone, dog or grain across, bring hen back, carry the last item, return alone, hen across.",
          ]}
          pass={(x) => {
            prove(true);
            finish(
              "Moved all three safely in " +
                (history.length - 1) +
                " crossings. " +
                x,
            );
          }}
        />
      )}
      <button
        onClick={() => {
          set(history.slice(0, -1));
          prove(false);
          finish("");
          say("Try another crossing.");
        }}
        disabled={history.length === 1 || proved}
      >
        <Undo2 />
        Undo crossing
      </button>
    </>
  );
}
const MAX_BALANCE_TESTS = 3;
function Balance({ finish }: { finish: Finish }) {
  const [guess, set] = useState(1),
    [tests, record] = useState<number[]>([]);
  const last = tests.at(-1);
  const [proved, prove] = useState(false);
  const outOfTries = last !== 4 && tests.length >= MAX_BALANCE_TESTS;
  return (
    <>
      <p>
        Two identical mystery boxes and 2 kg balance 10 kg. You have{" "}
        {MAX_BALANCE_TESTS} test tries — use each result to adjust your guess.
      </p>
      <div className="beam stage">
        <div style={{ transform: "rotate(" + (4 - (last ?? 4)) * 3 + "deg)" }}>
          <b>▣ ▣ + 2 kg</b>
          <b>10 kg</b>
        </div>
        <strong>▲</strong>
      </div>
      <label>
        Each box weighs <b>{guess} kg</b>
        <input
          type="range"
          disabled={last === 4 || outOfTries}
          min="1"
          max="8"
          value={guess}
          onChange={(e) => set(+e.target.value)}
        />
      </label>
      <div className="tools">
        <button
          className="primary"
          disabled={last === 4 || outOfTries}
          onClick={() => {
            record([...tests, guess]);
          }}
        >
          Test weight ({tests.length}/{MAX_BALANCE_TESTS})
        </button>
        {outOfTries && (
          <button
            onClick={() => {
              record([]);
              set(1);
            }}
          >
            <RotateCcw /> Try again
          </button>
        )}
      </div>
      {last === 4 && !proved && (
        <Reason
          test={[
            "Now use three of these boxes and a 5 kg weight. How many kg balance them?",
            17,
            "Count the three boxes before adding 5 kg.",
          ]}
          pass={(x) => {
            prove(true);
            finish(
              "Tested box weights " +
                tests.join(", ") +
                ". Each box weighs 4 kg. " +
                x,
            );
          }}
        />
      )}
      <p role="status">
        {outOfTries
          ? "Out of test tries! Remove the 2 kg from both sides first, then halve what remains."
          : last !== undefined
            ? "At " +
              last +
              " kg each, the left side weighs " +
              (last * 2 + 2) +
              " kg. " +
              (last === 4 ? "Balanced!" : last < 4 ? "Too light." : "Too heavy.")
            : ""}
      </p>
    </>
  );
}
function Earth({ finish }: { finish: Finish }) {
  const [answers, set] = useState<boolean[]>([]);
  const step = answers.length;
  const [done, complete] = useState(false);
  return (
    <>
      <p>
        {step < 2
          ? "After " +
            (step ? "another" : "a") +
            " half turn, what will town A see?"
          : "One full turn brings both towns back to the start."}
      </p>
      <div className="sky stage">
        <svg
          viewBox="0 0 460 244"
          width="100%"
          role="img"
          aria-label={
            "Sun on left. Town A is in " +
            (step === 1 ? "darkness" : "daylight")
          }
        >
          <circle
            cx="49"
            cy="121"
            r="31"
            fill="#ffb528"
            stroke="#ffce69"
            strokeWidth="10"
            strokeDasharray="5 6"
          />
          <path
            d="M97 93h55m-55 28h55m-55 28h55"
            stroke="#ee9c32"
            strokeWidth="4"
          />
          <circle cx="282" cy="120" r="113" fill="#ffeda0" />
          <path d="M282 7a113 113 0 0 1 0 226Z" fill="#263967" />
          <g textAnchor="middle" fontWeight="900">
            <text x="240" y="65">
              Day
            </text>
            <text x="327" y="65" fill="white">
              Night
            </text>
          </g>
          <g
            style={{
              transform: "rotate(" + -180 * step + "deg)",
              transformOrigin: "282px 120px",
              transition: "transform .9s",
            }}
          >
            <path d="M201 120h162" stroke="#748696" strokeWidth="4" />
            {[201, 363].map((x, i) => (
              <g key={x}>
                <circle
                  cx={x}
                  cy="120"
                  r="21"
                  fill={i ? "#a94326" : "#00746e"}
                />
                <text
                  x={x}
                  y="127"
                  textAnchor="middle"
                  fontSize="20"
                  fill="white"
                  fontWeight="900"
                  transform={"rotate(" + 180 * step + " " + x + " 120)"}
                >
                  {i ? "B" : "A"}
                </text>
              </g>
            ))}
          </g>
        </svg>
        View from above the North Pole
      </div>
      {step < 2 && (
        <div className="tools">
          {[true, false].map((day) => (
            <button
              key={String(day)}
              onClick={() => {
                set([...answers, day]);
              }}
            >
              {day ? <Sun /> : <Moon />}
              {day ? "Day" : "Night"}
            </button>
          ))}
        </div>
      )}
      {step === 2 && !done && (
        <Reason
          test={[
            "Town A starts in daylight. After 3 half turns, how many times has it moved from light to dark?",
            2,
            "Draw three arrows starting in daylight. Count only arrows that end in darkness.",
          ]}
          pass={(x) => {
            complete(true);
            finish(
              "Predicted " +
                answers.map((a) => (a ? "day" : "night")).join(" then ") +
                ". Town A moved into night, then back into day. " +
                x,
            );
          }}
        />
      )}
      <p role="status">
        {step > 0 &&
          (answers.at(-1) === (step === 2)
            ? "You predicted it! "
            : "Watch town A. ") +
            (step === 1
              ? "It moved into the dark."
              : "It faces the Sun again.")}
      </p>
    </>
  );
}
const planets = [
  "Mercury",
  "Venus",
  "Earth",
  "Mars",
  "Jupiter",
  "Saturn",
  "Uranus",
  "Neptune",
];
function Orbit({ finish }: { finish: Finish }) {
  const [list, set] = useState<number[]>([]),
    [feedback, say] = useState(""),
    [ordered, setOrdered] = useState(false),
    [proved, prove] = useState(false);
  return (
    <>
      <p>
        Tap the eight planets in order, starting nearest the Sun. Tap a placed
        planet to remove it.
      </p>
      <div className="planetline stage">
        <Sun color="#ffce49" size={40} />
        {list.map((n, i) => (
          <button
            key={n}
            disabled={ordered}
            onClick={() => {
              set(list.filter((x) => x !== n));
              finish("");
              say("");
            }}
          >
            {i + 1}. {planets[n]}
          </button>
        ))}
      </div>
      <div className="tools">
        {[4, 2, 6, 1, 3, 7, 5, 0]
          .filter((n) => !list.includes(n))
          .map((n) => (
            <button key={n} onClick={() => set([...list, n])}>
              <i
                style={{
                  background: [
                    "#bd9176",
                    "#f3b34b",
                    "#55b4db",
                    "#e96e43",
                    "#b07653",
                    "#d4ae65",
                    "#6fd1d9",
                    "#5262d4",
                  ][n],
                }}
              />
              {planets[n]}
            </button>
          ))}
      </div>
      {!ordered && (
        <button
          className="primary"
          disabled={list.length !== 8}
          onClick={() => {
            const bad = list.findIndex((v, i) => v !== i);
            if (bad < 0) {
              setOrdered(true);
              say("All eight are in orbit! Answer one quick check below.");
            } else {
              set(list.slice(0, bad));
              say(
                "Position " +
                  (bad + 1) +
                  " is not right. " +
                  (bad < 4
                    ? "Hint: the first four are the smaller rocky inner planets, closest to the Sun."
                    : "Hint: the outer four are the gas and ice giants, farthest from the Sun."),
              );
            }
          }}
        >
          Check order
        </button>
      )}
      {ordered && !proved && (
        <Reason
          test={[
            "Counting outwards from the Sun, which position number is Mars?",
            4,
            "Count from Mercury (1) past Venus and Earth.",
          ]}
          pass={(x) => {
            prove(true);
            finish(
              "Placed all eight planets in order from Mercury to Neptune. " + x,
            );
          }}
        />
      )}
      <p role="status">{feedback}</p>
    </>
  );
}
export function Reset({ click }: { click: () => void }) {
  return (
    <button onClick={click}>
      <RotateCcw />
      Replay
    </button>
  );
}
