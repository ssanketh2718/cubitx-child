import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../core/lib/supabase";
import "./connections.css";
type Room = { id: string; school: string; section: string; grade?: number };
type State = {
  rooms: Room[];
  pending?: string;
  codes?: { token: string; room: string; expires: string }[];
};
export function Connections({ kid, name }: { kid?: string; name?: string }) {
  const [state, set] = useState<State>(),
    [busy, wait] = useState(false),
    [message, say] = useState(""),
    [ticket, input] = useState(""),
    [review, show] = useState<Room>();
  const label = (r: Room) => r.school + " · " + r.section;
  async function call(op: string, args: Record<string, unknown> = {}) {
    wait(true);
    say("");
    try {
      const { data, error } = await supabase.rpc("cx_connections", {
        op,
        ...(kid ? { kid } : {}),
        ...args,
      });
      if (error) {
        say(
          error.code === "P0001"
            ? error.message
            : "School connections are unavailable. Check setup and try again.",
        );
        return;
      }
      if (op === "check") show(data);
      else {
        set(data);
        show(undefined);
        input("");
        say(
          (
            {
              join: "Connected. Your child’s work stays on this profile.",
              leave: "Disconnected. Your child’s work is safe.",
              issue: "New invitation ready. Share it privately.",
              apply: "Request sent for verification.",
            } as Record<string, string>
          )[op] || "",
        );
      }
    } catch {
      say("Connection interrupted. Refresh to check the latest status.");
    } finally {
      wait(false);
    }
  }
  useEffect(() => {
    void call(kid ? "family" : "staff");
  }, [kid]);
  return (
    <section className="panel cxConnect">
      <small>{kid ? "FAMILY · " + name : "SCHOOL ACCESS"}</small>
      <h2>
        {kid
          ? "Connect a school"
          : state?.rooms.length
            ? "Invite families"
            : "Register your school"}
      </h2>
      {message && <p role="status">{message}</p>}
      {!state && (
        <button disabled={busy} onClick={() => call(kid ? "family" : "staff")}>
          {busy ? "Checking access…" : "Try again"}
        </button>
      )}
      {state && (
        <fieldset disabled={busy}>
          {state.rooms.map((r) => (
            <article key={r.id}>
              <b>{label(r)}</b>
              {kid ? (
                <button
                  onClick={() =>
                    confirm(
                      "Disconnect " +
                        name +
                        " from " +
                        label(r) +
                        "? A new code is needed to return.",
                    ) && call("leave", { room: r.id })
                  }
                >
                  Leave class
                </button>
              ) : r.grade ? (
                <button onClick={() => call("issue", { room: r.id })}>
                  Create one code · Class {r.grade}
                </button>
              ) : (
                <p>Ask CubitX to confirm the grade for this class.</p>
              )}
              {!kid &&
                state.codes
                  ?.filter((c) => c.room === r.id)
                  .map((c) => (
                    <div key={c.token}>
                      <code>{c.token}</code> Expires{" "}
                      {new Date(c.expires).toLocaleDateString("en-IN")}{" "}
                      <button
                        onClick={async () => {
                          try {
                            await navigator.clipboard.writeText(c.token);
                            say("Copied. Send this to one parent.");
                          } catch {
                            say("Select and copy the code above.");
                          }
                        }}
                      >
                        Copy
                      </button>{" "}
                      <button
                        onClick={() => call("revoke", { ticket: c.token })}
                      >
                        Revoke
                      </button>
                    </div>
                  ))}
            </article>
          ))}
          {kid ? (
            state.rooms.length ? (
              <>
                <p>
                  Joining keeps your plan and progress. To transfer, leave the
                  old class first.
                </p>
                <Link to="/family#overview">
                  Review reporting permissions →
                </Link>
              </>
            ) : (
              <>
                <p>
                  Use the private code from your teacher. Keep {name}’s existing
                  work and plan.
                </p>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    void call("check", { ticket: ticket.trim() });
                  }}
                >
                  <label>
                    Invitation code
                    <input
                      required
                      pattern="[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}"
                      value={ticket}
                      onChange={(e) => {
                        input(e.target.value.trim());
                        show(undefined);
                      }}
                    />
                  </label>
                  <button>Check code</button>
                </form>
                {review && (
                  <article>
                    <b>{label(review)}</b>
                    <p>
                      Joining adds {name} to the class count. Individual
                      progress stays private until you allow reporting in
                      Overview. Answers stay private.
                    </p>
                    <button
                      className="primary"
                      onClick={() => call("join", { ticket, room: review.id })}
                    >
                      Connect {name}
                    </button>
                  </article>
                )}
              </>
            )
          ) : (
            <>
              {!!state.rooms.length && (
                <p>
                  One code per child, valid for seven days. Send privately.
                  Parents confirm the class from their family dashboard.
                </p>
              )}
              {state.pending ? (
                <article>
                  <b>{state.pending}</b>
                  <p>
                    Awaiting CubitX verification. Check back after approval.
                  </p>
                  <button onClick={() => call("cancel")}>
                    Withdraw request
                  </button>
                </article>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    void call("apply", {
                      info: Object.fromEntries(new FormData(e.currentTarget)),
                    });
                  }}
                >
                  <p>
                    Request access for one class. CubitX verifies school
                    affiliation before giving access to reports.
                  </p>
                  <label>
                    School name
                    <input
                      name="school"
                      required
                      minLength={2}
                      maxLength={100}
                    />
                  </label>
                  <label>
                    City or village
                    <input name="city" required minLength={2} maxLength={60} />
                  </label>
                  <label>
                    Class
                    <select name="grade">
                      {[5, 6, 7, 8, 9, 10].map((n) => (
                        <option key={n}>{n}</option>
                      ))}
                    </select>
                  </label>
                  <label>
                    Section
                    <input
                      name="section"
                      placeholder="5A"
                      required
                      maxLength={20}
                    />
                  </label>
                  <button className="primary">Request class access</button>
                </form>
              )}
            </>
          )}
        </fieldset>
      )}
    </section>
  );
}
