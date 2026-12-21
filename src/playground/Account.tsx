import { Connections } from "./Connections";
import { Moments } from "./Moments";
import { SchoolDesk } from "./SchoolDesk";
import { ChildSelect, Insights } from "./Insights";
import { useLocation } from "react-router-dom";
import { League } from "./League";
import { Growth } from "./Growth";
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
    let expiry: number | undefined;
    if (uid)
      void supabase
        .from("cx_orders")
        .select("valid_until")
        .eq("account", uid)
        .eq("state", "paid")
        .gt("valid_until", new Date().toISOString())
        .limit(1)
        .then(({ data }) => {
          if (active) {
            set(data?.length ? uid : "");
            if (
              data?.length &&
              Date.parse(data[0].valid_until) - Date.now() < 2147483647
            )
              expiry = window.setTimeout(
                () => set(""),
                Math.min(
                  2147483647,
                  Math.max(0, Date.parse(data[0].valid_until) - Date.now()),
                ),
              );
          }
        });
    return () => {
      active = false;
      clearTimeout(expiry);
    };
  }, [uid]);
  return !!uid && owner === uid;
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
      id="staff"
      onSubmit={async (e) => {
        e.preventDefault();
        wait(true);
        const { error } = sent
          ? await supabase.auth.verifyOtp({ email, token, type: "email" })
          : await supabase.auth.signInWithOtp({
              email,
              options: {
                shouldCreateUser: true,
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
      <p>Use your work email to register a school or open your classes.</p>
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
        <Link className="primary" to="/class-play">
          Play a 15-minute team game →
        </Link>
      </div>
      {!session ? <StaffLogin /> : <Connections key={session.user.id} />}
      {!session && (
        <SchoolDesk
          sample
          status=""
          classes={[
            {
              school: "Demo School",
              section: "6A",
              total: 24,
              mission: 18,
              sheet: 14,
              both_paths: 11,
            },
          ]}
        />
      )}
      {session && (
        <SchoolDesk key={session.user.id} classes={rows} status={status} />
      )}
      <div className="columns">
        <div>
          {!session ? (
            <p>
              Once verified, you can create a private code for each family.
              Existing students keep their profile.
            </p>
          ) : (
            <div className="panel">
              <h3>Staff access</h3>
              <p>
                Reports cover assigned classes only. Private journal text stays
                with families.
              </p>
              <button onClick={() => void signOut()}>Sign out</button>
            </div>
          )}
        </div>
        <div className="panel mint teacher-card">
          <small>TEACHER CARD　 /　 CLASS 5 EVS</small>
          <h2>One 35-minute classroom session</h2>
          <p>5 min · Project the model and collect predictions.</p>
          <p>
            20 min · Take turns moving Earth in pairs. Each child draws the two
            views.
          </p>
          <p>
            10 min · Compare drawings. Ask why the sky changed while the Sun
            stayed still.
          </p>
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
            <Link to="/paper">Print student activity →</Link>
          </p>
          <a href="mailto:hello@cubitx.in?subject=CubitX%20school%20pilot">
            Request a school pilot →
          </a>
        </div>
        <div className="panel blue-sheet teacher-card">
          <small>TEACHER CARD　 /　 CLASSES 8–10</small>
          <h2>Live multi-team maths race</h2>
          <p>
            5 min · Pick Classes 8–10 and 2–4 teams in Class Play. Every team
            gets different numbers at the same level — zero copying.
          </p>
          <p>
            15 min · No Submit button: answers auto-check instantly and level up
            every 2 right answers on a live timer.
          </p>
          <p>
            10 min · Open Team Review to discuss accuracy, top levels and missed
            equations together.
          </p>
          <Link className="primary" to="/class-play">
            Open Classes 8–10 Class Play <ArrowRight />
          </Link>
          <p>
            <Link to="/challenge">Preview Level 2 missions →</Link>
          </p>
        </div>
        <div className="panel amber teacher-card">
          <small>SCHOOL PILOT &amp; PRICING</small>
          <h2>Bring CubitX to your school</h2>
          <p>
            <strong>Class Play:</strong> Free forever on any smartboard or
            projector — zero login needed.
          </p>
          <p>
            <strong>30-day pilot:</strong> Free for up to 100 students with
            teacher dashboard &amp; aggregate participation reports.
          </p>
          <p>
            <strong>Whole-school plan:</strong> From ₹50 / student / year with
            GST invoice provided.
          </p>
          <a
            className="primary"
            href="mailto:hello@cubitx.in?subject=CubitX%2015-min%20School%20Demo"
          >
            Book a 15-min demo <ArrowRight />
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
          <b>For the parent</b>
          <p>{c.guidance}</p>
        </details>
      ))}
    </section>
  );
}
export function Family() {
  const { session, hasConsent, children } = useAuth(),
    { activeChild } = useChild(),
    paid = usePaid();
  const [plan, choose] = useState("annual");
  const seats = Math.max(1, children.length);
  const total = (
    ((plan === "monthly" ? 149 : 999) * (10 + 8 * (seats - 1))) /
    10
  ).toLocaleString("en-IN", { minimumFractionDigits: seats > 1 ? 2 : 0 });
  const [loadedRows, set] = useState<
      (Evidence & {
        id: string;
        created_at: string;
        shared: boolean;
        finished?: boolean;
      })[]
    >([]),
    [msg, say] = useState("Loading your journal…"),
    [payment, notice] = useState(""),
    [busy, wait] = useState(false),
    [filter, pick] = useState(false);
  const id = activeChild?.id;
  const [loadedFor, setLoadedFor] = useState("");
  const [refresh, bump] = useState(0);
  useEffect(() => {
    if (!id || !hasConsent || !session) return;
    let live = true;
    let pending: number | undefined;
    // Re-read under the current household policy instead of merging event bodies.
    const invalidate = () => {
      if (!live || pending !== undefined) return;
      pending = window.setTimeout(() => {
        pending = undefined;
        if (live) bump((v) => v + 1);
      }, 500);
    };
    const scope = {
      schema: "public",
      table: "cx_work",
      filter: "child_id=eq." + id,
    };
    const channel = supabase
      .channel("family-" + crypto.randomUUID())
      .on("postgres_changes", { ...scope, event: "INSERT" }, invalidate)
      .on("postgres_changes", { ...scope, event: "UPDATE" }, invalidate)
      .subscribe((status) => {
        if (status === "SUBSCRIBED") invalidate();
      });
    window.addEventListener("online", invalidate);
    return () => {
      live = false;
      window.clearTimeout(pending);
      window.removeEventListener("online", invalidate);
      void supabase.removeChannel(channel);
    };
  }, [id, hasConsent, session?.user.id]);
  useEffect(() => {
    const update = () => bump((v) => v + 1);
    window.addEventListener("cx-confirmed", update);
    window.addEventListener("focus", update);
    return () => {
      window.removeEventListener("cx-confirmed", update);
      window.removeEventListener("focus", update);
    };
  }, []);
  useEffect(() => {
    let live = true;
    if (id && hasConsent)
      void supabase
        .from("cx_work")
        .select("*")
        .eq("child_id", id)
        .order("created_at", { ascending: false })
        .limit(500)
        .then(({ data, error }) => {
          if (live) {
            say(error ? "Journal unavailable. Please try again later." : "");
            setLoadedFor(id);
            set(data ?? []);
          }
        });
    return () => {
      live = false;
    };
  }, [id, hasConsent, refresh]);
  async function buy(check = false) {
    wait(true);
    notice("Checking with the payment provider…");
    try {
      const res = await fetch(
        "/api/checkout?action=" +
          (check ? "status" : "buy&plan=" + plan + "&seats=" + seats),
        {
          method: "POST",
          headers: { Authorization: "Bearer " + session?.access_token },
        },
      );
      if (res.status === 409) {
        notice(
          "A checkout is already open. Check payment status or wait 30 minutes before changing the plan.",
        );
        return;
      }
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
  const { hash } = useLocation();
  const tab = hash.slice(1) || "overview";
  const list = loadedFor === id ? loadedRows : [];
  const items = list.filter((w) => syllabus(w.task) === filter);

  const ready = session && hasConsent && activeChild;
  const senior = Number(activeChild?.class_level) >= 8;
  const finishedTasks = new Set(
    list.filter((r) => r.finished !== false).map((r) => r.task),
  );
  const seniorWork = (["crossing", "lights", "balance"] as const).filter((t) =>
    finishedTasks.has(t),
  );

  if (session && hasConsent && !activeChild && children.length)
    return (
      <section className="panel">
        <h1>Choose a child to view their report</h1>
        <ChildSelect />
      </section>
    );
  return (
    <>
      <div className="intro">
        <small>FOR FAMILIES</small>
        <h1>
          {ready
            ? activeChild.name + "’s progress"
            : "See the thinking behind a choice."}
        </h1>
        <p>
          See what your child tried, what they noticed and what they still
          wonder about.
        </p>
      </div>
      {ready && (
        <>
          <ChildSelect />
          <div className="insTabs">
            {Object.entries({
              overview: "Overview",
              skills: "Detailed thinking profile",
              replay: "Mission replays",
              journal: "Journal",
              home: "At home",
              school: "School connection",
              plans: "Family plan",
            }).map(([k, v]) => (
              <Link
                key={k}
                aria-current={tab === k ? "page" : undefined}
                to={"/family#" + k}
              >
                {v}
              </Link>
            ))}
          </div>
        </>
      )}
      {ready && tab === "school" && (
        <Connections
          key={activeChild.id}
          kid={activeChild.id}
          name={activeChild.name}
        />
      )}
      {!ready && (
        <Link
          className="primary"
          to={session ? "/home" : "/signin?role=parent"}
        >
          {session ? "Finish family setup" : "Parent sign in"}
        </Link>
      )}
      {ready && msg && <p role="status">{msg}</p>}
      {ready && ["skills", "replay"].includes(tab) && (
        <Insights
          available={loadedFor === id && !msg}
          key={id + "-" + tab}
          paid={paid}
          list={list}
          view={tab}
        />
      )}
      {ready && loadedFor === id && !msg && tab === "overview" && (
        <section className="panel">
          <h2>Class {activeChild.class_level} · Completed work</h2>
          {senior && (
            <>
              <h3>{seniorWork.length} of 3 Level 2 challenges</h3>
              <progress max={3} value={seniorWork.length} />
              <p>
                {seniorWork.map((t) => activities[t][0]).join(" · ") ||
                  "No completed Level 2 challenge yet."}
              </p>
            </>
          )}
          <p>
            {[...finishedTasks].filter(syllabus).length} distinct Thinking
            Sheets completed
          </p>
          <Link to="/family#journal">Read the responses →</Link>
        </section>
      )}
      {!senior && ready && loadedFor === id && !msg && tab === "overview" && (
        <Moments key={id} list={list} paid={paid} />
      )}
      {(!ready ||
        (!senior && !msg && loadedFor === id && tab === "overview")) && (
        <Growth list={list} paid={paid} ready={!!ready} />
      )}
      {ready && tab === "overview" && <League adult />}
      <div className={ready ? "singlePane" : "columns"}>
        {(!ready || tab === "journal") && (
          <div className="panel">
            {ready ? (
              <>
                <h2 id="journal">Response journal</h2>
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
                      ? "No saved work here yet. Work appears here after sync."
                      : "")}
                </p>
                {items.map((w) => (
                  <details key={w.id}>
                    <summary>
                      {w.finished === false ? "Draft · " : ""}
                      {activities[w.task]?.[0] ??
                        (w.task.startsWith("math-")
                          ? "Maths · Class " +
                            w.task.split("-")[2] +
                            " · Sheet " +
                            w.task.at(-1)
                          : undefined) ??
                        "Day " +
                          w.task.slice(1, -2) +
                          " · Mission " +
                          w.task.at(-1)}{" "}
                      · {new Date(w.created_at).toLocaleDateString("en-IN")}
                    </summary>
                    <small>
                      {new Date(w.created_at).toLocaleDateString("en-IN")}
                    </small>
                    <h3>
                      {activities[w.task]?.[0] ??
                        (w.task.startsWith("math-")
                          ? "Maths · Class " +
                            w.task.split("-")[2] +
                            " · Sheet " +
                            w.task.at(-1)
                          : undefined) ??
                        "Day " +
                          w.task.slice(1, -2) +
                          " · Mission " +
                          w.task.at(-1)}
                    </h3>
                    <p style={{ whiteSpace: "pre-line" }}>{w.detail}</p>
                    {activities[w.task] && <b>Think about</b>}
                    <p>{activities[w.task]?.[3]}</p>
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
                  </details>
                ))}
                <Link to="/family#skills">Detailed thinking profile →</Link>
              </>
            ) : (
              <>
                <small>DAY 1 · EXAMPLE</small>
                <h2>“I thought the flat paper would work.”</h2>
                <p>
                  After seeing the paper bend under two coins, the child chose
                  folded paper. Their own question was “What if I make just one
                  fold?”
                </p>
                <Link
                  className="primary"
                  to={
                    Number(activeChild?.class_level) >= 8
                      ? "/challenge"
                      : "/home?day=1&step=1"
                  }
                >
                  Try the bridge <ArrowRight />
                </Link>
              </>
            )}
          </div>
        )}
        {(!ready || tab === "plans") && (
          <div id="plans" className="panel amber">
            <small>
              <ShieldCheck /> FAMILY ACCESS
            </small>
            <h2>
              {paid ? "Your family pass is active" : "Think together at home."}
            </h2>
            <p>
              {senior
                ? "Classes 8–10 currently include 3 free Level 2 challenges plus board-mapped Maths Thinking Sheets. A full 30-day track for Classes 8–10 is coming soon. A family pass adds detailed reports."
                : "For Classes 5–7, Day 1 is free. Sign in for two free missions per day on Days 2–30. A pass opens all five each day and detailed family reports."}
            </p>
            {!paid && (
              <>
                <div className="tools">
                  {["monthly", "annual"].map((v, j) => (
                    <button
                      key={v}
                      disabled={busy}
                      aria-pressed={plan === v}
                      onClick={() => choose(v)}
                    >
                      {j ? "₹999 / 365 days" : "₹149 / month"}
                    </button>
                  ))}
                </div>
                <h3>
                  ₹{total} · {seats} {seats === 1 ? "child" : "children"}
                </h3>
                <p>
                  Up to 3 children. Each additional child gets 20% off. All
                  linked profiles count at payment. Profiles added later share
                  the remaining time and count at renewal. No automatic renewal.
                  Pay via UPI or card on Razorpay · GST invoice on request.
                </p>
              </>
            )}
            {!ready ? (
              <Link to={session ? "/home" : "/signin"} className="primary">
                Set up family access
              </Link>
            ) : paid ? (
              <Link className="primary" to="/home">
                Open missions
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
            {paid && !senior && <FamilyCards />}
            <p>
              <a href="/privacy">Privacy</a> ·{" "}
              <Link to="/terms">Terms and refunds</Link> ·{" "}
              <a href="mailto:hello@cubitx.in?subject=Delete%20my%20CubitX%20data">
                Delete account/data
              </a>
            </p>
          </div>
        )}
      </div>
      {(!ready || tab === "home") && <Dinner />}
    </>
  );
}
