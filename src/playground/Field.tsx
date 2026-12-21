import { useState } from "react";
import {
  BellRing,
  Lightbulb,
  Check,
  PawPrint,
  Search,
  Droplets,
  UserRound,
  Gauge,
  BookOpen,
  Telescope,
} from "lucide-react";
import "./field.css";

const labels = [
  ["Check the house", "Look by the gate"],
  ["Check the lights", "Turn power on"],
  ["Roll red", "Roll blue"],
  ["Find Kabir", "Ask Tara"],
  ["Make it rain", "Check the pipe"],
];
const symbols = [
  [Search, PawPrint],
  [Lightbulb, BellRing],
  [Gauge, Gauge],
  [Search, UserRound],
  [Droplets, Search],
];
function Hills() {
  return (
    <>
      <rect width="640" height="210" fill="#94def5" />
      <circle cx="500" cy="52" r="36" fill="#ffef9e" />
      <path
        fill="#e7faff"
        d="M21 52q8-19 32-12q19-38 50-6q24-2 32 18ZM314 37q10-12 23-9q18-27 38-2q18-4 26 11Z"
      />
      <path fill="#78cdb1" d="M0 121Q90 42 200 95T450 88T640 84V210H0Z" />
      <path fill="#78be83" d="M0 106Q130 81 313 120T640 93V210H0Z" />
      <path fill="#bbdf82" d="M0 126Q150 98 300 129T640 109V210H0Z" />
      {[16, 241, 579, 624].map((x, i) => (
        <g key={x} transform={"translate(" + x + " " + (i % 2 ? 19 : 0) + ")"}>
          <path d="M0 120V65" stroke="#676240" strokeWidth="9" />
          <ellipse cy="65" rx="28" ry="46" fill="#228f77" />
          <ellipse cx="-7" cy="55" rx="19" ry="34" fill="#38ad83" />
        </g>
      ))}
    </>
  );
}
function House({ on = false }: { on?: boolean }) {
  return (
    <g strokeLinejoin="round">
      <rect x="60" y="75" width="140" height="75" rx="6" fill="#ffdb91" />
      <path
        d="M45 84L130 23L215 84Z"
        fill="#ed6854"
        stroke="#b74e49"
        strokeWidth="7"
      />
      <path d="M104 150V114a26 26 0 0 1 52 0v36" fill="#533d4a" />
      {[70, 164].map((x) => (
        <rect
          key={x}
          x={x}
          y="95"
          width="26"
          height="29"
          fill={on ? "#fff568" : "#416180"}
          stroke="#fff6ce"
          strokeWidth="4"
        />
      ))}
    </g>
  );
}
export function Scene({ n, seen }: { n: number; seen: number }) {
  const a = !!(seen & 1),
    b = !!(seen & 2);
  return (
    <svg className="diarama" viewBox="0 0 640 210" aria-hidden="true">
      <Hills />
      {n === 0 && (
        <>
          <path
            d="M358 210Q181 164 460 121L522 123Q294 163 532 210Z"
            fill="#bf895d"
          />
          <House />
          <g fill="#915c44">
            {[0, 1, 2, 3, 4].map((i) => (
              <PawPrint
                key={i}
                color="#734735"
                size={34 - i * 4}
                x={[394, 349, 375, 369, 421][i]}
                y={175 - i * 14}
              />
            ))}
          </g>
          <g stroke="#905542" strokeWidth="7">
            <path d="M457 86v63m88-63v63M455 99h90m-90 34h90m-90 0 90-34" />
          </g>
          {a && (
            <g className="popIn">
              <ellipse cx="130" cy="128" rx="18" ry="16" fill="#da8b42" />
              {[108, 142].map((x) => (
                <ellipse
                  key={x}
                  cx={x + 5}
                  cy="124"
                  rx="7"
                  ry="13"
                  fill="#895239"
                />
              ))}
              <path
                d="M121 125h4m9 0h4m-11 8h5"
                stroke="#492c26"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </g>
          )}
          {b && (
            <g className="popIn" fill="#fff9d7">
              <rect x="428" y="46" width="132" height="40" rx="10" />
              <text
                x="494"
                y="73"
                fontSize="21"
                fill="#533942"
                textAnchor="middle"
              >
                Cat + pup
              </text>
            </g>
          )}
        </>
      )}
      {n === 1 && (
        <>
          <rect width="640" height="210" fill={b ? "#f9d692" : "#364563"} />
          <rect
            x="35"
            y="25"
            width="570"
            height="159"
            rx="16"
            fill={b ? "#fef0cb" : "#26364b"}
          />
          <path d="M155 25v30m300-30v30" stroke="#12293d" strokeWidth="7" />
          <Lightbulb
            x={108}
            y={53}
            size={94}
            fill={b ? "#ffe442" : "#738296"}
            color={b ? "#ed9b31" : "#b8cedf"}
          />
          <BellRing
            key={String(b)}
            className={b ? "popIn" : ""}
            x={410}
            y={55}
            size={90}
            fill={b ? "#f6b13c" : "#8a9db5"}
            color={b ? "#90452c" : "#a9bad1"}
          />
          <rect x="252" y="72" width="117" height="54" fill="#17283d" rx="10" />
          <text
            x="310"
            y="109"
            fontSize="28"
            fill="#73efce"
            textAnchor="middle"
          >
            {b ? "12:05" : "12:00"}
          </text>
        </>
      )}
      {n === 2 && (
        <>
          <rect width="640" height="210" fill="#263a60" />
          {[a, b].map((roll, k) => (
            <g key={k} transform={"translate(0 " + k * 90 + ")"}>
              <path
                d={k ? "M45 70H305" : "M45 70H565"}
                stroke="#839cba"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <path
                d={k ? "M305 24v46" : "M565 24v46"}
                stroke="white"
                strokeWidth="5"
                strokeDasharray="8 4"
              />
              <g
                style={{
                  transform:
                    "translateX(" + (roll ? (k ? 260 : 520) : 0) + "px)",
                  transition: "transform " + (k ? 1.2 : 1.6) + "s linear",
                }}
              >
                <circle
                  cx="45"
                  cy="46"
                  r="20"
                  fill={k ? "#36bcff" : "#ff695a"}
                />
                <circle cx="39" cy="39" r="6" fill="white" />
              </g>
              <text x="139" y="31" fill="white" fontSize="21">
                {k ? "1 m" : "2 m"} {roll ? (k ? " · 3 s" : " · 4 s") : ""}
              </text>
            </g>
          ))}
        </>
      )}
      {n === 3 && (
        <>
          <rect width="640" height="210" fill="#f8ce97" />
          <rect x="124" y="11" width="392" height="56" rx="7" fill="#205957" />
          <text x="320" y="49" fontSize="28" textAnchor="middle" fill="#fff">
            7 + 8 = ?
          </text>
          {Array.from({ length: 8 }, (_, j) => (
            <g
              key={j}
              transform={
                "translate(" +
                (46 + (j % 4) * 146) +
                " " +
                (85 + Math.floor(j / 4) * 67) +
                ")"
              }
            >
              <rect width="108" height="39" rx="7" fill="#c58052" />
              <rect width="108" height="32" rx="7" fill="#fff3cc" />
              <text
                x="54"
                y="24"
                textAnchor="middle"
                fill="#3a3376"
                fontSize="22"
              >
                {j === 0 && a
                  ? "Kabir"
                  : j === 3
                    ? "Tara"
                    : j === 7 && b
                      ? "Too far"
                      : ""}
              </text>
            </g>
          ))}
        </>
      )}
      {n === 4 && (
        <>
          <rect width="640" height="210" fill="#779dbc" />
          <path d="M0 96L300 15L640 96V210H0" fill="#ffdfad" />
          <path
            d="M0 96L300 15L398 38M423 44L640 96"
            stroke="#aa514d"
            strokeWidth="17"
            fill="none"
          />
          <path
            d="M0 114H340V87H600V210"
            fill="none"
            stroke={b ? "#438487" : "#8996a5"}
            strokeWidth="20"
          />
          {a &&
            Array.from({ length: 17 }, (_, j) => (
              <path
                key={j}
                d={"M" + j * 41 + " 0l-20 38"}
                stroke="#d5f5ff"
                strokeWidth="6"
              />
            ))}
          {b && (
            <>
              <Droplets
                className="popIn"
                x="393"
                y="119"
                size="45"
                color="#2280ce"
              />
              <ellipse cx="414" cy="189" rx="73" ry="9" fill="#69bcf1" />
            </>
          )}
        </>
      )}
    </svg>
  );
}

