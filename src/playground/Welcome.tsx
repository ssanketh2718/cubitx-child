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
            AI can answer.
            <br />
            <span>What do you think?</span>
          </h1>
          <p>
            Give children a moment to form their own ideas. CubitX helps them
            ask questions, check clues and explain a choice, even when an
            instant answer is a tap away.
          </p>
          <div className="actions">
            <Link to="/discover/puddle" className="primary">
              <Play size={17} fill="currentColor" /> Start Day 1 · Classes 5–7
            </Link>
            <Link to="/sheets">
              <BookOpen size={19} /> Thinking Sheets
            </Link>
          </div>
          <div className="free">
            <Link to="/challenge">Classes 8–10 · Tier 2 missions →</Link>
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
            <h3>Who got the picnic mat wet?</h3>
            <p>
              Investigate a leak, share a mango and make a giant shadow. Then
              help a friend join in and check an AI helper’s bill.
            </p>
            <Link to="/home?tier=1">
              See all five Day 1 missions <ArrowRight />
            </Link>
            <div>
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
          <h2>Keep the conversation going over dinner.</h2>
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
          <h3>“Is an equal share always fair?”</h3>
          <details>
            <summary>Try one more question</summary>
            <p>
              “If your friend missed lunch, would you share your mango
              differently? Why?”
            </p>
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
            Project a lesson, collect predictions on paper and let pupils
            compare their explanations in pairs.
          </p>
        </div>
        <Link to="/schools" className="primary">
          Open teacher resources <ArrowRight size={18} />
        </Link>
      </section>
      <section className="answers">
        <h2>Questions from families</h2>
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
            Yes. All eight featured missions and both visual Thinking Sheets are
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
