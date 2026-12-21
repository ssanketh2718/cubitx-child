import { budget, briefs, MAX_RAMP_TRIES } from "./rules";
import { Reason, type Check as Proof } from "./Reason";
import { secondMove } from "./secondMove";
import { Link } from "react-router-dom";
import { useState, type ReactNode } from "react";
import {
  Undo2,
  RotateCcw,
  Check,
  Coins,
  Scale,
  Lightbulb,
  Flag,
  Backpack,
  MapPin,
  Droplets,
  Car,
  Palette,
  Paintbrush,
  MessagesSquare,
  Hammer,
  Trophy,
  ScanSearch,
  Flower2,
  Orbit,
  Footprints,
  Ban,
  Sparkles,
  Compass as CompassIcon,
} from "lucide-react";
import { Sync } from "./Sync";
import "./mixed.css";
export const activities = {
  runs: Trophy,
  coins: Coins,
  scale: Scale,
  route: MapPin,
  mirror: Flower2,
  lights: Lightbulb,
  water: Droplets,
  ramp: Car,
  mix: Palette,
  listen: MessagesSquare,
  invent: Hammer,
  case: ScanSearch,
  spin: Orbit,
};
export const art = (kind: string) =>
  activities[kind as keyof typeof activities] || Sparkles;
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const paint = (n: number) => ["#fff5d5", "#ff9f48", "#5c58cf", "#02a087"][n];
const count = (a: number[], v: number) => a.filter((x) => x === v).length;
export function Mixed({
  r,
  day,
  task,
  next,
}: {
  r: string[];
  day: number;
  task: string;
  next: ReactNode;
}) {
  const [moves, update] = useState<number[]>([]),
    [played, started] = useState(false),
    [note, write] = useState(""),
    [done, end] = useState(false),
    [round, again] = useState(0);
  const kind = r[9],
    Icon = art(kind),
    level = Math.floor((day - 1) / 6),
    target = +r[10],
    total = moves.reduce((a, b) => a + b, 0),
    last = moves.at(-1) ?? 0;
  const [verified, verify] = useState("");
  const [heard, hear] = useState("");
  let extra: Proof | undefined;
  const [plan, planFor] = useState(-1);
  const [miss, missed] = useState(false);
  const [flip, reverse] = useState(() => Math.random() < 0.5);
  const set = (a: number[]) => {
    verify("");
    planFor(-1);
    missed(false);
    started(true);
    update(a);
  };
  const add = (n: number) => set([...moves, n]);
  let board: ReactNode,
    ready = false,
    feedback = "",
    result = "",
    log = "",
    reflect = "",
    verb = "Finish";
  const buttons = (
    ns: number[],
    format: (n: number) => string,
    disabled: (n: number) => boolean = () => false,
  ) => (
    <div className="tokens">
      {ns.map((n) => (
        <button key={n} disabled={disabled(n)} onClick={() => add(n)}>
          {format(n)}
        </button>
      ))}
    </div>
  );
  if (["runs", "coins", "scale"].includes(kind)) {
    const cricket = kind === "runs",
      scale = kind === "scale",
      balls = +r[11],
      left = target - total;
    const {
      available: nums,
      missing,
      rule,
      valid,
      limit,
    } = budget(day, kind, target, balls);
    if (cricket)
      extra = [
        "Another team loses two runs from " +
          target +
          ". What is the new total?",
        target - 2,
        "Remove four, then put back two.",
      ];
    if (scale)
      extra = [
        "Two baskets each weigh " +
          target +
          " kg. Take 3 kg out of one. How many kg in all now?",
        2 * target - 3,
        "Start with two baskets, then remove 3 kg just once.",
      ];
    if (kind === "coins") {
      const paid = 10 * (Math.floor(target / 10) + 1);
      extra = [
        "A friend pays ₹" +
          paid +
          " for the same ₹" +
          target +
          " order. How much change in rupees?",
        paid - target,
        "What would you add to the price to reach the amount paid?",
      ];
    }
    const show = (n: number) =>
      cricket ? String(n) : scale ? n + " kg" : "₹" + n;
    ready = valid(moves);
    log = moves.map(show).join(" + ") + " = " + show(total);
    feedback = ready
      ? "Exactly right!"
      : left < 0
        ? "Over by " + show(-left) + ". Undo a move."
        : !cricket && moves.length >= limit && left > 0
          ? "No room left. Swap a smaller value for a larger one."
          : cricket && moves.length === balls
            ? left === 0
              ? rule
              : "No balls left. Try changing a shot."
            : left === 0
              ? cricket && moves.length < balls
                ? "You hit the total early. Use every ball."
                : rule
              : show(left) + " left";
    reflect = cricket
      ? "Which two shots could you swap and keep the same score?"
      : scale
        ? "Can you swap one weight for two?"
        : "Could you pay with fewer coins?";
    board = (
      <>
        <div className={"score " + kind}>
          <Icon size={38} />
          <b>
            {show(total)} / {show(target)}
          </b>
          {cricket ? (
            <div className="balls">
              {range(balls).map((i) => (
                <span key={i}>{moves[i] ?? "·"}</span>
              ))}
            </div>
          ) : scale ? (
            <div
              className="weightArm"
              style={{
                transform:
                  "rotate(" +
                  Math.max(-12, Math.min(12, (total - target) * 2)) +
                  "deg)",
              }}
            >
              <span>Fruit</span>
              <span>Weights</span>
            </div>
          ) : (
            <div className="balls">
              {moves.map((v, i) => (
                <span key={i}>₹{v}</span>
              ))}
            </div>
          )}
        </div>
        <p>
          {cricket
            ? "Tap a score for each ball."
            : scale
              ? "Use each weight once."
              : "Tap coins to pay."}
          <strong style={{ display: "block" }}>{rule}</strong>
          {missing && (
            <strong style={{ display: "block", color: "#5537a4" }}>
              {cricket
                ? "New rule · No " + missing + "s this over."
                : scale
                  ? show(missing) + " is missing. Find another way."
                  : "Sold out · No " + show(missing) + " coins today."}
            </strong>
          )}
        </p>
        {buttons(
          nums.filter((n) => n !== missing),
          show,
          (n) =>
            cricket
              ? moves.length >= balls
              : moves.length >= limit ||
                total >= target ||
                (scale && moves.includes(n)),
        )}
      </>
    );
  } else if (kind === "mirror") {
    const size = 3 + (level >= 2 ? 1 : 0),
      cells = range(size * size),
      colours = level >= 3 ? 4 : 3;
    const colour = (n: number) =>
      (day * 7 + Math.floor(n / size) * 3 + n * n + Math.floor(n / 2)) %
      colours;
    const current = (n: number) => count(moves, n) % colours;
    const matched = cells.filter((j) => colour(j) === current(j)).length;
    ready = matched === cells.length;
    extra = [
      "In this " +
        size +
        "×" +
        size +
        " mirror grid, row 1 column 1 on the left matches which column number on the right? (1 to " +
        size +
        ")",
      size,
      "A mirror flips left to right, so the leftmost edge matches the rightmost edge.",
    ];
    feedback = ready
      ? "The two halves match!"
      : cells.length - matched + " tiles to change";
    reflect = "Where else can you spot a mirror pattern?";
    log =
      matched +
      " of " +
      cells.length +
      " tiles match after " +
      moves.length +
      " taps";
    board = (
      <>
        <div className="rangoli">
          {[false, true].map((right) => (
            <div
              key={String(right)}
              style={{ gridTemplateColumns: "repeat(" + size + ",1fr)" }}
            >
              {cells.map((j) => {
                const n = right
                  ? j
                  : Math.floor(j / size) * size + size - 1 - (j % size);
                const v = right ? current(n) : colour(n);
                return (
                  <button
                    key={j}
                    disabled={!right}
                    aria-label={
                      (right ? "Right" : "Left") +
                      " tile " +
                      (j + 1) +
                      ", symbol " +
                      v
                    }
                    style={{ background: paint(v) }}
                    onClick={() => add(n)}
                  >
                    {["·", "◆", "✿", "★"][v]}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
        <p>Tap a tile on the right to change it.</p>
      </>
    );
  } else if (kind === "lights") {
    const size = level >= 3 ? 4 : 3,
      cells = range(size * size);
    const initial = range(2 + level).map((i) => (i * 5 + day) % cells.length);
    const on = (n: number) =>
      [...initial, ...moves].filter(
        (k) =>
          Math.abs((n % size) - (k % size)) +
            Math.abs(Math.floor(n / size) - Math.floor(k / size)) <=
          1,
      ).length %
        2 ===
      0;
    const dark = cells.filter((n) => !on(n)).length;
    ready = dark === 0;
    extra = [
      "If you tap the top-left corner lamp once, how many lamps change altogether (including itself)?",
      3,
      "Count the corner lamp, the one to its right, and the one below it.",
    ];
    feedback = ready ? "All the lamps glow!" : dark + " still dark";
    log = moves.map((n) => n + 1).join(", ") + " · " + dark + " dark";
    reflect = "What happens when you tap the same lamp twice?";
    board = (
      <>
        <div
          className="lampGrid"
          style={{ gridTemplateColumns: "repeat(" + size + ",1fr)" }}
        >
          {cells.map((n) => (
            <button
              key={n}
              aria-label={"Lamp " + (n + 1)}
              aria-pressed={on(n)}
              onClick={() => add(n)}
            >
              <Lightbulb size={28} />
            </button>
          ))}
        </div>
        <p>Tap a lamp. It also changes the lamps above, below and beside it.</p>
        <details>
          <summary>Show a hint</summary>Corner lamps flip 3 lights; edge lamps flip 4; centre lamps flip 5. Start by lighting the top row.
        </details>
      </>
    );
  } else if (kind === "route") {
    const size = level >= 2 ? 5 : 4,
      end = size * size - 1,
      stop = day % 2 ? size - 1 : size * (size - 1);
    const blocked = (n: number) =>
      n % size > 0 &&
      n % size < size - 1 &&
      n >= size &&
      n < size * (size - 1) &&
      (day + n) % 3 !== 1;
    const near = (n: number) =>
      Math.abs((last % size) - (n % size)) +
        Math.abs(Math.floor(last / size) - Math.floor(n / size)) ===
      1;
    const got = moves.includes(stop),
      limit = 2 * (size - 1) + Math.max(0, 2 - level);
    ready = last === end && got && moves.length <= limit;
    log =
      "Path " +
      [0, ...moves].map((x) => x + 1).join(" → ") +
      (got ? " · Tiffin collected" : "");
    feedback = ready
      ? "Lunch delivered!"
      : moves.length >= limit
        ? "Out of moves. Undo a step."
        : limit -
          moves.length +
          " steps left · " +
          (got ? "Go to the flag" : "Get the tiffin");
    reflect = "Can you find another path?";
    board = (
      <>
        <div
          className="pathGrid"
          style={{ gridTemplateColumns: "repeat(" + size + ",1fr)" }}
        >
          {range(end + 1).map((n) => {
            const Tile =
              n === last
                ? Footprints
                : blocked(n)
                  ? Ban
                  : n === stop && !got
                    ? Backpack
                    : n === end
                      ? Flag
                      : null;
            return (
              <button
                key={n}
                aria-label={
                  "Square " +
                  (n + 1) +
                  (n === end ? " finish" : n === stop ? " tiffin" : "")
                }
                className={
                  n === last ? "here" : moves.includes(n) ? "walked" : ""
                }
                disabled={!near(n) || blocked(n) || moves.length >= limit}
                onClick={() => add(n)}
              >
                {Tile ? <Tile size={22} /> : "·"}
              </button>
            );
          })}
        </div>
        <p>Tap a square next to you. Avoid blocked roads.</p>
      </>
    );
  } else if (kind === "water" || kind === "mix") {
    const water = kind === "water",
      names = water ? ["Tulsi", "Rose", "Mint"] : ["Red", "Blue", "Yellow"];
    const goals = range(3).map(
      (n) =>
        1 +
        ((day * 7 + n * 2 + Math.floor(day / 3)) % (3 + Math.min(2, level))),
    );
    const amounts = range(3).map((n) => count(moves, n));
    const shade = (ns: number[]) => {
      const [a, b, c] = ns,
        k = a + b + c;
      return k
        ? "rgb(" +
            [
              240 * a + 40 * b + 250 * c,
              72 * a + 95 * b + 212 * c,
              97 * a + 230 * b + 50 * c,
            ]
              .map((x) => Math.round(x / k))
              .join(",") +
            ")"
        : "#fff";
    };
    const delta = goals[2] - goals[0];
    const rule =
      delta === 0
        ? "the same as"
        : Math.abs(delta) + (delta > 0 ? " more than" : " less than");
    extra = water
      ? [
          "A second garden needs twice as much water. How many drops for Mint there?",
          2 * goals[2],
          "Take the Mint amount twice.",
        ]
      : [
          "Make three pots of this paint. How many yellow drops altogether?",
          3 * goals[2],
          "Count the yellow drops for each pot.",
        ];
    ready = goals.every((v, j) => amounts[j] === v);
    log = names
      .map((name, i) => name + " " + amounts[i] + "/" + goals[i])
      .join(", ");
    feedback = ready
      ? water
        ? "Each plant has enough."
        : "The recipe matches!"
      : amounts.some((v, i) => v > goals[i])
        ? "Too much. Undo or take some back."
        : "Tap + to add one drop. Check the missing number.";
    reflect = water
      ? "Which plant needed the most water?"
      : "What happens if you double every drop?";
    board = (
      <>
        {!water && (
          <div className="paintPots">
            <span style={{ background: shade(goals) }}>Goal</span>
            <span style={{ background: shade(amounts) }}>Yours</span>
          </div>
        )}
        <p>
          {names[2]} needs {rule} {names[0]}. Find the missing number.
        </p>
        <div className="pots">
          {names.map((s, i) => (
            <div key={s}>
              {water ? (
                <Flower2 size={30} />
              ) : (
                <Paintbrush color={["#e84854", "#285fe6", "#eba900"][i]} />
              )}
              <b>{s}</b>
              <div className="tank">
                <div
                  style={{
                    height: amounts[i] * 16 + "%",
                    background: water
                      ? "#56bafa"
                      : ["#e84854", "#285fe6", "#eba900"][i],
                  }}
                />
                {i !== 2 && <i style={{ bottom: goals[i] * 16 + "%" }} />}
              </div>
              {amounts[i]} / {i === 2 ? "?" : goals[i]}
              <button
                aria-label={"Add " + s}
                disabled={amounts[i] === 6}
                onClick={() => add(i)}
              >
                +
              </button>
              <button
                aria-label={"Remove " + s}
                disabled={amounts[i] === 0}
                onClick={() =>
                  set(moves.filter((_, k) => k !== moves.lastIndexOf(i)))
                }
              >
                −
              </button>
            </div>
          ))}
        </div>
      </>
    );
  } else if (kind === "ramp") {
    const goal = 2 + (day % 5),
      high = last || 1;
    const second = goal > 3 ? goal - 2 : goal + 2;
    const found = moves.includes(goal);
    const flag = found ? second : goal;
    const stageMoves = found ? moves.slice(moves.indexOf(goal) + 1) : moves;
    const outOfTries = !ready && stageMoves.length >= MAX_RAMP_TRIES;
    extra = [
      "The two flags are at " +
        goal +
        " and " +
        second +
        ". Which height lands halfway between them?",
      (goal + second) / 2,
      "Find a number equally far from both flags.",
    ];
    ready = found && last === second;
    log = "Ramp heights " + moves.join(", ");
    feedback = !last
      ? "Pick a height to roll the car. You have " + MAX_RAMP_TRIES + " tries per flag."
      : ready
        ? "Right on the flag!"
        : last === goal && stageMoves.length === 0
          ? "First flag reached! Move two spaces " +
            (second > goal ? "farther." : "back.")
          : outOfTries
            ? "Out of tries for this flag. Use Reset and adjust your guess based on whether it stopped short or went too far."
            : last < flag
              ? "It stopped short. Try a higher ramp. (" +
                (MAX_RAMP_TRIES - stageMoves.length) +
                " tries left)"
              : "It went too far. Try a lower ramp. (" +
                (MAX_RAMP_TRIES - stageMoves.length) +
                " tries left)";
    reflect = "What should stay the same for your next test?";
    board = (
      <>
        <div className="raceLane">
          <Flag style={{ left: flag * 13 + "%" }} />
          <Car style={{ left: (last ? high * 13 : 0) + "%" }} />
        </div>
        <p>
          {found ? "Flag 2 of 2" : "Flag 1 of 2"} · Ramp height (
          {stageMoves.length}/{MAX_RAMP_TRIES} tries)
        </p>
        {buttons([1, 2, 3, 4, 5, 6], String, () => outOfTries || ready)}
      </>
    );
  } else if (kind === "listen") {
    ready = moves.length > 0;
    feedback = ready
      ? "Read their reply. What do they want now?"
      : "Choose what to say. Listen to the reply.";
    reflect = "What could you ask before you help?";
    log = ready ? r[11 + last * 2] + " → " + r[12 + last * 2] : "";
    board = (
      <>
        <blockquote>“{r[10]}”</blockquote>
        {heard && <p>Now try the other reply. What changes?</p>}
        {buttons(
          [0, 1],
          (n) => r[11 + n * 2],
          (n) => !!heard && heard.startsWith(r[11 + n * 2] + " →"),
        )}
        {ready && (
          <blockquote className="reply">“{r[12 + last * 2]}”</blockquote>
        )}
      </>
    );
  } else {
    const [exclude, brief, hint] = briefs[(day - 3) / 2];
    const full = moves.length === 2;
    ready = full && !moves.includes(exclude);
    feedback = ready
      ? "Say how you would use both. Now test your idea."
      : full
        ? hint + " Tap a tool to put it back."
        : "Pick two things to use together.";
    reflect = "How could you make it work with just one thing?";
    log = moves.map((n) => r[10 + n]).join(" + ");
    board = (
      <>
        <p>{brief}</p>
        <div className="makers">
          {range(3).map((n) => {
            const ToolIcon = [Hammer, Sparkles, CompassIcon][n];
            return (
              <button
                key={n}
                aria-pressed={moves.includes(n)}
                disabled={full && !moves.includes(n)}
                onClick={() =>
                  moves.includes(n) ? set(moves.filter((i) => i !== n)) : add(n)
                }
              >
                <ToolIcon />
                {r[10 + n]}
              </button>
            );
          })}
        </div>
        <h3>{log}</h3>
      </>
    );
  }
  const open = kind === "listen" || kind === "invent";
  const follow = open && ready ? secondMove(day, last) : null;
  result = feedback;
  if (open) {
    verb = kind === "listen" ? "Try my reply" : "Test my fix";
    result =
      kind === "listen"
        ? "Your next step fits what you heard."
        : "You found a fix. Try it with your two things.";
  }
  const detail = [
    "Case → " + r[0],
    "Activity → " + kind,
    "Goal → " + r[1],
    "Observed → " + (moves.length ? log.slice(0, 480) : "Reset the board"),
    heard && "Earlier reply → " + heard,
    verified && "Checked → " + verified,
    follow && plan >= 0 && "Plan → " + follow[0] + " → " + follow[plan + 1],
    follow && miss && "Retry → Yes",
    note.trim() && "Reason → " + note.trim().replace(/[\r\n]+/g, " "),
    done && "Result → " + result,
  ]
    .filter(Boolean)
    .join("\n");
  return (
    <section
      className={
        "caseboard panel expedition mixed tone" +
        ({
          runs: 2,
          coins: 3,
          scale: 1,
          route: 0,
          mirror: 1,
          lights: 2,
          water: 4,
          ramp: 2,
          mix: 1,
          listen: 3,
          invent: 0,
        }[kind] ?? 0)
      }
    >
      <div className="fieldBar">
        <Link to={"?tier=1&day=" + day}>← Back</Link>
        <Sync
          key={round}
          task={task}
          detail={played || note ? detail : ""}
          complete={done}
        />
      </div>
      <div className="sceneHeading">
        <span>
          <Icon />
        </span>
        <h1>{r[0]}</h1>
      </div>
      {done ? (
        <div className="discovery">
          <h3>{result}</h3>
          <p>{reflect}</p>
          <div className="moves">
            {next}
            <button
              onClick={() => {
                planFor(-1);
                missed(false);
                reverse(Math.random() < 0.5);
                hear("");
                verify("");
                again(round + 1);
                update([]);
                started(false);
                write("");
                end(false);
              }}
            >
              <RotateCcw />
              Try again
            </button>
          </div>
        </div>
      ) : (
        <>
          <h3 className="prompt">{r[1]}</h3>
          <div className="worktop">{board}</div>
          <div className="outcome" aria-live="polite">
            {feedback}
          </div>
          {follow && (
            <section className="proofCards">
              <h3>{follow[0]}</h3>
              {(flip ? [1, 0] : [0, 1]).map((n) => (
                <button
                  key={n}
                  aria-pressed={plan === n}
                  onClick={() => planFor(n)}
                >
                  {follow[n + 1]}
                </button>
              ))}
              {miss && plan !== 0 && (
                <p role="alert">
                  {kind === "listen"
                    ? "Listen again. Which action fits these words? “" +
                      r[12 + last * 2] +
                      "”"
                    : "Imagine trying that. Would it fix this problem? " +
                      follow[0]}
                </p>
              )}
            </section>
          )}
          {ready && open && (
            <label>
              Say it aloud or write here
              <textarea
                maxLength={160}
                value={note}
                onChange={(e) => write(e.target.value)}
              />
            </label>
          )}
          {ready && extra && !verified && (
            <Reason key={moves.join("-")} test={extra} pass={verify} />
          )}
          <div className="moves">
            {ready && (!extra || verified) ? (
              <button
                disabled={open && plan < 0}
                className="primary onward"
                onClick={() => {
                  if (open && plan !== 0) {
                    missed(true);
                    planFor(-1);
                    reverse((prev) => !prev);
                    return;
                  }
                  if (kind === "listen" && !heard && follow) {
                    hear(log + " → " + follow[1]);
                    set([]);
                    reverse(Math.random() < 0.5);
                    return;
                  }
                  end(true);
                  window.scrollTo(0, 0);
                }}
              >
                {verb}
                <Check />
              </button>
            ) : null}
            <button
              disabled={!moves.length}
              onClick={() => set(moves.slice(0, -1))}
            >
              <Undo2 size={16} />
              Undo
            </button>
            <button disabled={!moves.length} onClick={() => set([])}>
              <RotateCcw size={16} />
              Reset
            </button>
          </div>
        </>
      )}
    </section>
  );
}
