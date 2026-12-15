// IT-60 · R-EVAL-004 TC-1 (C7 to C10; F-12.C6, AC4, AC5): labelled arguments nothing reads are warned,
// alike in both variants. The conformance case diag-unknown-label (hand-written diag.json) runs in
// conformance.test.ts; python/tests/test_unknown_labels.py holds the same examples. Expected messages and
// columns are written by hand from C9 and the sources below.
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { PKG, REPO, setup } from "./helpers.js";

const core = setup();

function warnings(src: string, options: Record<string, unknown> = {}): [string, number, number][] {
  return core.render(src, options).diagnostics.filter((d) => d.code === "argument").map((d) => [d.message, d.location.line, d.location.col]);
}

test("TC-1: a misspelt label warns and the element still renders (C9, F-12.AC4)", () => {
  const r = core.render('Text("Hi", colour: .red)');
  assert.deepEqual(r.diagnostics.map((d) => [d.severity, d.code, d.message, d.location.line, d.location.col]),
    [["warning", "argument", "'colour' is not understood by Text in pack 'base'", 1, 12]]);
  assert.ok(r.html.includes(">Hi<"));
});

test("TC-1: understood labels do not warn (C7)", () => {
  for (const src of [
    'Toggle("Wi-Fi", isOn: true)',
    'Rectangle(shape: "capsule")',
    'Link("Docs", destination: "https://x.example")',
    'Button("Go", action: { doIt() })',
    'Section("A", footer: { Text("f") }) { Text("x") }',
    'Card(cover: Image("photo.png"))',
    'let on = true\nToggle("Wi-Fi", unheard: $on)',
  ]) assert.deepEqual(warnings(src), [], src);
  assert.deepEqual(warnings('Button("Save", type: "primary")', { pack: "antd" }), []);
  assert.deepEqual(warnings('Input("Name", allowClear: true)', { pack: "antd" }), []);
});

test("TC-1: warnings follow the arguments in order; struct arguments are not element labels (C9)", () => {
  assert.deepEqual(warnings('VStack(spacng: 4) { Text("a", colr: .red, size: 3, wieght: 1) }'), [
    ["'spacng' is not understood by VStack in pack 'base'", 1, 8],
    ["'colr' is not understood by Text in pack 'base'", 1, 31],
    ["'wieght' is not understood by Text in pack 'base'", 1, 52],
  ]);
  assert.deepEqual(warnings('struct Card2: View { var title: String\n var body: some View { Text(title) } }\nCard2(title: "x")'), []);
});

test("TC-1: a Stepper with a text or a value and no steps is the core's number stepper where the pack's is a row of steps (C13)", () => {
  const forms: [string, boolean][] = [
    ['Stepper("Guests", value: 2)', true], ['Stepper("Quantity: 1")', true], ["Stepper(value: 2)", true],
    ['Stepper(label: "Guests")', true], ['let n = "Guests"\nStepper(n, value: 2)', true],
    ['Stepper(["Cart", "Pay"])', false], ['Stepper(["Cart", "Pay"], active: 1)', false], ["Stepper(3)", false],
    ['Stepper { Text("Cart"); Text("Pay") }', false], ['Stepper(steps: ["Cart", "Pay"])', false], ["Stepper()", false],
  ];
  for (const pack of ["mantine", "mui", "prime"]) {
    for (const [src, number] of forms) {
      const r = core.render(src, { pack });
      assert.deepEqual(r.diagnostics.map(String), [], `${pack} ${src}`);
      assert.deepEqual([r.html.includes('class="mkd-stepper"'), r.html.includes('class="mkd-steps"')], [number, !number], `${pack} ${src}`);
    }
  }
  assert.deepEqual(warnings('Stepper(["Cart", "Pay"], value: 1)', { pack: "mantine" }), [["'value' is not understood by Stepper in pack 'mantine'", 1, 26]]);
  assert.ok(core.render('Steps("Plan")', { pack: "antd" }).html.includes('class="mkd-steps"'));
});

test("TC-1: the role table's reads are the labels of the shared file's params, the common ones included (C8)", () => {
  const table = JSON.parse(readFileSync(join(REPO, "shared/language/roles.json"), "utf8")) as
    { params: Record<string, unknown>; roles: Record<string, { params: Record<string, unknown> }> };
  assert.deepEqual(JSON.parse(readFileSync(join(PKG, "dist/shared/roles.json"), "utf8")), table);
  for (const [role, rule] of Object.entries(table.roles)) {
    assert.deepEqual([...(core.roleReads(role) ?? [])].sort(), [...new Set([...Object.keys(table.params), ...Object.keys(rule.params)])].sort(), role);
  }
  assert.equal(core.roleReads("no-such-role"), null);
});

test("TC-1: the reference samples render without the warning (C10, F-12.AC5)", () => {
  const found: string[] = [];
  const dir = join(REPO, "shared/reference");
  for (const f of readdirSync(dir).filter((n) => n.endsWith(".json")).sort()) {
    const data = JSON.parse(readFileSync(join(dir, f), "utf8")) as { id?: string; elements?: { name: string; sample?: string; variants_sample?: string | null }[] };
    for (const e of data.elements ?? []) {
      for (const src of [e.sample, e.variants_sample]) {
        if (src) found.push(...warnings(src, { pack: data.id, device: "fit" }).map((w) => `${data.id} ${e.name}: ${w[0]}`));
      }
    }
  }
  assert.deepEqual(found, []);
});
