import { useState } from "react";
import { Award, Share2 } from "lucide-react";
import "./moments.css";
type Work = {
  task: string;
  detail: string;
  finished?: boolean;
  created_at: string;
};
function read(row: Work) {
  const fields = new Map(
    row.detail.split("\n").map((line) => {
      const i = line.indexOf(" → ");
      return [line.slice(0, i), line.slice(i + 3)] as const;
    }),
  );
  const first = fields.get("First"),
    after = fields.get("After"),
    proof = fields.get("Basis");

  if (
    fields.get("Activity") !== "case" ||
    !first ||
    !proof ||
    !after ||
    after !== fields.get("Evidence supports") ||
    !fields.has("Checks")
  )
    return null;
  const checked =
    fields.get("Checks") === "1" &&
    fields.get("First check") === after + " → " + proof;
  if (!checked && !(Number(fields.get("Checks")) > 1)) return null;
  const wins: string[] = [];
  return {
    wins,
    first,
    after,
    proof,
    checked,
    title: fields.get("Case"),
    check: fields.get("First check"),
    date: new Date(row.created_at).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      timeZone: "Asia/Kolkata",
    }),
  };
}
const meanings: Record<string, string> = {
  "Reason Builder": "Matched an answer and its reason on the first check.",
  "Sharp Eye": "Spotted when the facts were too few to decide.",
  "Wise Planner": "Checked a plan against the limits in the story.",
  "Smart Checker": "Checked a claim against the facts.",
  "Mind Changer": "Switched from one answer to another after seeing the facts.",
  "Fair Tester": "Matched a test with the reason it was fair or unfair.",
  "Try Again Star": "Found a match after another try.",
};
export function Moments({ list, paid }: { list: Work[]; paid: boolean }) {
  const [status, say] = useState("");
  const records = list
    .filter(
      (r) =>
        r.finished &&
        r.detail.startsWith("Edition → Trail 1\n") &&
        Date.parse(r.created_at) > Date.now() - 7 * 86400000,
    )
    .sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at));
  if (records.length) {
    const get = (r: Work, k: string) =>
      r.detail
        .split("\n")
        .find((l) => l.startsWith(k + " → "))
        ?.slice(k.length + 3);
    const latest = records[0];
    const thread = get(latest, "Thread");
    const related = records.filter((r) => get(r, "Thread") === thread);
    return (
      <section className="cxMoment">
        <small>Activity records · Last 7 days</small>
        <h3>{get(latest, "Case")}</h3>
        <p>
          {thread} · {new Set(related.map((r) => r.task)).size} different
          missions
        </p>
        <p>
          {get(latest, "Record")} · {get(latest, "Round 1")?.split(" • ")[0]}
        </p>
        {paid ? (
          related.slice(0, 5).map((r, i) => (
            <details key={i} open={i === 0}>
              <summary>
                {get(r, "Case")} ·{" "}
                {new Date(r.created_at).toLocaleDateString("en-IN", {
                  timeZone: "Asia/Kolkata",
                })}
              </summary>
              {[1, 2, 3].map(
                (n) =>
                  get(r, "Round " + n) && <p key={n}>{get(r, "Round " + n)}</p>,
              )}
              {(get(r, "Reason") || get(r, "Question")) && (
                <q>{get(r, "Reason") || get(r, "Question")}</q>
              )}
            </details>
          ))
        ) : (
          <p>Family reports include round-by-round choices and notes.</p>
        )}
        <small>
          These records describe play. They cannot tell us why a child chose an
          answer.
        </small>
      </section>
    );
  }
  const recent = list
    .filter(
      (w) =>
        w.finished === true &&
        /^d\d+m[1-5]$/.test(w.task) &&
        Date.parse(w.created_at) > Date.now() - 7 * 86400000,
    )
    .map(read)
    .filter((x) => x !== null);
  const moment = recent[0];
  const badges = [...new Set(recent.flatMap((m) => m.wins))];
  if (!moment)
    return (
      <section className="cxMoment">
        <small>Thinking moments · Last 7 days</small>
        <h3>What changed after the facts?</h3>
        <p>
          Finish an investigation with a reason to see the first choice, the
          final answer and the reason they picked.
        </p>
      </section>
    );
  const message =
    "This week on CubitX we celebrated “" +
    badges[0] +
    "”. " +
    meanings[badges[0]] +
    " Try a family question together — What would change your mind?";
  async function share() {
    try {
      if (navigator.share) {
        await navigator.share({ text: message });
        return;
      }
      await navigator.clipboard.writeText(message);
      say("Copied. Paste it in WhatsApp or another app.");
    } catch (e) {
      if ((e as Error).name !== "AbortError")
        say("Select the message above to copy it.");
    }
  }
  return (
    <section className="cxMoment">
      <small>Thinking moments · Last 7 days</small>
      <h3>
        {moment.title} · {moment.date}
      </h3>
      <div className="cxChain">
        {[
          ["First idea", moment.first],
          ["After the facts", moment.after],
          ["Reason they chose", moment.proof],
        ].map(([label, value]) => (
          <div key={label}>
            <small>{label}</small>
            <strong>{value}</strong>
          </div>
        ))}
      </div>
      <p>
        {moment.checked
          ? "The answer and reason matched on the first check."
          : "They tried again before finding the match. Their first check was “" +
            moment.check +
            "”."}
      </p>
      <p>
        <b>Ask together</b> ·{" "}
        {moment.after === "I need more clues"
          ? "What would help you decide?"
          : moment.first === moment.after
            ? "Which fact helped you stay with your idea?"
            : "Which fact changed your mind?"}
      </p>
      <div className="cxAwards">
        {badges.map((x) => (
          <details key={x}>
            <summary>
              <Award size={17} /> {x}
            </summary>
            {meanings[x]}
            <br />
            Earned in {recent.find((m) => m.wins.includes(x))?.title}
          </details>
        ))}
      </div>
      {badges.length > 0 && (
        <details className="cxShare">
          <summary>Share a badge with family</summary>
          <p>{message}</p>
          <button onClick={share}>
            <Share2 size={16} />{" "}
            {typeof navigator.share === "function"
              ? "Choose an app"
              : "Copy message"}
          </button>
          <p role="status">{status}</p>
        </details>
      )}
    </section>
  );
}
