import { useState, useEffect } from "react";
import { MessageCircle, ArrowRight, ChevronLeft, Share2 } from "lucide-react";
import { track, whatsappUrl } from "./telemetry";
export const prompts = [
  [
    "If our home could tell one funny story, what would it say?",
    "Who would tell it differently?",
    "You can go first.",
  ],
  [
    "Which smell brings back a happy memory?",
    "Who was there?",
    "Share a memory from when you were small.",
  ],
  [
    "If we could invent a family holiday, what would we celebrate?",
    "What would we call it?",
    "Silly ideas count.",
  ],
  [
    "What is something you wish adults remembered about being a child?",
    "When did you last feel that way?",
    "Just listen.",
  ],
  [
    "If our family had a secret handshake, how would it start?",
    "What sound goes with it?",
    "Try it together.",
  ],
  [
    "What tiny thing made you smile today?",
    "Who else might enjoy it?",
    "A little moment is enough.",
  ],
  [
    "Which family tradition would you keep forever?",
    "What new one could we start?",
    "Everyone can choose a different one.",
  ],
];
export function Dinner() {
  const [i, show] = useState(0);
  useEffect(
    () => show(Math.floor((Date.now() + 19800000) / 86400000) % prompts.length),
    [],
  );
  const [question, follow, nudge] = prompts[i];
  const shareText = `Tonight’s CubitX dinner question: “${question}”\n\nFollow-up: “${follow}”\n\nMore free daily questions: https://www.cubitx.in/dinner`;
  return (
    <section className="panel dinner">
      <small>
        <MessageCircle size={18} /> AT THE DINNER TABLE　 /　 {i + 1} OF{" "}
        {prompts.length}
      </small>
      <h2>“{question}”</h2>
      <p>{nudge}</p>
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
        <a
          className="cxWaBtn"
          href={whatsappUrl(shareText)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("whatsapp_share", { surface: "dinner" })}
        >
          <Share2 size={15} /> Share on WhatsApp
        </a>
      </div>
    </section>
  );
}
