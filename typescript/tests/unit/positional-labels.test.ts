// R-EVAL-004 TC-3 (C2, C14, C15; #259): a positional argument never silently replaces a labelled one. Labelled
// arguments set their attributes first; positional arguments fill, in order, the parameters no labelled argument
// gives; one left without a parameter is dropped and warned, unless its own parameter is labelled with the same
// value. python/tests/test_positional_labels.py holds the same checks; the conformance cases
// eval-positional-label-clash and eval-positional-label-dropped run in conformance.test.ts.
import assert from "node:assert/strict";
import { test } from "node:test";
import { setup } from "./helpers.js";

const core = setup();
const DROPPED = "is dropped in pack";

function first(src: string, name: string, pack: string): [InstanceType<typeof core.View> | null, string[]] {
  const { screen, diagnostics } = core.evaluate(src, { pack });
  let found: InstanceType<typeof core.View> | null = null;
  for (const v of core.walk(screen ? screen.views : [])) if (v.name === name) { found = v; break; }
  return [found, diagnostics.items.filter((d) => d.code === "argument").map((d) => d.message)];
}

function argumentWarnings(src: string, pack: string): string[] {
  return core.render(src, { pack }).diagnostics.filter((d) => d.code === "argument").map((d) => d.message);
}

test("TC-3: a title and a message both show where alerts have titles (#251, #259)", () => {
  for (const pack of ["gem", "mui", "bootstrap", "irix"]) {
    const r = core.render('Alert("Heads up", message: "The import finished.")', { pack });
    assert.ok(r.html.includes("Heads up"), pack);
    assert.ok(r.html.includes("The import finished."), pack);
    assert.deepEqual(r.diagnostics.filter((d) => d.code === "argument").map(String), [], pack);
  }
});

test("TC-3: an alert with only a message is unchanged", () => {
  for (const pack of ["gem", "mui", "bootstrap", "irix", "apple2-desktop", "lisa", "mac-classic"]) {
    const [view, warns] = first('Alert(message: "Saved")', "Alert", pack);
    assert.equal(view!.attrs.get("message"), "Saved", pack);
    assert.deepEqual(warns, [], pack);
    if (pack !== "gem") { // gem's first argument is its title (#251)
      const [positional] = first('Alert("Saved")', "Alert", pack);
      assert.deepEqual([...positional!.attrs.keys()].sort(), [...view!.attrs.keys()].sort(), pack);
      for (const k of view!.attrs.keys()) assert.deepEqual(positional!.attrs.get(k), view!.attrs.get(k), `${pack} ${k}`);
    }
  }
});

test("TC-3: the message wins where alerts have no title, reported unless both agree (C15)", () => {
  for (const pack of ["apple2-desktop", "lisa", "mac-classic"]) {
    const r = core.render('Alert("Heads up", message: "The import finished.")', { pack });
    assert.ok(r.html.includes("The import finished."), pack);
    assert.ok(!r.html.includes("Heads up"), pack);
    assert.deepEqual(argumentWarnings('Alert("Heads up", message: "The import finished.")', pack),
      [`argument 1 of Alert ${DROPPED} '${pack}': a labelled argument gives its parameter`]);
    assert.deepEqual(argumentWarnings('Alert("Same", message: "Same")', pack), []);
  }
});

test("TC-3: positional arguments fill the parameters no label gives (C14)", () => {
  for (const pack of ["lisa", "mac-classic"]) {
    const [view, warns] = first('TextField("Name", text: "Ana Lima")', "TextField", pack);
    assert.deepEqual([view!.attrs.get("text"), view!.attrs.get("placeholder")], ["Ana Lima", "Name"], pack);
    assert.deepEqual(warns, [], pack);
  }
  const [view, warns] = first('Alert("Heads up", "Second", message: "Kept")', "Alert", "mui");
  assert.deepEqual([view!.attrs.get("title"), view!.attrs.get("message")], ["Heads up", "Kept"]);
  assert.deepEqual(warns, [`argument 2 of Alert ${DROPPED} 'mui': a labelled argument gives its parameter`]);
});

test("TC-3: without labels, binding is unchanged (C2)", () => {
  const [alert, warns] = first('Alert("Info", "Title")', "Alert", "mui");
  assert.deepEqual([alert!.attrs.get("message"), alert!.attrs.get("title")], ["Info", "Title"]);
  assert.deepEqual(warns, []);
  const [text] = first('Text("a", "b", "c")', "Text", "base");
  assert.deepEqual([text!.attrs.get("content"), text!.extra_args], ["a", ["b", "c"]]);
});

test("TC-3: across the vocabulary, a labelled first parameter is kept and the positional value filled or reported", () => {
  let checked = 0;
  for (const id of core.registry.ids()) {
    const pack = core.registry.get(id);
    for (const [name, el] of pack.elements) {
      if (el.params.length === 0) continue;
      const p0 = el.params[0];
      const key = el.attrFor(p0) || (pack.attrs.get(p0, p0) as string);
      const [view, warns] = first(`${name}("POSQ", ${p0}: "LABQ")`, name, id);
      if (view === null) continue;
      checked += 1;
      assert.equal(view.attrs.get(key), "LABQ", `${id} ${name}`);
      const kept = view.attrs.values().includes("POSQ");
      const reported = warns.some((w) => w.includes(DROPPED));
      assert.ok(kept !== reported, `${id} ${name}: ${JSON.stringify(warns)}`);
    }
  }
  assert.ok(checked > 7000, String(checked));
});
