// R-PACK-047.TC-2 (unit part, C7, C8): what the gallery shows of a pack presented per platform (pages/platforms.js),
// against the generated Reference pages, which Python writes from the pack: the same elements in the same order.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { REPO } from "./helpers.js";

interface Entry { pack: string; platform?: string; name?: string }
interface Group { title: string; packs: string[]; entries?: Entry[] }
interface Index { groups: Group[]; hidden?: string[] }
interface Platform { id: string; name: string; devices: string[]; shared_examples?: boolean }
interface Element { name: string; own: boolean; variants: string[]; sample: string; variants_sample: string | null; platforms?: string[] }
interface Reference { id: string; device: string; devices: { name: string; size: number[] }[]; platforms?: Platform[]; elements: Element[] }
interface Pattern { id: string; packs?: string[]; device?: string }
const gallery = await import(new URL("../../pages/platforms.js", import.meta.url).href) as {
  entriesOf(group: Group): Entry[];
  entryFor(index: Index, pack: string | null, platform?: string | null): { pack: string; platform: string | null } | null;
  platformOf(reference: Reference, id: string | null): Platform | null;
  elementsOn(reference: Reference, platform: Platform | null): { only: Element[]; own: Element[]; core: Element[] };
  examplesOn(patterns: Pattern[], reference: Reference, platform: Platform | null): Pattern[];
};

const read = (...path: string[]) => readFileSync(join(REPO, ...path), "utf8");
const index = JSON.parse(read("shared", "reference", "index.json")) as Index;
const swiftui = JSON.parse(read("shared", "reference", "swiftui.json")) as Reference;
const patterns = (JSON.parse(read("shared", "patterns", "index.json")) as { patterns: Pattern[] }).patterns;
const on = (id: string) => gallery.platformOf(swiftui, id)!;
const names = (elements: Element[]) => elements.map((e) => e.name);
const ids = (list: Pattern[]) => list.map((p) => p.id);

test("an address opens the platform it names, and the pack's default without one it knows (C8)", () => {
  assert.deepEqual(gallery.entryFor(index, "swiftui", "macos"), { pack: "swiftui", platform: "macos" });
  for (const platform of [undefined, null, "", "beos"]) {
    assert.deepEqual(gallery.entryFor(index, "swiftui", platform), { pack: "swiftui", platform: "ios" }, String(platform));
  }
  assert.deepEqual(gallery.entryFor(index, "fluent", "macos"), { pack: "fluent", platform: null });
  assert.deepEqual(gallery.entryFor(index, "lcars"), { pack: "lcars", platform: null });
  assert.equal(gallery.entryFor(index, "nope"), null);
  assert.equal(gallery.entryFor(index, null), null);
});

