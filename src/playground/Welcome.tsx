import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  Compass,
  Play,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { Lantern, Tile, Valley } from "./Art";
import "./welcome.css";

function FirstPuzzle() {
  const [lights, set] = useState(27);
  const won = lights === 31;
  return (
    <div className="first-game">
      <Valley fox bare />
      <div className="first-wire">
        {[0, 1, 2, 3, 4].map((i) => (
          <button
            key={i}
            aria-pressed={!!(lights & (1 << i))}
            aria-label={"Lantern " + (i + 1)}
            disabled={won}
            onClick={() => set(lights ^ (1 << i))}
          >
            <Lantern lit={!!(lights & (1 << i))} />
          </button>
        ))}
      </div>
      <div className="fox-says">
        <div aria-live="polite">
          <b>{won ? "You lit the valley!" : "Which lantern is dark?"}</b>
          <span>
            {won
              ? "What did you notice first?"
              : lights === 27
                ? "Tap the one that needs light."
                : lights.toString(2).split("1").length -
                  1 +
                  " of 5 glowing. Try another switch."}
          </span>
        </div>
        <button aria-label="Reset lanterns" onClick={() => set(27)}>
          <RotateCcw size={18} />
        </button>
      </div>
    </div>
  );
}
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
            Let your child guess first. Watch them test a paper bridge, check
            the clues and tell you what changed their mind.
          </p>
          <div className="actions">
            <Link to="/home?tier=1&day=1&step=1" className="primary">
              <Play size={17} fill="currentColor" /> Start Day 1 · Classes 5–7
            </Link>
            <Link to="/sheets">
              <BookOpen size={19} /> Thinking Sheets
            </Link>
          </div>
          <div className="free">
            <Link to="/home?level=2">Classes 8–10 · Longer missions →</Link>
          </div>
        </div>
        <FirstPuzzle />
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
              Start in English, Marathi or Hindi. Over 30 days, move from
              spotting clues to checking a bold claim.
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
              <BookOpen size={18} /> THINKING SHEETS
            </small>
            <h3>Where does daylight go?</h3>
            <p>
              Explore Maharashtra Class 5 EVS with interactive models. Turn
              Earth to check a prediction or put the planets in order.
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
            Play a 15-minute team challenge. Try quick sums, missing numbers and patterns. See which questions to revisit.
          </p>
        </div>
        <Link to="/class-play" className="primary">Try a class game</Link>
        <Link to="/schools" className="primary">
          Open teacher resources <ArrowRight size={18} />
        </Link>
      </section>
      <section className="answers">
        <h2>Questions from families</h2>
        <details><summary>Can my child earn badges or join weekly challenges?</summary>
        <p>Children collect badges for actions like checking a claim or fixing a mistake. The weekly challenge is a four-round pilot for Classes 5–7 with Complete. Parents opt in. Each open round has three questions and one entry per child.</p></details>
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
            The visual Thinking Sheets cover chapters 1 and 2 of Maharashtra
            State Board Class 5 Environmental Studies Part One, Our Earth and
            Our Solar System and Motions of the Earth.
          </p>
        </details>
        <details>
          <summary>Can my child try a mission without an account?</summary>
          <p>
            Yes. All five Day 1 missions, picnic extras, three challenges for Classes 8–10
            and both visual Thinking Sheets are free. Guest attempts stay on the
            screen and disappear when you leave. A parent account is required to
            save work to a family journal.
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
            at least ten learners. Only shared activities count toward that summary. With separate family permission, staff also see student IDs, active days, completion counts and weekly competition results.
            The class report excludes individual answers.
          </p>
        </details>
      </section>
    </>
  );
}
