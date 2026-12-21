import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { daily } from "../content/mix.mjs";
import {
  MAX_RAMP_TRIES,
  fits,
  hasEnoughWater,
  hasRequiredCore,
  massOf,
  pack,
} from "../src/playground/rules.ts";
import { sheetsFor, showEVS } from "../src/playground/schoolwork.ts";
import { puzzle, emptyPads, press, gradePads } from "../src/playground/rounds.ts";

// Automated deployment gate: rejects weak "click-to-win" missions, leaked answers,
// broken grade/board isolation, and unsafe multi-team classroom state.

test("Quality Gate 1: Pack-a-Bag rejects brute-force, missing water, and spoiled Brief 1", () => {
  // Brief 1: no refill — small bottle alone fails water requirement even if under weight
  assert(!hasEnoughWater(1 | 4 | 16, false));
  assert(hasEnoughWater(1 | 2 | 4, false));
  assert(hasRequiredCore(1 | 2 | 4));
  // Packing book + big bottle + lunch + toy exceeds 2,000 g limit
  assert(massOf(1 | 2 | 4 | 8) > 2000);
  assert(!fits(1 | 2 | 4 | 8, false));
  // Brief 2: refill — must swap out big bottle for small bottle to fit toy within 1,900 g
  assert(!fits(7, true));
  assert(!fits(1 | 2 | 4 | 8, true));
  assert(fits(pack(7 | 8, 4), true));
  const hands = readFileSync("src/playground/Hands.tsx", "utf8");
  const photo = readFileSync("src/playground/Photo.tsx", "utf8");
  assert(!/Pack the big bottle, book and lunch/.test(hands));
  assert(!/Take the big bottle, a book and lunch/.test(photo));
});

test("Quality Gate 2: DayOne picnic extras and Level 2/EVS games enforce reasoning checks", () => {
  const dayOneSrc = readFileSync("src/playground/DayOne.tsx", "utf8");
  const gamesSrc = readFileSync("src/playground/Games.tsx", "utf8");
  // Every DayOne component uses Reason or 2-step check
  assert((dayOneSrc.match(/<Reason\b/g) || []).length >= 4);
  assert(dayOneSrc.includes("Ask Noor if that role sounds fun"));
  // Games.tsx requires Reason on Lights, River, Balance, Earth, Orbit
  assert((gamesSrc.match(/<Reason\b/g) || []).length >= 5);
  // Orbit must never leak the exact right planet name on wrong guess
  assert(!gamesSrc.includes("It belongs to \" +\n                planets[bad]"));
  assert(!gamesSrc.includes("Mercury, Venus, Earth and Mars"));
  // Balance has an explicit try budget
  assert(gamesSrc.includes("MAX_BALANCE_TESTS"));
});

test("Quality Gate 3: Days 2-30 cases never spoil fair-test answers before opening Facts", () => {
  const spoiledPatterns = [
    /B puts one pot in the dark/i,
    /A uses two kinds of soil/i,
    /B uses one kind of soil/i,
    /B uses one car/i,
    /B uses more milk/i,
    /B gives both the same amount/i,
  ];
  for (let day = 2; day <= 30; day++) {
    const c = daily(day, true).find((r) => r[9] === "case");
    assert(c, `Missing case on Day ${day}`);
    const preview = c[10] + " " + c[11];
    for (const pat of spoiledPatterns) {
      assert(!pat.test(preview), `Day ${day} leaks answer before Facts: ${preview}`);
    }
    assert.notEqual(c[2].trim().toLowerCase(), c[3].trim().toLowerCase());
    assert(["0", "1", "2"].includes(c[6]));
  }
});

test("Quality Gate 4: Mixed spatial/experiment missions enforce resistance and budgets", () => {
  assert(MAX_RAMP_TRIES >= 2 && MAX_RAMP_TRIES <= 4);
  const mixed = readFileSync("src/playground/Mixed.tsx", "utf8");
  assert(mixed.includes("MAX_RAMP_TRIES"));
  // Both mirror and lights must require a Reason check
  assert(mixed.includes("mirror grid, row 1 column 1"));
  assert(mixed.includes("top-left corner lamp once"));
  // Lights hint must not leak the exact first move index
  assert(!mixed.includes("Try lamp {initial[0] + 1} first"));
  // Wrong follow-up on listen/invent must reshuffle options
  assert(mixed.includes("reverse((prev) => !prev)"));
  // Signal tower target bars must not print digits directly
  const surprise = readFileSync("src/playground/Surprise.tsx", "utf8");
  assert(!surprise.includes("height: 24 + x * 12 }}>\n                  {x}"));
});

test("Quality Gate 5: Strict syllabus coverage & class/board isolation for Classes 5-10", () => {
  for (let grade = 5; grade <= 10; grade++) {
    const cbse = sheetsFor(grade, "CBSE");
    const mh = sheetsFor(grade, "Maharashtra State Board");
    assert(cbse.length >= 4, `Class ${grade} CBSE needs >= 4 sheets`);
    assert(mh.length >= 4, `Class ${grade} MH needs >= 4 sheets`);
    assert.equal(cbse.length, mh.length);
    // Board chapter labels must actually reflect the selected board
    assert.notDeepEqual(
      cbse.map((s) => s[0]),
      mh.map((s) => s[0]),
      `Class ${grade} CBSE and MH chapter labels should be distinct`,
    );
    // Every sheet must have 2 integer checks and a non-empty hint & transfer task
    for (const s of [...cbse, ...mh]) {
      assert(s[0] && s[1] && s[4]);
      for (const [q, n, hint] of s.slice(2, 4)) {
        assert(q && Number.isSafeInteger(n) && n > 0 && hint);
      }
    }
    // No cross-board fallback
    assert.deepEqual(sheetsFor(grade, undefined), []);
    assert.deepEqual(sheetsFor(grade, "ICSE"), []);
    // EVS strictly Class 5 Maharashtra State Board only
    assert.equal(showEVS(grade, "CBSE"), false);
    assert.equal(showEVS(grade, "Maharashtra State Board"), grade === 5);
  }
  assert(sheetsFor(10, "CBSE").length >= 5, "Class 10 needs broad syllabus coverage");
});

test("Quality Gate 6: Class Play supports Classes 8-10 difficulty and 4 isolated team pads", () => {
  for (const band of ["5-7", "8-10"]) {
    for (let mode = 0; mode < 3; mode++) {
      for (let stage = 0; stage < 3; stage++) {
        for (const hard of [false, true]) {
          for (const r of [0, 0.3, 0.7, 0.99]) {
            const q = puzzle(mode, stage, hard, () => r, band);
            assert(Number.isSafeInteger(q.answer) && q.answer > 0, `${band} m${mode} s${stage}: ${q.text} => ${q.answer}`);
            assert(q.text && q.why && q.skill);
          }
        }
      }
    }
  }
  // Senior Class Play should not produce trivial 1+1 sums
  const seniorWarm = puzzle(0, 0, false, () => 0, "8-10");
  assert(seniorWarm.text.includes("×"), `Expected order of operations for 8-10 warm-up: ${seniorWarm.text}`);
  // 4-team simultaneous isolated entry & final lock
  let pads = emptyPads(4);
  pads = press(pads, 0, "4");
  pads = press(pads, 1, "5");
  pads = press(pads, 2, "6");
  pads = press(pads, 3, "7");
  pads = press(pads, 0, "lock");
  assert.deepEqual(
    pads.map((p) => p.digits),
    ["4", "5", "6", "7"],
  );
  assert.deepEqual(gradePads(pads, 4), [true, false, false, false]);
});
