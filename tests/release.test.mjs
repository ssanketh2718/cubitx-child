import test from "node:test";
import assert from "node:assert/strict";
import { daily } from "../content/mix.mjs";
import { budget, briefs, fits, pack, massOf } from "../src/playground/rules.ts";
import { sheetsFor, showEVS } from "../src/playground/schoolwork.ts";
import { emptyPads, gradePads, press } from "../src/playground/rounds.ts";
import { secondMove } from "../src/playground/secondMove.ts";

test("Every numeric board has a solution, rejects repeated taps and enforces its advertised limits", () => {
  for (let day = 2; day <= 30; day++) {
    const row = daily(day, true).find((r) =>
      ["runs", "coins", "scale"].includes(r[9]),
    );
    const { limit, valid, available } = budget(day, row[9], +row[10], +row[11]);
    assert(limit >= 2 && limit <= 10);
    function solve(a = [], idx = 0) {
      if (valid(a)) return a;
      if (a.length >= limit || a.reduce((s, x) => s + x, 0) > +row[10]) return;
      for (let i = idx; i < available.length; i++) {
        const hit = solve([...a, available[i]], i + Number(row[9] === "scale"));
        if (hit) return hit;
      }
    }
    const found = solve();
    assert(found, "Impossible on Day " + day);
    assert(!valid([]));
    assert(!valid([...found, 1]));
    for (const x of available)
      for (let n = 1; n <= limit + 2; n++)
        assert(!valid(Array(n).fill(x)), day + " repeated " + x);
    if (row[9] === "coins") assert(!valid(Array(+row[10]).fill(1)));
  }
});
test("Packing all items, tap in order and reusing the first bag cannot win", () => {
  assert(fits(7, false) && !fits(7, true));
  assert(fits(29, true) && !fits(29, false));
  assert.equal(massOf(29), 1850);
  assert(!fits(31, true));
  assert(!fits([0, 1, 2, 3, 4].reduce(pack, 0), false));
  assert.equal(pack(7, 4), 21);
});
test("Each design has a tool constraint and each conversation has two branches", () => {
  for (let day = 2; day <= 30; day++) {
    const r = daily(day, true).find(
      (x) => x[9] === "invent" || x[9] === "listen",
    );
    if (r[9] === "invent") {
      const [exclude, rule, hint] = briefs[(day - 3) / 2];
      assert(r[10 + exclude] && rule && hint);
    } else assert.notDeepEqual(secondMove(day, 0), secondMove(day, 1));
    for (const n of [0, 1]) assert.equal(new Set(secondMove(day, n)).size, 3);
  }
});
test("No EVS fallback across grades or boards, and two checks per maths sheet", () => {
  for (let grade = 5; grade <= 10; grade++) {
    for (const board of [
      "CBSE",
      "Maharashtra State Board",
      undefined,
      "other",
    ]) {
      const list = sheetsFor(grade, board);
      assert.equal(
        showEVS(grade, board),
        grade === 5 && board === "Maharashtra State Board",
      );
      assert.equal(
        list.length >= 4,
        !!(board && board !== "other"),
      );
      for (const s of list)
        for (const [q, n, hint] of s.slice(2, 4))
          assert(q && Number.isSafeInteger(n) && hint);
    }
  }
});
test("Interleaved keypad entries stay isolated and locks are final", () => {
  for (const n of [2, 3, 4]) {
    let p = emptyPads(n);
    p = press(p, 0, "lock");
    assert(!p[0].locked);
    for (let i = 0; i < n; i++) p = press(p, i, String(i + 1));
    for (let i = n - 1; i >= 0; i--) p = press(p, i, "2");
    assert(!gradePads(p, 12).some(Boolean));
    for (let i = 0; i < n; i++) p = press(p, i, "lock");
    assert.deepEqual(
      gradePads(p, 12),
      p.map((_, i) => i === 0),
    );
    assert.deepEqual(press(press(p, 0, "erase"), 0, "5"), p);
  }
});

import {createHash} from "node:crypto"
import {readFileSync} from "node:fs"
test("Mission content and completion logic must match the reviewed release",()=>{
 const reviewed=JSON.parse(readFileSync("tests/reviewed-content.json","utf8"))
 for(const [path,expected] of Object.entries(reviewed)){
 const fingerprint=createHash("sha256").update(readFileSync(path,"utf8").replaceAll("\r\n","\n")).digest("hex")
 assert.equal(fingerprint,expected,"Review the changed activity, check counterexamples and update its approval after QA: "+path)
 }
})
