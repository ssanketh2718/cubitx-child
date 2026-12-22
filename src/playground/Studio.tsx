import { Maths } from "./Maths";
import { LabPlayer } from "./labs/LabPlayer";
import { showEVS } from "./schoolwork";
import { Club } from "./Club";
import { ClassPlay } from "./ClassPlay";
import { Sync, useRetry } from "./Sync";
import { Navigate } from "react-router-dom";
import { SheetPack } from "./SheetPack";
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
import { Family, School, usePaid } from "./Account";
import { Tile, Valley } from "./Art";
import "@fontsource-variable/nunito/index.css";
import "./studio.css";
import { Dinner } from "./Dinner";
import { Programme } from "./Programme";
import { isFirst, order } from "./DayOne";
import "./day.css";
import { Welcome } from "./Welcome";
import "./refine.css";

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
  const [guestGrade, setGuestGrade] = useState(5);
  const [guestBoard, setGuestBoard] = useState<
    "CBSE" | "Maharashtra State Board"
  >("Maharashtra State Board");
  const senior = signed
    ? Number(activeChild?.class_level) >= 8
    : pathname === "/challenge";
  const viewGrade = signed ? Number(activeChild?.class_level) : guestGrade;
  const viewBoard = signed ? activeChild?.board : guestBoard;
  return sheets ? (
    <>
      <div className="intro">
        <small>
          {signed
            ? "CLASS " + activeChild?.class_level
            : "PREVIEW · CLASS " + guestGrade + " · " + guestBoard}
        </small>
        <h1>Thinking Sheets</h1>
        <p>
          {signed
            ? "Practise one idea, then try it in a different situation."
            : "Preview syllabus-aligned sheets by class and board. Sign in to save progress."}
        </p>
        {!signed && (
          <>
          <div className="tools" aria-label="Preview class and board">
            <select
              aria-label="Preview class"
              value={guestGrade}
              onChange={(e) => setGuestGrade(Number(e.target.value))}
            >
              {[5, 6, 7, 8, 9, 10].map((g) => (
                <option key={g} value={g}>
                  Class {g}
                </option>
              ))}
            </select>
            <select
              aria-label="Preview board"
              value={guestBoard}
              onChange={(e) =>
                setGuestBoard(
                  e.target.value as "CBSE" | "Maharashtra State Board",
                )
              }
            >
              <option value="Maharashtra State Board">
                Maharashtra State Board
              </option>
              <option value="CBSE">CBSE</option>
            </select>
          </div>
          <p className="cxLangNote">
            ICSE &amp; other state boards coming soon — email{" "}
            <a href="mailto:hello@cubitx.in?subject=Request%20ICSE%20or%20State%20Board%20sheets">
              hello@cubitx.in
            </a>{" "}
            to request your board.
          </p>
        </>
        )}
      </div>
      <Maths grade={viewGrade} board={viewBoard} />
      {showEVS(viewGrade, viewBoard) && (
        <>
          <h2>Class 5 · Maharashtra EVS</h2>
          <div className="columns">
            <Card id="orbit" />
            <Card id="earth" />
          </div>
          <SheetPack />
          <div className="tools">
            <Link to="/paper">
              <Printer /> Print day & night activity
            </Link>
          </div>
        </>
      )}
    </>
  ) : (
    <>
      {senior ? (
        <>
          <h1>Plan a few moves ahead.</h1>
          <p>
            Level 2 · Classes 8–10. Try a longer challenge. You can undo a move
            or start again.
          </p>
          <div className="columns">
            <Card id="crossing" />
            <Card id="lights" />
            <Card id="balance" />
          </div>
        </>
      ) : (
        <Programme key={new URLSearchParams(search).get("day")} />
      )}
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
              ? "PICNIC · CLASSES 5–7 / "
              : "CLASSES 8–10 / "}
          {topic}
        </small>
        <h1>{name}</h1>
        {first && (
          <nav className="daynav" aria-label="Picnic missions">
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
              </div>
            )}
            <div className="tools">
              {!classroom && <Sync key={round} task={id} detail={detail} />}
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
  useRetry();
  const { session, signOut, hasConsent } = useAuth(),
    { activeChild } = useChild();
  const { pathname: rawPath, search, hash } = useLocation();
  const pathname = rawPath.toLowerCase().replace(/\/+$/, "") || "/";
  useEffect(() => {
    const staff = hash === "#staff" && document.getElementById("staff");
    if (staff) staff.scrollIntoView({ block: "center" });
    else window.scrollTo(0, 0);
  }, [pathname, search, hash]);
  const { task } = useParams();
  const paid = usePaid();
  const signed = !!session && !!activeChild && hasConsent;
  const id =
    task && Object.hasOwn(activities, task) ? (task as Slug) : undefined;
  const kid =
    !!id || ["/home", "/labs", "/challenge", "/paper", "/sheets"].includes(pathname);
  const school = ["/teacher", "/schools", "/class-play"].includes(pathname);
  const params = new URLSearchParams(search);
  const senior = signed
    ? Number(activeChild?.class_level) >= 8
    : pathname === "/challenge" ||
      params.get("level") === "2" ||
      !!(id && !isFirst(id) && !syllabus(id));
  const home = senior && !signed ? "/home?level=2" : "/home";
  const dashboard =
    pathname === "/home" &&
    !params.has("day") &&
    !params.has("step") &&
    !params.has("tier");
  const missions = senior ? "/challenge" : "/labs";
  if(pathname==="/labs" && senior && signed) return <Navigate replace to="/home"/>;
  if (session && !signed && kid)
    return <Navigate replace to={hasConsent ? "/switch" : "/consent"} />;
  if (signed && pathname === "/") return <Navigate replace to="/home" />;
  if (
    signed &&
    ![5, 6, 7, 8, 9, 10].includes(Number(activeChild.class_level)) &&
    kid
  )
    return (
      <section className="studio">
        <p>Check this child’s class before playing.</p>
        <Link to="/switch">Change profile</Link>
      </section>
    );
  if (
    signed &&
    (pathname === "/paper" || (id && syllabus(id))) &&
    !showEVS(Number(activeChild.class_level), activeChild.board)
  )
    return <Navigate replace to="/sheets" />;
  if (task && !id) return <Navigate replace to="/home" />;
  if (
    session &&
    !signed &&
    (pathname === "/challenge" || (id && !syllabus(id)))
  )
    return <Navigate replace to="/home" />;
  if (
    signed &&
    ((senior &&
      ((pathname === "/home" && !dashboard) || (!!id && isFirst(id)))) ||
      (!senior &&
        (pathname === "/challenge" || (!!id && !syllabus(id) && !isFirst(id)))))
  )
    return <Navigate replace to="/home" />;
  return (
    <div
      className={
        pathname === "/family" || school
          ? "studio grown"
          : kid
            ? "studio kidSpace"
            : "studio"
      }
    >
      <header>
        <Link className="brand" to={kid ? home : "/"}>
          <img src="/cubitx-logo.jpg" alt="CubitX" width="1126" height="392" />
        </Link>
        <nav>
          {(
            [
              [Compass, "Missions", kid ? missions : "/home"],
              [BookOpen, "Thinking Sheets", "/sheets"],
              [Heart, "Parents", "/family"],
              [GraduationCap, "Schools", "/schools"],
            ] as const
          )
            .slice(0, kid ? 2 : 4)
            .map(([Icon, label, to]) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  isActive && !dashboard ? "current" : ""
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
                  {!kid && <Link to="/profile">Profile</Link>}
                  <Link to="/family">Parent dashboard</Link>
                  {kid && <Link to={home}>My badges</Link>}
                  <Link to="/switch">Switch child</Link>
                </>
              )}
              <button onClick={() => void signOut()}>Sign out</button>
            </div>
          </details>
        ) : (
          <Link className="primary" to={school ? "/schools#staff" : "/signin"}>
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
            <Dinner />
            <p>
              <Link to="/family">For parents →</Link>
            </p>
          </section>
        ) : dashboard ? (
          <Club
            key={String(senior)}
            paid={paid}
            child={signed ? activeChild?.id : undefined}
            name={activeChild?.name}
            senior={senior}
          />
        ) : pathname === "/class-play" ? (
          <ClassPlay />
        ) : pathname === "/labs" ? (
          <LabPlayer key={activeChild?.id??"guest"} profile={signed?activeChild.id:"guest"} />
        ) : school ? (
          <School />
        ) : pathname === "/family" ? (
          <Family />
        ) : pathname === "/terms" ? (
          <div className="panel">
            <h1>Family plan & support</h1>
            <p>
              The first child costs ₹149 for one calendar month or ₹999 for 365
              days. Each additional child gets 20% off. A parent can have up to
              3 children. The price is based on profiles at payment. Children
              added during a pass share its remaining time and count at renewal.
              There is no automatic renewal. Free play remains available without
              payment.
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
          <Player
            key={id}
            id={id}
            classroom={search === "?class=1" && syllabus(id) && !signed}
          />
        ) : (
          <Library sheets={pathname === "/sheets"} signed={signed} />
        )}
      </main>
      {!kid && (
        <footer>
          <Link className="brand" to="/">
            <img
              src="/cubitx-logo.jpg"
              alt="CubitX"
              width="1126"
              height="392"
            />
          </Link>
          <Link to="/dinner">Ask at dinner</Link>
          <a href="/privacy">Privacy</a>
          <Link to="/terms">Terms & refunds</Link>
          <a href="mailto:hello@cubitx.in">Contact</a>
        </footer>
      )}
    </div>
  );
}
