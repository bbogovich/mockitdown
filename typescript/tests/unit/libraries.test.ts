// Libraries of components (R-IMP-007, R-IMP-004, R-EVAL-003.C1): the cases of python/tests/test_libraries.py
// with the same sources, registered as component files; expected values written by hand.
import assert from "node:assert/strict";
import { after, test } from "node:test";
import { setup } from "./helpers.js";

const core = setup();

const struct = (name: string, body: string): string => `struct ${name}: View {\n  var body: some View { ${body} }\n}\n`;
const text = (name: string, content: string): string => struct(name, `Text("${content}")`);

const FILES: Record<string, string> = {
  "acme/cards.mockitdown": text("Card", "acme card") + text("Row", "acme row") + struct("Panel", "VStack { Card() }"),
  "contoso/cards.mockitdown": text("Card", "contoso card"),
  "@vendor/kit.mockitdown": text("Chip", "chip"),
  "my-lib/x.mockitdown": text("Tag", "tag"),
  "acme/more.mockitdown": 'import "contoso/cards"\n' + text("Badge", "acme badge"),
  "contoso/wrap.mockitdown": struct("Card", 'VStack { Text("wrap"); acme.Card() }'),
  "acme/loop.mockitdown": struct("Loop", "VStack { acme.Loop() }"),
  "acme/ping.mockitdown": struct("Ping", "VStack { contoso.Pong() }"),
  "contoso/pong.mockitdown": struct("Pong", "VStack { acme.Ping() }"),
  "ui/a.mockitdown": text("Card", "ui a"),
  "ui/b.mockitdown": text("Card", "ui b"),
  "Badge/kit.mockitdown": text("Ribbon", "lib ribbon"),
  "Badge/other.mockitdown": text("Other", "other"),
  "Font/kit.mockitdown": text("Title", "font title"),
};
for (const [name, src] of Object.entries(FILES)) core.registerComponents(name, src);
after(() => core.clearComponents());

function run(src: string, options: Record<string, unknown> = {}) {
  const opts = { source_path: "page.mockitdown", ...options };
  const { screen, diagnostics } = core.evaluate(src, opts);
  const texts: unknown[] = [];
  const names: string[] = [];
  for (const v of core.walk(screen ? screen.views : [])) {
    names.push(v.name);
    if (v.name === "Text") texts.push(v.attrs.get("content"));
  }
  const diags = diagnostics.items.map((d) => `${d.severity} [${d.code}] ${d.location.line}:${d.location.col} ${d.message}`);
  return { texts, names, diags, screen, html: () => core.render(src, opts).html, items: diagnostics.items };
}

// R-IMP-007 TC-1.
test("TC-1 (1): qualified calls render their own bodies (R-IMP-007 C1, C4)", () => {
  const r = run('import "acme/cards"\nimport "contoso/cards"\nimport "@vendor/kit"\n'
    + "VStack {\n  acme.Card()\n  contoso.Card()\n  vendor.Chip()\n}");
  assert.deepEqual(r.diags, []);
  assert.deepEqual(r.texts, ["acme card", "contoso card", "chip"]);
});

test("TC-1 (1): an alias names the library (C1)", () => {
  const r = run('import "acme/cards"\nimport "contoso/cards" as Co\nVStack {\n  Co.Card()\n  contoso.Card()\n}');
  assert.deepEqual(r.texts, ["contoso card"]);
  assert.deepEqual(r.diags, ["error [unknown] 5:3 unknown view or variable 'contoso'",
    "warning [modifier] 5:11 unknown modifier .Card() is ignored"]);
});

test("TC-1 (2): an unqualified name declared twice is ambiguous (C5, C6)", () => {
  const r = run('import "acme/cards"\nimport "contoso/cards"\nVStack {\n  Card()\n  Row()\n  acme.Panel()\n}');
  assert.deepEqual(r.diags, ["error [import] 4:7 'Card' is ambiguous: declared by libraries acme, contoso; "
    + "write acme.Card or contoso.Card"]);
  assert.deepEqual(r.texts, ["acme row", "acme card"]);
  assert.ok(r.html().includes('<div class="mkd-unknown" data-el="Card">'));
});

test("TC-1 (3): a missing qualified component (C4)", () => {
  const r = run('import "acme/cards"\nacme.Nope { Text("in") }');
  assert.deepEqual(r.diags, ["error [unknown] 2:11 library 'acme' has no component 'Nope'"]);
  assert.ok(r.html().includes('data-el="acme.Nope"'));
  assert.deepEqual(r.texts, ["in"]);
});

test("TC-1 (3): a library name that is not an identifier (C2)", () => {
  const r = run('import "my-lib/x"\nTag()');
  assert.deepEqual(r.diags, ["warning [import] 1:1 library name of 'my-lib/x' is not an identifier; import it with `as`"]);
  assert.deepEqual(r.texts, ["tag"]);
  const aliased = run('import "my-lib/x" as mine\nmine.Tag()');
  assert.deepEqual([aliased.diags, aliased.texts], [[], ["tag"]]);
});

test("TC-1 (4): nested imports keep their libraries; one name, one library (C3, C7)", () => {
  const r = run('import "acme/cards"\nimport "acme/more"\n'
    + "VStack {\n  acme.Card()\n  acme.Badge()\n  contoso.Card()\n  Badge()\n  Card()\n}");
  assert.deepEqual(r.texts, ["acme card", "acme badge", "contoso card", "acme badge"]);
  assert.deepEqual(r.diags, ["error [import] 8:7 'Card' is ambiguous: declared by libraries acme, contoso; "
    + "write acme.Card or contoso.Card"]);
});

