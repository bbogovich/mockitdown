// The evaluator: values, structs, ForEach, imports through registerComponents and a resolver.
import assert from "node:assert/strict";
import { test } from "node:test";
import { setup } from "./helpers.js";

const core = setup();

function text(src: string, options = {}): { text: unknown[]; diags: string[] } {
  const { screen, diagnostics } = core.evaluate(src, options);
  const out: unknown[] = [];
  for (const v of core.walk(screen ? screen.views : [])) if (v.name === "Text") out.push(v.attrs.get("content"));
  return { text: out, diags: diagnostics.items.map((d) => `${d.severity} [${d.code}] ${d.location.line}:${d.location.col} ${d.message}`) };
}

test("arithmetic keeps Python's int/float rules", () => {
  assert.deepEqual(text('Text("\\(7 / 2) \\(7.0 / 2) \\(-7 / 2) \\(0.1 + 0.2) \\(2.0 * 3)")').text,
    ["3 3.5 -4 0.3 6"]);
  assert.deepEqual(text('Text("\\(1 / 0)")').diags, ["error [value] 1:11 cannot apply '/' to these values"]);
});

test("collections, tuples, dicts, ranges and string methods", () => {
  const r = text('let t = (1, "a")\nlet d = ["k": 2]\nText("\\(t) \\(t.1) \\(d) \\(d.k) \\(0...2) \\("ab".uppercased()) '
    + '\\([1, 2].contains(2)) \\(["x", "y"].joined(separator: "-"))")');
  assert.deepEqual(r.text, ["(1, 'a') a {'k': 2} 2 [0, 1, 2] AB true x-y"]);
  assert.deepEqual(r.diags, []);
});

test("let, if/else and ForEach over lists, counts and dicts", () => {
  assert.deepEqual(text('let n = 3\nif n > 2 { Text("many") } else { Text("few") }').text, ["many"]);
  assert.deepEqual(text('ForEach(["a", "b"]) { s in Text(s) }').text, ["a", "b"]);
  assert.deepEqual(text('ForEach(2) { i in Text("\\(i)") }').text, ["0", "1"]);
  assert.deepEqual(text('ForEach(["k": 1]) { k, v in Text("\\(k)=\\(v)") }').text, ["k=1"]);
});

test("structs: properties, defaults, trailing view content, preview of a declarations-only block", () => {
  const src = "struct Card: View {\n  var title: String\n  var note: String = \"n\"\n  @ViewBuilder var content: Content\n"
    + "  var body: some View { VStack { Text(title); Text(note); content } }\n}\n";
  assert.deepEqual(text(src + 'Card(title: "T") { Text("inner") }').text, ["T", "n", "inner"]);
  assert.deepEqual(text(src).text, ["title", "n"]);
  assert.deepEqual(text(src + "Card()").diags, ["error [argument] 7:5 missing argument 'title' for struct Card",
    "error [argument] 7:5 missing argument 'content' for struct Card"]);
});

test("pack selection by import, by @Screen and by option, with diagnostics", () => {
  assert.equal(core.evaluate("import FluentUI\nText(\"x\")").screen!.pack.id, "fluent");
  assert.equal(core.evaluate('@Screen(pack: "mui")\nText("x")').screen!.pack.id, "mui");
  assert.equal(core.evaluate("import FluentUI\nText(\"x\")", { pack: "carbon" }).screen!.pack.id, "carbon");
  assert.equal(core.evaluate('Text("x")', { default_pack: "bootstrap" }).screen!.pack.id, "bootstrap");
  assert.deepEqual(text("import SwiftUI\nimport FluentUI\nimport Nope\nText(\"x\")").diags, [
    "warning [pack] 2:1 import FluentUI selects pack 'fluent', but 'swiftui' is already selected; the first import wins",
    "warning [pack] 3:1 import Nope names no known pack",
  ]);
  const r = core.evaluate('Text("x")', { pack: "no-such" });
  assert.equal(r.screen!.pack.id, "base");
  assert.match(r.diagnostics.items[0].message, /^unknown pack 'no-such'; known packs: amiga, android, /);
});

test("unknown elements, names and modifiers are reported and evaluation completes", () => {
  assert.deepEqual(text('VStack { Text("kept"); Frobnicate() }\nText("a").wobble()\nText(missing)').diags, [
    "error [unknown] 1:34 'Frobnicate' is not an element of pack 'base' and no struct of that name is declared or imported",
    "warning [modifier] 2:11 unknown modifier .wobble() is ignored",
    "error [unknown] 3:6 unknown name 'missing'",
  ]);
});

