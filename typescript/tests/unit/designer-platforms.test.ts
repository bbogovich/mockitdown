// R-PACK-047 TC-2 step 3 (C9, C11; model part): the packs a design tool offers, one per platform, what
// choosing one writes to the mockup and what is offered on its platform. Expected values written by hand
// from swiftui's pack.json: macOS has desktop and wide, iOS and iPadOS phone first, watchOS watch;
// UtilityWindow is a Mac's alone, ActionSheet is not a Mac's, and both platforms have Button.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import {
  BLANK_TEMPLATE, choosePack, DesignSession, inspect, newDesign, newMockupOptions, packChoices, pickerTemplates, platformFor, readDesign, removeField,
  setOption, templatePlatform, writeDesign, type PackIndex,
} from "mockitdown/design";
import { registerPack, registry } from "../../dist/node.js";
import { galleryState } from "../../dist/elements/gallery.js";
import { REPO, setup } from "./helpers.js";

setup();

const index = JSON.parse(readFileSync(join(REPO, "shared/reference/index.json"), "utf8")) as PackIndex;
const reference = JSON.parse(readFileSync(join(REPO, "shared/reference/swiftui.json"), "utf8"));

function session(options?: Record<string, unknown>, code = 'Text("Hi")\n', defaults: Record<string, unknown> = { pack: "base" }): DesignSession {
  const d = newDesign("Platforms");
  d.defaults = defaults;
  d.mockups.push({ name: "M", x: 0, y: 0, code, ...(options ? { options } : {}) });
  return new DesignSession(d);
}
const own = (s: DesignSession): unknown => s.mockup("M")!.options;
const shown = (s: DesignSession): unknown => inspect(s).options.find((f) => f.key === "option:pack")!.value;

test("C9: one choice per platform in the index's groups, hidden packs left out, unnamed packs last", () => {
  const groups = packChoices(index);
  assert.deepEqual(groups.map((g) => g.title), index.groups.map((g) => g.title));
  const of = (title: string) => groups.find((g) => g.title === title)!.choices;
  assert.deepEqual(of("Desktop").slice(0, 3).map((c) => [c.value, c.label]),
    [["fluent", registry.get("fluent").name], ["swiftui/macos", "SwiftUI for macOS"], ["appkit-classic", registry.get("appkit-classic").name]]);
  assert.deepEqual(of("Mobile")[0], { value: "swiftui/ios", label: "SwiftUI for iOS and iPadOS", pack: "swiftui", platform: "ios" });
  assert.deepEqual(of("Watch, TV and headset").map((c) => c.value), ["swiftui/watchos", "swiftui/visionos", "swiftui/tvos"]);
  // R-PACK-012.C10: the handhelds of the past, with the labels the index gives them.
  assert.deepEqual(of("Retro Mobile").map((c) => [c.value, c.label]), [["psion", "Psion Series 3a (1993)"], ["magic-cap", "Magic Cap 1.0 (1994)"], ["newton", "Apple Newton (Newton OS 2.1, 1997)"],
    ["palm", "Palm OS 3.5 (2000)"], ["wince", "Windows CE (Pocket PC 2002, 2001)"], ["blackberry", "BlackBerry OS 5 (2009)"]]);
  const values = groups.flatMap((g) => g.choices.map((c) => c.value));
  assert.equal(new Set(values).size, values.length);
  for (const id of ["swiftui", "lcars", "hologram", "phosphor"]) assert.ok(!values.includes(id), id);

  const flat = packChoices();
  assert.deepEqual([flat.length, flat[0]!.title], [1, ""]);
  assert.deepEqual(flat[0]!.choices.map((c) => c.value).sort(), [...values].sort());
});

