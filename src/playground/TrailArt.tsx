import { tile } from "./Photo";
import type { Card } from "./trailLogic";

export function Garden({ settings }: { settings: number }) {
  const bright = settings & 2;
  return (
    <svg
      className="trPlant"
      viewBox="0 0 180 108"
      aria-label="Pot with water, sun and soil settings"
      role="img"
    >
      <rect
        x="1"
        y="1"
        width="178"
        height="106"
        rx="19"
        fill={bright ? "#fff0b9" : "#d1eaff"}
      />
      <circle cx="142" cy="26" r={bright ? 18 : 12} fill="#ffbd36" />
      {!bright && (
        <path
          fill="white"
          d="M110 39a11 11 0 0 1 10-17 15 15 0 0 1 28 2 9 9 0 1 1 4 17Z"
        />
      )}
      <ellipse fill="#1d4653" opacity=".13" cx="94" cy="99" rx="41" ry="5" />
      <path d="M59 59H121L112 96Q90 103 68 96Z" fill="#da693c" />
      <path d="M64 64h46l-5 30q-17 5-33 0Z" fill="#f48e54" />
      <rect x="55" y="53" width="70" height="13" rx="6" fill="#ffad68" />
      <ellipse
        cx="90"
        cy="55"
        rx="31"
        ry="6"
        fill={settings & 4 ? "#804529" : "#c69258"}
      />
      <path
        d="M90 56Q92 30 77 26M90 43Q91 32 103 27"
        stroke="#226551"
        strokeWidth="4"
        fill="none"
      />
      <path d="M88 35Q60 42 55 15Q85 9 88 35" fill="#26976b" />
      <path d="M91 35Q91 12 122 12Q118 41 91 35" fill="#58b749" />
      {[0, ...(settings & 1 ? [1] : [])].map((x) => (
        <path
          key={x}
          transform={"translate(" + 16 * x + ",0)"}
          d="M17 59Q4 76 17 78Q30 76 17 59"
          fill="#288cd8"
        />
      ))}
    </svg>
  );
}
const scene: Record<string, number> = {
  "🌱": 17,
  "🌾": 17,
  "🚗": 8,
  "🎒": 2,
  "🏏": 6,
  "🌀": 11,
  "🎨": 13,
  "⛵": 14,
  "🛶": 14,
  "🧦": 14,
  "📚": 19,
  "🎵": 8,
  "🎤": 8,
  "☕": 16,
  "🏃": 11,
  "🥭": 18,
  "🛩️": 0,
};
export function TrailArt({ card }: { card: Card }) {
  const icon = String(card[2]),
    n = scene[icon];
  return n === undefined ? (
    <div className="trArt">{icon}</div>
  ) : (
    <div
      className="trPicture"
      aria-hidden
      style={tile(
        n,
        ["🌾", "🌱", "🧦", "📚", "🎵", "🎤", "☕", "🏃", "🥭"].includes(icon)
          ? "cases"
          : "scenes",
      )}
    />
  );
}
export function Kite({ bits }: { bits: number }) {
  return (
    <svg width="68" height="64" viewBox="0 0 88 90" aria-hidden>
      <path
        fill="#ed695d"
        stroke="#18365b"
        strokeWidth="2"
        d="M44 3L83 30 44 74 5 30Z"
      />
      <path fill="#ffcf55" d="M44 4V72L7 30Z" />
      <path
        fill="none"
        stroke="#18365b"
        strokeWidth="2"
        d="M44 4V73M6 30Q44 20 82 30M44 73L34 88"
      />
      {!!(bits & 1) && (
        <path stroke="#18365b" strokeWidth="2" d="M44 73L54 88" />
      )}
      <circle cx="28" cy="35" r="4" fill="#15395b" />
      {!!(bits & 2) && <circle cx="36" cy="46" r="4" fill="#15395b" />}
      <text x="51" y="40" fontSize="16" fill="white">
        ★
      </text>
      {!!(bits & 4) && (
        <text x="43" y="54" fontSize="16" fill="white">
          ★
        </text>
      )}
    </svg>
  );
}
