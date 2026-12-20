import { useState, useEffect } from "react";
import { supabase } from "../core/lib/supabase";
import { useChild } from "../core/auth/ChildContext";
type Pack = {
  code: string;
  allowed: boolean;
  paid: boolean;
  classes: { id: string; label: string; allowed: boolean }[];
  tasks: string[][] | null;
  title: string;
  starts: string;
  submitted: boolean;
  result: null | {
    rank: number;
    points: number;
    total: number;
    starts: string;
  };
};
export function League({ adult = false }: { adult?: boolean }) {
  const { activeChild } = useChild(),
    kid = activeChild?.id;
  const [data, set] = useState<Pack>(),
    [busy, wait] = useState(false),
    [answers, pick] = useState<number[]>([]),
    [error, say] = useState("");
  useEffect(() => {
    let live = true;
    if (kid)
      void supabase.rpc("cx_league", { kid }).then(({ data, error }) => {
        if (live && !error && data?.code) set(data);
      });
    return () => {
      live = false;
    };
  }, [kid]);
  if (!kid || !data) return null;
  async function update(payload: Record<string, unknown>) {
    wait(true);
    say("");
    try {
      const res = await supabase.rpc("cx_league", { kid, ...payload });
      if (res.error || !res.data) throw Error();
      set(res.data);
    } catch {
      say("Could not confirm. Refresh to check the round and your access.");
    } finally {
      wait(false);
    }
  }
  const last = data.result;
  return (
    <section className="leagueBox">
      <small>{adult ? "Student ID · " + data.code : "Weekly challenge"}</small>
      {last && (
        <p>
          Week of{" "}
          {new Date(last.starts).toLocaleDateString("en-IN", {
            timeZone: "Asia/Kolkata",
          })}{" "}
          · {last.points}/3 · Grade rank {last.rank} of {last.total}{" "}
          participants
        </p>
      )}
      {adult ? (
        <>
          <h3>Weekly Thinking League</h3>
          <p>
            Four pilot rounds for Classes 5–7. One entry each week. Private
            grade ranks after the round closes on Monday at midnight IST. Ties
            share a rank.
          </p>
          {data.paid ? (
            <button
              disabled={busy}
              aria-pressed={data.allowed}
              onClick={() => update({ allow_play: !data.allowed })}
            >
              {data.allowed
                ? "Leave future rounds"
                : "Allow weekly participation"}
            </button>
          ) : (
            <p>Weekly entries are included with Complete.</p>
          )}
          {data.classes.map((c) => (
            <div key={c.id}>
              <h3>{c.label}</h3>
              <p>
                Allow assigned staff to see this ID, completed mission count,
                active days, last activity and the last closed round’s score and
                class rank. Private answers stay with your family.
              </p>
              <button
                disabled={busy}
                onClick={() =>
                  update({ section_id: c.id, allow_report: !c.allowed })
                }
              >
                {c.allowed ? "Stop class reporting" : "Allow class reporting"}
              </button>
            </div>
          ))}
        </>
      ) : data.tasks ? (
        <details>
          <summary>
            {data.title} · {data.submitted ? "Entry received" : "3 questions"}
          </summary>
          {data.submitted ? (
            <p>Come back after the round closes for your result.</p>
          ) : (
            <>
              <p>One entry. Check your choices before you submit.</p>
              {data.tasks.map(([q, ...opts], i) => (
                <div key={q}>
                  <b>{q}</b>
                  <div className="tools">
                    {opts.map((o, j) => (
                      <button
                        disabled={busy}
                        key={o}
                        aria-pressed={answers[i] === j}
                        onClick={() => {
                          const next = answers.slice();
                          next[i] = j;
                          pick(next);
                        }}
                      >
                        {o}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
              <button
                className="primary"
                disabled={
                  busy || !data.tasks.every((_, k) => answers[k] != null)
                }
                onClick={() => update({ answers, round_time: data.starts })}
              >
                Submit my answers
              </button>
            </>
          )}
        </details>
      ) : (
        <p>No open round for this profile.</p>
      )}
      {error && <p role="alert">{error}</p>}
    </section>
  );
}
type Student = {
  school: string;
  section: string;
  code: string;
  completed: number;
  days: number;
  latest: string | null;
  league_points: number | null;
  class_rank: number | null;
};
export function Roster() {
  const [rows, set] = useState<Student[]>([]),
    [filter, change] = useState("");
  useEffect(() => {
    let live = true;
    void supabase.rpc("cx_school_progress").then(({ data }) => {
      if (live) set(data ?? []);
    });
    return () => {
      live = false;
    };
  }, []);
  if (!rows.length) return null;
  return (
    <section className="leagueBox">
      <h2>Student progress</h2>
      <p>
        Last 30 days · Family-approved profiles only. Class ranks use the most
        recent closed round and participating pupils with permission.
      </p>
      <input
        aria-label="Find student or class"
        placeholder="Find student ID or class"
        value={filter}
        onChange={(e) => change(e.target.value)}
      />
      {rows
        .filter((r) =>
          (r.school + r.section + r.code)
            .toLowerCase()
            .includes(filter.trim().toLowerCase()),
        )
        .map((r) => (
          <article key={r.school + r.section + r.code}>
            <b>{r.code}</b> · {r.school} · {r.section}
            <p>
              {r.completed} missions · {r.days} active days · Last active{" "}
              {r.latest || "—"}
            </p>
            {r.class_rank != null && (
              <p>
                Weekly score {r.league_points}/3 · Class rank {r.class_rank}
              </p>
            )}
          </article>
        ))}
    </section>
  );
}
