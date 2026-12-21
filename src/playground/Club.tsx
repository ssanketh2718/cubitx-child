import {nextDay} from "./badges";
import { DayList } from "./DayOne";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Eye,
  FlaskConical,
  Compass,
  Orbit,
  Lightbulb,
  Map,
  Star,
  RefreshCw,
  ShieldCheck,
  Flag,
} from "lucide-react";
import { supabase } from "../core/lib/supabase";
import { badgesFor } from "./badges";
import { League } from "./League";
import "./club.css";

export function Rocket() {
  return (
    <svg className="cxRocket" aria-hidden="true" viewBox="0 0 420 250">
      <circle cx="265" cy="135" r="110" fill="#9488ff" opacity=".3" />
      <g fill="#ffdf81">
        {[
          [67, 54],
          [372, 102],
          [129, 97],
          [307, 215],
          [215, 31],
          [87, 186],
        ].map(([x, y]) => (
          <path
            key={x}
            transform={`translate(${x} ${y})`}
            d="M0 -10 3 -3 10 0 3 3 0 10 -3 3 -10 0 -3 -3Z"
          />
        ))}
      </g>
      <g transform="translate(110 146) rotate(-25)">
        <circle r="31" fill="#ff9578" />
        <ellipse rx="51" ry="10" fill="none" stroke="#ffdd94" strokeWidth="6" />
        <path d="M-30 0Q0 -10 30 0A30 30 0 0 0 -30 0" fill="#ff9578" />
      </g>
      <path
        d="M30 252 Q120 190 194 204 T355 58"
        fill="none"
        stroke="white"
        strokeWidth="3"
        strokeDasharray="5 10"
        opacity=".65"
      />
      <g className="cxFloat">
        <g
          transform="translate(263 114) rotate(37)"
          stroke="#1a2153"
          strokeWidth="4"
          strokeLinejoin="round"
        >
          <path fill="#ffa540" d="M-23 65 Q-25 96 0 128 Q29 92 23 65Z" />
          <path
            fill="#ffe975"
            stroke="none"
            d="M-11 65 Q-9 93 0 104 Q13 81 11 65Z"
          />
          <path
            fill="#44d8d1"
            d="M-30 2Q-77 20 -68 86L-25 59H25L68 86Q75 22 30 2Z"
          />
          <path fill="#fff9e8" d="M-29 71 Q-73 -23 0 -99 Q73 -23 29 71Z" />
          <path fill="#ff775e" d="M-31 -54Q-22 -77 0 -99Q21 -78 31 -54Z" />
          <circle r="31" fill="#6bdeeb" />
          <circle r="24" fill="#273160" />
          <path
            stroke="white"
            d="M-10 -5v6M10 -5v6M-6 8q6 7 12 0"
            fill="none"
            strokeLinecap="round"
          />
          <rect x="-30" y="61" width="60" height="14" rx="6" fill="#7192ff" />
        </g>
      </g>
    </svg>
  );
}
const collection = [
  ["First Flight", "Finish any Day 1 mission.", Orbit],
  [
    "Reason Builder",
    "Match your idea and reason on your first check.",
    Lightbulb,
  ],
  ["Sharp Eye", "Spot when the facts are too few and explain why.", Eye],
  [
    "Try Again Star",
    "Fix an answer or reason after a missed check.",
    RefreshCw,
  ],
  [
    "Mind Changer",
    "Use a fact to switch from one answer to another.",
    RefreshCw,
  ],
  [
    "Fair Tester",
    "Find a fair test and explain it on Days 16–20.",
    FlaskConical,
  ],
  ["Wise Planner", "Find a plan that fits the limits on Days 21–25.", Map],
  ["Smart Checker", "Check a claim on Day 5 or Days 26–30.", ShieldCheck],
] as const;
const seniorBadges = [
  [
    "River Guide",
    "Bring everyone safely across the river.",
    "crossing",
    Compass,
  ],
  ["Light Keeper", "Light all five lanterns.", "lights", Star],
  ["Balance Builder", "Solve the hidden weight.", "balance", Flag],
] as const;
type Entry = { task: string; detail: string };
export function Club({
  child,
  name,
  senior,
  paid,
}: {
  paid: boolean;
  child?: string;
  name?: string;
  senior: boolean;
}) {
  const [list, set] = useState<Entry[]>([]),
    [error, fail] = useState(false),
    [focus, pick] = useState(0);
  useEffect(() => {
    if (!child) return;
    let live = true,
      n = 0;
    async function refresh() {
      const seq = ++n;
      const all: Entry[] = [];
      for (let offset = 0; ; offset += 250) {
        const { data, error } = await supabase
          .from("cx_work")
          .select("task,detail")
          .eq("child_id", child!)
          .eq("finished", true)
          .order("created_at", { ascending: false })
          .order("id")
          .range(offset, offset + 249);
        if (!live || seq !== n) return;
        if (error) {
          fail(true);
          return;
        }
        all.push(...(data || []));
        if (!data || data.length < 250) break;
      }
      fail(false);
      set(all);
    }
    refresh();
    window.addEventListener("cx-confirmed", refresh);
    window.addEventListener("focus", refresh);
    return () => {
      live = false;
      window.removeEventListener("cx-confirmed", refresh);
      window.removeEventListener("focus", refresh);
    };
  }, [child]);
  const wins = new Set<string>(),
    seen = new Set(list.map((r) => r.task));
  if (senior) {
    for (const [label, , id] of seniorBadges) if (seen.has(id)) wins.add(label);
  } else
    for (const r of list) {
      if (/^d1m[1-5]$/.test(r.task)) wins.add("First Flight");
      const get = (key: string) =>
        r.detail
          .split("\n")
          .find((l) => l.startsWith(key + " → "))
          ?.slice(key.length + 3);
      const first = get("First"),
        after = get("After"),
        reason = get("Basis"),
        count = Number(get("Checks"));
      if (
        !first ||
        !after ||
        !reason ||
        get("Activity") !== "case" ||
        after !== get("Evidence supports") ||
        !(count > 0)
      )
        continue;
      if (count === 1 && get("First check") !== after + " → " + reason)
        continue;
      for (const label of badgesFor(
        Number(r.task.slice(1, -2)),
        first,
        after,
        count === 1,
      ))
        wins.add(label);
    }
  const badges = senior
    ? seniorBadges.map(([a, b, , icon]) => [a, b, icon] as const)
    : collection;
  const total = senior
    ? seniorBadges.filter((b) => seen.has(b[2])).length
    : [...seen].filter((k) => /^d([1-9]|[12]\d|30)m[1-5]$/.test(k)).length;
  const day=nextDay(seen,paid);
  const slots = senior
    ? seniorBadges.map((b) => b[2])
    : Array.from(
        { length: day === 1 || paid ? 5 : 2 },
        (_, j) => "d" + day + "m" + (j + 1),
      );
  const target = senior ? "/challenge" : "/home?day=" + day;
  return (
    <div className="cxClub">
      <section className="cxSky">
        <Rocket />
        <div>
          <small>LEVEL {senior ? "2 · CLASSES 8–10" : "1 · CLASSES 5–7"}</small>
          <h1>{name ? "Hey, " + name + "!" : "Ready for takeoff?"}</h1>
          <p>
            {senior
              ? "Can you get everyone across the river?"
              : day === 1
                ? "Can folded paper hold four coins?"
                : "Pick your next adventure."}
          </p>
          <Link className="cxFly" to={target}>
            {senior ? "Explore missions" : "Open Day " + day}
            <ArrowRight size={20} />
          </Link>
          {child && (
            <div className="cxTrail" aria-label="Mission progress">
              {slots.map((slot, i) => (
                <Link
                  key={slot}
                  aria-label={
                    (senior ? seniorBadges[i][0] : "Mission " + (i + 1)) +
                    (seen.has(slot) ? ", complete" : "")
                  }
                  data-done={seen.has(slot)}
                  to={
                    senior ? "/discover/" + slot : target + "&step=" + (i + 1)
                  }
                >
                  {seen.has(slot) ? "✓" : i + 1}
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
      <div className="cxShort">
        <Link to={senior ? "/challenge" : "/home?day=1"}>
          <Compass /> All missions <ArrowRight />
        </Link>
        <Link to="/sheets">
          <Map /> Thinking Sheets <ArrowRight />
        </Link>
      </div>
      <section className="cxShelf">
        <div>
          <h2>My badges</h2>
          <b>
            {wins.size} / {badges.length} earned
          </b>
        </div>
        {error ? (
          <p role="status">Couldn’t load your badges. Refresh to try again.</p>
        ) : child ? (
          <p>{total} missions complete · Tap a badge to see how to earn it.</p>
        ) : (
          <p>
            Tap a badge to explore.{" "}
            <Link to="/signin">Sign in to keep your badges.</Link>
          </p>
        )}
        <div className="cxStamps">
          {badges.map(([label, , Icon], i) => (
            <button
              key={label}
              aria-pressed={focus === i}
              onClick={() => pick(i)}
              data-earned={wins.has(label)}
            >
              <span>
                <Icon />
                {wins.has(label) && <i>✓</i>}
              </span>
              {label}
            </button>
          ))}
        </div>
        <aside aria-live="polite">
          <b>
            {wins.has(badges[focus][0]) ? "Earned · " : ""}
            {badges[focus][0]}
          </b>
          {" · "}
          {badges[focus][1]}
          {!senior && [2, 4, 5, 6, 7].includes(focus)
            ? " Match both on your first check."
            : ""}
          <Link
            className="cxEarn"
            to={
              senior
                ? "/discover/" + seniorBadges[focus][2]
                : "/home?day=" +
                  [1, 2, 2, 2, 5, 17, 22, 27][focus] +
                  "&step=" +
                  (focus === 4 ? 2 : 1)
            }
          >
            {wins.has(badges[focus][0]) ? "Play again" : "Try this badge"} →
          </Link>
        </aside>
      </section>
      {child && !senior && <League />}
      {!senior && (
        <details>
          <summary>Extra practice · The picnic</summary>
          <DayList />
        </details>
      )}
    </div>
  );
}
