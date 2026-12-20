import { useState, useEffect } from "react";
import { supabase } from "../core/lib/supabase";
import { Printer } from "lucide-react";
type Student = {
  school: string;
  section: string;
  code: string;
  completed: number;
  days: number;
  latest: string | null;
  league_points: number | null;
  class_rank: number | null;
  weeks?: number[];
};
type Stats = {
  school: string;
  section: string;
  total: number;
  mission: number | null;
  sheet: number | null;
  both_paths: number | null;
};
const group = (r: Stats | Student) => r.school + " · " + r.section;
export function SchoolDesk({
  classes,
  status,
  sample = false,
}: {
  classes: Stats[];
  status: string;
  sample?: boolean;
}) {
  const [rows, set] = useState<Student[]>([]),
    [state, message] = useState("Loading approved profiles…"),
    [filter, change] = useState(""),
    [section, choose] = useState(""),
    [selected, open] = useState(""),
    [tab, view] = useState("Class overview");
  useEffect(() => {
    if (sample) {
      set(
        Array.from({ length: 6 }, (_, i) => ({
          school: "Demo School",
          section: "6A",
          code: "Sample " + (i + 1),
          completed: 10 + i * 2,
          days: 4 + i,
          latest: null,
          league_points: null,
          class_rank: null,
          weeks: [i % 3, 2, 4, 4 + i * 2 - (i % 3)],
        })),
      );
      message("");
      return;
    }
    let live = true;
    void supabase.rpc("cx_school_progress").then(({ data, error }) => {
      if (live) {
        set(data ?? []);
        message(
          error ? "Student reporting is unavailable. Check school setup." : "",
        );
      }
    });
    return () => {
      live = false;
    };
  }, [sample]);
  const cohort = classes.filter((r) => !section || group(r) === section);
  const pupils = rows.filter((r) => !section || group(r) === section);
  const active = pupils.filter((r) => r.days > 0);
  const match = pupils.filter((r) =>
    (group(r) + r.code).toLowerCase().includes(filter.toLowerCase().trim()),
  );
  const current = match.find((r) => group(r) + r.code === selected);
  const metrics = [
    ["Assigned classes", cohort.length],
    ["Enrolments", cohort.reduce((a, r) => a + Number(r.total), 0)],
    ["Approved profiles", state ? "—" : pupils.length],
    ["Active profiles", state ? "—" : active.length],
  ];
  return (
    <div className="insights">
      <div className="reportHead">
        <h2>School dashboard{sample ? " · Sample data" : ""}</h2>
        <div>
          <select
            value={section}
            aria-label="School class"
            onChange={(e) => {
              choose(e.target.value);
              open("");
              change("");
            }}
          >
            <option value="">All assigned classes</option>
            {classes.map((r) => (
              <option key={group(r)}>{group(r)}</option>
            ))}
          </select>
          <button onClick={() => window.print()}>
            <Printer size={16} /> Print
          </button>
        </div>
      </div>
      <div className="insTabs">
        {["Class overview", "Student progress", "Teaching plan"].map((v) => (
          <button key={v} aria-pressed={tab === v} onClick={() => view(v)}>
            {v}
          </button>
        ))}
      </div>
      {status && <p role="status">{status}</p>}
      {state && <p role="status">{state}</p>}
      {!status && (
        <>
          <div className="indicators">
            {metrics.map(([k, v]) => (
              <section key={k}>
                {k}
                <strong>{v}</strong>
              </section>
            ))}
          </div>
          <p>
            Last 30 days · Counts are per class enrolment. Individual reports
            require separate family permission.
          </p>
        </>
      )}
      {tab === "Class overview" ? (
        <div className="duo">
          <section>
            <h3>Shared participation</h3>
            <p>
              Mission and sheet counts include work explicitly shared since
              enrolment.
            </p>
            {cohort.map((c) => (
              <article key={group(c)}>
                <b>
                  {group(c)} · {c.total} enrolled
                </b>
                {c.mission === null ? (
                  <p>Summary hidden below 10 learners.</p>
                ) : (
                  [c.mission, c.sheet, c.both_paths].map((n, j) => (
                    <div className="trendRow" key={j}>
                      <span>{["Missions", "Sheets", "Both"][j]}</span>
                      <progress value={n ?? 0} max={Number(c.total) || 1} />
                      <b>{n}</b>
                    </div>
                  ))
                )}
              </article>
            ))}
          </section>
          <section className="focus">
            <small>FOR THE NEXT LESSON</small>
            <h3>
              {!pupils.length
                ? "Collect a first observation"
                : active.length < pupils.length
                  ? "Check access before drawing conclusions"
                  : "Try a new setting"}
            </h3>
            <p>
              {pupils.length && !state
                ? pupils.length -
                  active.length +
                  " approved profiles have no recorded mission in this period."
                : "Use one shared task to invite an explanation from each learner."}
            </p>
            <p>
              Would two spinning tops be easy to compare if one was on a rug and
              one was on wood?
            </p>
            <button onClick={() => view("Teaching plan")}>
              Open 10-minute plan →
            </button>
          </section>
        </div>
      ) : tab === "Student progress" ? (
        <section className="paperReport">
          <h3>Participation by student</h3>
          <input
            placeholder="Find student ID or class"
            aria-label="Find student ID or class"
            value={filter}
            onChange={(e) => change(e.target.value)}
          />
          <p>
            Cells show distinct missions completed per seven-day period, oldest
            first. A dash means no observation window. Zero means no completion
            was recorded.
          </p>
          <div className="matrixScroll">
            <table>
              <thead>
                <tr>
                  {[
                    "Student ID",
                    "Class",
                    "W1",
                    "W2",
                    "W3",
                    "W4",
                    "30 days",
                  ].map((s) => (
                    <th key={s}>{s}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {match.map((r) => (
                  <tr key={group(r) + r.code}>
                    <td>
                      <button onClick={() => open(group(r) + r.code)}>
                        {r.code}
                      </button>
                    </td>
                    <td>{group(r)}</td>
                    {[0, 1, 2, 3].map((k) => (
                      <td key={k}>
                        <span data-level={Math.min(3, r.weeks?.[k] ?? -1)}>
                          {r.weeks?.[k] ?? "—"}
                        </span>
                      </td>
                    ))}
                    <td>{r.completed}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {!match.length && !state && (
            <p>No approved profiles match this view.</p>
          )}
          {current && (
            <aside className="plusCall">
              <b>
                {current.code} · {group(current)}
              </b>
              <p>
                {current.completed} distinct missions · {current.days} active
                days · Last active {current.latest || "—"}
              </p>
              {current.class_rank != null && (
                <p>
                  Last closed round · {current.league_points}/3 · Participating
                  class rank {current.class_rank}
                </p>
              )}
              <p>
                {current.days
                  ? "Invite this learner to explain a choice in a new example."
                  : "Check access and offer an oral or paper response."}
              </p>
            </aside>
          )}
        </section>
      ) : (
        <section className="paperReport">
          <h3>Fair tests · 10 minutes</h3>
          <div className="replay">
            {[
              "2 min|Show two tops on different surfaces. Ask which comparison is fair.",
              "4 min|Let each learner choose a surface and explain what to keep the same.",
              "4 min|Change only the surface. Compare explanations before and after.",
              "In 7 days|Use two paper planes. Ask how to test wing width fairly.",
            ].map((s) => (
              <div key={s}>
                <small>{s.split("|")[0]}</small>
                <strong>{s.split("|")[1]}</strong>
              </div>
            ))}
          </div>
          <p>
            Record who explained independently, who needed a prompt and who
            needs another opportunity. The activity chart alone cannot tell you
            this.
          </p>
        </section>
      )}
    </div>
  );
}