test("TC-1 (5): used components record qualified names (C8)", () => {
  const r = run('import "acme/cards"\nimport "contoso/cards"\nVStack {\n  acme.Card()\n  Row()\n  acme.Card()\n}');
  assert.deepEqual(r.screen!.components, ["acme.Card", "Row"]);
});

test("TC-1: library names by rule (C1)", () => {
  assert.deepEqual(["acme/cards", "@acme/cards", "kpi", "kpi.mockitdown", "/abs/lib/x", "#cards"]
    .map((p) => core.libraryName(p, null, null, "")), ["acme", "acme", "kpi", "kpi", "abs", "cards"]);
  assert.equal(core.libraryName("acme/cards", "Co", null, ""), "Co");
  assert.equal(core.libraryName("./rows", null, "shared", "docs/page.md"), "shared");
  assert.equal(core.libraryName("../rows", null, null, "docs/guide/page.md"), "page");
});

test("TC-1: a relative import of a block takes the page's name (C1)", () => {
  const r = run('import "./acme/cards"\nVStack {\n  page.Card()\n  acme.Card()\n}');
  assert.deepEqual(r.texts, ["acme card"]);
  assert.equal(r.diags[0], "error [unknown] 4:3 unknown view or variable 'acme'");
});

test("a variable in scope shadows a library", () => {
  const r = run('import "acme/cards"\nlet acme = "a"\nVStack {\n  Text(acme.uppercased())\n'
    + '  ForEach(["x"]) { acme in Text(acme) }\n}');
  assert.deepEqual([r.diags, r.texts], [[], ["A", "x"]]);
});

test("TC-1: a bare qualified name where views are expected (C4)", () => {
  const r = run('import "acme/cards"\nVStack {\n  acme.Row\n  acme.Row.padding()\n}');
  assert.deepEqual([r.diags, r.texts], [[], ["acme row", "acme row"]]);
});

// R-IMP-004 TC-1.
test("R-IMP-004 TC-1: the later struct of one library replaces the earlier (C1)", () => {
  const r = run('import "ui/a" as UI\nimport "ui/b" as UI\nVStack {\n  UI.Card()\n  Card()\n}');
  assert.deepEqual(r.texts, ["ui b", "ui b"]);
  assert.deepEqual(r.items.map((d) => [d.severity, d.code, d.message, d.location.line, d.location.source]),
    [["warning", "import", "struct Card from b.mockitdown replaces an earlier definition", 1, "ui/b.mockitdown"]]);
});

test("R-IMP-004 TC-1: different libraries load silently; the block's struct and a struct over an element (C2, C3, C4)", () => {
  assert.deepEqual(run('import "acme/cards"\nimport "contoso/cards"\nRow()').diags, []);
  const local = run('import "acme/cards"\nimport "contoso/cards"\n' + text("Card", "local card") + "VStack {\n  Card()\n  acme.Panel()\n}");
  assert.deepEqual([local.diags, local.texts], [[], ["local card", "local card"]]);
  const over = run('struct Text: View {\n  var s: String\n  var body: some View { Button(s) }\n}\nVStack { Text("x") }');
  assert.deepEqual([over.diags, over.names], [[], ["VStack", "Button"]]);
});

// R-EVAL-003 TC-3.
test("R-EVAL-003 TC-3: a qualified struct before a pack element; a block struct wins only unqualified (C1)", () => {
  const r = run('import "acme/cards"\nVStack {\n  acme.Card()\n  Card()\n}', { pack: "antd" });
  assert.deepEqual([r.diags, r.texts], [[], ["acme card", "acme card"]]);
  const local = run('import "acme/cards"\n' + text("Card", "local card") + "VStack {\n  acme.Card()\n  Card()\n}", { pack: "antd" });
  assert.deepEqual([local.diags, local.texts], [[], ["acme card", "local card"]]);
});

test("R-EVAL-003 TC-3: a library named like a dotted element or an enum namespace (C1, C9)", () => {
  const lib = run('import "Badge/kit"\nBadge.Ribbon()', { pack: "antd" });
  assert.deepEqual([lib.diags, lib.texts], [[], ["lib ribbon"]]);
  assert.deepEqual(run('import "Badge/other"\nBadge.Ribbon("New")', { pack: "antd" }).diags,
    ["error [unknown] 2:13 library 'Badge' has no component 'Ribbon'"]);
  const element = run('Badge.Ribbon("New")', { pack: "antd" });
  assert.deepEqual(element.diags, []);
  assert.ok(element.html().includes('data-el="Badge.Ribbon"'));
  const font = run('import "Font/kit"\nVStack {\n  Font.Title()\n  Text("x").font(Font.title)\n}');
  assert.deepEqual([font.diags, font.texts], [[], ["font title", "x"]]);
});

// R-EVAL-005.C10 through qualified names.
test("self-embedding through qualified names, and no false cycle across libraries (R-EVAL-005.C10)", () => {
  const loop = run('import "acme/loop"\nVStack {\n  Text("kept")\n  acme.Loop()\n}');
  assert.deepEqual([loop.diags, loop.texts], [["error [recursion] 4:12 struct Loop uses itself (Loop → Loop)"], ["kept"]]);
  assert.deepEqual(run('import "acme/ping"\nimport "contoso/pong"\nVStack {\n  acme.Ping()\n}').diags,
    ["error [recursion] 4:12 struct Ping uses itself (Ping → Pong → Ping)"]);
  const wrap = run('import "acme/cards"\nimport "contoso/wrap"\ncontoso.Card()');
  assert.deepEqual([wrap.diags, wrap.texts], [[], ["wrap", "acme card"]]);
});