test("C9, C11: choosing a platform sets pack and default device in one undo step, and no platform", () => {
  const s = session({ appearance: "dark" });
  assert.deepEqual(setOption(s, "pack", "swiftui/macos"), { ok: true });
  assert.deepEqual(own(s), { appearance: "dark", pack: "swiftui", device: "desktop" });
  assert.equal(shown(s), "swiftui/macos");
  s.undo();
  assert.deepEqual(own(s), { appearance: "dark" });
  s.redo();
  for (const [value, device] of [["swiftui/watchos", "watch"], ["swiftui/ios", "phone"], ["swiftui/tvos", "tv"], ["swiftui/visionos", "vision"]] as const) {
    assert.deepEqual(setOption(s, "pack", value), { ok: true });
    assert.deepEqual(own(s), { appearance: "dark", pack: "swiftui", device });
    assert.equal(shown(s), value);
  }
  assert.equal(setOption(s, "pack", "swiftui/windows").ok, false);
  assert.equal(setOption(s, "pack", "nope").ok, false);
  assert.deepEqual(own(s), { appearance: "dark", pack: "swiftui", device: "vision" });
});

test("C11: leaving a platform drops what came with it; a pack's id keeps a device it has", () => {
  const s = session({ pack: "swiftui", device: "watch" });
  setOption(s, "pack", "mui");
  assert.deepEqual(own(s), { pack: "mui" });
  const tablet = session({ pack: "swiftui", device: "tablet", platform: "ios" });
  setOption(tablet, "pack", "android");
  assert.deepEqual(own(tablet), { pack: "android", device: "tablet" });
  const fit = session({ pack: "mui", device: "fit" });
  setOption(fit, "pack", "bootstrap");
  assert.deepEqual(own(fit), { pack: "bootstrap", device: "fit" });
  // The plain id and hidden packs are accepted as before.
  const plain = session();
  assert.deepEqual(setOption(plain, "pack", "swiftui"), { ok: true });
  assert.deepEqual(own(plain), { pack: "swiftui" });
  assert.equal(shown(plain), "swiftui/ios");
  assert.deepEqual(setOption(plain, "pack", "lcars"), { ok: true });
  assert.equal(shown(plain), "lcars");
});

test("C11: an existing mockup opens, shows and saves as it did", () => {
  for (const options of [{ pack: "swiftui", device: "desktop" }, { pack: "swiftui" }, { pack: "swiftui", platform: "macos" }, { pack: "swiftui", device: "fit", platform: "tvos" }]) {
    const before = writeDesign(session(options).document);
    const read = readDesign(before);
    if (!("document" in read)) throw new Error("not read");
    const s = new DesignSession(read.document);
    s.setActive("M");
    inspect(s, undefined, index);
    assert.equal(writeDesign(s.document), before);
    assert.equal(s.canUndo, false);
  }
  assert.equal(shown(session({ pack: "swiftui", device: "desktop" })), "swiftui/macos");
  assert.equal(shown(session({ pack: "swiftui", device: "wide" })), "swiftui/macos");
  assert.equal(shown(session({ pack: "swiftui", platform: "macos" })), "swiftui/macos");
  assert.equal(shown(session({ pack: "swiftui", device: "fit", platform: "tvos" })), "swiftui/tvos");
  assert.equal(shown(session({ pack: "swiftui", device: "watch", platform: "macos" })), "swiftui/watchos");
  // The device the code names itself counts where no option overrides it.
  assert.equal(shown(session({ pack: "swiftui" }, '@Screen(device: .desktop)\nText("Hi")\n')), "swiftui/macos");
  assert.equal(shown(session({ pack: "swiftui", device: "tv" }, '@Screen(device: .desktop)\nText("Hi")\n')), "swiftui/tvos");
});

test("C11: platform is written only where the device would mean another platform", () => {
  const id = registerPack(JSON.stringify({
    id: "twoface", name: "Twoface", extends: "base", device: "desktop",
    platforms: { one: { name: "One", group: "Desktop", devices: ["desktop"] }, two: { name: "Two", group: "Elsewhere", devices: ["desktop", "tablet"] } },
  }));
  const s = session();
  setOption(s, "pack", `${id}/two`);
  assert.deepEqual(own(s), { pack: id, device: "desktop", platform: "two" });
  assert.equal(shown(s), `${id}/two`);
  setOption(s, "pack", `${id}/one`);
  assert.deepEqual(own(s), { pack: id, device: "desktop" });
  setOption(s, "pack", "mui");
  assert.deepEqual(own(s), { pack: "mui" });
  const groups = packChoices(index);
  assert.ok(groups.find((g) => g.title === "Desktop")!.choices.some((c) => c.value === `${id}/one`));
  assert.equal(groups.at(-1)!.title, "Elsewhere");
  // Defaults the mockup inherits are overridden by the device.
  const pack = registry.get("swiftui");
  assert.deepEqual(choosePack({}, { pack: "swiftui", platform: "watchos" }, { pack, platform: pack.platform("ios") }), { pack: "swiftui", device: "phone" });
  assert.equal(platformFor(registry.get("mui"), { device: "desktop" }), null);
});

