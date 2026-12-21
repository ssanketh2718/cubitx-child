import { useState } from "react";
import { CalendarDays, Lightbulb, MessagesSquare, ScanEye } from "lucide-react";
type Entry = {
  task: string;
  detail: string;
  created_at: string;
  finished?: boolean;
  id: string;
};
const rawField = (w: Entry, name: string) =>
  w.detail
    .split("\n")
    .find((s) => s.startsWith(name + " → "))
    ?.slice(name.length + 3);
// Keep the initial post-facts decision separate from a corrected finish.
const field=(w:Entry,name:string)=> name==="After" ? rawField(w,"First check")?.split(" → ")[0] || rawField(w,name) : rawField(w,name);
const stages = [
  "First explorations",
  "Observation",
  "Comparison",
  "Fair testing",
  "Planning",
  "Checking claims",
];
const date = (r: Entry) =>
  new Date(r.created_at).toLocaleDateString("en-IN", {
    timeZone: "Asia/Kolkata",
  });
export function Growth({
  list,
  paid,
  ready,
}: {
  list: Entry[];
  paid: boolean;
  ready: boolean;
}) {
  const [days, select] = useState(7);
  const complete = list.filter(
    (w) => w.finished !== false && /^d\d+m\d$/.test(w.task),
  );
  const period = complete.filter(
    (w) => Date.parse(w.created_at) > Date.now() - days * 86400000,
  );
  const changed = period.filter(
    (w) => field(w,"First") && field(w, "After") && field(w, "First") !== field(w, "After"),
  );
  const questions = period.filter((w) => field(w, "Question"));
  const last = period.find((w) => field(w, "Reason") || field(w, "Question"));
  const prior = complete.filter(
    (w) =>
      Date.parse(w.created_at) <= Date.now() - days * 86400000 &&
      Date.parse(w.created_at) > Date.now() - 2 * days * 86400000,
  );
  function windowStats(entries: Entry[]) {
    const distinct = [
      ...new Map(
        entries
          .filter((e) => field(e, "Evidence supports"))
          .map((e) => [e.task, e]),
      ).values(),
    ];
    return distinct.length
      ? distinct.filter(
          (e) => field(e, "After") === field(e, "Evidence supports"),
        ).length +
          " of " +
          distinct.length
      : "No comparable work";
  }
  const week = Array.from({ length: 7 }, (_, k) => {
    const when = new Date(Date.now() - (6 - k) * 86400000);
    const matches = complete.filter(
      (w) =>
        date(w) ===
        when.toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata" }),
    );
    return {
      label: when.toLocaleDateString("en-IN", {
        weekday: "short",
        timeZone: "Asia/Kolkata",
      }),
      count: new Set(matches.map((w) => w.task)).size,
    };
  });
  const peak = Math.max(5, ...week.map((x) => x.count));
  const all = new Set(complete.map((w) => w.task)).size;
  const solved = new Set(
    complete
      .filter(
        (w) =>
          field(w, "After") &&
          field(w, "After") === field(w, "Evidence supports"),
      )
      .map((w) => w.task),
  ).size;
  const scored = new Set(
    complete.filter((w) => field(w, "Evidence supports")).map((w) => w.task),
  ).size;
const recentChecks=period.filter(w=>field(w,"Evidence supports")&&field(w,"After"))
const investigate=recentChecks.find(w=>field(w,"Evidence supports")!==field(w,"After"))
const revised=changed.find(w=>field(w,"After")===field(w,"Evidence supports"))
const metrics = [
    ["Active days", new Set(period.map(date)).size, CalendarDays],
    ["Missions completed", new Set(period.map((w) => w.task)).size, ScanEye],
    ["Answers revised", changed.length, Lightbulb],
    ["Questions shared", questions.length, MessagesSquare],
  ] as const;
  return (
    <section className="growth">
      <div className="gxHead">
        <h2>{ready ? "Thinking journey" : "Inside the family report"}</h2>
        {ready && (
          <div className="tools">
            {(paid ? [7, 14, 30] : [7]).map((d) => (
              <button
                key={d}
                aria-pressed={d === days}
                onClick={() => select(d)}
              >
                {d} days
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="weekReport">
        <section>
          <small>{ready ? "PROGRAMME PROGRESS" : "SAMPLE · WEEK ONE"}</small>
          <h3>
            {ready ? all : 8} <span>of 150 missions completed</span>
          </h3>
          <progress max={150} value={ready ? all : 8} />
          <p>
            {ready
              ? scored
                ? solved +
                  " of " +
                  scored +
                  " cases had a matching answer on the first check of at least one play."
                : "Hands-on discoveries count as completed. Checked results appear separately."
              : "Parents see completed missions and how often a child reached a conclusion supported by the clues."}
          </p>
          {ready && <a href="#journal">Review individual responses ↓</a>}
        </section>
        <section>
          <b>Daily completions · Last 7 days</b>
          <div className="bars">
            {week.map(({ label, count }, idx) => {
              const value = ready ? count : [1, 2, 0, 1, 1, 1, 2][idx];
              return (
                <div key={idx}>
                  <strong>{value}</strong>
                  <i style={{ height: Math.max(3, (70 * value) / peak) }} />
                  <span>{label}</span>
                </div>
              );
            })}
          </div>
        </section>
      </div>
      <div className="gxMetrics">
        {metrics.map(([label, value, Icon]) => (
          <div key={label}>
            <Icon size={20} />
            <strong>{ready ? value : "—"}</strong>
            {label}
          </div>
        ))}
      </div>
      {ready&&period.length>0&&<div className="stepNote"><Lightbulb size={24}/><div><b>{revised?"A moment worth noticing":investigate?"Something to revisit":"A next step"}</b><p>{revised?"In "+field(revised,"Case")+", the first choice was “"+field(revised,"First")+"”. After the clues, the choice changed to “"+field(revised,"After")+"”, which fits the evidence.":investigate?"In "+field(investigate,"Case")+", the first check differed from the result. Replaying it with one clue at a time may help.":"Try a new case together. Let your child point out one clue that helped them decide."}</p></div></div>}
      <div className="gxGrid">
        <section>
          <small>{ready ? "IN THEIR OWN WORDS" : "SAMPLE REFLECTION"}</small>
          <h3>
            {last
              ? "“" + (field(last, "Reason") || field(last, "Question")) + "”"
              : ready
                ? "No written reflection in this period yet."
                : "“I folded the paper because the flat sheet bent.”"}
          </h3>
          {last && (
            <p>
              {date(last)} · {field(last, "Case") || "Hands-on discovery"}
            </p>
          )}
          <p>
            {ready
              ? period.length +
                " completed attempts in this period. Changing an answer alone does not show improvement."
              : "Free families get a seven-day summary and a journal of synced responses."}
          </p>
          <details>
            <summary>How to read an explanation</summary>
            <p>
              Look for a specific observation, a link to the idea and a way to
              check it. Your child can show these aloud or in any language.
              Written answers are preserved without automated grades.
            </p>
          </details>
        </section>
        <section>
          <small>{paid ? "COMPLETE" : "WITH COMPLETE"}</small>
          <h3>How ideas change</h3>
          {paid ? (
            <>
              <h3>Across two periods</h3>
              <p>
                First checks supported by the clues, using the first completed
                attempt per case in each period.
              </p>
              <div className="gxBar">
                <b>Previous {days} days</b>
                {windowStats(prior)}
              </div>
              <div className="gxBar">
                <b>Last {days} days</b>
                {windowStats(period)}
              </div>
              <p>
                Cases vary in difficulty. These counts describe practice and
                cannot establish a change in ability.
              </p>
              <h3>Before and after clues</h3>
              <p>
                Compare the first idea with the first answer checked after the facts. Each
                row counts only activities with a recorded evidence key. Replays
                are included.
              </p>
              {stages.map((stage, i) => {
                const group = period.filter(
                  (w) =>
                    Math.floor((Number(w.task.slice(1, -2)) - 1) / 5) === i && field(w,"First") &&
                    field(w, "Evidence supports"),
                );
                const count = (key: string) =>
                  group.filter(
                    (w) => field(w, key) === field(w, "Evidence supports"),
                  ).length;
                return (
                  <div className="gxBar" key={stage}>
                    <b>{stage}</b>
                    <span>
                      {group.length
                        ? count("First") +
                          " → " +
                          count("After") +
                          " of " +
                          group.length
                        : "No evidence yet"}
                    </span>
                    {!!group.length && (
                      <progress max={group.length} value={count("After")} />
                    )}
                  </div>
                );
              })}
              <details>
                <summary>Question collection · {questions.length}</summary>
                {questions.map((w) => (
                  <p key={w.id}>
                    {date(w)} · {field(w, "Question")}
                  </p>
                ))}
              </details>
              <details>
                <summary>Revisit a change · {changed.length}</summary>
                {changed.map((w) => (
                  <p key={w.id}>
                    {field(w, "Case") || w.task} · {field(w, "First")} →{" "}
                    {field(w, "After")}
                    <br />
                    {field(w, "Reason")}
                  </p>
                ))}
              </details>
              <button onClick={() => window.print()}>Print report</button>
            </>
          ) : (
            <>
              <p>
                Compare first and first checks, review your child’s own
                questions and explore 14 or 30 days of practice.
              </p>
              <a href="#plans">View family plans →</a>
            </>
          )}
        </section>
      </div>
      <small>
        Based on up to 500 recent journal entries. Drafts are excluded.
      </small>
    </section>
  );
}