test("imports resolve against registered components, as written and with .mockitdown (R-WEB-001.C6)", () => {
  core.registerComponents("lib/badge.mockitdown", 'struct Tag: View {\n  var t: String\n  var body: some View { Text(t) }\n}');
  core.registerComponents("lib/row.mockitdown", 'import "badge"\nstruct Row: View {\n  var body: some View { Tag(t: "in row") }\n}');
  assert.deepEqual(text('import "lib/badge"\nTag(t: "x")').text, ["x"]);
  assert.deepEqual(text('import "lib/badge.mockitdown"\nTag(t: "y")').text, ["y"]);
  assert.deepEqual(text('import "lib/row"\nRow()').text, ["in row"]);
  assert.deepEqual(text('import "badge"\nTag(t: "z")', { imports: { "": "lib" } }).text, ["z"]);
});

// R-WEB-001 TC-6: the cases of R-IMP-002.TC-1 that need no file system, with registered components and a
// stub resolver standing in for fetch.
function stub(files: Record<string, string>): { asked: string[]; import_resolver: (p: string) => string | null } {
  const asked: string[] = [];
  return { asked, import_resolver: (p: string) => { asked.push(p); return files[p] ?? null; } };
}
const SAYS = (name: string, what: string): string => `struct ${name}: View {\n  var body: some View { Text("${what}") }\n}\n`;

test("TC-6: a registered component wins over the import map (C6)", () => {
  core.registerComponents("shared/kpi.mockitdown", SAYS("KPI", "registered"));
  const s = stub({ "https://h/shared/kpi.mockitdown": SAYS("KPI", "fetched") });
  assert.deepEqual(text('import "shared/kpi"\nKPI()', { imports: { "shared/": "https://h/shared/" }, ...s }).text, ["registered"]);
  assert.deepEqual(s.asked, []);
});

test("TC-6: a namespace mapped to a URL asks for the path, then with .mockitdown; nested imports beside it (C6)", () => {
  const s = stub({
    "https://h/acme/cards.mockitdown": 'import "rows"\nimport "./rows"\n' + SAYS("Cards", "cards"),
    "https://h/acme/rows.mockitdown": SAYS("Rows", "rows"),
  });
  const r = text('import "acme/cards"\nVStack { Cards(); Rows() }', { imports: { "acme/": "https://h/acme/" }, ...s });
  assert.deepEqual([r.text, r.diags], [["cards", "rows"], []]);
  assert.deepEqual(s.asked.slice(0, 2), ["https://h/acme/cards", "https://h/acme/cards.mockitdown"]);
  assert.deepEqual([...new Set(s.asked.slice(2))], ["https://h/acme/rows", "https://h/acme/rows.mockitdown"]);
});

test("TC-6: the longest key wins without fallback; list targets in order; exact keys (R-IMP-002.C7, C8)", () => {
  const s = stub({ "b/x.mockitdown": SAYS("X", "from b"), "root/acme/x.mockitdown": SAYS("X", "from root"),
    "alt/one.mockitdown": SAYS("One", "one") });
  const imports = { "acme/": ["a/", "b/"], "": "root", one: "alt/one.mockitdown" };
  assert.deepEqual(text('import "acme/x"\nX()', { imports, ...s }).text, ["from b"]);
  assert.deepEqual(text('import "one"\nOne()', { imports, ...s }).text, ["one"]);
  assert.deepEqual(text('import "acme/none"\nText("x")', { imports, ...s }).diags,
    ["error [import] 1:1 cannot find import 'acme/none' (tried a/none, a/none.mockitdown, b/none, b/none.mockitdown)"]);
  assert.deepEqual(text('import "one/x"\nText("x")', { imports, ...s }).diags,
    ["error [import] 1:1 cannot find import 'one/x' (tried root/one/x, root/one/x.mockitdown)"]);
  assert.deepEqual(text('import "z"\nText("x")', { imports: { "acme/": "a/" } }).diags,
    ["error [import] 1:1 cannot find import 'z' (tried nothing: no import map key matches)"]);
});

