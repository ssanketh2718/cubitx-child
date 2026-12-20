import { Dinner } from "./Dinner";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../core/auth/AuthContext";
import { useChild } from "../core/auth/ChildContext";
import { supabase } from "../core/lib/supabase";
import { activities, syllabus, type Evidence } from "./Games";
import { ArrowRight, Printer, ShieldCheck } from "lucide-react";

export function usePaid() {
  const { session } = useAuth();
  const uid = session?.user.id;
  const [owner, set] = useState("");
  useEffect(() => {
    let active = true;
    if (uid)
      void supabase
        .from("cx_orders")
        .select("valid_until")
        .eq("account", uid)
        .eq("state", "paid")
        .gt("valid_until", new Date().toISOString())
        .limit(1)
        .then(({ data }) => {
          if (active) set(data?.length ? uid : "");
        });
    return () => {
      active = false;
    };
  }, [uid]);
  return !!uid && owner === uid;
}

export function Save({ work }: { work: Evidence }) {
  const { activeChild } = useChild();
  const { hasConsent, session } = useAuth();
  const [state, set] = useState("Save to family journal");
  if (!session || !hasConsent || !activeChild)
    return (
      <p>
        Guest play stays on this screen.{" "}
        <Link to={session ? "/home" : "/signin"}>Set up family play</Link>
      </p>
    );
  return (
    <>
      <button
        disabled={state === "Saved" || state === "Saving…"}
        onClick={async () => {
          set("Saving…");
          const { error } = await supabase
            .from("cx_work")
            .insert({ ...work, child_id: activeChild.id });
          set(error ? "Could not save · Retry" : "Saved");
        }}
      >
        {state}
      </button>
    </>
  );
}

function StaffLogin() {
  const [email, set] = useState(""),
    [token, code] = useState(""),
    [sent, mark] = useState(false),
    [msg, say] = useState(""),
    [busy, wait] = useState(false);
  return (
    <form
      className="panel"
      onSubmit={async (e) => {
        e.preventDefault();
        wait(true);
        const { error } = sent
          ? await supabase.auth.verifyOtp({ email, token, type: "email" })
          : await supabase.auth.signInWithOtp({
              email,
              options: {
                shouldCreateUser: false,
                emailRedirectTo: location.origin + "/schools",
              },
            });
        say(
          error
            ? "Check your school email and code, or ask the coordinator to confirm your invite."
            : "Check your school inbox.",
        );
        if (!error) mark(true);
        wait(false);
      }}
    >
      <h2>School sign in</h2>
      <p>Use the staff email approved by your coordinator.</p>
      {!import.meta.env.VITE_SUPABASE_URL && (
        <p role="status">Staff sign-in needs a connected school server.</p>
      )}
      <label>
        Staff email
        <input
          required
          type="email"
          readOnly={sent}
          value={email}
          onChange={(e) => set(e.target.value.trim())}
        />
      </label>
      {sent && (
        <label>
          Email code
          <input
            required
            autoComplete="one-time-code"
            inputMode="numeric"
            value={token}
            onChange={(e) => code(e.target.value.trim())}
          />
        </label>
      )}
      <button
        className="primary"
        disabled={busy || !import.meta.env.VITE_SUPABASE_URL}
      >
        {sent ? "Verify code" : "Send sign-in code"}
      </button>
      {sent && (
        <button
          type="button"
          onClick={() => {
            mark(false);
            code("");
            say("");
          }}
        >
          Change email
        </button>
      )}
      <p role="status">{msg}</p>
    </form>
  );
}
type Stats = {
  school: string;
  section: string;
  total: number;
  mission: number | null;
  sheet: number | null;
  both_paths: number | null;
};
export function School() {
  const { session, signOut } = useAuth();
  const [rows, set] = useState<Stats[]>([]),
    [status, say] = useState("Loading assigned classes…");
  useEffect(() => {
    let active = true;
    if (session)
      void supabase.rpc("cx_class_report").then(({ data, error }) => {
        if (!active) return;
        set(data ?? []);
        say(
          error
            ? "Reports are unavailable. Check school setup."
            : data?.length
              ? ""
              : "No classes assigned. Ask your coordinator to approve this email.",
        );
      });
    return () => {
      active = false;
    };
  }, [session]);
  return (
    <>
      <div className="intro">
        <small>FOR SCHOOLS</small>
        <h1>What happened after the lesson?</h1>
        <p>Review participation, then try a fresh question together.</p>
      </div>
      <div className="columns">
        <div>
          {!session ? (
            <StaffLogin />
          ) : (
            <div className="panel">
              <h2>Last 30 days</h2>
              <p>{status}</p>
              {rows.map((r, i) => (
                <article key={i}>
                  <h3>
                    {r.school} · {r.section}
                  </h3>
                  <p>{r.total} enrolled</p>
                  {r.sheet === null ? (
                    <p>Participation hidden for classes under 10.</p>
                  ) : (
                    <>
                      {[r.mission, r.sheet, r.both_paths].map((n, j) => (
                        <label key={j}>
                          {["Missions", "Thinking Sheets", "Both"][j]} · {n} of{" "}
                          {r.total}
                          <progress value={n ?? 0} max={r.total} />
                        </label>
                      ))}
                      <p>
                        Counts learners with shared work since enrolment.
                        Missing entries can also mean offline play.
                      </p>
                    </>
                  )}
                </article>
              ))}
              <button onClick={() => void signOut()}>Sign out</button>
            </div>
          )}
        </div>
        <div className="panel mint teacher-card">
          <small>TEACHER CARD　 /　 CLASS 5 EVS</small>
          <h2>Try it on a projector</h2>
          <p>
            Ask everyone to draw the sky above A before you turn Earth. Compare
            predictions in pairs.
          </p>
          <Link className="primary" to="/discover/earth?class=1">
            Start class activity <ArrowRight />
          </Link>
          <details>
            <summary>Teacher key & follow-up</summary>A starts in daylight. Half
            a turn puts A in darkness. A full turn restores daylight. Tomorrow,
            move the light to the other side of a paper model. Ask which town
            sees sunrise next.
          </details>
          <button onClick={() => window.print()}>
            <Printer />
            Print teacher card
          </button>
          <p>
            <Link to="/paper">Print pupil activity →</Link>
          </p>
          <a href="mailto:hello@cubitx.in?subject=CubitX%20school%20pilot">
            Request a school pilot →
          </a>
        </div>
      </div>
    </>
  );
}

