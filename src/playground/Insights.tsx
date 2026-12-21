import { useMemo, useState } from "react";
import { useApp } from "../core/store";
import { buildUnifiedAssessmentProfile } from "../core/analytics/unifiedProfile";
import { useChild } from "../core/auth/ChildContext";
import { useAuth } from "../core/auth/AuthContext";
import { ArrowRight, Printer } from "lucide-react";
import { Link } from "react-router-dom";
import "./insights.css";
const skills = [
  [
    "Asking good questions",
    "Questions saved in their own words",
    "Which of your questions would you like to investigate first?",
  ],
  [
    "Spotting missing information",
    "Cases where the available clues were insufficient",
    "What would you need to know before deciding?",
  ],
  [
    "Giving reasons",
    "Written explanations, without an automatic grade",
    "What made that idea seem likely?",
  ],
  [
    "Using evidence",
    "Cases with a recorded clue or test",
    "Which clue helped most?",
  ],
  [
    "Detecting weak reasoning",
    "Claim-checking missions and earlier observations",
    "What would prove that claim wrong?",
  ],
  [
    "Weighing trade-offs",
    "Planning tasks with competing constraints",
    "What did you give up to make that work?",
  ],
  [
    "Updating on evidence",
    "Cases where the choice changed after seeing clues",
    "What changed your mind?",
  ],
  [
    "Reflecting and transferring",
    "Earlier observations and responses to transfer tasks",
    "Where else might the same idea work?",
  ],
];
const codes = ["A1", "A2", "B1", "B2", "B3", "C1", "C2", "C3"] as const;
type RecordRow = {
  task: string;
  detail: string;
  finished?: boolean;
  id: string;
  created_at: string;
};
const field = (r: RecordRow, s: string) =>
  r.detail
    .split("\n")
    .find((x) => x.startsWith(s + " → "))
    ?.slice(s.length + 3);
const day = (r: RecordRow) => Number(r.task.slice(1, -2));
const tags = (r: RecordRow) => field(r,"Activity")==="trail"?Array(8).fill(false):[
  !!field(r, "Question"),
  field(r, "Evidence supports") === "I need more clues",
  !!field(r, "Reason"),
  !!(field(r, "Clues") || field(r, "Test")),
  (!field(r,"Activity") || field(r,"Activity")==="case") && (day(r) === 5 || day(r) >= 26),
  (!field(r,"Activity") || field(r,"Activity")==="case") && (day(r) === 4 || (day(r) >= 21 && day(r) <= 25)),
  !!field(r, "First") &&
    !!field(r, "After") &&
    field(r, "First") !== field(r, "After"),
  false,
];
const date = (s: string) =>
  new Date(s).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
