import { useState } from "react";
import "./photo.css";

export function tile(index: number, sheet = "scenes") {
  const count = sheet === "kit" ? 3 : sheet === "cases" ? 5 : 4;
  return {
    backgroundImage: "url(/field/" + sheet + ".webp?v=clay)",
    backgroundSize: count * 100 + "% " + count * 100 + "%",
    backgroundPosition:
      ((index % count) * 100) / (count - 1) +
      "% " +
      (Math.floor(index / count) * 100) / (count - 1) +
      "%",
  };
}
const photos: Record<string, number> = {
  runs: 6,
  coins: 10,
  scale: 10,
  route: 2,
  mirror: 7,
  lights: 15,
  spin: 11,
  water: 12,
  ramp: 8,
  mix: 13,
  listen: 9,
  invent: 9,
};
export function ScenePhoto({
  day,
  kind,
  index = 0,
}: {
  day: number;
  kind?: string;
  index?: number;
}) {
  if (kind === "case" && day === 29) {
    return (
      <div
        className="cxPhoto"
        aria-hidden="true"
        style={{ background: "#19364a" }}
      >
        <svg width="100%" height="100%" viewBox="0 0 200 100">
          <circle
            cx="100"
            cy="50"
            r="44"
            fill="#fffaf0"
            stroke="#ffc95c"
            strokeWidth="5"
          />
          {Array.from({ length: 12 }, (_, i) => (
            <path
              key={i}
              d="M100 12v6"
              transform={`rotate(${i * 30} 100 50)`}
              stroke="#23374a"
              strokeWidth="3"
            />
          ))}
          <path
            d="M100 24V50H80"
            stroke="#23374a"
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="100" cy="50" r="4" fill="#d44220" />
        </svg>
      </div>
    );
  }
  const investigate = kind === "case" && day >= 3 && day <= 28;
  const photo =
    day === 1
      ? index
      : investigate
        ? day === 28
          ? 11
          : day - 3
        : kind === "case"
          ? day === 2
            ? 5
            : day === 30
              ? 10
              : 6
          : (photos[kind || ""] ?? 4);
  return (
    <div className="cxPhoto" aria-hidden="true">
      <div style={tile(photo, investigate ? "cases" : "scenes")} />
    </div>
  );
}
export function MedalPhoto({ index }: { index: number }) {
  return (
    <div className="cxCoin" aria-hidden="true" style={tile(index, "badges")} />
  );
}
export const weights = [600, 700, 500, 400, 350];
export const massOf = (n: number) =>
  weights.reduce((sum, w, j) => sum + (n & (1 << j) ? w : 0), 0);
export const pack = (n: number, j: number) =>
  (n ^ (1 << j)) & ~(j === 1 ? 16 : j === 4 ? 2 : 0);
export const packed = (n: number) => !!(n & 1 && n & 4 && n & 18);
export function Kit({
  names,
  n,
  set,
}: {
  names: string[];
  n: number;
  set: (x: number) => void;
}) {
  return (
    <div className="cxKit">
      {names.map((name, i) => (
        <button
          type="button"
          key={i}
          aria-pressed={!!(n & (1 << i))}
          onClick={() => set(pack(n, i))}
        >
          <div style={tile(i, "kit")} />
          <span>
            {name} · {weights[i]} g
          </span>
        </button>
      ))}
    </div>
  );
}
export function BagDemo() {
  const [n, set] = useState(0),
    [second, change] = useState(false);
  const mass = massOf(n),
    limit = second ? 1500 : 2000;
  const ready = packed(n) && mass <= limit;
  return (
    <section className="cxDemo">
      <div className="cxDemoHead">
        <div style={tile(5, "kit")} />
        <div>
          <small>TRY IT · NO SIGN-UP</small>
          <h2>{second ? "A lighter bag" : "Pack for the trip"}</h2>
          <p>
            Pack a book, lunch and one bottle.{" "}
            {second ? "Now stay within 1,500 g." : "Stay within 2,000 g."}
          </p>
        </div>
      </div>
      <Kit
        names={["Book", "Big bottle", "Lunch", "Toy", "Small bottle"]}
        n={n}
        set={set}
      />
      <div className="cxMeter" aria-live="polite">
        <strong>
          {mass} / {limit} g
        </strong>
        <progress value={mass} max={limit} />
        <p>
          {mass > limit
            ? "Over by " +
              (mass - limit) +
              " g. What could you swap or leave behind?"
            : !packed(n)
              ? "Tap an item to pack it. Tap again to take it out."
              : second
                ? "Everything fits. Could the big bottle work too?"
                : "Everything fits. Can you still pack all three with a smaller limit?"}
        </p>
      </div>
      {ready && !second ? (
        <button className="primary" onClick={() => change(true)}>
          Change the limit →
        </button>
      ) : (
        <button
          onClick={() => {
            set(0);
            change(false);
          }}
        >
          Start again
        </button>
      )}
    </section>
  );
}