function FamilyCards() {
  const [cards, set] = useState<
    { task: Evidence["task"]; challenge: string; guidance: string }[]
  >([]);
  const [message, report] = useState("Loading family challenges…");
  useEffect(() => {
    void supabase
      .from("cx_family_cards")
      .select("task,challenge,guidance")
      .then(({ data }) => {
        set(data ?? []);
        report(data?.length ? "" : "Family challenges unavailable.");
      });
  }, []);
  return (
    <section>
      <h3>Play away from the screen</h3>
      {message}
      {cards.map((c) => (
        <details key={c.task}>
          <summary>{activities[c.task][0]}</summary>
          <p>{c.challenge}</p>
          <b>For the grown-up</b>
          <p>{c.guidance}</p>
        </details>
      ))}
    </section>
  );
}
export function Family() {
  const { session, hasConsent } = useAuth(),
    { activeChild } = useChild(),
    paid = usePaid();
  const [list, set] = useState<
      (Evidence & { id: string; created_at: string; shared: boolean })[]
    >([]),
    [msg, say] = useState("Loading your journal…"),
    [payment, notice] = useState(""),
    [busy, wait] = useState(false),
    [filter, pick] = useState(false);
  const id = activeChild?.id;
  useEffect(() => {
    let live = true;
    if (id && hasConsent)
      void supabase
        .from("cx_work")
        .select("id,task,detail,created_at,shared")
        .eq("child_id", id)
        .order("created_at", { ascending: false })
        .limit(100)
        .then(({ data, error }) => {
          if (live) {
            say(error ? "Journal unavailable. Please try again later." : "");
            set(data ?? []);
          }
        });
    return () => {
      live = false;
    };
  }, [id, hasConsent]);
  async function buy(check = false) {
    wait(true);
    notice("Checking with the payment provider…");
    try {
      const res = await fetch(
        "/api/checkout?action=" + (check ? "status" : "buy"),
        {
          method: "POST",
          headers: { Authorization: "Bearer " + session?.access_token },
        },
      );
      if (!res.ok) throw Error();
      const data = await res.json();
      if (data.paid) {
        location.replace("/family");
        return;
      }
      if (data.url && !check) {
        location.assign(data.url);
        return;
      }
      notice(
        "Payment has not been confirmed. If already charged, check again later.",
      );
    } catch {
      notice(
        "Checkout unavailable. If you have paid, keep your receipt and check status later.",
      );
    } finally {
      wait(false);
    }
  }
  const items = list.filter((w) => syllabus(w.task) === filter);
  const ready = session && hasConsent && activeChild;
  return (
    <>
      <div className="intro">
        <small>FOR FAMILIES</small>
        <h1>
          {ready
            ? activeChild.name + "’s journal"
            : "See the thinking behind a choice."}
        </h1>
        <p>
          Let your child try an idea before asking AI. At dinner, ask what made
          them think so.
        </p>
      </div>
      <Dinner />
      {ready && (
        <p>
          <Link to="/try-at-home">
            More family conversations and observations →
          </Link>
        </p>
      )}
      <div className="columns">
        <div className="panel">
          {ready ? (
            <>
              <h2>Recent work</h2>
              <div className="tools">
                {["Missions", "Thinking Sheets"].map((x, i) => (
                  <button
                    key={x}
                    aria-pressed={filter === !!i}
                    onClick={() => pick(!!i)}
                  >
                    {x}
                  </button>
                ))}
              </div>
              <p>
                {msg ||
                  (!items.length
                    ? "No saved work here yet. Choose Save after playing."
                    : "")}
              </p>
              {items.map((w) => (
                <article key={w.id}>
                  <small>
                    {new Date(w.created_at).toLocaleDateString("en-IN")}
                  </small>
                  <h3>{activities[w.task][0]}</h3>
                  <p>{w.detail}</p>
                  <b>Ask together</b>
                  <p>{activities[w.task][3]}</p>
                  <button
                    onClick={async () => {
                      if (
                        !w.shared &&
                        !confirm(
                          "Include this activity in participation counts for the child’s approved school classes? No answer text is included.",
                        )
                      )
                        return;
                      const { error } = await supabase
                        .from("cx_work")
                        .update({ shared: !w.shared })
                        .eq("id", w.id)
                        .select("id")
                        .single();
                      if (error) say("Change failed. Try again.");
                      else
                        set(
                          list.map((x) =>
                            x.id === w.id ? { ...x, shared: !x.shared } : x,
                          ),
                        );
                    }}
                  >
                    {w.shared
                      ? "Stop sharing participation"
                      : "Share participation with school"}
                  </button>
                  <button
                    onClick={async () => {
                      if (!confirm("Delete this saved activity?")) return;
                      const { error } = await supabase
                        .from("cx_work")
                        .delete()
                        .eq("id", w.id);
                      if (error) say("Delete failed. Try again.");
                      else set(list.filter((v) => v.id !== w.id));
                    }}
                  >
                    Delete
                  </button>
                </article>
              ))}
              <Link to="/parent">Open detailed thinking profile →</Link>
            </>
          ) : (
            <>
              <small>DAY 1　 /　 SAMPLE JOURNAL</small>
              <h2>“I checked the price tags.”</h2>
              <p>
                An AI helper says two snacks cost ₹20. Your child notices that
                the bill includes juice nobody packed. The banana and bun cost
                ₹15 together.
              </p>
              <p>
                Ask which clue they would show someone who still thinks the
                first answer is right.
              </p>
              <Link className="primary" to="/discover/bill">
                Try it together <ArrowRight />
              </Link>
            </>
          )}
        </div>
        <div className="panel amber">
          <small>
            <ShieldCheck /> FAMILY ACCESS
          </small>
          <h2>
            {paid
              ? "Your annual plan is active"
              : "Think together at home."}
          </h2>
          <p>
            The five Day 1 missions, three Tier 2 challenges and two visual
            Thinking Sheets are free. Family access includes the full guided
            case library and expanded thinking profile, plus five family
            challenges to play away from the screen.
          </p>
          {!paid && (
            <>
              <h3>₹999 / 365 days</h3>
              <p>One payment. No automatic renewal.</p>
            </>
          )}
          {!ready ? (
            <Link to={session ? "/home" : "/signin"} className="primary">
              Set up family access
            </Link>
          ) : paid ? (
            <Link className="primary" to="/baseline">
              Open guided cases
            </Link>
          ) : (
            <>
              <button
                className="primary"
                onClick={() => void buy()}
                disabled={busy || import.meta.env.VITE_BILLING !== "enabled"}
              >
                {import.meta.env.VITE_BILLING === "enabled"
                  ? "Continue to Razorpay"
                  : "Payments currently closed"}
              </button>
              <button
                disabled={busy || !import.meta.env.VITE_SUPABASE_URL}
                onClick={() => void buy(true)}
              >
                Check payment status
              </button>
              <p role="status">{payment}</p>
            </>
          )}
          {paid && <FamilyCards />}
          <p>
            <a href="/privacy">Privacy</a> ·{" "}
            <Link to="/terms">Terms and refunds</Link>
          </p>
        </div>
      </div>
    </>
  );
}
