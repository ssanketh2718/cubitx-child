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
  const [lights, set] = useState(17);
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
            onClick={() => set(lights ^ (((7 << i) >> 1) & 31))}
          >
            <Lantern lit={!!(lights & (1 << i))} />
          </button>
        ))}
      </div>
      <div className="fox-says">
        <div aria-live="polite">
          <b>{won ? "You lit the valley!" : "Can you light all five?"}</b>
          <span>
            {won
              ? "How did you choose your switch?"
              : lights === 17
                ? "Tap one. Its neighbours switch too."
                : lights.toString(2).split("1").length -
                  1 +
                  " of 5 glowing. Try another switch."}
          </span>
        </div>
        <button aria-label="Reset lanterns" onClick={() => set(17)}>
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
            <Sparkles size={17} /> THINKING GAMES FOR KIDS
          </small>
          <h1>
            Big thinking.
            <br />
            <span>Little adventures.</span>
          </h1>
          <p>
            Can you rescue a hen, balance a mystery box or light up a valley?
            Try an idea, see what changes and find your own way through.
          </p>
          <div className="actions">
            <Link to="/home" className="primary">
              <Play size={17} fill="currentColor" /> Explore missions
            </Link>
            <Link to="/sheets">
              <BookOpen size={19} /> Thinking Sheets
            </Link>
          </div>
          <div className="free">
            5 free activities · No sign-in or card needed
          </div>
        </div>
        <FirstPuzzle />
      </section>
      <section className="paths">
        <h2>What are you curious about?</h2>
        <div className="columns">
          <div className="panel mint">
            <Tile kind="crossing" />
            <small>
              <Compass size={18} /> MISSIONS
            </small>
            <h3>Can everyone cross safely?</h3>
            <p>
              Plan each trip across a river, spot a pattern in the lanterns or
              work out the weight of a box. No textbook needed.
            </p>
            <Link to="/discover/crossing">
              Try River Rescue <ArrowRight />
            </Link>
            <div>
              <Link to="/discover/lights">Lantern Valley</Link> ·{" "}
              <Link to="/discover/balance">The Hidden Weight</Link>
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
          <h2>Ask about the move that changed everything.</h2>
          <p>
            In River Rescue, your child may bring the hen back across the river.
            Ask why. That one move can tell you more about their plan than the
            final answer.
          </p>
          <Link to="/family">
            Explore the family journal <ArrowRight />
          </Link>
        </div>
        <div className="panel">
          <small>TRY THIS CONVERSATION</small>
          <h3>“Why take the hen back?”</h3>
          <details>
            <summary>See one possible explanation</summary>
            <p>
              “If I leave the dog with the hen, it’ll chase her. I can take her
              back, bring the grain over and come back for her last.”
            </p>
            <b>What would you do if the boat could carry two?</b>
          </details>
        </div>
      </section>
      <section className="panel teacher-strip">
        <div>
          <small>FOR SCHOOLS</small>
          <h2>One screen. A whole class of ideas.</h2>
          <p>
            Project a lesson, collect predictions on paper and let pupils
            compare their explanations in pairs.
          </p>
        </div>
        <Link to="/schools" className="primary">
          Open teacher resources <ArrowRight size={18} />
        </Link>
      </section>
      <section className="answers">
        <h2>Before you play</h2>
        <details>
          <summary>What is CubitX?</summary>
          <p>
            CubitX is a collection of interactive logic games and
            curriculum-based activities for children. Missions practise planning
            and reasoning. Thinking Sheets focus on textbook chapters.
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
          <summary>Can my child play without an account?</summary>
          <p>
            Yes. All three featured missions and both visual Thinking Sheets are
            free. Guest attempts stay on the screen and disappear when you
            leave. A parent account is required to save work to a family
            journal.
          </p>
        </details>
        <details>
          <summary>What do schools see?</summary>
          <p>
            Approved staff can see participation counts for assigned classes of
            at least ten learners. Only activities shared with the school count.
            The class report excludes individual answers.
          </p>
        </details>
      </section>
    </>
  );
}