test("TC-6: ./ needs an importing file; without map and source path the path is tried as written (C10)", () => {
  assert.deepEqual(text('import "./pill"\nText("x")', { imports: { "": "." } }).diags,
    ["error [import] 1:1 cannot find import './pill' (tried nothing: no importing file is known)"]);
  const s = stub({ "pill.mockitdown": SAYS("Pill", "pill") });
  assert.deepEqual(text('import "pill"\nPill()', s).text, ["pill"]);
  assert.deepEqual(s.asked, ["pill", "pill.mockitdown"]);
  assert.deepEqual(text('import "nope"\nText("x")').diags,
    ["error [import] 1:1 cannot find import 'nope' (tried nope, nope.mockitdown)"]);
  const beside = stub({ "screens/pill.mockitdown": SAYS("Pill", "beside") });
  assert.deepEqual(text('import "./pill"\nPill()', { source_path: "screens/a.mockitdown", ...beside }).text, ["beside"]);
});

test("an import resolver supplies files the registry does not hold", () => {
  const asked: string[] = [];
  const import_resolver = (p: string): string | null => {
    asked.push(p);
    return p === "remote/card.mockitdown" ? 'struct RC: View {\n  var body: some View { Text("remote") }\n}' : null;
  };
  assert.deepEqual(text('import "card"\nRC()', { imports: { "": "remote" }, import_resolver }).text, ["remote"]);
  assert.deepEqual(asked, ["remote/card", "remote/card.mockitdown"]);
});

test("a syntax error in an imported file is reported with the file as its source", () => {
  core.registerComponents("broken.mockitdown", "struct B: View {");
  const { diagnostics } = core.evaluate('import "broken"\nText("x")');
  const d = diagnostics.items[0];
  assert.equal(d.code, "syntax");
  assert.equal(d.location.source, "broken.mockitdown");
});

// R-EVAL-005 TC-3: a component that reaches itself is rejected statically (C10); the depth limit stays a
// backstop for non-cyclic nesting (C11).
const SELF_EMBEDDING: [string, string][] = [
  ['struct Row: View { var body: some View { Row() } }\nVStack { Row(); Text("after") }', "Row → Row"],
  ['struct Row: View { var body: some View { VStack { Row(); Row() } } }\nVStack { Row(); Text("after") }', "Row → Row"],
  ['struct A: View { var body: some View { B() } }\nstruct B: View { var body: some View { if false { A() } } }\n'
    + 'VStack { A(); Text("after") }', "A → B → A"],
];

test("self-embedding components report one recursion error naming the cycle and render nothing (R-EVAL-005 TC-3, C10)", () => {
  for (const [src, cycle] of SELF_EMBEDDING) {
    const start = Date.now();
    const r = core.render(src);
    assert.ok(Date.now() - start < 1000, cycle);
    const first = cycle.split(" → ")[0];
    assert.deepEqual(r.diagnostics.map((d) => `${d.code} ${d.message}`), [`recursion struct ${first} uses itself (${cycle})`]);
    assert.deepEqual(text(src).text, ["after"]);
    assert.ok(!r.html.includes("data-component"), cycle);
  }
  const twice = core.render('struct Row: View { var body: some View { VStack { Row(); Row() } } }\nVStack { Row(); Row(); Text("after") }');
  assert.deepEqual(twice.diagnostics.map((d) => d.message), ["struct Row uses itself (Row → Row)"]);
  for (const decl of ["struct A: View { @ViewBuilder var extra: some View = A()\n var body: some View { extra } }",
    "struct A: View { var inner: some View { A() }\n var body: some View { inner } }"]) {
    assert.deepEqual(core.render(decl + '\nVStack { A(); Text("after") }').diagnostics.map((d) => d.message),
      ["struct A uses itself (A → A)"], decl);
  }
});

test("a chain of 49 distinct structs nests too deeply (R-EVAL-005 TC-3, C11)", () => {
  const decls = Array.from({ length: 49 }, (_, i) => `struct S${i}: View { var body: some View { S${i + 1}() } }`).join("\n");
  const src = decls + '\nstruct S49: View { var body: some View { Text("leaf") } }\nVStack { S0(); Text("after") }';
  const recursion = core.render(src).diagnostics.filter((d) => d.code === "recursion");
  assert.equal(recursion.length, 1);
  assert.match(recursion[0].message, /nests too deeply/);
  assert.deepEqual(text(src).text, ["after"]);
});
