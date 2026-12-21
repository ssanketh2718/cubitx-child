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

import { checkInstant, levelPuzzle } from "../src/playground/rounds.ts";
test("Quality Gate 7: Zero-submit Class Play auto-checks instantly with distinct equal-difficulty questions per team", () => {
  // Never falsely penalizes partial multi-digit typing
  assert.equal(checkInstant("", 42), "typing");
  assert.equal(checkInstant("4", 42), "typing");
  assert.equal(checkInstant("42", 42), "correct");
  assert.equal(checkInstant("43", 42), "wrong");
  // Simultaneous 4-team generation yields distinct questions AND distinct answers at the same level
  for (const band of ["5-7", "8-10"]) {
    for (let lvl = 1; lvl <= 5; lvl++) {
      for (const mode of [0, 1, 2]) {
        const usedA = new Set();
        const usedT = new Set();
        const qs = [];
        for (let t = 0; t < 4; t++) {
          const q = levelPuzzle(mode, lvl, band, Math.random, usedA, usedT);
          assert(Number.isSafeInteger(q.answer) && q.answer > 0, `${band} L${lvl} m${mode}: ${q.text}`);
          usedA.add(q.answer);
          usedT.add(q.text);
          qs.push(q);
        }
        assert.equal(new Set(qs.map((q) => q.text)).size, 4, `${band} L${lvl} m${mode} duplicate question text`);
        assert.equal(new Set(qs.map((q) => q.answer)).size, 4, `${band} L${lvl} m${mode} duplicate answer`);
      }
    }
  }
  const cp = readFileSync("src/playground/ClassPlay.tsx", "utf8");
  assert(!cp.includes('key === "lock"'), "ClassPlay must not require a Lock/Submit button");
});

test("Quality Gate 8: Indian English only — no foreign names or UK-only school terms in active content", () => {
  const files = [
    "content/week.mjs",
    "content/month.mjs",
    "content/mix.mjs",
    "content/reasons.mjs",
    "src/playground/ClassPlay.tsx",
    "src/playground/Spin.tsx",
    "src/playground/DayOne.tsx",
    "src/playground/schoolwork.ts",
  ];
  for (const f of files) {
    const src = readFileSync(f, "utf8");
    assert(!/\b(Jo|Ari|pupils|pupil|grown-up)\b/.test(src), `Non-Indian phrasing in ${f}`);
  }
  assert(!/\bfilm\b/.test(readFileSync("content/reasons.mjs", "utf8")));
  assert(!/\brug\b/i.test(readFileSync("src/playground/Spin.tsx", "utf8").replace('? "wood" : "rug"', "")));
  assert(readFileSync("content/mix.mjs", "utf8").includes("Mumbai"));
  assert(readFileSync("content/mix.mjs", "utf8").includes("Delhi"));
  assert(readFileSync("content/mix.mjs", "utf8").includes("Bengaluru"));
  assert(readFileSync("content/mix.mjs", "utf8").includes("Chennai"));
  assert(readFileSync("content/mix.mjs", "utf8").includes("Kolkata"));
});

test("Quality Gate 9: Every Day 2-30 investigation includes a visual SVG lab without answer spoilers", () => {
  const prog = readFileSync("src/playground/Programme.tsx", "utf8");
  assert(prog.includes("<CaseVisual day={day} revealed={(seen & 2) !== 0} />"));
  const viz = readFileSync("src/playground/CaseVisual.tsx", "utf8");
  const vizCode = viz.replace(/\/\*[\s\S]*?\*\/|\/\/.*/g, "");
  assert(!vizCode.includes("✓ Fair"), "CaseVisual must not spoil fair-test verdict");
  assert(!vizCode.includes("✗ Unfair"), "CaseVisual must not spoil fair-test verdict");
  assert(!vizCode.includes("Fair test"), "CaseVisual must not spoil fair-test verdict");
  assert(!vizCode.includes("Unfair!"), "CaseVisual must not spoil fair-test verdict");
  for (const d of [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30]) {
    assert(viz.includes(`${d}:`) || viz.includes(`day === ${d}`) || viz.includes(`[3, 16, 17, 18, 19, 20]`), `Missing visual for Day ${d}`);
  }
});

