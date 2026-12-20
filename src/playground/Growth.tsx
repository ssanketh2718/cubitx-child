import { useState } from "react";
import { CalendarDays, Lightbulb, MessagesSquare, ScanEye } from "lucide-react";
type Entry = {
  task: string;
  detail: string;
  created_at: string;
  finished?: boolean;
  id: string;
};
const field = (w: Entry, name: string) =>
  w.detail
    .split("\n")
    .find((s) => s.startsWith(name + " → "))
    ?.slice(name.length + 3);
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
    (w) => field(w, "After") && field(w, "First") !== field(w, "After"),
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
  const metrics = [
    ["Active days", new Set(period.map(date)).size, CalendarDays],
    ["Missions explored", new Set(period.map((w) => w.task)).size, ScanEye],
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
      <div className="gxMetrics">
        {metrics.map(([label, value, Icon]) => (
          <div key={label}>
            <Icon size={20} />
            <strong>{ready && period.length ? value : "—"}</strong>
            {label}
          </div>
        ))}
      </div>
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
                Final choices supported by the clues, using the first completed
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
                Compare the first choice with the answer after both clues. Each
                row counts only activities with a recorded evidence key. Replays
                are included.
              </p>
              {stages.map((stage, i) => {
                const group = period.filter(
                  (w) =>
                    Math.floor((Number(w.task.slice(1, -2)) - 1) / 5) === i &&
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
                Compare first and final choices, review your child’s own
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
