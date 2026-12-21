import { BagDemo } from "./Photo";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Compass, Play, Sparkles } from "lucide-react";
import { Tile } from "./Art";
import "./welcome.css";

export function Welcome() {
  return (
    <>
      <section className="front">
        <div className="pitch">
          <small>
            <Sparkles size={17} /> CRITICAL THINKING　 /　 CLASSES 5–10
          </small>
          <h1>
            AI can give your child an instant answer.{" "}
            <span>But who will teach them to think?</span>
          </h1>
          <p>
            Build CBSE Competency-Based &amp; Olympiad-style thinking through
            10-minute everyday decisions. Your child plans, tests and explains
            what changed their mind — not rote tuition.
          </p>
          <div className="actions">
            <Link to="/labs" className="primary">
              <Play size={17} fill="currentColor" /> Start Day 1–10 · EN / मराठी / हिन्दी
            </Link>
            <Link to="/family">
              <BookOpen size={19} /> Parent dashboard
            </Link>
          </div>
          <p className="cxTrustStrip">
            No ads · No AI chatbot · No auto-renewal · DPDP-aligned · Under ₹3/day
          </p>
          <div className="free">
            <Link to="/home?tier=1&day=1&step=1">Classic 30-day calendar</Link> ·{" "}
            <Link to="/home?level=2">Level 2 (Classes 8–10) →</Link>
          </div>
        </div>
        <BagDemo />
      </section>
      <section className="cxProofRow" aria-label="Built for Indian classrooms and homes">
        <div>
          <strong>100</strong>
          <span>Level 1 one-screen missions (Days 1–10, EN / मराठी / हिन्दी)</span>
        </div>
        <div>
          <strong>25</strong>
          <span>CBSE &amp; MH Board Maths sheets with visual models</span>
        </div>
        <div>
          <strong>2–4</strong>
          <span>Teams racing live on one smartboard — zero Submit button</span>
        </div>
      </section>
      <section className="paths">
        <h2>What are you curious about?</h2>
        <div className="columns">
          <div className="panel mint">
            <small>
              <Compass size={18} /> MISSIONS　 /　 CLASSES 5–7
            </small>
            <h3>Can paper hold four coins?</h3>
            <p>
              Start Day 1 in English, Marathi or Hindi. Over 30 days, move from
              spotting clues to checking a bold claim (Days 2–30 currently in
              English).
            </p>
            <Link to="/home?tier=1">
              See all 30 days <ArrowRight />
            </Link>
            <div>
              Extra practice · <Link to="/discover/puddle">The wet mat</Link> ·{" "}
              <Link to="/discover/buddy">A quiet friend</Link> ·{" "}
              <Link to="/discover/bill">Check the bill</Link>
            </div>
          </div>
          <div className="panel blue-sheet">
            <Tile kind="earth" />
            <small>
              <BookOpen size={18} /> THINKING SHEETS　 /　 CLASSES 5–10
            </small>
            <h3>Where does daylight go?</h3>
            <p>
              Board-mapped Maths Thinking Sheets for Classes 5–10 (CBSE &amp;
              Maharashtra State Board) with visual models, plus Class 5 EVS
              interactive labs.
            </p>
            <Link to="/discover/earth">
              Try Catch the Daylight <ArrowRight />
            </Link>
            <div>
              <Link to="/discover/orbit">Planet Parade</Link> ·{" "}
              <Link to="/paper">Printable activity</Link>
            </div>
          </div>
        </div>
      </section>
      <section className="conversation">
        <div>
          <small>FOR PARENTS</small>
          <h2>A little time together at dinner.</h2>
          <p>
            Ask one question, give your child time and listen for their reason.
            Share a different idea of your own. Let them question you too.
          </p>
          <Link to="/dinner">
            Pick a dinner question <ArrowRight />
          </Link>
        </div>
        <div className="panel">
          <small>TONIGHT’S QUESTION</small>
          <h3>“If our home could tell one funny story, what would it say?”</h3>
          <details>
            <summary>Try one more question</summary>
            <p>“Who would tell it differently?”</p>
          </details>
        </div>
      </section>
      <section className="practice">
        <h2>What children practise</h2>
        <p>
          Critical thinking starts with a good question. Personal growth shows
          up in everyday choices, like listening to a friend or admitting a
          first guess missed a clue.
        </p>
        <details>
          <summary>Ask questions and spot missing information</summary>
          <p>
            A wet mat is a clue. What would you check before deciding who
            spilled something?
          </p>
        </details>
        <details>
          <summary>Give reasons, use evidence and spot weak claims</summary>
          <p>
            Check what went into a picnic bag before trusting an AI-generated
            total. Point to the prices that support your answer.
          </p>
        </details>
        <details>
          <summary>Consider trade-offs, revise an idea and reflect</summary>
          <p>
            Try a different way to share. Explain what changed your mind, or why
            your first plan still makes sense.
          </p>
        </details>
        <details>
          <summary>
            Practise empathy, confidence and independent judgment
          </summary>
          <p>
            Ask Noor how she wants to join in. Respect her answer. We describe
            what a child tried without assigning a personality type.
          </p>
        </details>
        <p>
          <Link to="/family">Explore the family journal →</Link>
        </p>
      </section>
      <section className="panel teacher-strip">
        <div>
          <small>FOR SCHOOLS</small>
          <h2>One screen. A whole class of ideas.</h2>
          <p>
            Give two to four teams their own live pads on one screen. No Submit
            button — different numbers at equal difficulty, levelling up fast as
            teams solve!
          </p>
        </div>
        <Link to="/class-play" className="primary">
          Try a class game
        </Link>
        <Link to="/schools" className="primary">
          Open teacher resources <ArrowRight size={18} />
        </Link>
      </section>
      <section className="answers">
        <h2>Questions from families</h2>
        <details>
          <summary>Can my child earn badges or join weekly challenges?</summary>
          <p>
            Children collect badges for actions like checking a claim or fixing
            a mistake. The weekly challenge is a four-round pilot for Classes
            5–7 with Complete. Parents opt in. Each open round has three
            questions and one entry per child.
          </p>
        </details>
        <details>
          <summary>What is CubitX?</summary>
          <p>
            CubitX helps children practise thinking for themselves through
            everyday missions, family conversations and syllabus-based Thinking
            Sheets.
          </p>
        </details>
        <details>
          <summary>Which chapters can we try?</summary>
          <p>
            Thinking Sheets cover 25 board-mapped Mathematics chapters across
            Classes 5–10 (CBSE and Maharashtra State Board) with visual models,
            plus interactive Class 5 Maharashtra EVS labs for Our Earth and Our
            Solar System and Motions of the Earth.
          </p>
        </details>
        <details>
          <summary>Can my child try a mission without an account?</summary>
          <p>
            Yes. All five Day 1 missions, picnic extras, three challenges for
            Classes 8–10 and both visual Thinking Sheets are free. Guest
            attempts stay on the screen and disappear when you leave. A parent
            account is required to save work to a family journal.
          </p>
        </details>
        <details>
          <summary>What does a family pass cost?</summary>
          <p>
            Sign in for two free missions on each of Days 2–30. A pass opens all
            five per day. The first child is ₹149 a month or ₹999 for 365 days.
            The second and third each get 20% off. No auto-renewal.
          </p>
          <Link to="/family">See family plans →</Link>
        </details>
        <details>
          <summary>What do schools see?</summary>
          <p>
            Approved staff can see participation counts for assigned classes of
            at least ten students. Only shared activities count toward that
            summary. With separate family permission, staff also see student
            IDs, active days, completion counts and weekly competition results.
            The class report excludes individual answers.
          </p>
        </details>
      </section>
    </>
  );
}