test("C11: removing the pack leaves the device, as before", () => {
  const s = session({ pack: "swiftui", device: "desktop" });
  removeField(s, inspect(s).options.find((f) => f.key === "option:pack")!);
  assert.deepEqual(own(s), { device: "desktop" });
});

test("C9, C3: the gallery's state lists the platform's elements with their samples there", () => {
  const pack = registry.get("swiftui");
  const names = (platform: string | null) => galleryState(pack, null, reference.elements, [], "M", platform);
  const listed = (platform: string | null) => {
    const s = names(platform);
    return new Set([...s.cards.map((c) => c.name), ...s.hidden.flatMap((g) => g.elements)]);
  };
  for (const p of reference.platforms) {
    const want = reference.elements.filter((e: { platforms?: string[] }) => !e.platforms || e.platforms.includes(p.id)).map((e: { name: string }) => e.name);
    assert.deepEqual([...listed(p.id)].sort(), want.sort(), p.id);
    assert.equal(names(p.id).platform, p.id);
  }
  assert.ok(listed("macos").has("UtilityWindow") && !listed("ios").has("UtilityWindow"));
  assert.ok(!listed("macos").has("ActionSheet") && listed("ios").has("ActionSheet"));
  assert.equal(listed(null).size, reference.elements.length);
  const sheet = reference.elements.find((e: { name: string }) => e.name === "ActionSheet");
  const card = (platform: string) => [...names(platform).cards].find((c) => c.name === "ActionSheet")!.sample;
  assert.equal(card("ios"), sheet.sample);
  assert.equal(card("watchos"), sheet.platform_samples.watchos.sample);
});

