// Node 24 can load these pure TypeScript helpers without a DOM.
import { test } from "node:test";
import assert from "node:assert/strict";
import { badgesFor } from "../src/playground/badges.ts";
import { secondMove } from "../src/playground/secondMove.ts";

test("All 30 conversation branches and 14 design tests have a second move", () => {
  const solutions = new Set();
  for (let day = 2; day <= 30; day++) {
    for (const branch of day % 2 === 0 ? [0, 1] : [0]) {
      const row = secondMove(day, branch);
      assert.equal(row.length, 3);
      assert(row.every((s) => s.trim().length));
      assert.notEqual(row[1], row[2]);
      solutions.add(row[1]);
    }
  }
  assert.equal(solutions.size, 44);
});
test("A retry, a decision to wait and a change of answer are distinct", () => {
  const wait = "I need more clues";
  assert.deepEqual(badgesFor(28, "Yes", wait, false), ["Try Again Star"]);
  assert.deepEqual(badgesFor(28, "Yes", wait, true), [
    "Reason Builder",
    "Sharp Eye",
    "Smart Checker",
  ]);
  assert.deepEqual(badgesFor(18, "Test A", "Test B", true), [
    "Reason Builder",
    "Mind Changer",
    "Fair Tester",
  ]);
  assert.deepEqual(badgesFor(22, wait, "Slim", true), [
    "Reason Builder",
    "Wise Planner",
  ]);
});

import { nextDay } from "../src/playground/badges.ts";
test("The home page follows unfinished slots for the selected plan", () => {
  const seen = new Set(["d1m1","d1m2","d1m3","d1m4","d1m5","d2m1","d2m2"]);
  assert.equal(nextDay(seen, true), 2);
  assert.equal(nextDay(seen, false), 3);
  seen.delete("d1m5");
  assert.equal(nextDay(seen, false), 1);
});
