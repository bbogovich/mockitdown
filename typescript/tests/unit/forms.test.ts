// R-DEV-011 (TC-1.1, TC-1.2, TC-1.3, TC-1.4 markup) in the TypeScript variant: the swiftui pack's watch,
// vision and tv forms with their sizes and chrome kinds, the forms offered by the designer taken from the pack,
// the watch's own elements, the Picker drawn as a wheel on the watch and the watch dark in both appearances.
import assert from "node:assert/strict";
import { test } from "node:test";
import { DesignSession, inspect, newDesign, setOption } from "mockitdown/design";
import { readFileSync } from "node:fs";
import { REPO, setup } from "./helpers.js";

const core = setup();
const FORMS: Record<string, [number, number, string]> = {
  watch: [208, 248, "watchos"], vision: [1280, 720, "visionos"], tv: [1920, 1080, "tvos"],
};
const PROBE = 'NavigationStack {\n  List {\n    Toggle("Wi-Fi", isOn: true)\n'
  + '    Picker("Size", selection: "M") { Text("S"); Text("M"); Text("L") }\n'
  + '    Button("Start") {}\n  }\n  .navigationTitle("Timer")\n}';

const frameTag = (html: string): string => /<div class="mkd-frame"[^>]*>/.exec(html)![0];
const messages = (r: { diagnostics: readonly { toString(): string }[] }): string[] => r.diagnostics.map((d) => String(d));

test("TC-1.1: swiftui resolves watch, vision and tv to their sizes and chrome kinds (C1)", () => {
  const pack = core.registry.get("swiftui");
  for (const [form, [w, h, chrome]] of Object.entries(FORMS)) {
    assert.deepEqual(pack.sizes.get(form), [w, h]);
    assert.equal(pack.chromeFor(form), chrome);
    const r = core.render('Text("x")', { pack: "swiftui", device: form });
    const tag = frameTag(r.html);
    assert.match(tag, new RegExp(`data-device="${form}" data-chrome="${chrome}"`));
    assert.match(tag, new RegExp(`--mkd-w:${w};--mkd-h:${h}`));
    assert.deepEqual(messages(r), []);
  }
  assert.deepEqual(pack.forms(), ["phone", "phone-landscape", "tablet", "tablet-portrait", "desktop", "wide", "watch", "vision", "tv"]);
});

test("TC-1.1: a pack without them warns as R-DEV-002.C2 says; swiftui lists its own forms", () => {
  for (const form of Object.keys(FORMS)) {
    const r = core.render('Text("x")', { pack: "mui", device: form });
    assert.deepEqual(messages(r), [`warning [device] at ?: unknown device '${form}'; using desktop `
      + "(known: phone, phone-landscape, tablet, tablet-portrait, desktop, wide, fit)"]);
  }
  const r = core.render('Text("x")', { pack: "swiftui", device: "toaster" });
  assert.match(messages(r)[0]!, /\(known: phone, phone-landscape, tablet, tablet-portrait, desktop, wide, watch, vision, tv, fit\)/);
});

test("TC-1.2: the designer offers the pack's forms, watch only for swiftui (C11)", () => {
  const d = newDesign("Forms");
  d.mockups.push({ name: "Watch", x: 0, y: 0, code: 'Text("x")', options: { pack: "swiftui" } });
  d.mockups.push({ name: "Web", x: 400, y: 0, code: 'Text("x")', options: { pack: "mui" } });
  const s = new DesignSession(d, {});
  s.setActive("Watch");
  const device = (pack?: string) => inspect(s, pack).options.find((f) => f.key === "option:device")!;
  assert.deepEqual(device().choices, ["", "phone", "phone-landscape", "tablet", "tablet-portrait", "desktop", "wide", "watch", "vision", "tv", "fit"]);
  assert.deepEqual(setOption(s, "device", "watch"), { ok: true });
  assert.deepEqual(s.mockup("Watch")!.options, { pack: "swiftui", device: "watch" });
  // the pack the mockup renders in, when the caller knows it (an `import SwiftUI` without a pack option)
  assert.ok(device("swiftui").choices!.includes("vision"));
  s.setActive("Web");
  assert.ok(!device().choices!.includes("watch"));
  assert.equal(setOption(s, "device", "watch").ok, false);
});

