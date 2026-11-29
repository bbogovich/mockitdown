// Library blocks on a page (R-IMP-008): the render option `libraries` and `import "#name"` (TC-2's unit
// part, C9), a library block's own diagnostics (checkLibrary) and its listing (libraryHtml). The cases of
// python/tests/test_page_libraries.py with the same sources; expected values written by hand.
import assert from "node:assert/strict";
import { test } from "node:test";
import { setup } from "./helpers.js";

const core = setup();

const PILL = 'struct Pill: View {\n  var text: String\n  var body: some View { Text(text).padding(4) }\n}';
const PILL_2 = 'struct Pill: View {\n  var text: String\n  var body: some View { Badge(text) }\n}';
const USE = 'import "#cards"\nPill(text: "On")';
const MISSING = "no library block '#cards' earlier on this page";

function run(src: string, options: Record<string, unknown> = {}) {
  const r = core.render(src, options);
  const diags = r.diagnostics.map((d) => `${d.severity} [${d.code}] ${d.location.line}:${d.location.col} ${d.message}`);
  return { html: r.html, diags, items: r.diagnostics, screen: r.screen };
}

test("TC-2 (C9): the libraries option resolves import \"#cards\"", () => {
  const r = run(USE, { libraries: { cards: PILL } });
  assert.deepEqual(r.diags, []);
  assert.ok(r.html.includes(">On<"));
  assert.deepEqual(r.screen!.components, ["Pill"]);
});

test("C4: a missing library block", () => {
  assert.deepEqual(run(USE).diags, [`error [import] 1:1 ${MISSING}`, "error [unknown] 2:5 'Pill' is not an element of pack 'base' and no struct of that name is declared or imported"]);
});

test("C3: never through the import map or the registered components", () => {
  core.registerComponents("#cards", PILL);
  try {
    const r = run(USE, { imports: { "": "/nonexistent" }, libraries: { other: PILL } });
    assert.equal(r.diags[0], `error [import] 1:1 ${MISSING}`);
  } finally {
    core.clearComponents();
  }
});

test("R-IMP-007.C1: the library of import \"#name\" is name", () => {
  const both = { cards: PILL, tags: PILL_2 };
  let r = run('import "#cards"\nimport "#tags"\ncards.Pill(text: "A")', { libraries: both });
  assert.deepEqual(r.diags, []);
  assert.ok(r.html.includes(">A<"));
  assert.ok(!r.html.includes("mkd-badge"));
  r = run('import "#cards"\nimport "#tags"\nPill(text: "A")', { libraries: both });
  assert.deepEqual(r.diags, ["error [import] 3:5 'Pill' is ambiguous: declared by libraries cards, tags; "
    + "write cards.Pill or tags.Pill"]);
});

test("C3: a library block importing another", () => {
  const row = 'import "#cards"\nstruct Row: View {\n  var body: some View { HStack { Pill(text: "x"); Pill(text: "y") } }\n}';
  const r = run('import "#rows"\nRow()', { libraries: { cards: PILL, rows: row } });
  assert.deepEqual(r.diags, []);
  assert.ok(r.html.includes(">x<") && r.html.includes(">y<"));
});

test("C7: a syntax error in a library is located in it", () => {
  const r = run(USE, { libraries: { cards: "struct Pill: View {" } });
  assert.equal(r.diags[0]!.slice(0, 20), "error [syntax] 1:20 ");
  assert.equal(r.items[0]!.location.source, "#cards");
});

test("C7: checkLibrary reports a library block's own diagnostics", () => {
  const show = (src: string, options: Record<string, unknown> = {}) => core.checkLibrary("rows", src, options).map((d) => `${d.severity} [${d.code}] ${d.location.line}:${d.location.col} ${d.message}`);
  assert.deepEqual(show(PILL), []);
  assert.equal(show("struct Pill: View {")[0]!.slice(0, 20), "error [syntax] 1:20 ");
  assert.deepEqual(show('import "#none"\n' + PILL + '\nText("x")'), [
    "error [import] 1:1 no library block '#none' earlier on this page",
    "warning [import] 6:1 top-level views in a library block are ignored",
  ]);
  assert.deepEqual(show('import "#cards"\nstruct Row: View {\n  var body: some View { Pill(text: "x") }\n}', { libraries: { cards: PILL } }), []);
});

test("C2: libraryHtml is the code listing of a library block", () => {
  assert.equal(core.libraryHtml("cards", "\nstruct A: View { var body: some View { Text(\"a < b\") } }\n"),
    '<pre class="mkd-library" data-library="cards"><code class="language-swift">'
    + "struct A: View { var body: some View { Text(&quot;a &lt; b&quot;) } }</code></pre>");
});
