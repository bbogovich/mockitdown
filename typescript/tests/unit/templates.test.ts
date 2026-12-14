// IT-85 (unit part): the templates a new mockup can start from (R-TOOL-015 TC-1 step 1: C1, C3, C6) —
// `templatesFor`, `templatePack`, `pickerTemplates`, `newMockupOptions` and `readTemplateIndex` of
// `mockitdown/design`, over an index written by hand. The expected lists were written before the code.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import {
  BLANK_TEMPLATE, findTemplate, newDesign, newMockupOptions, pickerTemplates, readTemplateIndex, templatePack, templatesFor,
  type DesignDocument, type TemplateEntry,
} from "../../dist/design.js";

const INDEX: TemplateEntry[] = [
  { id: "sign-in", title: "Sign-in form", file: "sign-in.mockitdown" },
  { id: "chat", title: "Chat", file: "chat.mockitdown", device: "desktop", omit: ["nls"] },
  { id: "gsos-desktop", title: "GS/OS: the desktop", file: "gsos-desktop.mockitdown", packs: ["gsos"], device: "screen", chrome: "none" },
  { id: "calendar", title: "Calendar", file: "calendar.mockitdown", variants: { win1: "calendar-win1.mockitdown" } },
  { id: "settings", title: "Settings", file: "settings.mockitdown" },
];
const files = (pack: string): string[] => templatesFor(INDEX, pack).map((e) => e.file);

test("TC-1 step 1: a pack's own entries first, then the shared ones; omit and variants honoured (C1, V2)", () => {
  assert.deepEqual(files("gsos"), ["gsos-desktop.mockitdown", "sign-in.mockitdown", "chat.mockitdown", "calendar.mockitdown", "settings.mockitdown"]);
  assert.deepEqual(files("nls"), ["sign-in.mockitdown", "calendar.mockitdown", "settings.mockitdown"]);
  assert.deepEqual(files("win1"), ["sign-in.mockitdown", "chat.mockitdown", "calendar-win1.mockitdown", "settings.mockitdown"]);
  assert.equal(INDEX[3]!.file, "calendar.mockitdown"); // the index is not changed
});

const doc = (defaults: Record<string, unknown> | null, options?: Record<string, unknown>): DesignDocument => {
  const d = newDesign("t");
  d.defaults = defaults ?? {};
  d.mockups.push({ name: "A", x: 0, y: 0, code: "Text(\"a\")", ...(options ? { options } : {}) });
  return d;
};

test("C3: the picker's pack is the active mockup's, else the document's default, else base", () => {
  assert.equal(templatePack(doc({ pack: "mui" }, { pack: "gsos" }), "A"), "gsos");
  assert.equal(templatePack(doc({ pack: "mui" }), "A"), "mui");
  assert.equal(templatePack(doc(null), "A"), "base");
  assert.equal(templatePack(doc({ pack: "mui" }, { pack: "gsos" }), null), "mui");
  assert.equal(templatePack(doc(null), null), "base");
});

test("C3: Blank first, then what templatesFor gives, each with its title and its rendering options", () => {
  const list = pickerTemplates(INDEX, "gsos");
  assert.deepEqual(list.map((t) => t.id), ["blank", "gsos-desktop", "sign-in", "chat", "calendar", "settings"]);
  assert.equal(list[0], BLANK_TEMPLATE);
  assert.equal(BLANK_TEMPLATE.title, "Blank");
  assert.equal(BLANK_TEMPLATE.code!.replace(/\s+/g, ""), "VStack{}");
  assert.deepEqual(BLANK_TEMPLATE.options, {});
  assert.deepEqual(list[1], { id: "gsos-desktop", title: "GS/OS: the desktop", file: "gsos-desktop.mockitdown", options: { device: "screen", chrome: "none" } });
  assert.deepEqual(list[2], { id: "sign-in", title: "Sign-in form", file: "sign-in.mockitdown", options: {} });
});

test("C6: a template's options, with the pack only when it is not the document's default", () => {
  const screen = pickerTemplates(INDEX, "gsos")[1]!;
  assert.deepEqual(newMockupOptions(doc({ pack: "base" }), "gsos", screen), { pack: "gsos", device: "screen", chrome: "none" });
  assert.deepEqual(newMockupOptions(doc({ pack: "gsos" }), "gsos", screen), { device: "screen", chrome: "none" });
  assert.equal(newMockupOptions(doc(null), "base", BLANK_TEMPLATE), undefined);
  assert.deepEqual(newMockupOptions(doc(null), "mui", BLANK_TEMPLATE), { pack: "mui" });
  // A host's template that names a pack of its own keeps it.
  assert.deepEqual(newMockupOptions(doc(null), "mui", { id: "x", title: "X", code: "", options: { pack: "ios" } }), { pack: "ios" });
});

test("C2: an index that is not one is refused with a reason; entries without an id, title or file are left out", () => {
  assert.throws(() => readTemplateIndex("<!doctype html>"), /not JSON/);
  assert.throws(() => readTemplateIndex('{"packs": []}'), /no "patterns" list/);
  assert.throws(() => readTemplateIndex("null"), /no "patterns" list/);
  assert.deepEqual(readTemplateIndex(JSON.stringify({ patterns: [INDEX[0], { id: "x" }, null, 3] })), [INDEX[0]]);
});

test("the shipped index: every entry is read, and nls is offered none it omits (V2)", () => {
  const text = readFileSync(new URL("../../../shared/patterns/index.json", import.meta.url), "utf8");
  const patterns = JSON.parse(text).patterns as TemplateEntry[];
  const read = readTemplateIndex(text);
  assert.equal(read.length, patterns.length);
  assert.ok(templatesFor(read, "nls").length > 0);
  assert.ok(templatesFor(read, "nls").every((e) => !(e.omit ?? []).includes("nls")));
});

test("C5: typed characters find a title that starts with them, else one with a word that does", () => {
  const titles = ["Blank", "GNOME: Calendar with the month view", "Sign-in form", "Settings", "Calendar: week grid"];
  assert.equal(findTemplate(titles, "s", 0), 2);
  assert.equal(findTemplate(titles, "s", 3), 3);
  assert.equal(findTemplate(titles, "s", 4), 2); // wraps
  assert.equal(findTemplate(titles, "cal", 0), 4); // a start before a word
  assert.equal(findTemplate(titles, "month v", 0), 1);
  assert.equal(findTemplate(titles, "zz", 0), -1);
});
