import { Reason } from "./Reason";
import { useState } from "react";
import { Sync } from "./Sync";
export function Spin({ next }: { next: React.ReactNode }) {
  const [surfaces, choose] = useState([0, 1]),
    [trial, run] = useState<number[]>([]),
    [answer, pick] = useState(""),
    [original, save] = useState(""),
    [round, set] = useState(0);
  const [proof, prove] = useState("");
  const fair = trial.length === 2 && surfaces.every((v) => v === 1);
  const choices = ["Green", "Gold", "Same time"];
  const log = trial.length
    ? [
        "Case → The long spin",
        "Test → " + surfaces.map((x) => (x ? "Wood" : "Rug")).join(" / "),
        "Time → " + trial.join(" s / ") + " s",
        proof && "Checked → " + proof,
        original && "First check → " + original,
        answer && "After → " + answer,
        answer && "Evidence supports → Green",
      ]
        .filter(Boolean)
        .join("\n")
    : "";
  return (
    <div className="spinGame">
      <h2>Which top spins longer on wood?</h2>
      <p>Pick a surface under each top. Then spin both.</p>
      <div className="arenas">
        {["Green", "Gold"].map((name, i) => (
          <div key={name} className={"arena " + (surfaces[i] ? "wood" : "rug")}>
            <strong>{name}</strong>
            <svg
              viewBox="0 0 200 150"
              role="img"
              aria-label={name + " spinning top"}
            >
              <ellipse
                cx="100"
                cy="133"
                rx="54"
                ry="8"
                fill="#28234c"
                opacity=".14"
              />
              <g
                key={round}
                className={trial.length ? "whirl" : ""}
                style={{ animationDuration: i ? ".32s" : ".24s" }}
              >
                <path
                  d="M48 74Q60 112 100 134Q139 110 152 74"
                  fill={i ? "#c46b0d" : "#066957"}
                />
                <path
                  d="M55 88Q100 110 145 88L138 99Q100 118 62 99"
                  fill="white"
                  opacity=".8"
                />
                <ellipse
                  cx="100"
                  cy="72"
                  rx="53"
                  ry="25"
                  fill={i ? "#ffb424" : "#17bc92"}
                />
                <ellipse
                  cx="100"
                  cy="69"
                  rx="40"
                  ry="16"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="4"
                />
                <rect
                  x="92"
                  y="26"
                  width="16"
                  height="46"
                  rx="7"
                  fill="#423669"
                />
                <ellipse cx="100" cy="28" rx="8" ry="5" fill="#8980cf" />
              </g>
            </svg>
            <div>{trial.length ? trial[i] + " seconds" : "Ready"}</div>
            <div className="tools">
              {["Rug", "Wood"].map((v, j) => (
                <button
                  key={v}
                  aria-label={name + " on " + v}
                  aria-pressed={surfaces[i] === j}
                  onClick={() => {
                    choose(surfaces.map((x, k) => (i === k ? j : x)));
                    run([]);
                    pick("");
                    prove("");
                  }}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <button
        className="primary"
        onClick={() => {
          run([surfaces[0] ? 11 : 9, surfaces[1] ? 7 : 5]);
          set(round + 1);
          pick("");
          prove("");
        }}
      >
        Spin both →
      </button>
      <div aria-live="polite">
        {trial.length > 0 && !fair && (
          <p>
            {surfaces[0] !== surfaces[1]
              ? "The tops spun on different surfaces. We need the same surface to compare them."
              : "Both spun on a rug. Can you test them on wood?"}
          </p>
        )}
        {fair && (
          <>
            <p>Both spun on wood. Which lasted longer?</p>
            <div className="tools">
              {choices.map((v) => (
                <button
                  key={v}
                  aria-pressed={v === answer}
                  onClick={() => {
                    if (!original) save(v);
                    pick(v);
                    prove("");
                  }}
                >
                  {v}
                </button>
              ))}
            </div>
            {answer && (
              <p>
                {answer === "Green" ? "You found it! " : "Compare the times. "}
                Green spun for 11 seconds and Gold for 7. What else should we
                keep the same?
              </p>
            )}
          </>
        )}
      </div>
      {answer === "Green" && !proof && (
        <Reason
          test={[
            "Gold spins 2 seconds longer on another try. Green stays at 11. By how many seconds does Green lead now?",
            2,
            "Add 2 to Gold’s time. Then compare.",
          ]}
          pass={prove}
        />
      )}
      {proof && next}
      <small>Model times · Both tops get the same starting push.</small>
      <Sync key={round} task="d3m2" detail={log} complete={!!proof} />
    </div>
  );
}
