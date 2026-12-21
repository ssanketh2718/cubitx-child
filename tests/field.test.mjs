import { test } from "node:test";
import { createServer } from "vite";
import { pack } from "../api/programme.mjs";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import assert from "node:assert/strict";
test("All clue states render and every practice variation has a model control", async () => {
  const server = await createServer({
    server: { middlewareMode: true },
    appType: "custom",
  });
  try {
    const { Field } = await server.ssrLoadModule("/src/playground/Field.tsx");
    let models = 0,
      slots = 0;
    for (let day = 2; day <= 30; day++)
      for (const [i, r] of pack(day, true).entries()) {
        if (day === 3 && i === 1) continue;
        slots++;
        for (const seen of [0, 1, 2, 3]) {
          const html = renderToStaticMarkup(
            React.createElement(Field, {
              day,
              i,
              r,
              seen,
              enabled: true,
              inspect: () => {},
            }),
          );
          assert(!/NaN|undefined|Infinity/.test(html), r[0]);
          if (seen === 3 && r[0].includes(" · ")) {
            assert(html.includes("playModel"), r[0]);
            models++;
          }
        }
      }
    assert.equal(slots, 144);
    assert.equal(models, 100);
  } finally {
    await server.close();
  }
});
