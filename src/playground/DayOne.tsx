import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Scissors,
  MessageCircle,
  CircleHelp,
  Undo2,
  Droplets,
  HandHeart,
  Sun,
  ReceiptText,
  Utensils,
} from "lucide-react";
import "./day.css";

export const dayOne = {
  puddle: [
    "The wet picnic mat",
    "Find out where the water came from.",
    "Look for clues",
    "There’s water under a glass. What could have put it there?",
  ],
  mango: [
    "The last mango slice",
    "Share three slices between two friends.",
    "Think about fairness",
    "If one person is hungrier, does fair always mean equal?",
  ],
  shade: [
    "A giant shadow",
    "Move a toy and watch its shadow.",
    "Test a prediction",
    "How could you make a tiny toy look huge on the wall?",
  ],
  buddy: [
    "A quiet friend",
    "Find out what Noor would like to do.",
    "Listen before judging",
    "If a friend sits alone, how could you find out what they want?",
  ],
  bill: [
    "Can we trust the answer?",
    "Check an AI helper’s picnic bill.",
    "Check a claim",
    "If an AI answer sounds right, what could we check ourselves?",
  ],
};
export type FirstId = keyof typeof dayOne;
export const order = Object.keys(dayOne) as FirstId[];
export const isFirst = (key: string): key is FirstId =>
  Object.hasOwn(dayOne, key);
