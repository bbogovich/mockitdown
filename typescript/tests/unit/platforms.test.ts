// The platforms of a pack (R-PACK-047 TC-1 steps 1 to 3) in the TypeScript renderer: the packs' data, the `platform`
// option and its warnings. The markup is compared with Python's in conformance.test.ts (the option-platform cases),
// the computed styles in tests/browser/platforms.spec.mjs, and which element is where in python/tests/test_platforms.py.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { REPO, setup } from "./helpers.js";

const core = setup();
const CONTROLS = 'Button("Save"); Toggle("Wi-Fi", isOn: true); Picker("Sort", selection: "Date") { Text("Date") }';
const draw = (source: string, options: object) => core.render(source, { pack: "swiftui", ...options });
/** The views, without the frame and its chrome. */
const screen = (html: string) => html.slice(html.indexOf('<div class="mkd-screen">'));

interface Reference {
  platforms: { id: string; name: string; group: string; devices: string[]; version?: string; shared_examples?: boolean }[];
  elements: { name: string; platforms?: string[]; variant_platforms?: Record<string, string[]> }[];
}

test("TC-1: the loaded platforms and availability are those of the reference data, which Python writes (C1, C2, C5)", () => {
  const pack = core.registry.get("swiftui");
  const data = JSON.parse(readFileSync(join(REPO, "shared", "reference", "swiftui.json"), "utf8")) as Reference;
  assert.deepEqual(pack.platforms.map(({ id, name, group, devices, version, shared_examples }) => ({ id, name, group, devices: [...devices], ...(version ? { version } : {}), ...(shared_examples ? {} : { shared_examples }) })), data.platforms);
  assert.deepEqual(pack.platforms.filter((p) => p.shared_examples).map((p) => p.id), ["ios", "macos"], "R-PACK-048.C6");
  const all = data.platforms.map((p) => p.id);
  assert.deepEqual(all, ["ios", "macos", "watchos", "visionos", "tvos"]);
  for (const e of data.elements) {
    assert.deepEqual(pack.availability(e.name), e.platforms ?? all, e.name);
    for (const [v, on] of Object.entries(e.variant_platforms ?? {})) assert.deepEqual(pack.availability(e.name, v), on, `${e.name}.${v}`);
  }
});

test("TC-1: a child has no platforms, and a pack without them offers none (C1)", () => {
  for (const id of ["catalyst", "fluent"]) {
    assert.deepEqual(core.registry.get(id).platforms, [], id);
    assert.deepEqual(core.registry.get(id).availability("Checkbox"), [], id);
  }
});

test("TC-1: fit is drawn as the platform's default form, and a figure without a device takes it (C4)", () => {
  const fit = draw(CONTROLS, { device: "fit", platform: "macos" });
  assert.deepEqual(fit.diagnostics, []);
  assert.equal(screen(fit.html), screen(draw(CONTROLS, { device: "desktop", chrome: "none" }).html));
  assert.ok(!fit.html.includes("mkd-chrome--titlebar") && !fit.html.includes("--mkd-w"));
  assert.equal(draw(CONTROLS, { platform: "tvos", default_device: "fit" }).html, draw(CONTROLS, { device: "tv" }).html);
  assert.equal(draw(CONTROLS, { platform: "macos", device: "phone" }).html, draw(CONTROLS, { device: "phone" }).html);
});

test("TC-1: an unknown platform warns naming the known ones; an element outside its platforms renders without a word (C3, C4)", () => {
  const unknown = draw(CONTROLS, { device: "fit", platform: "beos" });
  assert.deepEqual(unknown.diagnostics.map((d) => [d.code, d.message]),
    [["platform", "unknown platform 'beos'; ignored (known: ios, macos, watchos, visionos, tvos)"]]);
  assert.equal(unknown.html, draw(CONTROLS, { device: "fit" }).html);
  assert.deepEqual(core.render(CONTROLS, { pack: "fluent", platform: "macos" }).diagnostics.map((d) => d.message),
    ["unknown platform 'macos'; ignored (pack 'fluent' has no platforms)"]);
  const dock = draw('Dock { DockItem("Mail", systemImage: "envelope") }', { device: "fit", platform: "ios" });
  assert.deepEqual(dock.diagnostics, []);
  assert.ok(dock.html.includes('data-el="DockItem"'));
});

test("the platform attribute is a fence option (C4)", () => {
  assert.equal(core.FENCE_OPTIONS.get("platform"), "str");
});
