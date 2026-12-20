import { useState, useEffect } from "react";
import { Link, NavLink, useParams, useLocation } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Compass,
  GraduationCap,
  Heart,
  UserRound,
  Check,
  Printer,
} from "lucide-react";
import { useAuth } from "../core/auth/AuthContext";
import { useChild } from "../core/auth/ChildContext";
import { Game, Reset, activities, syllabus, type Slug } from "./Games";
import { Family, School, Save } from "./Account";
import { Tile, Valley } from "./Art";
import "@fontsource-variable/nunito/index.css";
import "./studio.css";
import { Dinner } from "./Dinner";
import { DayList, isFirst, order } from "./DayOne";
import "./day.css";
import { Welcome } from "./Welcome";

function Card({ id }: { id: Slug }) {
  const [name, desc, topic] = activities[id];
  return (
    <Link className={"tile " + id} to={"/discover/" + id}>
      <div>{id === "lights" ? <Valley fox /> : <Tile kind={id} />}</div>
      <article>
        <small>{topic}</small>
        <h3>
          {name} <ArrowUpRight />
        </h3>
        <p>{desc}</p>
      </article>
    </Link>
  );
}
function Library({ sheets, signed }: { sheets: boolean; signed: boolean }) {
  const { activeChild } = useChild();
  const { search, pathname } = useLocation();
  const senior =
    pathname === "/challenge" ||
    (activeChild &&
      activeChild.class_level >= 8 &&
      new URLSearchParams(search).get("tier") !== "1");
  return sheets ? (
    <>
      <div className="intro">
        <small>MAHARASHTRA STATE BOARD　 /　 CLASS 5　 /　 EVS PART ONE</small>
        <h1>Thinking Sheets</h1>
        <p>
          Pick a textbook chapter. Build a model, make a prediction and check
          it.
        </p>
      </div>
      <div className="columns">
        <Card id="orbit" />
        <Card id="earth" />
      </div>
      <div className="tools">
        <Link to="/paper">
          <Printer />
          Print day & night activity
        </Link>
        {signed && <Link to="/chapters">Chapter question bank →</Link>}
      </div>
    </>
  ) : (
    <>
      <div className="tools">
        <Link aria-current={!senior ? "page" : undefined} to="/home?tier=1">
          Classes 5–7 · Tier 1
        </Link>
        <Link aria-current={senior ? "page" : undefined} to="/challenge">
          Classes 8–10 · Tier 2
        </Link>
      </div>
      {senior ? (
        <>
          <h1>Plan a few moves ahead.</h1>
          <p>
            Tier 2 · Classes 8–10. Try a longer challenge. You can undo a move
            or start again.
          </p>
          <div className="columns">
            <Card id="crossing" />
            <Card id="lights" />
            <Card id="balance" />
          </div>
        </>
      ) : (
        <DayList />
      )}
      {signed && (
        <div className="panel mint">
          <h2>Explore the earlier case library</h2>
          <p>
            Your previous guided cases and responses are still available here.
          </p>
          <Link to="/baseline">Open guided cases →</Link>
        </div>
      )}
      <div className="columns">
        <Link to="/family" className="panel amber">
          <Heart />
          <h3>
            For parents <ArrowUpRight />
          </h3>
          See a worked example and a question to ask at dinner.
        </Link>
        <Link className="panel mint" to="/schools">
          <GraduationCap />
          <h3>
            For schools <ArrowUpRight />
          </h3>
          Project a class activity and review participation.
        </Link>
      </div>
    </>
  );
}
function Player({ id, classroom }: { id: Slug; classroom: boolean }) {
  const [round, change] = useState(0),
    [detail, set] = useState("");
  const [name, , topic, question] = activities[id];
  const first = isFirst(id);
  const index = first ? order.indexOf(id) : -1;
  const next = order[index + 1];
  const trail = first ? "/home?tier=1" : "/challenge";

  return (
    <div className="player">
      <Link to={classroom ? "/schools" : syllabus(id) ? "/sheets" : trail}>
        ←{" "}
        {classroom ? "Schools" : syllabus(id) ? "Thinking Sheets" : "Missions"}
      </Link>
      <div className="panel">
        <small>
          {syllabus(id)
            ? "CLASS 5 EVS　 /　 CHAPTER "
            : first
              ? "DAY 1 · CLASSES 5–7 / "
              : "CLASSES 8–10 / "}
          {topic}
        </small>
        <h1>{name}</h1>
        {first && (
          <nav className="daynav" aria-label="Day one missions">
            {order.map((step, i) => (
              <Link
                key={step}
                to={"/discover/" + step}
                aria-current={step === id ? "step" : undefined}
                aria-label={activities[step][0]}
              >
                {i + 1}
              </Link>
            ))}
          </nav>
        )}
        <fieldset disabled={first && !!detail}>
          <Game key={round} task={id} finish={set} />
        </fieldset>
        {detail && (
          <section className="mint panel" role="status">
            <h3>
              <Check /> Discovery made
            </h3>
            <p>{detail}</p>
            <b>{question}</b>
            {first && (
              <div className="tools">
                {next && (
                  <Link className="primary" to={"/discover/" + next}>
                    Next · {activities[next][0]} <ArrowRight />
                  </Link>
                )}
                <Link to={"/dinner?question=" + index}>Ask at dinner</Link>
              </div>
            )}
            <div className="tools">
              {!classroom && <Save key={detail} work={{ task: id, detail }} />}
              <Reset
                click={() => {
                  set("");
                  change(round + 1);
                }}
              />
            </div>
          </section>
        )}
        {!detail && <Reset click={() => change(round + 1)} />}
      </div>
    </div>
  );
}
function Paper() {
  return (
    <div className="panel paper">
      <small>CLASS 5　 /　 EVS 1　 /　 CHAPTER 2</small>
      <h1>Catch the daylight</h1>
      <p>
        Put two coins on A and B. Trace the path of each town halfway around
        Earth, anticlockwise. Keep the Sun still.
      </p>
      <svg viewBox="0 0 500 260" width="100%">
        <circle cx="56" cy="130" r="34" stroke="#41475e" fill="#ffdb75" />
        <text x="42" y="136">
          Sun
        </text>
        <circle cx="296" cy="130" r="120" stroke="#41475e" fill="#ffeeac" />
        <path d="M296 10a120 120 0 0 1 0 240Z" fill="#27375d" />
        <text x="212" y="87">
          Day
        </text>
        <text x="330" y="87" fill="white">
          Night
        </text>
        {[199, 393].map((x, i) => (
          <g key={x}>
            <circle cx={x} cy="130" r="20" fill="white" stroke="#27375d" />
            <text x={x - 6} y="136">
              {i ? "B" : "A"}
            </text>
          </g>
        ))}
      </svg>
      <p>Draw the sky above A at each stop.</p>
      <div className="columns">
        {["Start", "Half turn", "Full turn"].map((x) => (
          <div key={x}>{x}</div>
        ))}
      </div>
      <button onClick={() => window.print()}>
        <Printer />
        Print sheet
      </button>
    </div>
  );
}
export default function Studio() {
  const { session, signOut, hasConsent } = useAuth(),
    { activeChild } = useChild();
  const { pathname, search } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  const { task } = useParams();
  const signed = !!session && !!activeChild && hasConsent;
  const id =
    task && Object.hasOwn(activities, task) ? (task as Slug) : undefined;
  const school = ["/teacher", "/schools"].includes(pathname);
  return (
    <div className="studio">
      <header>
        <Link className="brand" to="/">
          <img src="/cubitx-logo.jpg" alt="CubitX" width="1126" height="392" />
        </Link>
        <nav>
          {(
            [
              [Compass, "Missions", "/home"],
              [BookOpen, "Thinking Sheets", "/sheets"],
              [Heart, "Parents", "/family"],
              [GraduationCap, "Schools", "/schools"],
            ] as const
          ).map(([Icon, label, to]) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                isActive || (to === "/home" && pathname === "/challenge")
                  ? "current"
                  : ""
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>
        {session ? (
          <details className="account">
            <summary>
              <UserRound />
              {activeChild?.name || "Account"}
            </summary>
            <div>
              {!school && (
                <>
                  <Link to="/profile">Profile</Link>
                  <Link to="/switch">Switch child</Link>
                </>
              )}
              <button onClick={() => void signOut()}>Sign out</button>
            </div>
          </details>
        ) : (
          <Link className="primary" to={school ? "/schools" : "/signin"}>
            <UserRound size={18} />
            {school ? "School access" : "Sign in"}
          </Link>
        )}
      </header>
      <main key={pathname + (activeChild?.id ?? "") + (session?.user.id ?? "")}>
        {pathname === "/" ? (
          <Welcome />
        ) : pathname === "/dinner" ? (
          <section className="practice">
            <h1>One question over dinner.</h1>
            <p>
              Pick one, put the phone away and take turns. Let your child ask
              you something too.
            </p>
            <Dinner
              initial={Math.max(
                0,
                order.indexOf(
                  order[Number(new URLSearchParams(search).get("question"))],
                ),
              )}
            />
            <p>
              <Link to="/family">For parents →</Link>
            </p>
          </section>
        ) : school ? (
          <School />
        ) : pathname === "/family" ? (
          <Family />
        ) : pathname === "/terms" ? (
          <div className="panel">
            <h1>Family plan & support</h1>
            <p>
              Adults can buy 365 days of access to guided cases and expanded
              family reports for ₹999. There is no automatic renewal. Free play
              remains available without payment.
            </p>
            <p>
              For cancellation, refund review, payment issues or data requests,
              email <a href="mailto:hello@cubitx.in">hello@cubitx.in</a> with
              the account email and, for billing, your receipt reference. Never
              send a password, OTP or card details.
            </p>
          </div>
        ) : pathname === "/paper" ? (
          <Paper />
        ) : id ? (
          <Player id={id} classroom={search === "?class=1"} />
        ) : (
          <Library sheets={pathname === "/sheets"} signed={signed} />
        )}
      </main>
      <footer>
        <Link className="brand" to="/">
          <img src="/cubitx-logo.jpg" alt="CubitX" width="1126" height="392" />
        </Link>
        <Link to="/dinner">Ask at dinner</Link>
        <a href="/privacy">Privacy</a>
        <Link to="/terms">Terms & refunds</Link>
        <a href="mailto:hello@cubitx.in">Contact</a>
      </footer>
    </div>
  );
}
