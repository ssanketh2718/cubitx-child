import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { daily } from "../content/mix.mjs";
import handler from "../api/programme.mjs";
const family = {
  case: "evidence",
  runs: "number",
  scale: "number",
  coins: "number",
  lights: "space",
  mirror: "space",
  route: "space",
  spin: "test",
  water: "test",
  mix: "test",
  ramp: "test",
  invent: "expression",
  listen: "expression",
};
test("Each day has five different activities and free access rotates", () => {
  const free = new Set(),
    kinds = new Set();
  for (let day = 2; day <= 30; day++) {
    const rows = daily(day, true);
    assert.equal(rows.length, 5);
    assert.deepEqual(daily(day, false), rows.slice(0, 2));
    assert.deepEqual(rows.map((r) => family[r[9]]).sort(), [
      "evidence",
      "expression",
      "number",
      "space",
      "test",
    ]);
    for (const r of rows.slice(0, 2)) free.add(family[r[9]]);
    for (const row of rows) {
      assert(row.every((s) => typeof s === "string"));
      const kind = row[9];
      kinds.add(kind);
      if (kind === "case") {
        assert(row[10] && row[11] && row[12]);
        assert.match(row[6], /^[012]$/);
        assert.notEqual(row[2], row[3]);
      }
      if (kind === "invent") assert.equal(new Set(row.slice(10)).size, 3);
      if (kind === "listen") {
        assert.equal(row.length, 15);
        assert(row[0].startsWith(row[1].split(" ")[0]));
      }
      if (kind === "scale" || kind === "runs") {
        const coins =
          kind === "scale" ? [1, 2, 3, 5, 8, 13] : [0, 1, 2, 3, 4, 6];
        let sums = new Set([0]);
        for (let i = 0; i < (kind === "scale" ? coins.length : +row[11]); i++)
          sums = new Set(
            [...sums].flatMap((a) =>
              (kind === "scale" ? [0, coins[i]] : coins).map((b) => a + b),
            ),
          );
        assert(sums.has(+row[10]), row[0]);
      }
    }
  }
  assert.equal(free.size, 5);
  assert.equal(kinds.size, 13);
  assert.equal(daily(31, true), undefined);
});
test("Mixed API rejects unsigned requests, even with preview parameters", async () => {
  const res = {
    setHeader() {},
    status(n) {
      this.code = n;
      return this;
    },
    json() {},
  };
  await handler(
    { method: "GET", query: { day: "2", mix: "1", preview: "1" }, headers: {} },
    res,
  );
  assert.equal(res.code, 401);
});
test("Production browser bundle omits local catalogue and developer preview", () => {
  for (const file of readdirSync("dist/assets").filter((x) =>
    x.endsWith(".js"),
  )) {
    assert.doesNotMatch(
      readFileSync("dist/assets/" + file, "utf8"),
      /All 150 · Local preview|After lunch, Aarav sees paw marks|Aarav is new to your cricket team/,
    );
  }
});
