import { useState } from "react";
import {
  Gift,
  Car,
  Flag,
  Gem,
  Undo2,
  RotateCcw,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import "./surprise.css";
export function Surprise({ day }: { day: number }) {
  const [open, reveal] = useState(false),
    [moves, set] = useState<number[]>([]);
  const stage = Math.floor((day - 1) / 5),
    mode = (day - 1 + stage) % 5;
  const add = (x: number) => set([...moves, x]);
  const cells = (n: number) => Array.from({ length: n }, (_, i) => i);
  let board,
    won = false,
    tip = "",
    hint = "";
  const title = [
    "Gem run",
    "Double trouble",
    "Tile artist",
    "The last mango",
    "Signal tower",
  ][mode];
  if (mode === 0) {
    const size = stage < 2 ? 4 : 5,
      end = size * size - 1,
      at = moves.at(-1) ?? 0;
    const gems = [
      size - 1,
      end - size + 1,
      ...(stage >= 2 ? [2 * size + 2] : []),
    ];
    const walls = [
      [5, 10],
      [6, 9],
      [6, 8, 16],
      [7, 18, 11],
      [6, 13, 17, 8],
      [8, 11, 18, 6],
    ][stage];
    const found = gems.filter((i) => moves.includes(i));
    won = at === end && found.length === gems.length;
    tip =
      at === end && !won
        ? "A gem is missing. Drive back for it."
        : "Pick up every gem. Then reach the flag.";
    hint = "You can drive over the same road twice.";
    board = (
      <>
        <div
          className="sxGrid"
          style={{ gridTemplateColumns: "repeat(" + size + ",1fr)" }}
        >
          {cells(end + 1).map((i) => (
            <span
              key={i}
              className={
                walls.includes(i) ? "wall" : moves.includes(i) ? "trail" : ""
              }
            >
              {at === i ? (
                <Car />
              ) : gems.includes(i) && !found.includes(i) ? (
                <Gem />
              ) : i === end ? (
                <Flag />
              ) : null}
            </span>
          ))}
        </div>
        <div>
          {[ChevronLeft, ChevronUp, ChevronDown, ChevronRight].map(
            (Icon, i) => {
              const to = at + [-1, -size, size, 1][i];
              return (
                <button
                  key={i}
                  aria-label={["Left", "Up", "Down", "Right"][i]}
                  onClick={() => add(to)}
                  disabled={
                    won ||
                    walls.includes(to) ||
                    to < 0 ||
                    to > end ||
                    Math.abs((to % size) - (at % size)) > 1
                  }
                >
                  <Icon />
                </button>
              );
            },
          )}
        </div>
      </>
    );
  } else if (mode === 1) {
    const goal = [7, 13, 15, 23, 29, 31][stage],
      budget = [3, 5, 4, 6, 6, 5][stage],
      value = moves.reduce((a, b) => (b === 0 ? a * 2 : a + b), 2);
    won = value === goal;
    tip = "Reach " + goal + " in " + budget + " moves or fewer.";
    hint = "Think backwards. What number could come just before " + goal + "?";
    board = (
      <>
        <strong>
          {value} → {goal}
        </strong>
        <p>{budget - moves.length} moves left</p>
        <div>
          {[1, 0, -1].map((x) => (
            <button
              key={x}
              disabled={won || moves.length >= budget || value + x < 0}
              onClick={() => add(x)}
            >
              {x ? (x > 0 ? "+1" : "−1") : "×2"}
            </button>
          ))}
        </div>
      </>
    );
  } else if (mode === 2) {
    const n = stage < 3 ? 3 : 4,
      colors = ["#ffe19c", "#5946bf", "#12ae9a"],
      places = cells(n * n);
    const pattern = places.map(
      (i) => ((i % n) + Math.floor(i / n) * (1 + (stage % 2)) + stage) % 3,
    );
    const target = pattern.map(
      (_, i) => pattern[(n - 1 - (i % n)) * n + Math.floor(i / n)],
    );
    const actual = places.map((i) => moves.filter((x) => x === i).length % 3);
    won = target.every((v, i) => v === actual[i]);
    tip =
      "Turn the left design a quarter turn clockwise. Tap the right tiles to change colour.";
    hint = "The top left tile moves to the top right.";
    board = (
      <div className="sxTiles">
        {[pattern, actual].map((arr, k) => (
          <div
            className="sxGrid"
            style={{ gridTemplateColumns: "repeat(" + n + ",1fr)" }}
            key={k}
          >
            {arr.map((v, i) =>
              k ? (
                <button
                  key={i}
                  style={{ background: colors[v] }}
                  disabled={won}
                  onClick={() => add(i)}
                  aria-label={
                    "Tile " + (i + 1) + " " + ["blank", "dot", "triangle"][v]
                  }
                >
                  {["", "●", "▲"][v]}
                </button>
              ) : (
                <span key={i} style={{ background: colors[v] }}>
                  {["", "●", "▲"][v]}
                </span>
              ),
            )}
          </div>
        ))}
      </div>
    );
  } else if (mode === 3) {
    const max = stage < 3 ? 2 : 3,
      start = [7, 11, 14, 13, 18, 23][stage];
    let left = start;
    const rounds = moves.map((take) => {
      left -= take;
      const bot = left <= max ? left : max + 1 - take;
      left -= bot;
      return bot;
    });
    won = left === 0 && rounds.at(-1) === 0;
    tip = left
      ? "Take 1 to " +
        max +
        " mangoes. Tara plays next. Take the last one to win."
      : won
        ? "You took the last mango."
        : "Tara took the last one. Try a new first move.";
    hint = "Try leaving a multiple of " + (max + 1) + " after your turn.";
    board = (
      <>
        <strong>{left} left</strong>
        <p
          style={{
            maxWidth: 270,
            margin: "auto",
            lineHeight: 1.5,
            wordBreak: "break-all",
          }}
        >
          {"🥭".repeat(left)}
        </p>
        <p>
          {!!moves.length && !won ? "Tara took " + rounds.at(-1) + "." : ""}
        </p>
        <div>
          {cells(max).map((i) => (
            <button key={i} disabled={i >= left} onClick={() => add(i + 1)}>
              Take {i + 1}
            </button>
          ))}
        </div>
      </>
    );
  } else {
    const size = 4 + stage,
      seq = cells(size),
      goal = seq.map((i) => ((i * 3 + stage + Math.floor(i / 2)) % 4) + 1);
    const current = seq.map(
      (i) => 1 + (moves.filter((x) => x === i).length % 4),
    );
    won = current.every((x, i) => x === goal[i]);
    tip = "Match the skyline. Tap a tower to raise it. Four goes back to one.";
    hint = "Read the heights from left to right.";
    board = (
      <>
        {[goal, current].map((a, k) => (
          <div key={k} className="sxTowers">
            {a.map((x, i) =>
              k ? (
                <button
                  key={i}
                  disabled={won}
                  style={{ height: 24 + x * 12 }}
                  onClick={() => add(i)}
                  aria-label={"Tower " + (i + 1) + " height " + x}
                >
                  {x}
                </button>
              ) : (
                <span key={i} style={{ height: 24 + x * 12 }} aria-label={"Target tower " + (i + 1)}>
                  ·
                </span>
              ),
            )}
          </div>
        ))}
      </>
    );
  }
  return (
    <section className="sxBox">
      <button aria-expanded={open} onClick={() => reveal(!open)}>
        <Gift /> {open ? title + " · Close" : "Open today’s surprise"}
      </button>
      {open && (
        <>
          <p aria-live="polite">
            {won ? "You did it! What helped you solve it?" : tip}
          </p>
          {board}
          <div>
            <button
              disabled={!moves.length}
              onClick={() => set(moves.slice(0, -1))}
            >
              <Undo2 size={16} /> Undo
            </button>
            <button onClick={() => set([])}>
              <RotateCcw size={16} /> Reset
            </button>
          </div>
          <details>
            <summary>Hint</summary>
            {hint}
          </details>
          <small>Just for fun · No score saved</small>
        </>
      )}
    </section>
  );
}