function dayTest(q: string) {
  if (q.startsWith("Which test compares"))
    return ["Method", "Photo", "You can compare methods on the same photo."];
  if (q.startsWith("Did better light"))
    return ["Light", "Team", "Keep the same team. Now only light changes."];
  if (q.startsWith("Which test checks how distance"))
    return ["Distance", "Light", "Move back while keeping the same light."];
  if (q.startsWith("Which note describes"))
    return [
      "Time of the count",
      "Group",
      "Count the same group again later using the same photo.",
    ];
}
function Model({ r }: { r: string[] }) {
  const [v, set] = useState(0);
  const nums = (s: string) => (s.match(/\d+/g) || []).map(Number);
  const [x, x2] = nums(r[4]),
    [y, y2] = nums(r[5]);
  let max = 0,
    label = "",
    read = "",
    lines: number[] = [];
  if (r[1].startsWith("How many different") && r[5].includes("same ones")) {
    max = Math.min(x, y);
    label = "Counted by both";
    read = "Different items";
    lines = [x + y - v];
  } else if (r[1] === "Can two teams finish in 5 minutes?") {
    max = 5;
    label = "Minutes";
    read = "Photos left";
    lines = [x - y * v];
  } else if (r[1] === "Which count grew more?") {
    max = 1;
    label = "Remove the starting amounts";
    read = v ? "Growth" : "Final totals";
    lines = [x2 - v * x, y2 - v * y];
  } else if (r[1] === "Which group counted more per minute?") {
    max = 1;
    label = "Compare one minute each";
    read = v ? "Per minute" : "Total";
    lines = [x / (v + 1), y];
  } else if (r[0] === "The last bus") {
    max = 9;
    label = "Friends boarding";
    read = "Empty seats";
    lines = [Math.max(0, 8 - v)];
  } else if (r[0] === "The silent vote") {
    max = 6;
    label = "Imagine this many hidden votes go to music";
    read = "Music / Sport";
    lines = [8 + v, 12 - v];
  } else if (r[0] === "The fastest queue") {
    max = 6;
    label = "Minutes";
    read = "People left";
    lines = [Math.max(0, 3 - Math.floor(v / 2)), Math.max(0, 5 - v)];
  } else if (r[1] === "Which count is higher?") {
    max = Math.min(x, y);
    label = "Remove pairs";
    read = "Left";
    lines = [x - v, y - v];
  }
  if (r[0].includes(" · ")) {
    const q = r[1];
    if (q === "Which list has a counting error?") {
      max = 1;
      label = "Add the groups yourself";
      read = v ? "Recount" : "Printed totals";
      lines = v ? [x + x2, y + y2] : [nums(r[4])[2], nums(r[5])[2]];
    } else if (q === "Which label fits the photo?") {
      max = x;
      label = "Mark each item";
      read = "Items left to mark";
      lines = [x - v];
    } else if (q === "Did the number change?") {
      max = 1;
      label = "Imagine one more behind the screen";
      read = "First / Possible second";
      lines = [x, y + v];
    } else if (q === "Which estimate is closer?") {
      max = 1;
      label = "See the gaps";
      read = v ? "Distance from the real count" : "Estimates";
      lines = v ? [Math.abs(y - x), Math.abs(y2 - x)] : [y, y2];
    } else if (q.startsWith("Which photo album")) {
      max = nums(q)[0];
      label = "Photos to put in each album";
      read = "Spaces still free";
      lines = [Math.max(0, x - v), Math.max(0, y - v)];
    } else if (q.startsWith("Which route")) {
      max = 1;
      label = "Walk the second part";
      read = "Minutes used";
      lines = [x + x2 * v, y + y2 * v];
    } else if (q.startsWith("Will all the photos")) {
      max = 1;
      label = "Imagine each photo needs two spaces";
      read = "Spaces needed / available";
      lines = [x * (1 + v), y];
    } else if (q.startsWith("A helper says")) {
      max = 1;
      label = "Double the first count";
      read = v ? "Double / Next count" : "First / Next count";
      lines = [x * (1 + v), y];
    } else if (q.startsWith("A guide says")) {
      max = 1;
      label = "Split the pairs";
      read = v ? "Single items" : "Pairs / Singles";
      lines = [x * (1 + v), y];
    } else if (q.startsWith("A post says")) {
      max = 1;
      label = "Imagine every unchecked photo is blurry";
      read = v ? "Possible clear / blurry" : "Checked / Unchecked";
      lines = [y, x - y];
    } else if (q.startsWith("The report says")) {
      max = x2;
      label = "Move items from the second group into the first";
      read = "Group sizes";
      lines = [x + v, x2 - v];
    } else if (dayTest(q)) {
      const [name, other, example] = dayTest(q)!;
      return (
        <div className="playModel">
          <b>Try your own test</b>
          <p>Change just one thing.</p>
          <div className="tools">
            {[name, other].map((s, j) => (
              <button
                key={s}
                aria-pressed={!!(v & (1 << j))}
                onClick={() => set(v ^ (1 << j))}
              >
                {s}
              </button>
            ))}
          </div>
          <div aria-live="polite">
            {
              [
                "What will you change?",
                example,
                "That changes something else. Try the other switch.",
                "Two things changed. Which one made the difference?",
              ][v]
            }
          </div>
        </div>
      );
    }
  }
  if (!max || !lines.every(Number.isFinite)) return null;
  return (
    <div className="playModel">
      {max === 1 ? (
        <button aria-pressed={!!v} onClick={() => set(1 - v)}>
          {v ? "Reset" : label}
        </button>
      ) : (
        <label>
          {label} · {v}
          <input
            type="range"
            min={0}
            max={max}
            value={v}
            onChange={(e) => set(+e.target.value)}
          />
        </label>
      )}
      <div aria-live="polite">
        {read}{" "}
        {lines.map((val, i) => (
          <div className="measure" key={i}>
            {lines.length === 2 && !read.includes("/") ? "AB"[i] : ""}{" "}
            <b>{val}</b>
            <span
              style={{
                width: (val / Math.max(...lines, x || 0, y || 0, 1)) * 70 + "%",
              }}
            />
          </div>
        ))}
        {r[1].startsWith("Which photo album") && v > Math.min(x, y) && (
          <span>
            {x < v ? "A" : "B"} is short by {v - Math.min(x, y)}.
          </span>
        )}
        {v === 9 && r[0] === "The last bus" && "One friend is still outside."}
      </div>
    </div>
  );
}
export function Field({
  day,
  i,
  r,
  seen,
  inspect,
  enabled,
}: {
  day: number;
  i: number;
  r: string[];
  seen: number;
  inspect: (bit: number) => void;
  enabled: boolean;
}) {
  const pair =
    day === 2
      ? labels[i]
      : day === 3
        ? ["Run test A", "Run test B"]
        : day === 4
          ? ["Check the plan", "Look closer"]
          : ["Find a clue", "Check the facts"];
  return (
    <div className="fieldMap">
      {day === 2 && <Scene n={i} seen={seen} />}
      {
        <div
          className={"finders" + (!seen && day !== 2 ? " desk" : "")}
          aria-live="polite"
        >
          {pair.map((title, j) => {
            const found = !!(seen & (1 << j)),
              Mark = found
                ? Check
                : day === 2
                  ? symbols[i][j]
                  : [BookOpen, Telescope][j];
            return (
              <button
                key={title}
                disabled={
                  found ||
                  (!!seen && !enabled) ||
                  (!j ? false : day === 2 && [1, 4].includes(i) && !seen)
                }
                onClick={() => inspect(1 << j)}
                className={found ? "located" : "hiddenClue"}
              >
                <Mark size={!seen && day !== 2 ? 36 : 24} />
                <span>{found ? r[4 + j] : title}</span>
              </button>
            );
          })}
        </div>
      }
      {seen === 3 && <Model r={r} />}
    </div>
  );
}
