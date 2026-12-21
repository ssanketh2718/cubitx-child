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
    [round, choose] = useState(0);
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
                if ((n ^ (((7 << i) >> 1) & 31)) === 31)
                  finish(
                    "Lit all five in pattern " +
                      (round + 1) +
                      ". Switches used in order: " +
                      [...moves, i].map((x) => x + 1).join(", ") +
                      ".",
                  );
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
      <div className="tools">
        <button
          disabled={!moves.length}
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
    [msg, say] = useState("Choose a passenger or row alone.");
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
    say(next === 15 ? "Everyone is safe!" : "Who should travel next?");
    if (next === 15)
      finish(
        "Moved all three safely in " +
          history.length +
          " crossings. Started with the hen and brought it back when needed.",
      );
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
      <button
        onClick={() => {
          set(history.slice(0, -1));
          finish("");
          say("Try another crossing.");
        }}
        disabled={history.length === 1}
      >
        <Undo2 />
        Undo crossing
      </button>
    </>
  );
}
function Balance({ finish }: { finish: Finish }) {
  const [guess, set] = useState(1),
    [tests, record] = useState<number[]>([]);
  const last = tests.at(-1);
  const [proved, prove] = useState(false);
  return (
    <>
      <p>
        Two identical mystery boxes and 2 kg balance 10 kg. Find the weight of
        one box.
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
          disabled={last === 4}
          min="1"
          max="8"
          value={guess}
          onChange={(e) => set(+e.target.value)}
        />
      </label>
      <button
        className="primary"
        disabled={last === 4}
        onClick={() => {
          record([...tests, guess]);
        }}
      >
        Test weight
      </button>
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
        {last &&
          "At " +
            last +
            " kg each, the left side weighs " +
            (last * 2 + 2) +
            " kg. " +
            (last === 4 ? "Balanced!" : last < 4 ? "Too light." : "Too heavy.")}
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
    [feedback, say] = useState("");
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
      <button
        className="primary"
        disabled={list.length !== 8}
        onClick={() => {
          const bad = list.findIndex((v, i) => v !== i);
          if (bad < 0) {
            finish(
              "Placed all eight planets in order from Mercury to Neptune.",
            );
            say("All eight are in orbit!");
          } else {
            set(list.slice(0, bad));
            say(
              "Look again at position " +
                (bad + 1) +
                ". It belongs to " +
                planets[bad] +
                ".",
            );
          }
        }}
      >
        Check order
      </button>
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
