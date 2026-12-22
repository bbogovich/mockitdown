// Leftovers of swiftui and catalyst in a browser (issue #252): a Text's and a Label's badge in a List row as the row's
// grey count at its end; on a watch the first automatic toolbar item pinned beneath the time and title; a Mac or iPad
// toolbar capsule holding badged items without a gap after them; a badge on a Mac clear of the avatar beside its
// button. Each in the pack's letters and in a Linux reader's wider ones, in light and dark.
import { readFileSync } from "node:fs";
import { expect } from "@playwright/test";
import { both } from "./details-helpers.mjs";

const APPEARANCES = ["light", "dark"];
const LIST = 'List { Text("Inbox").badge(4); Label("Drafts", systemImage: "doc").badge(10); Text("Sent") }';
const LISTS = [
  { pack: "swiftui", device: "phone" }, { pack: "swiftui", device: "tablet" }, { pack: "swiftui", device: "desktop" },
  { pack: "swiftui", platform: "macos", device: "fit" }, { pack: "catalyst", device: "desktop" }, { pack: "catalyst", device: "tablet" },
];
const toolbar = (...items) => `NavigationStack {\n  List { Text("One"); Text("Two") }\n  .navigationTitle("Mail")\n  .toolbar {\n${items.map((i) => `    ${i}\n`).join("")}  }\n}`;
const INBOX = 'ToolbarItem { Button("Inbox", systemImage: "tray") {}.badge(3) }';
const BELL = 'ToolbarItem { Button(action: {}) { Image(systemName: "bell") }.badge(12) }';
const ADD = 'ToolbarItem { Button("Add", systemImage: "plus") {} }';
const ADMIN = readFileSync(new URL("../../../shared/patterns/admin-console.mockitdown", import.meta.url), "utf8");
const MACS = [
  { pack: "swiftui", device: "desktop" }, { pack: "swiftui", platform: "macos", device: "desktop" }, { pack: "swiftui", device: "tablet" },
  { pack: "catalyst", device: "desktop" }, { pack: "catalyst", device: "tablet" },
];

both("a Text's and a Label's badge in a List row are a plain grey count at the row's end, on iPhone, iPad, the Mac and in catalyst", async (read) => {
  for (const target of LISTS) for (const appearance of APPEARANCES) {
    const attrs = { ...target, appearance }, name = JSON.stringify(attrs);
    const r = await read(LIST, attrs, {
      count: ".mkd-listitem--wrap > .mkd-listitem__badge, .mkd-listitem--wrap > .mkd-label > .mkd-label__badge",
      row: ".mkd-listitem--wrap", title: ".mkd-listitem--wrap > .mkd-text, .mkd-listitem--wrap .mkd-label__title",
    });
    expect(r.count.length, name).toBe(2);
    r.count.forEach((count, i) => {
      expect(count.shown, name).toBe(true);
      expect(count.background, name).toBe("rgba(0, 0, 0, 0)");
      expect(count.color, name).not.toBe("rgb(255, 255, 255)");
      expect(count.left, name).toBeGreaterThanOrEqual(r.title[i].right - 0.5);
      expect(r.row[i].right - count.right, name).toBeLessThan(24);
    });
  }
});

both("on a watch only the first automatic toolbar item, or the primary action, is drawn, pinned beneath the time and title", async (read) => {
  const codes = [toolbar(INBOX, BELL), toolbar('ToolbarItem(placement: .primaryAction) { Button("New", systemImage: "plus") {} }'), toolbar('Button("Add") {}', 'Button("Edit") {}')];
  for (const code of codes) for (const appearance of APPEARANCES) {
    const attrs = { pack: "swiftui", device: "watch", appearance }, name = `${appearance}: ${code}`;
    const r = await read(code, attrs, {
      pinned: ".mkd-navbar__pinned > .mkd-button", buttons: ".mkd-button", time: ".mkd-chrome__time", title: ".mkd-chrome__title",
      screen: ".mkd-screen", rows: ".mkd-navstack__content .mkd-listitem",
    });
    const [pinned] = r.pinned, [time] = r.time, [title] = r.title, [screen] = r.screen;
    expect(r.buttons.length, name).toBe(1);
    expect(pinned.top, name).toBeGreaterThanOrEqual(Math.max(time.bottom, title.bottom) - 0.5);
    expect(pinned.left, name).toBeGreaterThanOrEqual(screen.left);
    expect(pinned.right, name).toBeLessThanOrEqual(screen.right);
    expect(r.rows[0].top, name).toBeGreaterThanOrEqual(pinned.bottom);
  }
  const r = await read(toolbar(INBOX, BELL), { pack: "swiftui", device: "watch" }, { pinned: ".mkd-navbar__pinned > .mkd-button", badge: ".mkd-button__badge" });
  expect(r.badge.length).toBe(1);
  expect(r.badge[0].right).toBeLessThanOrEqual(r.pinned[0].right);
}, "TC-1");

both("a Mac or iPad toolbar capsule holding badged items leaves no gap after them, each badge inside its item", async (read) => {
  for (const target of [...MACS.filter((t) => t.device !== "desktop" || t.pack === "catalyst" || t.platform), { pack: "swiftui", device: "desktop" }]) for (const appearance of APPEARANCES) {
    const attrs = { ...target, appearance }, name = JSON.stringify(attrs);
    const r = await read(toolbar(INBOX, BELL, ADD), attrs, { items: ".mkd-navbar__trailing > .mkd-button", badges: ".mkd-navbar__trailing > .mkd-button > .mkd-button__badge", capsule: ".mkd-navbar__trailing" });
    expect(r.items.length, name).toBe(3);
    for (let i = 0; i + 1 < r.items.length; i++) expect(Math.abs(r.items[i + 1].left - r.items[i].right), name).toBeLessThan(0.5);
    r.badges.forEach((badge, i) => {
      expect(badge.left, name).toBeGreaterThanOrEqual(r.items[i].left);
      expect(badge.right, name).toBeLessThanOrEqual(r.items[i].right);
      expect(badge.top, name).toBeGreaterThanOrEqual(r.capsule[0].top - 0.5);
    });
  }
});

both("in admin-console the bell's badge stays clear of the avatar beside it, on the Mac, the iPad and in catalyst", async (read) => {
  for (const target of MACS) for (const appearance of APPEARANCES) {
    const attrs = { ...target, appearance }, name = JSON.stringify(attrs);
    const r = await read(ADMIN, attrs, { badge: ".mkd-hstack > .mkd-button > .mkd-button__badge", avatar: ".mkd-hstack > .mkd-avatar" });
    expect(r.badge[0].right + 2, name).toBeLessThanOrEqual(r.avatar[0].left + 0.5);
  }
});