test("each platform has the elements of its Reference page, in that page's order (C6, C7)", () => {
  for (const p of swiftui.platforms!) {
    const page = read("python", "examples", "site", "docs", "reference", p.id === "ios" ? "swiftui.md" : `swiftui-${p.id}.md`);
    const { only, own, core } = gallery.elementsOn(swiftui, p);
    assert.deepEqual(names([...only, ...own, ...core]), [...page.matchAll(/^### `(\w+)`$/gm)].map((m) => m[1]), p.id);
    for (const e of only) assert.deepEqual(e.platforms, [p.id], `${p.id}: ${e.name}`);
    // the samples are those drawn on that page
    for (const e of [...only, ...own, ...core]) assert.ok(page.includes(`\n${e.variants_sample ?? e.sample}\n\`\`\``), `${p.id}: ${e.name}`);
  }
});

test("macOS: no iPhone element, only Mac variants, Mac samples (C7)", () => {
  const { only, own, core } = gallery.elementsOn(swiftui, on("macos"));
  const all = [...only, ...own, ...core];
  assert.ok(names(only).includes("Dock") && names(only).includes("MenuBarExtra"));
  for (const gone of ["HomeScreen", "AppIcon", "EditButton", "WatchFace", "Shelf", "Ornament"]) assert.ok(!names(all).includes(gone), gone);
  const picker = all.find((e) => e.name === "Picker")!;
  assert.ok(picker.variants.includes("radioGroup") && !picker.variants.includes("wheel"));
  assert.ok(!picker.variants_sample!.includes(".wheel"));
  assert.ok(!gallery.elementsOn(swiftui, on("ios")).own.find((e) => e.name === "Picker")!.variants.includes("radioGroup"));
});

test("a platform's examples are the pack's of its forms, then the shared ones where they are offered (C7, R-PACK-048.C6)", () => {
  const shared = ids(patterns.filter((p) => !p.packs));
  const own = (id: string) => ids(gallery.examplesOn(patterns, swiftui, on(id))).filter((x) => !shared.includes(x));
  assert.deepEqual(ids(gallery.examplesOn(patterns, swiftui, on("macos"))), [...own("macos"), ...shared]);
  assert.deepEqual(ids(gallery.examplesOn(patterns, swiftui, on("ios"))), [...own("ios"), ...shared]);
  for (const id of ["watchos", "visionos", "tvos"]) assert.deepEqual(ids(gallery.examplesOn(patterns, swiftui, on(id))), own(id), id);
  assert.ok(own("macos").length >= 4 && own("macos").every((id) => id.startsWith("swiftui-mac")));
  // every example of the pack is on exactly one entry
  assert.deepEqual(swiftui.platforms!.flatMap((p) => own(p.id)).sort(), ids(patterns.filter((p) => p.packs?.includes("swiftui"))).sort());
});

test("a shared example that names a device the platform lacks is drawn on its widest form (C7, #211)", () => {
  const desktop = ["mail-client", "admin-console", "kanban-board", "chat", "product-page", "calendar"];
  const shared = patterns.filter((p) => !p.packs);
  assert.deepEqual(shared.filter((p) => p.device).map((p) => [p.id, p.device]).sort(), desktop.map((id) => [id, "desktop"]).sort());
  const devices = (id: string) => gallery.examplesOn(patterns, swiftui, on(id)).filter((p) => !p.packs).map((p) => [p.id, p.device]);
  assert.deepEqual(devices("ios"), shared.map((p) => [p.id, desktop.includes(p.id) ? "tablet" : undefined]));
  // where the platform has the device, and for the pack's own examples, the entry is the index's
  assert.deepEqual(devices("macos"), shared.map((p) => [p.id, p.device]));
  for (const p of swiftui.platforms!) {
    for (const e of gallery.examplesOn(patterns, swiftui, p).filter((x) => x.packs)) assert.deepEqual(e, patterns.find((x) => x.id === e.id));
  }
});

test("the rule reads the forms' widths, whatever the pack (C7, #211)", () => {
  const sizes: [string, number][] = [["phone", 393], ["tablet", 1180], ["tablet-portrait", 820], ["desktop", 1280], ["wide", 1440]];
  const pack = { id: "any", device: "phone", devices: sizes.map(([name, width]) => ({ name, size: [width, 800] })), elements: [] };
  const drawn = (device: string | undefined, devices: string[]) => {
    const p: Pattern = device ? { id: "x", device } : { id: "x" };
    const [e] = gallery.examplesOn([p], pack, { id: "any", name: "Any", devices });
    assert.deepEqual(p, device ? { id: "x", device } : { id: "x" }, "the index entry is not changed");
    return "device" in e! ? e.device : null;
  };
  assert.equal(drawn("desktop", ["phone", "tablet-portrait", "tablet"]), "tablet", "the widest form");
  assert.equal(drawn("desktop", ["phone", "tablet", "tablet-portrait"]), "tablet", "in any order");
  assert.equal(drawn("tablet", ["phone", "tablet"]), "tablet", "a form it has");
  assert.equal(drawn("tablet", ["phone", "tablet-portrait"]), "tablet-portrait", "as wide as it goes");
  assert.equal(drawn(undefined, ["phone", "tablet"]), null, "no device named: the default one");
  assert.equal(drawn("phone", ["desktop", "wide"]), null, "a narrower device: the default one");
  assert.equal(drawn("wide", ["desktop", "tablet"]), null, "the default form is the widest");
  assert.equal(drawn("desktop", ["phone"]), null, "the only form");
  assert.equal(drawn("hologram", ["phone", "tablet"]), null, "a device without a known width");
});

test("a pack without platforms shows all it has (C1)", () => {
  const fluent = JSON.parse(read("shared", "reference", "fluent.json")) as Reference;
  assert.equal(gallery.platformOf(fluent, "macos"), null);
  const { only, own, core } = gallery.elementsOn(fluent, null);
  assert.deepEqual([only, names([...own, ...core])], [[], names(fluent.elements)]);
  assert.deepEqual(gallery.examplesOn(patterns, fluent, null).filter((p) => !p.packs), patterns.filter((p) => !p.packs));
});
