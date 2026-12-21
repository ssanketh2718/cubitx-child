import { Garden, TrailArt, Kite } from "./TrailArt";
import { tile } from "./Photo";
import type { CSSProperties } from "react";
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Lightbulb,
  RotateCcw,
  Check,
  ArrowLeft,
  Star,
  Flag,
  House,
} from "lucide-react";
import { useAuth } from "../core/auth/AuthContext";
import { useChild } from "../core/auth/ChildContext";
import { start } from "../../content/start.mjs";
import { Sync } from "./Sync";
import {
  adjacent,
  bag,
  evaluate,
  factors,
  focus,
  initial,
  lineUp,
  mapFor,
  modes,
  picked,
  puzzle,
  rounds,
  signal,
  target,
  type Round,
  type Card,
} from "./trailLogic";
import "./trail.css";

const colour = [
  "#d5f5dc",
  "#ffedbb",
  "#dbeaff",
  "#f9deda",
  "#e5dcff",
  "#d1f4ef",
];
const clues: Record<string, string> = {
  test: "Keep every other setting the same.",
  rows: "Turn the tray. You only need to check the short sides.",
  pack: "Check the bottle and the weight limit together.",
  find: "Look for two cards that match what you already know.",
  order: "Move the pair together. Who must go before it?",
  path: "From the star, count the squares left to the flag.",
};
const intro: Record<string, string> = {
  test: "What should stay the same?",
  rows: "Can every piece fit?",
  pack: "What will fit in your bag?",
  find: "Which detail will settle it?",
  order: "Who goes in the middle?",
  path: "Can you make both stops?",
};
function Board({
  card,
  day,
  slot,
  back,
  next,
  preview,
}: {
  card: Card;
  day: number;
  slot: number;
  back: string;
  next: string;
  preview: boolean;
}) {
  const kind = String(card[0]),
    [, , skill, thread] = modes[kind];
  useEffect(() => { window.scrollTo(0, 0) }, []);
  const [history, setHistory] = useState<Round[]>([]);
  const phase = history.length,
    finished = phase === rounds(kind);
  const [mask, setMask] = useState(
    kind === "test" ? initial(day, 0) : kind === "find" ? -1 : 0,
  );
  const [seq, setSeq] = useState<number[]>(
    kind === "path" ? [mapFor(day, 0).start] : [],
  );
  const [hint, show] = useState(false),
    [error, warn] = useState(""),
    [attempts, attempt] = useState<string[]>([]);
  const [active, touch] = useState(false);
  const [moved, move] = useState(false),
    [note, write] = useState("");
  const [passed, pass] = useState("");
  const [idle, nudge] = useState(false);
  useEffect(() => {
    if (moved || finished || passed) return;
    const id = setTimeout(() => nudge(true), 12000);
    return () => clearTimeout(id);
  }, [phase, moved, finished, passed]);
  function change(value: number, list = seq) {
    if (passed) return;
    touch(true);
    setMask(value);
    setSeq(list);
    warn("");
    move(true);
    nudge(false);
  }
  const p = Math.min(phase, rounds(kind) - 1);
  const t = target(day, p),
    gear = bag(card, p, day),
    map = mapFor(day, p),
    data = puzzle(day, p),
    [a, b, c, d] = lineUp(day, p);
  const kitOrder =
    day === 1
      ? [0, 1, 2, 3, 4, 5]
      : Array.from(
          { length: 6 },
          (_, i) => (i * (day % 2 ? 5 : 1) + day + Math.floor(day / 5)) % 6,
        );
  const ids = picked(mask, 6),
    weight = ids.reduce((sum, i) => sum + gear.items[i], 0);
  const total = +card[p + 3],
    widths = kind === "rows" ? factors(total) : [];
  const guided = kind === "test" && day <= 7
  const help = guided
    ? (day === 1
      ? ["Tap sunlight under A or B. Give both plants the same hours of sun.",
         "One pot has clay. The other has sand. Use the same soil.",
         "Give one plant more sunlight. Keep water and soil the same."][p]
      : "Only " + card[t+3] + " should be different. Match the other two.")
    : day===1 && kind==="rows" ? "Try a row size. Look for fruit left over." : clues[kind]
  const goal =
    kind === "test" && day === 1
      ? [
          "Meera wants to test water.",
          "Test water again. What else is different?",
          "Now give one plant more sunlight.",
        ][p]
      : kind === "test"
        ? [
            "Test " + card[3 + t] + ". Make it fair.",
            "The setup changed. Test " + card[3 + t] + " again.",
            "Now test " + card[3 + t] + ".",
          ][p]
        : kind === "pack"
          ? gear.need === gear.items[2]
            ? "No refill. Pack enough water."
            : "You can refill. Take the " +
              String(card[7]).toLowerCase() +
              " too."
          : kind === "rows"
            ? day === 1
              ? [
                  "Put 12 mangoes in equal rows.",
                  "Three more arrived. Make equal rows with 15.",
                  "One more arrived. Make equal rows with 16.",
                ][p]
              : "Use all " + total + ". Make equal rows."
            : kind === "find"
              ? p
                ? "A new " + card[3] + ". What must you check?"
                : "Which " + card[3] + " matches the clue?"
              : kind === "order"
                ? p
                  ? "Plans changed. Fix the order."
                  : "Line up all four cards."
                : p
                  ? "The stop moved. Find a new route."
                  : "Visit the star. Finish at the flag.";
  const out = evaluate(card, day, p, mask, seq);
  function check() {
    if (passed || finished) return;
    attempt([...attempts, out.summary]);
    if (out.error) warn(out.error);
    else {
      pass(out.summary);
      warn("");
    }
  }
  const record: Round = {
    label: goal,
    checks: attempts.length,
    hint,
    first: attempts[0],
    last: passed,
  };
  const log = passed ? [...history, record] : history;
  const complete = log.length === rounds(kind);
  function advance() {
    setHistory([...history, record]);
    attempt([]);
    show(false);
    move(false);
    pass("");
    nudge(false);
    setMask(
      kind === "test"
        ? initial(day, p + 1)
        : kind === "find"
          ? -1
          : kind === "pack"
            ? mask
            : 0,
    );
    setSeq(
      kind === "path"
        ? [mapFor(day, p + 1).start]
        : kind === "order"
          ? seq
          : [],
    );
  }
  const detail = [
    "Edition → Trail 1",
    "Case → " + card[1],
    "Activity → trail",
    "Board → " + kind,
    "Thread → " + thread,
    "Focus → " + skill,
    "Record → " + signal(kind, log),
    "Retry → " + (log.some((r) => r.checks > 1) ? "yes" : "no"),
    ...log.map(
      (r, i) =>
        "Round " +
        (i + 1) +
        " → " +
        r.label +
        " • " +
        r.first +
        (r.checks > 1 ? " / " + r.last : "") +
        " • " +
        r.checks +
        " checks" +
        (r.hint ? " • hint" : ""),
    ),
    !finished &&
      !passed &&
      "Draft → " +
        JSON.stringify({
          phase,
          mask,
          seq,
          hint,
          checks: attempts.length,
          first: attempts[0],
        }),
    note.trim() &&
      (day > 7 && day <= 14 ? "Question → " : "Reason → ") +
        note.replace(/[\r\n]+/g, " "),
  ]
    .filter(Boolean)
    .join("\n");
  const enabled =
    (moved || (kind === "test" && phase === 1)) &&
    (kind !== "find" || (mask >= 0 && seq.length > 0)) &&
    (kind !== "order" || seq.length === 4);
  const colourIndex = Object.keys(modes).indexOf(kind);
  const toggle = (i: number) =>
    change((i === 2 ? mask & ~32 : i === 5 ? mask & ~4 : mask) ^ (1 << i));
  return (
    <article className="trBoard">
      <header>
        <Link to={back}>
          <ArrowLeft size={17} /> Missions
        </Link>
        {!preview && (
          <Sync
            task={"d" + day + "m" + slot}
            detail={active || hint || history.length ? detail : ""}
            complete={complete}
          />
        )}
      </header>
      <div className="trTitle">
        <span>{card[2]}</span>
        <h1>{card[1]}</h1>
        <div aria-label={log.length + " rounds done"}>
          {Array.from({ length: rounds(kind) }, (_, i) => (
            <i key={i} className={i < log.length ? "hit" : ""} />
          ))}
        </div>
      </div>
      {finished ? (
        <div className="trEnd">
          <strong>✓ You did it!</strong>
          {history.map((r, i) => (
            <p key={i}>
              {r.label}
              <br />
              <b>{r.last}</b>
            </p>
          ))}
          <label>
            {day > 21
              ? "Where else could you use this idea?"
              : day > 7 && day <= 14
                ? "What would you ask next?"
                : "What did you notice?"}{" "}
            (optional)
            <textarea
              maxLength={160}
              value={note}
              onChange={(e) => write(e.target.value)}
            />
          </label>
          <Link className="fly" to={next}>
            {next.includes("step=") ? "Next mission" : "Open the map"}{" "}
            <ArrowRight />
          </Link>
        </div>
      ) : (
        <>
          <div
            className="trScene"
            style={{ backgroundColor: colour[colourIndex] }}
          >
            <h2>{goal}</h2>
            <fieldset disabled={!!passed}>
              {kind === "test" && (
                <>
                  {guided && <p>{day === 1 ? [
                    "Give both plants the same sunlight. Keep the water different.",
                    "Make everything except water the same.",
                    "Keep the water and soil the same."
                  ][p] : "Only " + card[t+3] + " should be different."}</p>}
                  <div className="trPair">
                    {[0, 1].map((i) => (
                      <div key={i}>
                        <b>{i ? "B" : "A"}</b>
                        {day === 1 ? (
                          <Garden settings={mask >> (3 * i)} />
                        ) : (
                          <div className="trObject">{card[2]}</div>
                        )}
                        {[0, 1, 2].map((j) => (
                          <button
                            key={j}
                            data-setting={j}
                            disabled={guided && p===0 && (j===t || (day===1 && j===2))}
                            aria-label={
                              (i ? "B " : "A ") +
                              card[j + 3] +
                              " " +
                              card[6 + j * 2 + ((mask >> (3 * i + j)) & 1)]
                            }
                            onClick={() => change(mask ^ (1 << (3 * i + j)))}
                          >
                            <small>{card[j + 3]}</small>
                            {card[6 + j * 2 + ((mask >> (3 * i + j)) & 1)]} {guided && p===0 && (j===t || (day===1 && j===2)) ? "· fixed" : "⇄"}
                          </button>
                        ))}
                      </div>
                    ))}
                  </div>
                  <p>
                    {guided && p===0 ? "Tap ⇄ to change a value." : p===1 ? "Already fair? Tap Check. If not, fix it." : "Tap ⇄ to change a value."}
                  </p>
                </>
              )}
              {kind === "pack" && (
                <>
                  <p>
                    Take {card[4]} + {card[5]} • At least {gear.need} g of water
                  </p>
                  <div
                    className="trLoad"
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      const v = e.dataTransfer.getData("text/plain");
                      if (!passed && /^[0-5]$/.test(v) && !ids.includes(+v))
                        toggle(+v);
                    }}
                  >
                    <b>
                      🎒 {weight} / {gear.limit} g
                    </b>
                    <progress max={gear.limit} value={weight} />
                    {weight > gear.limit && (
                      <span>Over by {weight - gear.limit} g</span>
                    )}
                  </div>
                  <div className="trItems">
                    {kitOrder.map((i) => (
                      <button
                        data-item={i}
                        key={i}
                        draggable
                        onDragStart={(e) =>
                          e.dataTransfer.setData("text/plain", String(i))
                        }
                        aria-pressed={ids.includes(i)}
                        onClick={() => toggle(i)}
                      >
                        {day === 1 && (
                          <span
                            aria-hidden
                            className="trMini"
                            style={
                              i === 0
                                ? tile(2, "kit")
                                : i === 2
                                  ? tile(1, "kit")
                                  : i === 4
                                    ? tile(0, "kit")
                                    : undefined
                            }
                          >
                            {["", "🧥", "", "📷", "", "🧴"][i]}
                          </span>
                        )}
                        {ids.includes(i) ? "✓ " : ""}
                        {i === 5
                          ? "Small bottle"
                          : i === 2
                            ? "Big bottle"
                            : card[i + 4]}
                        <small>{gear.items[i]} g</small>
                      </button>
                    ))}
                  </div>
                  <p>Tap to pack. Choose one bottle.</p>
                </>
              )}
              {kind === "rows" && (
                <>
                  <p>{day===1?"Tap the number of rows. Leave no mangoes out.":"At least 2 each way. Choose the shorter side."}</p>
                  <div
                    className="trTray"
                    style={
                      {
                        "--w":
                          mask > 0
                            ? Math.ceil(total / mask)
                            : Math.ceil(Math.sqrt(total)),
                        gridTemplateColumns:
                          "repeat(" +
                          (mask > 0
                            ? Math.ceil(total / mask)
                            : Math.ceil(Math.sqrt(total))) +
                          ",1fr)",
                      } as CSSProperties
                    }
                  >
                    {Array.from({ length: total }, (_, i) => (
                      <span
                        style={{
                          fontSize: "inherit",
                          ...(mask > 0
                            ? {
                                gridRow: (i % mask) + 1,
                                gridColumn: Math.floor(i / mask) + 1,
                              }
                            : {}),
                        }}
                        className={
                          mask > 0 && i >= total - (total % mask) ? "odd" : ""
                        }
                        key={i}
                      >
                        {card[2]}
                      </span>
                    ))}
                  </div>
                  <div className="trWidths">
                    {widths.map((w) => (
                      <button
                        key={w}
                        aria-pressed={mask === w}
                        onClick={() =>
                          change(w, seq.includes(w) ? seq : [...seq, w])
                        }
                      >
                        {w}
                        <small>
                          {seq.includes(w) ? (total % w) + " left" : "Try"}
                        </small>
                      </button>
                    ))}
                  </div>
                  {day!==1 && <button aria-pressed={mask === -1} onClick={() => change(-1)}>
                    No rectangle fits
                  </button>}
                </>
              )}
              {kind === "find" && (
                <>
                  <div className="trWidths">
                    {[0, 1, 2].map((i) => (
                      <button
                        key={i}
                        aria-pressed={seq[0] === i}
                        onClick={() => change(-1, [i])}
                      >
                        {card[i + 4]}
                        <small>
                          {data.missing === i && seq[0] !== i
                            ? "?"
                            : 1 + ((data.answer >> i) & 1)}
                        </small>
                      </button>
                    ))}
                  </div>
                  <p>Tap a clue above. Then pick a match.</p>
                  <div className="trItems">
                    {data.values.map((v, i) => (
                      <button
                        key={i}
                        aria-pressed={mask === i}
                        onClick={() => change(i)}
                      >
                        {day === 1 ? <Kite bits={v} /> : card[2]}{" "}
                        {String.fromCharCode(65 + i)}
                        {[0, 1, 2].map((j) => (
                          <small key={j}>
                            {card[j + 4]} · {1 + ((v >> j) & 1)}
                          </small>
                        ))}
                      </button>
                    ))}
                  </div>
                </>
              )}
              {kind === "order" && (
                <>
                  <p>
                    {card[a + 3]} before {card[b + 3]} • {card[c + 3]} just
                    after {card[b + 3]}
                  </p>
                  <p>{card[d + 3]} goes second or third.</p>
                  <div className="trSlots">
                    {[0, 1, 2, 3].map((i) => (
                      <button
                        key={i}
                        onClick={() =>
                          change(
                            0,
                            seq.filter((_, j) => j !== i),
                          )
                        }
                      >
                        {seq[i] != null ? card[3 + seq[i]] : i + 1}
                      </button>
                    ))}
                  </div>
                  <div className="trItems">
                    {[0, 1, 2, 3].map((i) => (
                      <button
                        key={i}
                        aria-pressed={seq.includes(i)}
                        onClick={() =>
                          change(
                            0,
                            seq.includes(i)
                              ? seq.filter((j) => j !== i)
                              : [...seq, i],
                          )
                        }
                      >
                        {card[3 + i]}
                      </button>
                    ))}
                  </div>
                  <p>Tap to add or remove a card.</p>
                </>
              )}
              {kind === "path" && (
                <>
                  <p>
                    Move one square at a time • {seq.length - 1} of{" "}
                    {2 * (map.side - 1)} steps
                  </p>
                  <div
                    className="trPath"
                    style={{
                      gridTemplateColumns: "repeat(" + map.side + ",1fr)",
                    }}
                  >
                    {Array.from({ length: map.side ** 2 }, (_, i) => (
                      <button
                        key={i}
                        aria-label={
                          "Square " +
                          (i + 1) +
                          (i === map.stop
                            ? " star"
                            : i === map.end
                              ? " flag"
                              : i === map.start
                                ? " home"
                                : "")
                        }
                        aria-pressed={seq.includes(i)}
                        disabled={map.walls.includes(i)}
                        onClick={() => {
                          if (seq.includes(i))
                            change(0, seq.slice(0, seq.indexOf(i) + 1));
                          else if (adjacent(seq.at(-1)!, i, map.side))
                            change(0, [...seq, i]);
                          else warn("Tap a square next to your last step.");
                        }}
                      >
                        {map.walls.includes(i) ? (
                          "🌳"
                        ) : i === map.stop ? (
                          <Star fill="#ffc849" />
                        ) : i === map.start ? (
                          <House />
                        ) : i === map.end ? (
                          <Flag />
                        ) : seq.indexOf(i) > 0 ? (
                          seq.indexOf(i)
                        ) : (
                          "·"
                        )}
                      </button>
                    ))}
                  </div>
                  <p>Tap a visited square to go back.</p>
                </>
              )}
            </fieldset>
          </div>
          <div className="trResult" aria-live="polite">
            {passed ? (
              <>
                <b>
                  <Check size={17} /> {passed}
                </b>
                <p>
                  {
                    (
                      {
                        test: day===1 ? ["Both get the same sun. Only the water is different.","Same soil, same sun. Now we can compare water.","Same water, same soil. Now we can compare sunlight."][p] : "Only " + card[3+t] + " is different.",
                        pack: "Everything you need fits.",
                        rows:
                          mask === -1
                            ? "Every possible short side left some out."
                            : "No leftovers!",
                        find: "All three details match.",
                        order: "All three rules fit.",
                        path: "You reached both stops within the limit.",
                      } as Record<string, string>
                    )[kind]
                  }
                </p>
              </>
            ) : (
              <>
                {error && <b role="alert">{error}</b>}
                {(hint || attempts.length>=2) && <p>{help}</p>}
                {idle && !hint && <p>Try a tap. You can change your mind.</p>}
              </>
            )}
          </div>
          <footer>
            {passed ? (
              <button className="fly" onClick={advance}>
                {complete ? "See what I did" : "Next round"}{" "}
                <ArrowRight size={18} />
              </button>
            ) : (
              <>
                <button
                  onClick={() => {
                    change(
                      kind === "test"
                        ? initial(day, p)
                        : kind === "find"
                          ? -1
                          : 0,
                      kind === "path" ? [map.start] : [],
                    );
                    move(false);
                  }}
                >
                  <RotateCcw size={16} /> Reset
                </button>
                <button onClick={() => show(true)} disabled={hint}>
                  <Lightbulb size={16} /> Hint
                </button>
                <button className="fly" onClick={check} disabled={!enabled}>
                  Check <ArrowRight size={18} />
                </button>
              </>
            )}
          </footer>
        </>
      )}
    </article>
  );
}
export function Trail({ preview }: { preview?: Card[][] }) {
  const navigate = useNavigate(),
    { search } = useLocation(),
    params = new URLSearchParams(search);
  const { session, hasConsent } = useAuth(),
    { activeChild } = useChild();
  const day = Number(params.get("day")),
    slot = Number(params.get("step"));
  const n = Number.isInteger(day) && day >= 1 && day <= 30 ? day : 1;
  const child = activeChild?.id,
    token = session?.access_token;
  const [load, set] = useState<{
    key: string;
    cards: Card[];
    error?: boolean;
  }>();
  const [retry, bump] = useState(0);
  const key = n + "-" + child + "-" + session?.user.id + "-" + hasConsent;
  const deck =
    preview?.[n - 1] ?? (n === 1 ? start : load?.key === key ? load.cards : []);
  const url = (d: number, s = 0) =>
    (preview ? "/dev/missions" : "/home") +
    "?day=" +
    d +
    (s ? "&step=" + s : "");
  useEffect(() => {
    if (preview || n === 1 || !child || !token || !hasConsent) return;
    const ctrl = new AbortController();
    fetch(
      "/api/programme?trail=1&day=" + n + "&child=" + encodeURIComponent(child),
      { signal: ctrl.signal, headers: { Authorization: "Bearer " + token } },
    )
      .then(async (r) => {
        if (!r.ok) throw Error();
        const data = await r.json();
        if (
          !Array.isArray(data.rows) ||
          ![2, 5].includes(data.rows.length) ||
          !data.rows.every(
            (c: Card) => Array.isArray(c) && Object.hasOwn(modes, c[0]),
          )
        )
          throw Error();
        if (!ctrl.signal.aborted) set({ key, cards: data.rows });
      })
      .catch(() => {
        if (!ctrl.signal.aborted) set({ key, cards: [], error: true });
      });
    return () => ctrl.abort();
  }, [preview, n, child, token, hasConsent, key, retry]);
  const card = Number.isInteger(slot) ? deck[slot - 1] : null;
  return (
    <div className="trWorld">
      {card ? (
        <Board
          key={key + "-" + slot}
          card={card}
          day={n}
          slot={slot}
          back={url(n)}
          preview={!!preview}
          next={
            slot < deck.length
              ? url(n, slot + 1)
              : n < 30
                ? url(n + 1)
                : url(30)
          }
        />
      ) : (
        <>
          <div className="trWelcome">
            <div>
              <small>LEVEL 1　 /　 CLASSES 5–7</small>
              <h1>{focus[Math.min(3, Math.floor((n - 1) / 7))]}</h1>
              <p>Start with one. Come back for more when you like.</p>
            </div>
            <select
              aria-label="Choose day"
              value={n}
              onChange={(e) => navigate(url(+e.target.value))}
            >
              {Array.from({ length: 30 }, (_, i) => (
                <option key={i} value={i + 1}>
                  Day {i + 1} / 30
                </option>
              ))}
            </select>
          </div>
          {deck.length > 0 ? (
            <>
              <div className="trMap">
                {deck.map((r: Card, i: number) => (
                  <Link
                    key={i}
                    to={url(n, i + 1)}
                    style={{
                      backgroundColor:
                        colour[Object.keys(modes).indexOf(String(r[0]))],
                    }}
                  >
                    <TrailArt card={r} />
                    <small>
                      {i ? "Explore " + (i + 1) : "Today’s pick"}{" "}
                      <ArrowRight size={17} />
                    </small>
                    <h2>{r[1]}</h2>
                    <p>{intro[String(r[0])]}</p>
                  </Link>
                ))}
              </div>
              {n === 1 && !preview && (
                <p>
                  Original Day 1　<Link to="/home?day=1&lang=mr">मराठी</Link>　
                  <Link to="/home?day=1&lang=hi">हिन्दी</Link>
                </p>
              )}
              {deck.length === 2 && <p>Your two daily missions are ready.</p>}
            </>
          ) : !token ? (
            <Link className="fly" to="/signin">
              Sign in for Day {n} →
            </Link>
          ) : !child || !hasConsent ? (
            <Link to="/switch">Choose a profile</Link>
          ) : load?.key === key && load.error ? (
            <button
              onClick={() => {
                set(undefined);
                bump(retry + 1);
              }}
            >
              Could not open missions. Retry
            </button>
          ) : (
            <p role="status">Opening…</p>
          )}
        </>
      )}
    </div>
  );
}
