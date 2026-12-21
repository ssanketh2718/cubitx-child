// Preview builds stay playable. A production build needs explicit review of this exact edition.
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { trail } from "../content/trail.mjs";
const shared = [
  "src/playground/Trail.tsx",
  "src/playground/trailLogic.ts",
  "src/playground/TrailArt.tsx",
  "src/playground/trail.css",
  "src/playground/Club.tsx",
  "src/playground/Moments.tsx",
  "api/programme.mjs",
  "content/start.mjs",
  "content/trail.mjs",
  "TRAIL-PILOT.md",
  "tests/trail.test.mjs",
  "tests/browser/trail.py",
  "tests/browser/grades.py",
]
  .map((f) => readFileSync(f, "utf8").replaceAll("\r\n", "\n"))
  .join("\n");
const approval = JSON.parse(readFileSync("tests/trail-reviews.json", "utf8"));
const checks = [
  "clearGoal",
  "simpleEnglish",
  "sequence",
  "meaningfulChoice",
  "worldFairness",
  "decoyFairness",
  "alternatives",
  "feedback",
  "evidence",
  "shortcuts",
  "accessibility",
  "progression",
  "transfer",
  "teacherReview",
  "childPilot",
];
const pending = [];
for (let day = 1; day <= 30; day++) {
  trail(day, true).forEach((row, i) => {
    const id = "d" + day + "m" + (i + 1);
    const hash = createHash("sha256")
      .update(shared + JSON.stringify([id, row]))
      .digest("hex");
    const review = approval[id];
    if (
      !review ||
      review.hash !== hash ||
      !checks.every((k) => review[k] === true) ||
      !review.reviewer?.trim() ||
      !review.reviewRef?.trim()
    ) {
      pending.push(id);
      if (process.argv.includes("--list")) console.log(id, row[1], hash);
    }
  });
}
console.log("Level 1 pilot • " + pending.length + " / 150 still need review");
if (
  pending.length &&
  (process.env.VERCEL_ENV === "production" ||
    process.argv.includes("--release"))
) {
  console.error("Hold release. Review this edition using TRAIL-PILOT.md.");
  process.exitCode = 1;
}
