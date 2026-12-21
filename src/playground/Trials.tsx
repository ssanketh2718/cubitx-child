import { useState } from "react";
import { ScenePhoto } from "./Photo";

const experiments: Record<number, [string, string, string, string, string]> = {
  4: [
    "Try both ways. Start at 8:50.",
    "Walk through the park",
    "Walk along the road",
    "Gate opens at 9. Arrive at 9:06.",
    "No wait. Arrive at 8:59.",
  ],
  10: [
    "Start with a wet window each time.",
    "Wipe inside",
    "Wipe outside",
    "Drops still there",
    "Drops gone",
  ],
  11: [
    "Tap both drums. Watch the beats.",
    "Red drum",
    "Blue drum",
    "4 beats",
    "6 beats",
  ],
  13: [
    "Fill both jars with the same cup.",
    "Pour into wide jar",
    "Pour into tall jar",
    "8 cups",
    "6 cups",
  ],
  14: [
    "Compare the walkers for one minute each.",
    "Walk with Asha",
    "Walk with Ali",
    "60 m in one minute",
    "40 m in one minute",
  ],
  21: [
    "Try each basket for three friends.",
    "Take 3 bananas",
    "Take 2 apples",
    "₹27 · 3 friends get fruit",
    "₹28 · 1 friend has none",
  ],
  22: [
    "Roll each cart towards the 70 cm door.",
    "Try wide cart",
    "Try slim cart",
    "80 cm · blocked",
    "60 cm · fits 10 books",
  ],
  24: [
    "Try two waits at the gate. Blue takes 10 minutes.",
    "Wait 1 minute",
    "Wait 4 minutes",
    "Red takes 9 min",
    "Red takes 12 min",
  ],
  30: [
    "How many ₹40 payments make ₹80?",
    "Add ₹40",
    "Add another ₹40",
    "₹40",
    "₹80",
  ],
};
export const hasTrial = (day: number) => !!experiments[day];
export function Trial({
  day,
  update,
}: {
  day: number;
  update: (record: string, complete: boolean) => void;
}) {
  const [counts, set] = useState([0, 0]);
  const [last, select] = useState(-1);
  const [sound, enable] = useState(false);
  const [turn, advance] = useState(0);
  const [prompt, a, b, x, y] = experiments[day];
  const targets = day === 13 ? [8, 6] : [1, 1];
  const values: Record<number, number[]> = {
    4: [16, 9],
    11: [4, 6],
    13: counts,
    14: [60, 40],
    21: [3, 2],
    22: [80, 60],
    24: [9, 12],
    30: [40, 80],
  };
  const nums = values[day] || [1, 1];
  const max = day === 13 ? 8 : Math.max(...nums);
  function run(i: number) {
    const next = counts.map((n, j) =>
      i === j ? Math.min(targets[j], n + 1) : n,
    );
    set(next);
    select(i);
    advance(turn + 1);
    update(
      next
        .map((n, j) => (n >= targets[j] ? [x, y][j] : n ? n + " cups" : "—"))
        .join(" / "),
      next.every((n, j) => n === targets[j]),
    );
    if (day === 11 && sound && typeof AudioContext !== "undefined") {
      const audio = new AudioContext(),
        osc = audio.createOscillator(),
        gain = audio.createGain();
      const start = audio.currentTime,
        duration = nums[i] * 0.32;
      osc.frequency.setValueAtTime(215, start);
      osc.frequency.exponentialRampToValueAtTime(95, start + 0.15);
      gain.gain.setValueAtTime(0.12, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
      osc.connect(gain).connect(audio.destination);
      osc.onended = () => void audio.close();
      osc.start();
      osc.stop(start + duration);
    }
  }
  return (
    <section className="cxTrial">
      <b>{prompt}</b>
      {day === 11 && (
        <button aria-pressed={sound} onClick={() => enable(!sound)}>
          Sound {sound ? "on" : "off"}
        </button>
      )}
      <div className="cxCompare">
        {[a, b].map((label, i) => (
          <button
            key={label}
            onClick={() => run(i)}
            disabled={
              (day === 13 && counts[i] === targets[i]) ||
              (day === 30 && ((i === 1 && !counts[0]) || !!counts[i]))
            }
          >
            {day === 10 ? (
              <div className="cxPane">
                <ScenePhoto day={10} kind="case" />
                {i === 1 && counts[1] > 0 && <div className="cxDry" />}
              </div>
            ) : day === 13 ? (
              <div
                className="cxJar"
                style={{
                  width: i ? "50px" : "78px",
                  height: i ? "106px" : "76px",
                }}
              >
                <div style={{ height: (100 * counts[i]) / targets[i] + "%" }} />
              </div>
            ) : day === 21 ? (
              <div className="cxFruit">
                {[0, 1, 2].map((j) => (
                  <div
                    key={j}
                    data-placed={counts[i] > 0 && j < nums[i]}
                    style={{
                      backgroundColor:
                        counts[i] && j < nums[i]
                          ? i
                            ? "#e85837"
                            : "#f4b321"
                          : "white",
                    }}
                  />
                ))}
              </div>
            ) : (
              <div className="cxLine">
                <div
                  key={last === i ? turn : 0}
                  style={{
                    width: (counts[i] ? (100 * nums[i]) / max : 0) + "%",
                    background: i ? "#1564ae" : "#c6462e",
                    animationDuration:
                      day === 11 ? nums[i] * 0.32 + "s" : ".7s",
                  }}
                />
              </div>
            )}
            {label}
            <strong aria-live="polite">
              {counts[i] >= targets[i]
                ? [x, y][i]
                : counts[i]
                  ? counts[i] + " cups"
                  : "—"}
            </strong>
          </button>
        ))}
      </div>
    </section>
  );
}
