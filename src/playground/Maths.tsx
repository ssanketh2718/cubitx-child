import { useState } from "react";
import { Reason } from "./Reason";
import { sheetsFor, type Sheet } from "./schoolwork";
import { SheetVisual } from "./SheetVisual";
import { Sync } from "./Sync";
import { track } from "./telemetry";

function Work({ row, task, grade, index }: { row: Sheet; task: string; grade: number; index: number }) {
  const [steps, set] = useState<string[]>([]),
    [note, write] = useState("");
  const ask = steps.length === 0 ? row[2] : row[3];
  return (
    <article className="cxWork">
      <h2>{row[0]}</h2>
      <p>{row[1]}</p>
      <SheetVisual grade={grade} index={index} step={steps.length} />
      {grade === 5 && index === 1 && (
        <div className="digital" aria-live="polite">
          {steps.length === 0 ? (
            <p>8 + 8 + ? + ? = 24 m. Both missing sides are equal.</p>
          ) : (
            <>
              <p>A · 8 + 8 + 4 + 4 = 24 m. B · 24 ÷ 4 = 6 m on each side.</p>
              <p>Compare the space inside. A has 8 × 4 squares. B has 6 × 6.</p>
              {steps.length === 2 && (
                <p>36 − 32 = 4 m² more. The first 4 was a length. This 4 is an area.</p>
              )}
            </>
          )}
        </div>
      )}
      <div className="onPaper">
        {[row[2][0], row[3][0]].map((x) => (
          <p key={x}>{x}</p>
        ))}
      </div>
      <div className="digital">
        {steps.map((x) => (
          <p key={x}>✓ {x}</p>
        ))}
        {steps.length < 2 ? (
          <Reason
            key={steps.length}
            test={ask}
            pass={(value) => set([...steps, value])}
          />
        ) : (
          <h3>Both checks passed</h3>
        )}
      </div>
      <b>Show your thinking</b>
      <p>{row[4]}</p>
      <textarea
        aria-label="My explanation or question"
        maxLength={320}
        value={note}
        onChange={(e) => write(e.target.value)}
        placeholder="Explain or ask a question. You can also draw on paper."
      />
      <div className="digital">
        <Sync
          task={task}
          detail={
            steps.length || note.trim()
              ? [
                  "Case → " + row[0],
                  ...steps.map((x) => "Checked → " + x),
                  note.trim() && "Reason → " + note.replace(/[\r\n]+/g, " "),
                ]
                  .filter(Boolean)
                  .join("\n")
              : ""
          }
          complete={steps.length === 2}
        />
      </div>
    </article>
  );
}

export function Maths({
  grade,
  board,
}: {
  grade: number;
  board?: string | null;
}) {
  const list = sheetsFor(grade, board);
  if (!list.length)
    return (
      <p>
        Check the board and class in this child’s profile. We couldn’t match a
        book.
      </p>
    );
  return (
    <section className="panel cxMath">
      <small>
        {board} · CLASS {grade} · MATHEMATICS · {list.length} CHAPTER SHEETS
      </small>
      <h2>Try it on paper or here</h2>
      <p>
        {list.length} syllabus-aligned practice sheets. Draw a model, check your
        numbers, then explain one idea.
      </p>
      <button onClick={() => { track("sheet_print", { grade, board: board ?? "" }); window.print(); }}>
        Print all {list.length} sheets
      </button>
      {list.map((row, i) => (
        <Work
          key={board + "-" + grade + "-" + row[0]}
          row={row}
          grade={grade}
          index={i}
          task={
            "math-" +
            (board === "CBSE" ? "c" : "m") +
            "-" +
            grade +
            "-" +
            (i + 1)
          }
        />
      ))}
    </section>
  );
}
