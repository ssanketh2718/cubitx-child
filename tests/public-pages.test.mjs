import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
const read = (file) => readFileSync("dist/" + file, "utf8");
const { rewrites } = JSON.parse(readFileSync("vercel.json", "utf8"));
test("public URLs resolve to distinct search-ready documents", () => {
  const titles = new Set();
  for (const [, url] of read("sitemap.xml").matchAll(/<loc>(.*?)<\/loc>/g)) {
    const path = new URL(url).pathname;
    const dest =
      path === "/"
        ? "index.html"
        : rewrites.find((rule) => rule.source === path)?.destination.slice(1);
    assert.ok(dest, path);
    assert.notEqual(dest, "account.html");
    const page = read(dest);
    assert.ok(page.includes('rel="canonical" href="' + url + '"'), url);
    assert.match(page, /<h1[> ]/);
    assert.doesNotMatch(page, /noindex|placeholder.supabase.co|access_token/);
    const title = page.match(/<title>(.*?)<\/title>/)[1];
    assert.ok(!titles.has(title));
    titles.add(title);
  }
  assert.ok(titles.size >= 20);
  assert.match(read("account.html"), /noindex/);
});
test("landing schema and brand assets are present", () => {
  const html = read("index.html");
  const graph = JSON.parse(html.match(/id="site-schema">(.*?)<\/script>/)[1])[
    "@graph"
  ];
  assert.equal(graph[0].name, "CubitX");
  for (const name of ["social.jpg", "cubitx-logo.jpg", "cubitx-icon.png"])
    assert.ok(existsSync("dist/" + name));
  for (const link of ["puddle", "buddy", "bill", "earth", "orbit"])
    assert.ok(html.includes('href="/discover/' + link + '"'));
});

test("age paths and family conversations remain separate", () => {
  const junior = read("pages/home.html"),
    senior = read("pages/challenge.html");
  for (const id of ["puddle", "mango", "shade", "buddy", "bill"])
    assert.ok(junior.includes('href="/discover/' + id + '"'));
  assert.ok(!junior.includes("/discover/crossing"));
  for (const id of ["lights", "balance", "crossing"])
    assert.ok(senior.includes("/discover/" + id));
  assert.ok(read("pages/dinner.html").includes("One question over dinner"));
  assert.doesNotMatch(read("index.html"), /thinking games/i);
});
