import { test } from "node:test";
import assert from "node:assert/strict";
import handler, { pack } from "../api/programme.mjs";
import { readFileSync } from "node:fs";
test("145 signed missions and free subset", () => {
  const names = new Set();
  for (let day = 2; day <= 30; day++) {
    const data = pack(day, true);
    assert.equal(data.length, 5);
    assert.deepEqual(pack(day, false), data.slice(0, 2));
    for (const row of data) {
      assert.equal(row.length, 9);
      assert.match(row[6], /^[012]$/);
      assert.ok(row.every((x) => x.trim()));
      names.add(row[0]);
    }
  }
  assert.equal(names.size, 145);
});
test("Reject unsigned access and avoid browser caching", async () => {
  const res = {
    setHeader(k, v) {
      assert.match(v, /no-store/);
    },
    status(n) {
      this.code = n;
      return this;
    },
    json() {},
  };
  await handler({ method: "GET", query: { day: "2" }, headers: {} }, res);
  assert.equal(res.code, 401);
});
test("child studio separates adult navigation and shows five days", () => {
  const html = readFileSync("dist/pages/home.html", "utf8");
  assert.doesNotMatch(html, /href="\/(family|schools|dinner)"/);
  for (let i = 1; i <= 5; i++) assert.ok(html.includes("day=" + i));
  assert.match(html, /Paper bridge/);
});
test("30-day progression and answer balance", () => {
  for (let d = 6; d <= 30; d++) {
    const data = pack(d, true);
    assert.equal(new Set(data.map((row) => row[1])).size, 5);
    assert.ok(data.every((r) => r[2] !== r[3] && r[4] !== r[5]));
  }
  assert.equal(pack(31, true), undefined);
});