test("TC-1.3: WatchFace, Complication and SmartStack render their samples in every form (C8)", () => {
  const pack = core.registry.get("swiftui");
  const raw = JSON.parse(readFileSync(`${REPO}shared/packs/swiftui/pack.json`, "utf8")) as { elements: Record<string, { sample?: string }> };
  for (const name of ["WatchFace", "Complication", "SmartStack"]) {
    const sample = raw.elements[name]!.sample!;
    assert.ok(sample, name);
    assert.ok(pack.element(name), name);
    for (const form of [...pack.forms(), "fit"]) {
      assert.deepEqual(messages(core.render(`import SwiftUI\n${sample}`, { device: form })), [], `${name} at ${form}`);
    }
  }
  assert.deepEqual([...pack.element("Complication")!.variants], ["circular", "rectangular", "corner", "inline"]);
});

test("TC-1.4 (markup): the page a watch shows gives the title and the background; gauges and hands at watch alone (C2, C26, C28, C29)", () => {
  const split = 'NavigationSplitView { List { Text("Heron") }.navigationTitle("Fleet").containerBackground(.blue.gradient, for: .navigation) } '
    + 'detail: { Text("x").navigationTitle("Heron") }';
  const r = core.render(split, { pack: "swiftui", device: "watch" });
  assert.deepEqual(messages(r), []);
  assert.match(r.html, /<span class="mkd-chrome__title">Fleet<\/span>/);
  assert.match(r.html, /style="--mkd-w:208;--mkd-h:248;--mkd-container-bg:var\(--mkd-color-blue\)"/);
  const face = 'WatchFace("3:40") { Complication("AQI") { Gauge(value: 0.25, label: "AQI").gaugeStyle(.accessoryCircular)'
    + '.tint(Gradient(colors: [.green, .red])) } }.variant(.infograph)';
  const watch = core.render(face, { pack: "swiftui", device: "watch" }).html;
  assert.match(watch, /--mkd-hour:110\.0deg;--mkd-minute:240deg/);
  assert.match(watch, /--mkd-gauge:0\.2500;--mkd-accent:var\(--mkd-color-green\);--mkd-gauge-stops:/);
  for (const device of ["phone", "tablet", "desktop", "vision", "tv"]) {
    assert.doesNotMatch(core.render(face, { pack: "swiftui", device }).html + core.render(split, { pack: "swiftui", device }).html,
      /--mkd-(gauge|hour|container-bg)/);
  }
});

