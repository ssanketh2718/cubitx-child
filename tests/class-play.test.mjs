import { test } from "node:test";
import assert from "node:assert/strict";
import { puzzle } from "../src/playground/rounds.ts";
import handler from "../api/programme.mjs";
import { readFileSync } from "node:fs";

test("Class Play solutions hold across games, difficulty and every round", () => {
  for (let mode = 0; mode < 3; mode++)
    for (let stage = 0; stage < 3; stage++)
      for (const hard of [true, false])
        for (const r of [0, 0.21, 0.49, 0.73, 0.999]) {
          const q = puzzle(mode, stage, hard, () => r);
          assert(Number.isSafeInteger(q.answer) && q.answer > 0);
          if (mode === 0) {
            const [a, op, b, , c] = q.text.split(" ");
            assert.equal(
              q.answer,
              Number(a) + (op === "+" ? 1 : -1) * Number(b) - Number(c || 0),
            );
          } else if (mode === 1) {
            const [a, op, b, , c] = q.text
              .replace("?", String(q.answer))
              .split(" ");
            assert.equal(
              op === "+" ? +a + +b : op === "×" ? a * b : a - b,
              Number(c),
            );
          } else {
            const values = q.text
              .replace("?", String(q.answer))
              .split(" · ")
              .map(Number);
            const jumps = values.slice(1).map((n, i) => n - values[i]);
            assert(
              jumps.every((j, i) => j === jumps[i % (stage === 2 ? 2 : 1)]),
            );
          }
        }
});
test("School game is discoverable and claims only pilot rounds", () => {
  const home = readFileSync("dist/index.html", "utf8");
  assert.match(home, /href="\/class-play"/);
  assert.match(home, /four-round pilot/);
  assert.doesNotMatch(home, /monthly prizes/i);
  assert.match(
    readFileSync("dist/pages/class-play.html", "utf8"),
    /Each team gets a keypad/,
  );
  assert.match(
    readFileSync("dist/pages/class-play.html", "utf8"),
    /Classes 8–10|Classes 8-10/,
  );
});
test("The signed Level 1 API checks class even for old catalogue requests", async (t) => {
  process.env.VITE_SUPABASE_URL = "https://example.invalid";
  process.env.VITE_SUPABASE_PUBLISHABLE_KEY = "placeholder";
  let grade;
  t.mock.method(globalThis, "fetch", async (url) => {
    const u = new URL(url);
    const body = u.pathname.includes("auth/v1/user")
      ? { id: "owner" }
      : u.pathname.endsWith("parents")
        ? [{ consent_given: true }]
        : u.pathname.endsWith("children")
          ? [{ id: "kid", class_level: grade }]
          : [];
    return new Response(JSON.stringify(body), {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  });
  for (grade of [5, 6, 7, 8, 9, 10, null])
    for (const mix of ["1", "0"]) {
      const res = {
        code: 200,
        setHeader() {},
        status(v) {
          this.code = v;
          return this;
        },
        json(v) {
          this.value = v;
        },
      };
      await handler(
        {
          method: "GET",
          headers: { authorization: "Bearer fixture" },
          query: { day: "2", child: "kid", mix },
        },
        res,
      );
      assert.equal(res.code, [5, 6, 7].includes(grade) ? 200 : 403);
    }
});