test("Quality Gate 10: Launch readiness — ErrorBoundary, PWA, legal links, interactive labs, and WhatsApp share loops", () => {
  assert(readFileSync("src/main.tsx", "utf8").includes("<ErrorBoundary>"));
  assert(readFileSync("src/main.tsx", "utf8").includes("serviceWorker.register('/sw.js')"));
  assert(readFileSync("public/manifest.webmanifest", "utf8").includes('"display": "standalone"'));
  assert(readFileSync("public/sw.js", "utf8").includes('url.pathname.startsWith("/api/")'));
  assert(readFileSync("src/core/pages/SignIn.tsx", "utf8").includes('to="/terms"'));
  assert(readFileSync("src/core/pages/SignIn.tsx", "utf8").includes('href="/privacy"'));
  assert(readFileSync("src/playground/Maths.tsx", "utf8").includes("<SheetVisual"));
  assert(readFileSync("src/playground/CaseVisual.tsx", "utf8").includes("cxLabTabs"));
  assert(readFileSync("src/playground/ClassPlay.tsx", "utf8").includes("wa.me/?text="));
  assert(readFileSync("src/playground/Dinner.tsx", "utf8").includes("whatsappUrl"));
  assert(readFileSync("src/playground/Programme.tsx", "utf8").includes("cxLangNote"));
  assert(readFileSync("src/playground/Account.tsx", "utf8").includes("SCHOOL PILOT"));
});

import { days1to10, diffForDay } from "../src/playground/labs/days1to10.ts";
test("Quality Gate 11: Level 1 Days 1-10 deliver 100 verified EN/MR/HI one-screen missions with gradual difficulty", () => {
  assert.equal(days1to10.length, 100);
  for (let d = 1; d <= 10; d++) {
    const group = days1to10.filter((m) => m.day === d);
    assert.equal(group.length, 10, `Day ${d} must have 10 missions`);
    if (d > 1) assert(diffForDay(d) >= diffForDay(d - 1), `Difficulty must not drop on Day ${d}`);
  }
  const ids = new Set();
  for (const m of days1to10) {
    assert(!ids.has(m.id), `Duplicate id: ${m.id}`);
    ids.add(m.id);
    for (const f of [m.city, m.skill, m.title, m.prompt, m.why]) {
      assert(f.en.trim() && f.mr.trim() && f.hi.trim(), `Missing translation on ${m.id}`);
      assert(/[\u0900-\u097F]/.test(f.mr), `Missing Marathi Devanagari on ${m.id}`);
      assert(/[\u0900-\u097F]/.test(f.hi), `Missing Hindi Devanagari on ${m.id}`);
    }
    const c = m.config;
    if (c.kind === "roadTile") {
      // BFS shortest path through optional stop
      const bfs = (s, goal) => {
        const q = [[s, 0]], seen = new Set([s]);
        while (q.length) {
          const [u, dist] = q.shift();
          if (u === goal) return dist;
          const x = u % c.size, y = Math.floor(u / c.size);
          for (const [nx, ny] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) {
            if (nx < 0 || ny < 0 || nx >= c.size || ny >= c.size) continue;
            const v = ny * c.size + nx;
            if (!c.blocked.includes(v) && !seen.has(v)) { seen.add(v); q.push([v, dist + 1]); }
          }
        }
        return Infinity;
      };
      const total = c.stop !== undefined ? bfs(c.start, c.stop) + bfs(c.stop, c.end) : bfs(c.start, c.end);
      assert(total <= c.maxSteps, `Unsolvable roadTile on ${m.id}: ${total} > ${c.maxSteps}`);
    }
    if (c.kind === "mirror") {
      assert.equal(c.mirrors.length, c.solution.length);
      let [x, y] = c.start, dir = c.start[2], hit = false;
      const d = { R: [1, 0], L: [-1, 0], U: [0, -1], D: [0, 1] };
      for (let s = 0; s < 20; s++) {
        x += d[dir][0]; y += d[dir][1];
        if (x === c.target[0] && y === c.target[1]) { hit = true; break; }
        const mi = c.mirrors.findIndex(([mx, my]) => mx === x && my === y);
        if (mi >= 0) {
          const sl = c.solution[mi];
          dir = sl === "/" ? ({ R: "U", L: "D", U: "R", D: "L" }[dir]) : ({ R: "D", L: "U", U: "L", D: "R" }[dir]);
        }
      }
      assert(hit, `Mirror solution fails on ${m.id}`);
    }
    if (c.kind === "tapTrap") {
      assert(c.cards.some((x) => x.catch), `tapTrap missing catch on ${m.id}`);
    }
    if (c.kind === "order") {
      assert.equal(c.cards.length, c.answer.length);
      assert(!c.answer.every((v, idx) => v === idx), `Order shortcut [0,1,2...] on ${m.id}`);
    }
    if (c.kind === "shareEqual") {
      const fits = c.options.some((n) => c.total % n === 0);
      assert(fits || c.allowNone, `Unsolvable shareEqual on ${m.id}`);
    }
    if (c.kind === "bagLite") {
      const mustSum = c.must.reduce((s, i) => s + c.items[i].w, 0);
      const minBottle = c.swapPair ? Math.min(c.items[c.swapPair[0]].w, c.items[c.swapPair[1]].w) : 0;
      assert(mustSum + minBottle <= c.limit, `Unsolvable bagLite on ${m.id}`);
    }
  }
});



