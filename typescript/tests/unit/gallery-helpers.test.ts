// R-WEB-004 TC-12 (unit part, C34) and R-PACK-031 TC-2 (C6): which examples the gallery shows for a pack,
// and from which file (pages/patterns.js, a pure module), over a hand-written index.
import assert from "node:assert/strict";
import { test } from "node:test";

type Entry = Record<string, unknown> & { id: string; file: string };
const helpers = await import(new URL("../../pages/patterns.js", import.meta.url).href) as {
  patternShown(entry: Entry, pack: string): boolean;
  patternFile(entry: Entry, pack: string): string;
  patternsFor(entries: Entry[], pack: string): Entry[];
};

const INDEX: Entry[] = [
  { id: "calendar", title: "Calendar", file: "calendar.mockitdown", variants: { win1: "x-win1.mockitdown" } },
  { id: "chat", title: "Chat", file: "chat.mockitdown", omit: ["nls"] },
  { id: "win1-desktop", title: "Desktop", file: "win1-desktop.mockitdown", packs: ["win1"] },
  { id: "sign-in", title: "Sign in", file: "sign-in.mockitdown" },
];
const files = (pack: string): string[] => helpers.patternsFor(INDEX, pack).map((p) => p.file);
const ids = (pack: string): string[] => helpers.patternsFor(INDEX, pack).map((p) => p.id);

test("a variant file is shown for the pack its entry's variants name, the shared file for any other (C34)", () => {
  assert.deepEqual(files("win1"), ["win1-desktop.mockitdown", "x-win1.mockitdown", "chat.mockitdown", "sign-in.mockitdown"]);
  assert.deepEqual(files("win95"), ["calendar.mockitdown", "chat.mockitdown", "sign-in.mockitdown"]);
  assert.equal(helpers.patternFile(INDEX[0]!, "win1"), "x-win1.mockitdown");
  assert.equal(helpers.patternFile(INDEX[0]!, "win95"), "calendar.mockitdown");
});

test("an entry whose omit names the pack is absent for it and present for others (C34)", () => {
  assert.deepEqual(ids("nls"), ["calendar", "sign-in"]);
  assert.ok(ids("win1").includes("chat"));
  assert.equal(helpers.patternShown(INDEX[1]!, "nls"), false);
  assert.equal(helpers.patternShown(INDEX[1]!, "win1"), true);
});

test("the pack's own examples come first, and the index entries are not changed (C33)", () => {
  assert.deepEqual(ids("win1"), ["win1-desktop", "calendar", "chat", "sign-in"]);
  assert.equal(INDEX[0]!.file, "calendar.mockitdown");
});
