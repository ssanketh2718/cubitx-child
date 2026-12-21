import { test } from "node:test";
import assert from "node:assert/strict";
import { trail } from "../content/trail.mjs";
import {
  evaluate,
  rounds,
  factors,
  lineUp,
  puzzle,
  mapFor,
  initial,
  target,
  adjacent,
  different,
  signal,
  trailAwards,
  modes,
} from "../src/playground/trailLogic.ts";

test("30 decks, five distinct boards each, two free after guest day, no inherited titles", () => {
  const titles = new Set();
  for (let day = 1; day <= 30; day++) {
    const cards = trail(day, true);
    assert.equal(new Set(cards.map((c) => c[0])).size, 5);
    assert.deepEqual(trail(day, false), cards.slice(0, 2));
    for (const c of cards) {
      assert.ok(modes[c[0]]);
      assert(!titles.has(c[1]), c[1]);
      titles.add(c[1]);
    }
  }
  assert.equal(titles.size, 150);
  for (const d of [0, 1.1, 31, NaN]) assert.deepEqual(trail(d, true), []);
});
test("All rounds admit a solution. Enumerate counterexamples and valid alternatives", () => {
  for (let day = 1; day <= 30; day++)
    for (const c of trail(day, true))
      for (let p = 0; p < rounds(c[0]); p++) {
        const ok = (v, s = []) => !evaluate(c, day, p, v, s).error;
        const msg = [day, c[1], p].join(" ");
        switch (c[0]) {
          case "test": {
            let count = 0;
            for (let m = 0; m < 64; m++) {
              const diff = [0, 1, 2].filter(
                (i) => ((m >> i) & 1) !== ((m >> (i + 3)) & 1),
              );
              assert.equal(
                ok(m),
                diff.length === 1 && diff[0] === target(day, p),
              );
              if (ok(m)) count++;
            }
            assert.equal(count, 8);
            if (p !== 1)
              assert(different(initial(day, p)) !== 1 << target(day, p));
            break;
          }
          case "pack": {
            let count = 0;
            for (let m = 0; m < 64; m++) {
              const ids = Array.from({ length: 6 }, (_, i) => i).filter(
                (i) => m & (1 << i),
              );
              const mass = ids.reduce(
                (s, i) => s + (i === 5 ? c[11] / 2 : c[9 + i]),
                0,
              );
              const expected =
                ids.includes(0) &&
                ids.includes(1) &&
                ids.includes(2) !== ids.includes(5) &&
                mass <= c[3] &&
                ((day % 3 === 0 ? !p : p) ? ids.includes(3) : ids.includes(2));
              assert.equal(ok(m), expected, msg);
              if (ok(m)) count++;
            }
            assert(count > 0, msg);
            if (day === 1 && p === 0) assert(count >= 2);
            break;
          }
          case "rows": {
            const n = c[3 + p],
              ws = factors(n);
            assert.equal(
              ok(-1, ws),
              !Array.from({ length: n - 2 }, (_, i) => i + 2).some(
                (w) => n % w === 0,
              ),
            );
            assert(!ok(-1));
            assert(ws.some((w) => ok(w)) || ok(-1, ws));
            break;
          }
          case "find": {
            const { values, missing } = puzzle(day, p);
            assert.equal(values.filter((_, i) => ok(i, [missing])).length, 1);
            assert(values.every((_, i) => !ok(i, [(missing + 1) % 3])));
            break;
          }
          case "order": {
            const [a, b, x, d] = lineUp(day, p);
            assert(ok(0, [a, d, b, x]), msg);
            assert(!ok(0, [a, b, x, d]));
            break;
          }
          case "path": {
            const { start, side, end, stop, walls } = mapFor(day, p);
            let paths = [[start]];
            for (let j = 0; j < 2 * (side - 1); j++)
              paths = paths.flatMap((s) =>
                [1, -1, side, -side]
                  .map((dx) => s.at(-1) + dx)
                  .filter(
                    (v) =>
                      v >= 0 &&
                      v < side * side &&
                      adjacent(v, s.at(-1), side) &&
                      !walls.includes(v) &&
                      !s.includes(v),
                  )
                  .map((v) => [...s, v]),
              );
            assert(
              paths.some(
                (s) => s.includes(stop) && s.at(-1) === end && ok(0, s),
              ),
              msg,
            );
            break;
          }
        }
      }
});
test("Guessing, repeating, taking hints and pressing everything never create a mastery record", () => {
  for (let day = 1; day <= 30; day++)
    for (const c of trail(day, true)) {
      for (const [mask, seq] of [
        [1, [0]],
        [63, [0, 1, 2, 3, 4, 5]],
        [0, [0, 0, 0]],
        [1, [0, 1, 2, 3]],
      ]) {
        const wins = Array.from({ length: rounds(c[0]) }, (_, p) =>
          evaluate(c, day, p, mask, seq),
        ).filter((r) => !r.error);
        assert(wins.length < rounds(c[0]), c[1]);
      }
      const attempts = Array.from({ length: rounds(c[0]) }, () => ({
        hint: true,
        checks: 1,
      }));
      assert.equal(signal(c[0], attempts), "With support or retries");
      assert.equal(signal(c[0], []), "Not observed");
    }
  const row = {
    task: "d1m1",
    detail:
      "Edition → Trail 1\nBoard → test\nRecord → Completed on first checks\n",
  };
  assert.deepEqual(trailAwards([row, row, row]), []);
  assert.deepEqual(
    trailAwards([row, { ...row, task: "d2m1" }, { ...row, task: "d6m1" }]),
    ["Fair Tester"],
  );
  assert.deepEqual(
    trailAwards([{ ...row, detail: "Activity → case\nChecks → 1" }]),
    [],
  );
});

test("Day 1 introduces a single change, a repair and a new comparison",()=>{
  const garden=trail(1,true)[0]
  for(const [p,action] of [1,2,1].entries()){
    const start=initial(1,p)
    assert.ok(evaluate(garden,1,p,start,[]).error)
    for(const shift of [0,3])assert.equal(evaluate(garden,1,p,start^(1<<(action+shift)),[]).error,"")
  }
  for(const n of trail(1,true)[1].slice(3))assert(factors(n).some(w=>n%w===0))
})
