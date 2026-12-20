import { useState } from "react";
const chapters = [
  [
    "Our Earth and Our Solar System",
    [
      "Draw the Moon, Earth and Sun. Which one makes the light we see on the Moon?",
      "The Sun makes the light. Draw arrows from the Sun to the Moon and from the Moon to your eye.",
    ],
    [
      "A dot moves around a planet. Is it a star just because it looks bright?",
      "Brightness alone cannot tell us. It could be a moon reflecting sunlight.",
    ],
    [
      "Draw the first four planets in order. Where would a spacecraft from Earth pass if it went straight towards the Sun when all four lined up on the same side?",
      "Earth, Venus, Mercury, then the Sun. Mars is farther out.",
    ],
  ],
  [
    "Motions of the Earth",
    [
      "Put a dot on a ball facing a lamp. Turn the ball halfway. Draw what the dot sees.",
      "The dot now faces away from the lamp. It is night there.",
    ],
    [
      "Draw two paths. Which motion takes about a day and which takes about a year?",
      "Earth spins on its axis in about a day and goes around the Sun in about a year.",
    ],
    [
      "If Earth took twice as long to spin, would its trip around the Sun have to take twice as long too?",
      "No. The time for one spin and the time for one orbit are different.",
    ],
  ],
  [
    "Across both chapters",
    [
      "Can it be daytime here while another place has night? Show it with one lamp and two dots.",
      "Place the dots on opposite sides. Sunlight reaches one half of Earth at a time.",
    ],
    [
      "The Moon is visible in the afternoon. Does that mean Earth has stopped turning? Draw a way to see the Sun and Moon in the same sky.",
      "A lit part of the Moon can face us during the day. The Moon does not switch on at night.",
    ],
    [
      "Invent a planet with a very short day and a very long year. Show both motions with arrows.",
      "Give your planet a fast spin and a long trip around its star.",
    ],
  ],
] as const;
export function SheetPack() {
  const [index, show] = useState(0);
  return (
    <section className="panel">
      <h2>Draw it. Explain it.</h2>
      <div className="tools">
        {chapters.map(([title], j) => (
          <button
            key={title}
            aria-pressed={index === j}
            onClick={() => show(j)}
          >
            {title}
          </button>
        ))}
      </div>
      {chapters[index].slice(1).map((pair, k) => (
        <article key={index + "-" + k}>
          <h3>
            {k + 1}. {pair[0]}
          </h3>
          <details>
            <summary>Check your idea</summary>
            {pair[1]}
          </details>
        </article>
      ))}
      <p>
        Now write one question your drawing cannot answer. What else would you
        need to see?
      </p>
    </section>
  );
}
