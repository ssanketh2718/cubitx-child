import { useState } from "react";
import { MessageCircle, ArrowRight, ChevronLeft } from "lucide-react";
import { dayOne, order } from "./DayOne";
export const prompts = [
  [
    dayOne.puddle[3],
    "How could we tell without lifting the glass?",
    "Welcome two possible explanations before testing one.",
  ],
  [
    dayOne.mango[3],
    "What would you ask each person before sharing?",
    "Let your child decide what fairness means in this situation.",
  ],
  [
    dayOne.shade[3],
    "What could we move to make it small again?",
    "Let your child direct a pretend experiment with their hands.",
  ],
  [
    dayOne.buddy[3],
    "What if they say they want quiet time?",
    "Practise asking once and respecting the answer.",
  ],
  [
    dayOne.bill[3],
    "Could you show me how you would check our grocery bill?",
    "Let them check one item. An AI answer can also be right.",
  ],
  [
    "If every clock in our home stopped, how would we know it was morning?",
    "Would your clue still work on a rainy day?",
    "Share an idea yourself and invite your child to challenge it.",
  ],
  [
    "What made you change your mind today?",
    "Was there something you still felt unsure about?",
    "Go first. Tell a small true story about something you reconsidered.",
  ],
];
export function Dinner({ initial = 0 }: { initial?: number }) {
  const [i, show] = useState(initial);
  const [question, follow, nudge] = prompts[i];
  return (
    <section className="panel dinner">
      <small>
        <MessageCircle size={18} /> AT THE DINNER TABLE　 /　 {i + 1} OF{" "}
        {prompts.length}
      </small>
      <h2>“{question}”</h2>
      <p>Give them time to think. {nudge}</p>
      <details key={i}>
        <summary>One follow-up if they’re curious</summary>
        <p>“{follow}”</p>
      </details>
      <div className="tools">
        <button
          aria-label="Previous question"
          onClick={() => show((i + prompts.length - 1) % prompts.length)}
        >
          <ChevronLeft />
        </button>
        <button onClick={() => show((i + 1) % prompts.length)}>
          Another question <ArrowRight />
        </button>
      </div>
      {order[i] && <small>FROM DAY 1 · {dayOne[order[i]][0]}</small>}
    </section>
  );
}
