// Issue #210: clauses the specification audit (#199) found no test for, in the TypeScript variant — the
// stylesheet assembler (R-DEV-004.C3, C4), a file imported again under another library name (R-IMP-007.C9)
// and the CI workflow (R-WEB-005.C5). The Python suite (python/tests/test_clause_gaps.py) has the same cases.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { after, test } from "node:test";
import { REPO, setup } from "./helpers.js";

const core = setup();

test("R-DEV-004 TC-2: a number in an identifier, a colour or another unit is not rewritten (C3)", () => {
  for (const css of [".w16px{}", "--gap-16px:1", "color:#16px", "a:16rem", "a:10vh", "a:16pxx", "a:16.5em", "x16px:1"]) {
    assert.equal(core.scalePx(css), css, css);
  }
  assert.equal(core.scalePx("a:16px"), "a:calc(16 * var(--u))");
  assert.equal(core.scalePx("a:1px;b:-0.5px;c:-2px"), "a:1px;b:-0.5px;c:calc(-2 * var(--u))");
});

test("R-DEV-004 TC-2: the page stylesheet is not rewritten (C4)", () => {
  const page = readFileSync(join(REPO, "shared", "css", "page.css"), "utf8");
  assert.match(page, /\b(?:12|24)px\b/);
  assert.ok(core.buildStylesheet(["base"], undefined, { minify: false }).startsWith(page));
});

test("R-IMP-007 TC-2: a file imported again under another name joins that library too (C9)", () => {
  core.registerComponents("acme9/cards.mockitdown",
    'struct Card: View {\n  var body: some View { Text("card") }\n}\n');
  after(() => core.clearComponents());
  const { screen, diagnostics } = core.evaluate(
    'import "acme9/cards"\nimport "acme9/cards" as Co\nVStack {\n  acme9.Card()\n  Co.Card()\n}', { source_path: "page.mockitdown" });
  assert.equal(diagnostics.items.length, 0);
  const texts: unknown[] = [];
  for (const v of core.walk(screen ? screen.views : [])) if (v.name === "Text") texts.push(v.attrs.get("content"));
  assert.deepEqual(texts, ["card", "card"]);
});

test("R-WEB-005 TC-4: the CI workflow runs Node 22 with Playwright's Chromium and Python with Zensical (C5)", () => {
  const ci = readFileSync(join(REPO, ".github", "workflows", "ci.yml"), "utf8");
  const ts = ci.slice(ci.indexOf("typescript:"));
  assert.match(ts, /node-version:\s*"22"/);
  assert.match(ts, /playwright install --with-deps chromium/);
  assert.match(ts, /npm test/);
  const py = ci.slice(ci.indexOf("python:"), ci.indexOf("typescript:"));
  assert.match(py, /ZENSICAL="\$\(command -v zensical\)"/);
  assert.match(readFileSync(join(REPO, "python", "examples", "site", "requirements.txt"), "utf8"), /\bzensical\b/);
});