const badges = [Droplets, Utensils, Sun, HandHeart, ReceiptText];
export function DayList() {
  return (
    <section className="daylist">
      <div className="panel dayhead">
        <small>DAY 1　 /　 THE PICNIC</small>
        <h1>Let’s pack a little curiosity.</h1>
        <p>
          Start with a clue. Take your time. You can stop after any mission.
        </p>
        <Link className="primary" to="/discover/puddle">
          Start with the wet mat <ArrowRight />
        </Link>
      </div>
      {order.map((id, i) => {
        const Badge = badges[i];
        return (
          <Link key={id} className={"step " + id} to={"/discover/" + id}>
            <span>
              <Badge size={32} />
            </span>
            <div>
              <small>
                0{i + 1} · {dayOne[id][2]}
              </small>
              <h3>{dayOne[id][0]}</h3>
              {dayOne[id][1]}
            </div>
            <ArrowRight />
          </Link>
        );
      })}
      <Link to="/dinner" className="step">
        <span>
          <MessageCircle />
        </span>
        <div>
          <small>AT HOME</small>
          <h3>Tonight’s dinner question</h3>Take turns asking each other.
        </div>
        <ArrowRight />
      </Link>
    </section>
  );
}
type Done = { finish: (detail: string) => void };
function Hint({ children }: { children: string }) {
  return (
    <details>
      <summary>
        <CircleHelp size={18} /> A little clue
      </summary>
      {children}
    </details>
  );
}
function Rain({ finish }: Done) {
  const [closed, close] = useState(false);
  const [looked, see] = useState<number[]>([]);
  const [selected, pick] = useState(-1),
    [seal, ask] = useState(false);
  const clues = [
    "The cap is loose. A fresh drop is falling onto the mat.",
    "The cup is empty and dry underneath.",
    "The umbrella is dry. It hasn’t rained today.",
  ];
  return (
    <>
      <p>Our picnic mat is wet. Tap two things to look closer.</p>
      <div className="picnic board">
        {["Bottle", "Cup", "Umbrella"].map((name, i) => (
          <button
            key={name}
            aria-pressed={looked.includes(i)}
            onClick={() => {
              if (seal) {
                if (i !== 0) {
                  pick(4);
                  return;
                }
                pick(0);
                close(true);
                finish(
                  "Checked the " +
                    ["bottle", "cup", "umbrella"][looked[0]] +
                    " first. Used the falling drop to find the leaking bottle and closed its cap.",
                );
                return;
              }
              pick(i);
              if (!looked.includes(i)) see([...looked, i]);
            }}
          >
            <svg viewBox="0 0 110 129" aria-hidden="true">
              <ellipse cx="55" cy="115" rx="44" ry="8" fill="#43346b22" />
              {i === 0 ? (
                <>
                  <path
                    d="M41 22H68V35L81 48V111H28V48L41 35Z"
                    fill="#acf1ef"
                    stroke="#24465c"
                    strokeWidth="3"
                  />
                  <path d="M31 60Q53 72 78 60V108H31" fill="#34b0cf" />
                  <rect
                    x="35"
                    y="12"
                    width="37"
                    height="16"
                    rx="5"
                    fill="#206884"
                    transform={closed ? "" : "rotate(-16 50 20)"}
                  />
                  {!closed && looked.includes(0) && (
                    <path d="M88 34q-16 26 0 26t0-26" fill="#1573c5" />
                  )}
                </>
              ) : i === 1 ? (
                <>
                  <circle
                    cx="83"
                    cy="79"
                    r="17"
                    fill="none"
                    stroke="#c67d21"
                    strokeWidth="8"
                  />
                  <path d="M19 48H85L76 109H30Z" fill="#ffb538" />
                  <ellipse cx="52" cy="48" rx="33" ry="8" fill="#b06025" />
                  <path d="M37 76h30" stroke="white" strokeWidth="8" />
                </>
              ) : (
                <>
                  <path
                    d="M55 14V101Q54 125 36 104"
                    fill="none"
                    stroke="#393360"
                    strokeWidth="7"
                  />
                  <path
                    d="M4 64Q55-27 106 64Q80 53 72 67Q53 54 37 67Q20 54 4 64"
                    fill="#e65358"
                  />
                  <path d="M37 67Q53 54 72 67L55 20Z" fill="#ff9297" />
                </>
              )}
            </svg>
            {name}
            {looked.includes(i) ? " ✓" : ""}
          </button>
        ))}
      </div>
      <p role="status">
        {closed
          ? "The drip stopped!"
          : selected === 4
            ? "Look for the drop. Which object could be leaking?"
            : seal
              ? "Tap the leaking item to stop the drip."
              : selected < 0
                ? "Where would you look first?"
                : clues[selected]}
      </p>
      {looked.length >= 2 && !seal && (
        <button
          className="primary"
          onClick={() => {
            if (!looked.includes(0)) {
              pick(3);
              return;
            }
            ask(true);
            pick(-1);
          }}
        >
          What did we find?
        </button>
      )}
      {selected === 3 && <p>Two dry objects! Check the bottle too.</p>}
    </>
  );
}
function Fruit({ finish }: Done) {
  const [cuts, cut] = useState(false),
    [given, give] = useState<number[]>([]);
  const left = 6 - given.length * (cuts ? 1 : 2);
  const done = left === 0 && given.filter((x) => x === 1).length === 3;
  return (
    <>
      <p>
        Three equal mango slices. Can you give both friends the same amount?
      </p>
      <div className="board share">
        <div className="fruit" aria-label={left + " half portions left"}>
          {Array.from({ length: left / (cuts ? 1 : 2) }, (_, i) => (
            <i key={i} className={cuts ? "half" : ""} />
          ))}
        </div>
        <button
          disabled={cuts}
          onClick={() => {
            cut(true);
            give(given.flatMap((x) => [x, x]));
          }}
        >
          <Scissors />
          Cut slices in half
        </button>
        <div className="plates">
          {["Tara", "Dev"].map((name, i) => (
            <button
              key={name}
              disabled={!left}
              onClick={() => {
                give([...given, i]);
                if (
                  cuts &&
                  left === 1 &&
                  [...given, i].filter((x) => x === 1).length === 3
                )
                  finish(
                    "Cut the mango into halves and shared three halves with each friend.",
                  );
              }}
            >
              Give to {name}
              <span className="fruit">
                {given.map((x, j) =>
                  x === i ? <i key={j} className={cuts ? "half" : ""} /> : null,
                )}
              </span>
              {given.filter((x) => x === i).length} {cuts ? "halves" : "slices"}
            </button>
          ))}
        </div>
      </div>
      {!left && !done && (
        <p role="status">
          One plate has more. Undo a move and try sharing smaller pieces.
        </p>
      )}
      {!done && (
        <>
          <button
            disabled={!given.length}
            onClick={() => give(given.slice(0, -1))}
          >
            <Undo2 /> Undo
          </button>
          <Hint>
            Try cutting the slices. Then take turns giving one half to each
            friend.
          </Hint>
        </>
      )}
    </>
  );
}
function Shadow({ finish }: Done) {
  const [pos, move] = useState(190),
    [guess, choose] = useState("");
  const near = pos < 125;
  return (
    <>
      <p>
        We want a bigger shadow. Say your guess first. Which way should the toy
        move?
      </p>
      <div className="board theatre">
        <svg
          viewBox="0 0 380 209"
          aria-label="Torch on the left, toy in the middle and shadow on the right"
          role="img"
        >
          <rect x="321" y="5" width="54" height="186" rx="8" fill="#ffedb7" />
          <path
            d={`M44 96L321 ${96 - (277 * 15) / (pos - 44)}V${96 + (277 * 15) / (pos - 44)}Z`}
            fill="#ffe4a1"
            opacity=".72"
          />
          <rect x="4" y="86" width="33" height="20" rx="5" fill="#3cd3bc" />
          <path d="M29 86L45 78V114L29 106" fill="#ef9250" />
          <circle
            cx={pos}
            cy="96"
            r="15"
            fill="#f56b63"
            stroke="#fdf4db"
            strokeWidth="2"
          />
          <ellipse
            cx="348"
            cy="96"
            rx="21"
            ry={(277 * 15) / (pos - 44)}
            fill="#3c3054"
          />
          <g fill="white" fontSize="13" textAnchor="middle">
            <text x="31" y="203">
              Torch
            </text>
            <text x={pos} y="161">
              Toy
            </text>
            <text x="347" y="203">
              Shadow
            </text>
          </g>
        </svg>
      </div>
      {!guess ? (
        <div className="tools">
          {["Towards the torch", "Towards the wall"].map((s) => (
            <button key={s} onClick={() => choose(s)}>
              {s}
            </button>
          ))}
        </div>
      ) : (
        <>
          <label>
            Slide the toy closer to the torch or the wall
            <input
              type="range"
              min="95"
              max="280"
              step="5"
              value={pos}
              onChange={(e) => move(+e.target.value)}
            />
          </label>
          <p role="status">
            {near
              ? "A giant shadow!"
              : pos > 190
                ? "The shadow shrank. Try sliding left."
                : "Move left to make it much taller."}
          </p>
          <button
            disabled={!near}
            className="primary"
            onClick={() =>
              finish(
                "First prediction: " +
                  guess.toLowerCase() +
                  ". Moved the toy towards the torch and saw a taller shadow.",
              )
            }
          >
            Keep this discovery
          </button>
        </>
      )}
    </>
  );
}
function Buddy({ finish }: Done) {
  const [heard, listen] = useState(false),
    [text, say] = useState("");
  return (
    <>
      <p>
        Everyone wants to play cricket. Noor is sitting by a tree. What would
        you like to ask?
      </p>
      <div className="board buddy">
        <svg viewBox="0 0 300 143" aria-hidden="true">
          <path d="M0 104Q160 85 300 110V143H0" fill="#86d19c" />
          <path d="M65 20L50 121H84L78 30" fill="#96613e" />
          <g fill="#37a578">
            <circle cx="36" cy="34" r="35" />
            <circle cx="91" cy="24" r="45" />
            <circle cx="65" cy="11" r="40" />
          </g>
          <path d="M116 126q0-54 50-41l14 41" fill="#6250b8" />
          <circle cx="145" cy="63" r="26" fill="#c88652" />
          <path
            d="M117 65Q110 21 151 32Q180 32 171 62L150 49Z"
            fill="#243451"
          />
          <path
            d="M137 66h3m13 0h3m-13 11h9"
            stroke="#392843"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx="244" cy="109" r="14" fill="#bd3950" />
          <path d="M238 96l11 25" stroke="white" strokeWidth="2" />
        </svg>
        <b>
          {heard
            ? "“I twisted my ankle. I’d still love to be on the team!”"
            : "“I’m going to sit here for a bit.”"}
        </b>
      </div>
      {!heard ? (
        <button className="primary" onClick={() => listen(true)}>
          Ask Noor how it’s going
        </button>
      ) : (
        <>
          <p>How could Noor join without running?</p>
          <div className="tools">
            {[
              "Keep score",
              "Call the toss",
              "Suggest a team name",
              "Run the first over",
            ].map((t) => (
              <button
                key={t}
                onClick={() => {
                  if (t.startsWith("Run")) {
                    say(
                      "Remember the sore ankle. What can Noor do sitting down?",
                    );
                    return;
                  }
                  say("");
                  finish(
                    "Listened to Noor and suggested a role without running: " +
                      t.toLowerCase() +
                      ". Ask Noor if that sounds fun.",
                  );
                }}
              >
                {t}
              </button>
            ))}
          </div>
          <p role="status">{text}</p>
        </>
      )}
    </>
  );
}
function Bill({ finish }: Done) {
  const [chosen, pick] = useState<number[]>([]),
    [answer, set] = useState(0);
  const total = chosen.reduce((v, i) => v + [5, 10, 5][i], 0);
  return (
    <>
      <p>
        We packed a banana and a bun. Which total matches the two snacks? Build the bill before
        you see the AI helper’s answer.
      </p>
      <div className="board prices">
        {["Banana", "Bun", "Juice"].map((v, i) => (
          <button
            key={i}
            aria-pressed={chosen.includes(i)}
            onClick={() => {
              pick(
                chosen.includes(i)
                  ? chosen.filter((x) => x !== i)
                  : [...chosen, i],
              );
              set(0);
            }}
          >
            <svg viewBox="0 0 100 90" aria-hidden="true">
              {i === 0 ? (
                <path
                  d="M15 65Q67 68 65 9L76 12Q87 87 19 76Z"
                  fill="#ffcc30"
                  stroke="#bf741b"
                  strokeWidth="3"
                />
              ) : i === 1 ? (
                <>
                  <rect
                    x="9"
                    y="28"
                    width="82"
                    height="46"
                    rx="23"
                    fill="#d17829"
                  />
                  <ellipse cx="50" cy="45" rx="40" ry="22" fill="#ffa74a" />
                  <path
                    d="M30 41l4-2m12 6 4-3m11 6 4-2"
                    stroke="white"
                    strokeWidth="4"
                  />
                </>
              ) : (
                <>
                  <rect x="28" y="25" width="44" height="53" fill="#ff8876" />
                  <path
                    d="M53 31L60 8H79"
                    stroke="#206168"
                    strokeWidth="5"
                    fill="none"
                  />
                  <circle cx="49" cy="52" r="12" fill="#ffe396" />
                </>
              )}
            </svg>
            {v}
            <br />₹{[5, 10, 5][i]}
          </button>
        ))}
      </div>
      <p role="status">
        Tap just what we packed. Your bill so far is ₹{total}.
      </p>
      {answer < 2 && (
        <button
          className="primary"
          onClick={() => {
            if (chosen.length === 2 && !chosen.includes(2)) {
              set(2);
            } else set(1);
          }}
        >
          Check my bill
        </button>
      )}
      {answer >= 2 && (
        <>
          <p>A pretend AI helper says, “You owe ₹20.” Which total matches the two snacks?</p>
          <div className="tools">
            <button
              onClick={() => {
                set(4);
                finish(
                  "Checked the banana and bun prices. ₹5 + ₹10 = ₹15. The AI answer was ₹5 too high.",
                );
              }}
            >
              ₹15 · My bill
            </button>
            <button onClick={() => set(3)}>₹20 · AI’s bill</button>
          </div>
          {answer === 3 && (
            <p>Look at your bill again. Did we pack the juice too?</p>
          )}
        </>
      )}
      {answer === 1 && (
        <p>Tap again to remove an item. We only need the banana and bun.</p>
      )}
    </>
  );
}
export function First({ id, finish }: { id: FirstId } & Done) {
  const Step = {
    puddle: Rain,
    mango: Fruit,
    shade: Shadow,
    buddy: Buddy,
    bill: Bill,
  }[id];
  return <Step finish={finish} />;
}