test("C9, C3: Wrap and Convert offer the platform's elements; others still convert and keep working", () => {
  const s = session({ pack: "swiftui", device: "desktop" }, 'Alert("Sure?") { Button("OK") }\n');
  s.select([s.nodeFor("M", "n1")!]);
  const pack = registry.get("swiftui");
  const offered = s.commandChoices("convert").choices;
  assert.ok(offered.length > 0 && offered.every((n) => pack.availability(n).includes("macos")));
  assert.ok(!offered.includes("ActionSheet"));
  setOption(s, "device", "phone");
  assert.ok(s.commandChoices("convert").choices.includes("ActionSheet"));
  setOption(s, "device", "desktop");
  assert.ok(!("error" in s.convert("ActionSheet")));
  assert.match(s.code("M")!, /^ActionSheet\(/);
  assert.deepEqual(s.diagnostics("M"), []);
});

test("R-TOOL-015.C6: a template without a device joins the active mockup's platform", () => {
  const shared = { id: "x", title: "X", file: "x.mockitdown", options: {} };
  const made = (options: Record<string, unknown> | undefined, template = BLANK_TEMPLATE, defaults?: Record<string, unknown>, code?: string) => {
    const s = session(options, undefined, defaults);
    const pack = String(s.document.defaults?.pack === options?.pack || !options?.pack ? s.document.defaults?.pack : options.pack);
    return newMockupOptions(s.document, pack, template, templatePlatform(s, "M"), code);
  };
  assert.deepEqual(made({ pack: "swiftui", device: "wide" }), { pack: "swiftui", device: "desktop" });
  assert.deepEqual(made({ pack: "swiftui", device: "watch" }, shared), { pack: "swiftui", device: "watch" });
  assert.deepEqual(made({ pack: "swiftui" }), { pack: "swiftui" });
  assert.deepEqual(made({ pack: "swiftui", device: "tablet" }), { pack: "swiftui" });
  assert.deepEqual(made({ pack: "swiftui", device: "watch" }, { ...shared, options: { device: "tablet" } as never }), { pack: "swiftui", device: "tablet" });
  assert.deepEqual(made({ pack: "swiftui", device: "watch" }, { ...shared, options: { pack: "mui" } as never }), { pack: "mui" });
  assert.deepEqual(made({ pack: "swiftui", device: "watch" }, shared, undefined, '@Screen(device: .tv)\nText("x")'), { pack: "swiftui" });
  assert.deepEqual(made({ device: "tv" }, shared, { pack: "swiftui" }), { device: "tv" });
  assert.deepEqual(made({ pack: "mui", device: "phone" }), { pack: "mui" });
  assert.equal(made(undefined), undefined);
});

// #214: the shared templates that name a device (all of them the desktop) are offered as the active
// mockup's platform draws them: the widest form of iOS and iPadOS is the iPad, a Mac has the desktop,
// and the watch, the headset and the TV get their own only form.
const WIDE = ["mail-client", "admin-console", "kanban-board", "chat", "product-page", "calendar"];
const patterns = JSON.parse(readFileSync(join(REPO, "shared/patterns/index.json"), "utf8")).patterns;
/** The options of a mockup added from the index's template `id` beside a mockup with `options`. */
function added(id: string, options: Record<string, unknown>, entries = patterns): Record<string, unknown> | undefined {
  const s = session(options);
  const pack = String(options.pack);
  const platform = templatePlatform(s, "M");
  return newMockupOptions(s.document, pack, pickerTemplates(entries, pack, platform).find((t) => t.id === id)!, platform, 'Text("x")\n');
}

test("R-TOOL-015.C6: a shared template of a device the platform lacks joins the active mockup's platform", () => {
  for (const id of WIDE) {
    for (const device of [undefined, "phone", "phone-landscape", "tablet", "tablet-portrait"]) {
      assert.deepEqual(added(id, { pack: "swiftui", ...(device ? { device } : {}) }), { pack: "swiftui", device: "tablet" }, `${id} ${device}`);
    }
    for (const device of ["desktop", "wide"]) assert.deepEqual(added(id, { pack: "swiftui", device }), { pack: "swiftui", device: "desktop" }, id);
    for (const device of ["watch", "vision", "tv"]) assert.deepEqual(added(id, { pack: "swiftui", device }), { pack: "swiftui", device }, id);
    assert.deepEqual(added(id, { pack: "mui", device: "phone" }), { pack: "mui", device: "desktop" }, id);
  }
  assert.deepEqual(added("sign-in", { pack: "swiftui", device: "tablet" }), { pack: "swiftui" });
});

test("R-TOOL-015.C6: the pack's own templates keep the device they name", () => {
  assert.deepEqual(added("swiftui-mac-desktop", { pack: "swiftui", device: "phone" })?.device, "desktop");
  assert.deepEqual(added("swiftui-iphone-list", { pack: "swiftui", device: "desktop" }), { pack: "swiftui", device: "phone" });
  assert.deepEqual(added("swiftui-ipad", { pack: "swiftui", device: "phone" }), { pack: "swiftui", device: "tablet" });
  // With no mockup active the list is the index's own, as before.
  assert.equal(pickerTemplates(patterns, "swiftui").find((t) => t.id === "chat")!.options!.device, "desktop");
});

test("R-TOOL-015.C6: where two platforms have the device, the mockup is put on the active one's", () => {
  const id = registerPack(JSON.stringify({
    id: "shared-form", name: "Shared form", extends: "base", device: "desktop",
    platforms: { one: { name: "One", group: "Desktop", devices: ["desktop"] }, two: { name: "Two", group: "Desktop", devices: ["tablet", "desktop"] } },
  }));
  assert.deepEqual(added("chat", { pack: id, device: "tablet" }), { pack: id, device: "desktop", platform: "two" });
  assert.deepEqual(added("chat", { pack: id, device: "desktop" }), { pack: id, device: "desktop" });
});