export function ChildSelect() {
  const { children } = useAuth(),
    { activeChild, setActiveChild } = useChild();
  return (
    <div className="who">
      {children.map((c) => (
        <button
          key={c.id}
          aria-pressed={activeChild?.id === c.id}
          onClick={() => setActiveChild(c)}
        >
          <span>{c.name.slice(0, 1)}</span>
          {c.name}
        </button>
      ))}
      {children.length < 3 && <Link to="/add-child">+ Add child</Link>}
    </div>
  );
}
export function Insights({
  list,
  paid,
  view,
  available,
}: {
  list: RecordRow[];
  paid: boolean;
  view: string;
  available: boolean;
}) {
  const { activeChild } = useChild();
  const [range, period] = useState<"7d" | "30d" | "90d" | "all">("all"),
    [focus, inspect] = useState(3),
    [index, replay] = useState(0);
  const key = activeChild?.id;
  const bucket = useApp((s) => (key ? s.childBuckets[key] : undefined)),
    id = useApp((s) => s.activeChildId),
    sessions = useApp((s) => s.sessions),
    responses = useApp((s) => s.responses);
  const older = useMemo(
    () =>
      buildUnifiedAssessmentProfile({
        sessions: id === key ? sessions : (bucket?.sessions ?? []),
        responses: id === key ? responses : (bucket?.responses ?? {}),
        timeWindow: range,
      }),
    [bucket, id, key, sessions, responses, range],
  );
  const rows = list.filter(
    (r) =>
      range === "all" ||
      Date.parse(r.created_at) >= Date.now() - parseInt(range) * 86400000,
  );
  const started = rows.filter((r) => Number(activeChild?.class_level)>=8?["balance","crossing","lights"].includes(r.task):/^d\d+m\d$/.test(r.task));
  const completed = started.filter((r) => r.finished !== false).map(r=>["balance","crossing","lights"].includes(r.task)?{...r,detail:"Case → "+r.task+"\nRecord → "+r.detail}:r);
  const counts = skills.map(
    (_, i) => completed.filter((r) => tags(r)[i]).length,
  );
  const activity = counts.map((n, i) => n + older.pillars[codes[i]].obsCount);
  const seen = activity.filter(Boolean).length;
  const selected = completed.filter((r) => tags(r)[focus]);
  const current = completed[index] || completed[0];
  const steps = [
    "Thread","Round 1","Round 2","Round 3","Goal",
    "First clue",
    "First",
    "Other clue",
    "Test",
    "Time",
    "Observed",
    "Clues",
    "First check",
    "Checks",
    "After",
    "Basis",
    "Plan", "Picked question", "Retry","First bag","Earlier reply","Checked",
    "Reason",
    "Question",
    "Evidence supports",
    "Result","Record",
  ];
  const old = Object.values(older.missionResponses).sort(
    (a, b) => Date.parse(b.submittedAt) - Date.parse(a.submittedAt),
  );
  const changed = completed.filter((r) => tags(r)[6]);
  const snapshots = completed.filter(
    (r) => field(r, "Reason") || field(r, "Question"),
  );
  const metrics = [
    ["Started", new Set(started.map((r) => r.task)).size],
    ["Completed", new Set(completed.map((r) => r.task)).size],
    ["Written reasons", completed.filter((r) => field(r, "Reason")).length],
    ["Revisions", changed.length],
  ];
  return (
    <div className="insights">
      <div className="reportHead">
        <h2>{view === "skills" ? "Thinking profile" : "Mission replays"}</h2>
        <div>
          <select
            aria-label="Report period"
            value={range}
            onChange={(e) => {
              period(e.target.value as typeof range);
              replay(0);
            }}
          >
            {Object.entries({
              "7d": "7 days",
              "30d": "30 days",
              "90d": "90 days",
              all: "All available history",
            }).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
          {paid && (
            <button onClick={() => window.print()}>
              <Printer size={15} /> Print
            </button>
          )}
        </div>
      </div>
      {available && (
        <>
          {" "}
          <div className="indicators">
            {metrics.map(([title, n]) => (
              <section key={title}>
                {title}
                <strong>{n}</strong>
              </section>
            ))}
          </div>
          {view === "skills" ? (
            <>
              <div className="duo">
                <section>
                  <h3>Eight thinking skills</h3>
                  <p>
                    Recorded practice across {seen} of 8 areas. A count shows
                    opportunities and observations, not a score.
                  </p>
                  <div className="skillList">
                    {skills.map(([name], i) => (
                      <button
                        aria-pressed={focus === i}
                        key={name}
                        onClick={() => inspect(i)}
                      >
                        <span>{name}</span>
                        <i>
                          <em
                            style={{
                              width:
                                (100 * activity[i]) / Math.max(...activity, 1) +
                                "%",
                            }}
                          />
                        </i>
                        <b>{activity[i] || "—"}</b>
                      </button>
                    ))}
                  </div>
                </section>
                <section className="focus">
                  <small>AREA IN FOCUS</small>
                  <h3>{skills[focus][0]}</h3>
                  <p>{skills[focus][1]}</p>
                  <div
                    className="wheel"
                    aria-label={seen + " areas observed"}
                    style={{
                      background:
                        "conic-gradient(" +
                        activity
                          .map(
                            (n, i) =>
                              (n ? "#47d3b5" : "#436175") +
                              " " +
                              i * 45 +
                              "deg " +
                              (i * 45 + 42) +
                              "deg, #123548 " +
                              (i * 45 + 42) +
                              "deg " +
                              (i + 1) * 45 +
                              "deg",
                          )
                          .join(",") +
                        ")",
                    }}
                  >
                    <b>{seen} / 8</b>
                  </div>
                  <p>
                    {counts[focus]} programme records ·{" "}
                    {older.pillars[codes[focus]].obsCount} earlier observations
                  </p>
                  <b>Ask together</b>
                  <h3>“{skills[focus][2]}”</h3>
                  {paid && selected.length > 0 && (
                    <details>
                      <summary>See supporting records</summary>
                      {selected.map((r) => (
                        <p key={r.id}>
                          {date(r.created_at)} · {field(r, "Case") || r.task}
                          <br />
                          {r.detail}
                        </p>
                      ))}
                    </details>
                  )}
                  {paid && older.pillars[codes[focus]].latestEvidence && (
                    <p>{older.pillars[codes[focus]].latestEvidence}</p>
                  )}
                </section>
              </div>
              {paid && (
                <section className="paperReport">
                  <h3>Earlier and recent explanations</h3>
                  {snapshots.length > 1 ? (
                    <div className="compare">
                      {[snapshots.at(-1)!, snapshots[0]].map((r) => (
                        <div key={r.id}>
                          <small>
                            {date(r.created_at)} · {field(r, "Case") || r.task}
                          </small>
                          <p>“{field(r, "Reason") || field(r, "Question")}”</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p>Two written responses are needed for a comparison.</p>
                  )}
                  <p>
                    Different cases can require different kinds of answers.
                    These examples are for discussion.
                  </p>
                </section>
              )}
            </>
          ) : (
            <section className="paperReport">
              <h3>Follow a decision</h3>
              {current ? (
                <>
                  <select
                    aria-label="Replay mission"
                    value={index}
                    onChange={(e) => replay(Number(e.target.value))}
                  >
                    {completed
                      .slice(0, paid ? completed.length : 1)
                      .map((r, j) => (
                        <option key={r.id} value={j}>
                          {date(r.created_at)} ·{" "}
                          {field(r, "Case") ||
                            "Day " + day(r) + " · Mission " + r.task.at(-1)}
                        </option>
                      ))}
                  </select>
                  <div className="replay">
                    {steps
                      .filter((s) => field(current, s))
                      .map((s) => (
                        <div key={s}>
                          <small>{s}</small>
                          <strong>{field(current, s)}</strong>
                          <ArrowRight size={17} />
                        </div>
                      ))}
                  </div>
                  {!steps.some((s) => field(current, s)) && (
                    <p>{current.detail}</p>
                  )}
                </>
              ) : (
                <p>No completed programme missions for this period.</p>
              )}
            </section>
          )}
        </>
      )}
      <section className="paperReport">
        <h3>Earlier guided work</h3>
        <p>From {activeChild?.name}’s separate guided record on this device</p>
        <div className="indicators">
          {[
            ["Missions", older.missionsSolvedCount],
            ["Chapters", older.sheetSummary.totalCompleted],
            ["Own-word notes", older.ownWordNotesCount],
            ["Active days", older.activeDaysCount],
          ].map(([label, n]) => (
            <section key={label}>
              {label}
              <strong>{n}</strong>
            </section>
          ))}
        </div>
        {older.hasClueHabitData && (
          <p>
            Two or more clues checked in {older.multiCluePct}% of recorded
            stages.
          </p>
        )}
        {paid && (
          <>
            <h3>Thinking activity</h3>
            {older.weeklyActivityBars.map((bar, k) => (
              <div className="trendRow" key={k}>
                <span>{bar.label}</span>
                <progress
                  max={Math.max(
                    1,
                    ...older.weeklyActivityBars.map((b) => b.val),
                  )}
                  value={bar.val}
                />
                <b>{bar.val}</b>
              </div>
            ))}
            {old.map((r, i) => (
              <details key={i}>
                <summary>
                  {r.question || "Guided activity"} ·{" "}
                  {r.submittedAt && date(r.submittedAt)}
                </summary>
                {r.revisedFromText && <p>First idea · {r.revisedFromText}</p>}
                <p>{r.text || "No written response"}</p>
                {r.confidenceBefore != null && (
                  <p>
                    Confidence · {r.confidenceBefore} →{" "}
                    {r.confidenceAfter ?? "—"}
                  </p>
                )}
              </details>
            ))}
            {older.sheetSummary.entries.map((r) => (
              <details key={r.key}>
                <summary>
                  {r.topicName} · {r.questionTitle}
                </summary>
                {r.text || "No written response"}
              </details>
            ))}
          </>
        )}
      </section>
      {!paid && (
        <aside className="plusCall">
          Complete includes all replays, evidence by skill and printable
          comparisons. <Link to="/family#plans">View plans →</Link>
        </aside>
      )}
      <small>
        Programme totals use the latest 500 synced records. Replays show saved
        steps only. A dash means no recorded evidence.
      </small>
    </div>
  );
}
