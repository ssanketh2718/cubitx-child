import { ScenePhoto, MedalPhoto } from "./Photo";
import { nextDay } from "./badges";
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
  const day = nextDay(seen, paid);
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
        <ScenePhoto day={1} index={senior ? 14 : 9} />
        <div>
          <small>LEVEL {senior ? "2 · CLASSES 8–10" : "1 · CLASSES 5–7"}</small>
          <h1>{name ? "Hey, " + name + "!" : "What will you try?"}</h1>
          <p>
            {senior
              ? "Can you get everyone across the river?"
              : day === 1
                ? "Can folded paper hold four coins?"
                : "Pick your next adventure."}
          </p>
          {!senior && <Link className="cxFly" to="/labs">10 days of short missions <ArrowRight size={20} /></Link>}
          <Link className="cxFly" to={target}>
            {senior ? "Explore missions" : "Longer missions · Day " + day}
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
          {badges.map(([label], i) => (
            <button
              key={label}
              aria-pressed={focus === i}
              onClick={() => pick(i)}
              data-earned={wins.has(label)}
            >
              <MedalPhoto index={senior ? 8 + i : i} />
              {wins.has(label) && <small>✓ Earned</small>}
              {label}
            </button>
          ))}
        </div>
        <aside aria-live="polite">
          <MedalPhoto index={senior ? 8 + focus : focus} />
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