test("TC-1.4 (markup): the watch's chrome, the Picker as a wheel, the watch dark in both appearances (C2, C5)", () => {
  const watch = core.render(PROBE, { pack: "swiftui", device: "watch" }).html;
  assert.match(watch, /<span class="mkd-chrome__title">Timer<\/span><span class="mkd-chrome__time">10:09<\/span>/);
  assert.match(watch, /mkd-chrome--case" data-chrome="watchos" aria-hidden="true"><span class="mkd-chrome__crown">/);
  assert.match(watch, /<div class="mkd-wheel" data-el="Picker" data-variant="wheel" role="listbox"><span class="mkd-wheel__label">Size<\/span>/);
  const phone = core.render(PROBE, { pack: "swiftui", device: "phone" }).html;
  assert.ok(!phone.includes("mkd-wheel"));
  const css = core.stylesheet(["swiftui"], { minify: false });
  assert.match(css, /\.mkd-pack-swiftui \.mkd-frame\[data-device="watch"\]\{color-scheme:dark;[^}]*--mkd-bg:#000000;/);
  assert.ok(!core.stylesheet(["mui"], { minify: false }).includes('[data-device="watch"]{color-scheme'));
});

const VISION = 'TabView {\n  Tab("Library", systemImage: "photo") {\n    NavigationStack {\n      List {\n'
  + '        Toggle("Wi-Fi", isOn: true)\n        Button("Start") {}\n      }\n      .navigationTitle("Photos")\n'
  + '      .toolbar {\n        ToolbarItem(placement: .bottomOrnament) { Button("Years") {} }\n      }\n    }\n  }\n'
  + '  Tab("Albums", systemImage: "rectangle.stack") { Text("Albums") }\n}';

test("TC-1.3: Ornament and VolumeView render their samples in every form (C8)", () => {
  const pack = core.registry.get("swiftui");
  const raw = JSON.parse(readFileSync(`${REPO}shared/packs/swiftui/pack.json`, "utf8")) as { elements: Record<string, { sample?: string }> };
  for (const name of ["Ornament", "VolumeView"]) {
    const sample = raw.elements[name]!.sample!;
    assert.ok(sample, name);
    assert.ok(pack.element(name), name);
    for (const form of [...pack.forms(), "fit"]) {
      assert.deepEqual(messages(core.render(`import SwiftUI\n${sample}`, { device: form })), [], `${name} at ${form}`);
    }
  }
  assert.deepEqual([...pack.element("Ornament")!.variants], ["bottom", "top", "leading", "trailing"]);
});

test("TC-1.4 (markup): visionOS chrome draws the room behind the window and the window bar below it; .bottomOrnament is the bottom toolbar (C3, C6)", () => {
  const html = core.render(VISION, { pack: "swiftui", device: "vision" }).html;
  const room = '<div class="mkd-chrome mkd-chrome--room" data-chrome="visionos" aria-hidden="true"></div>';
  const bar = '<div class="mkd-chrome mkd-chrome--windowbar" data-chrome="visionos" aria-hidden="true">'
    + '<span class="mkd-chrome__close"></span><span class="mkd-chrome__grabber"></span></div>';
  assert.ok(html.indexOf(room) >= 0 && html.indexOf(room) < html.indexOf('<div class="mkd-screen">'));
  assert.ok(html.indexOf(bar) > html.indexOf('<div class="mkd-screen">'));
  assert.match(html, /<div class="mkd-bottombar"><span class="mkd-button" data-el="Button" role="button"><span class="mkd-button__label">Years<\/span>/);
  assert.ok(!html.includes("http"));
  const css = core.stylesheet(["swiftui"], { minify: false });
  assert.match(css, /\.mkd-pack-swiftui \.mkd-frame\[data-device="vision"\]\{color-scheme:dark;[^}]*--mkd-fg:#ffffff;/);
});

const TV = 'TabView {\n  Tab("Watch Now", systemImage: "play") {\n    VStack {\n      HStack(spacing: 40) {\n'
  + '        PosterCard("One") { Image(systemName: "moon") }\n'
  + '        PosterCard("Two") { Image(systemName: "star") }.focused()\n'
  + '        PosterCard("Three") { Image(systemName: "sun.max") }\n      }\n'
  + '      List { Toggle("Subtitles", isOn: true); Button("Sign In") {} }\n    }\n  }\n'
  + '  Tab("Search", systemImage: "magnifyingglass") { Text("Search") }\n}';

test("TC-1.3: Shelf, PosterCard and TopShelf render their samples in every form (C8)", () => {
  const pack = core.registry.get("swiftui");
  const raw = JSON.parse(readFileSync(`${REPO}shared/packs/swiftui/pack.json`, "utf8")) as { elements: Record<string, { sample?: string }> };
  for (const name of ["Shelf", "PosterCard", "TopShelf"]) {
    const sample = raw.elements[name]!.sample!;
    assert.ok(sample, name);
    assert.ok(pack.element(name), name);
    for (const form of [...pack.forms(), "fit"]) {
      assert.deepEqual(messages(core.render(`import SwiftUI\n${sample}`, { device: form })), [], `${name} at ${form}`);
    }
  }
  assert.deepEqual([...pack.element("PosterCard")!.variants], ["poster", "landscape"]);
});

test("TC-1.4 (markup): tvOS chrome draws no window or status bar; .focused() marks exactly its view; the TV follows the appearance (C4, C7)", () => {
  const html = core.render(TV, { pack: "swiftui", device: "tv" }).html;
  assert.ok(!html.includes("mkd-chrome"));
  assert.match(frameTag(html), /data-device="tv" data-chrome="tvos"/);
  assert.equal(html.split('data-state="focused"').length - 1, 1);
  assert.match(html, /data-el="PosterCard" data-variant="poster" data-state="focused"/);
  assert.ok(!html.includes("http"));
  const css = core.stylesheet(["swiftui"], { minify: false });
  assert.ok(!css.includes('[data-device="tv"]{color-scheme'));
  assert.match(css, /\[data-chrome="tvos"\]\) > \.mkd-screen\s*\{\s*padding:\s*var\(--mkd-safe-y\) var\(--mkd-safe-x\)/);
});
