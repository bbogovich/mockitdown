// R-REND-013 TC-3 (C6, C7): text in a row keeps its longest word, and a crowded row wraps its children
// onto further lines inside its container instead of collapsing the text or overflowing the frame.
//
// Expected values written by hand before the fix (bug #102):
//   - The shared calendar pattern's toolbar title is "November 24 – 28, 2026"; its widest word is
//     "November" (8 letters; the others are at most 5 characters, "2026,"), so the title's box is at least
//     as wide as "November" set in the title's own font, and no line of it holds a single character
//     (with "November" fitting a line, "24", "–" and "28," always share a line with a neighbour).
//   - Every child of the toolbar row lies horizontally inside the frame's screen (its content box).
//   - In base the row fits a desktop window: its eight children share one line (each pair overlaps
//     vertically) and the Spacer is wider than 0.
//   - In a 320-point phone frame, HStack { Button("Today"); Text("Quarterly planning review"); Button("Done") }
//     keeps the text at least as wide as "Quarterly" and every child inside the screen.
// TC-3 step 3 (TC-1 still passes in every pack) is gallery-packs.spec.mjs TC-4.
import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";
import { mountMockups } from "./geometry.mjs";
import { open, PATTERNS } from "./gallery-helpers.mjs";

const CALENDAR = PATTERNS.find((p) => p.id === "calendar");
const CALENDAR_CODE = readFileSync(new URL(`../../../shared/patterns/${CALENDAR.file}`, import.meta.url), "utf8");
const PACKS = ["gsos", "win1", "win2", "win95", "macos9", "nextstep", "win31", "mac-classic", "lisa", "base"];
const TITLE = "November 24 – 28, 2026";

/**
 * In the page: for each mockup of `selector`, the row holding the text `text` — the text's width, the
 * width of `word` in the text's font, the characters per line of the text, the row's children and the
 * screen's horizontal extent.
 */
function measureRows({ selector, text, word }) {
  return [...document.querySelectorAll(selector)].map((m) => {
    const root = m.shadowRoot;
    const label = m.dataset.label;
    const t = [...root.querySelectorAll(".mkd-text")].find((e) => e.textContent.trim() === text);
    if (!t) return { label, missing: true };
    const row = t.parentElement;
    const screen = (root.querySelector(".mkd-screen") ?? root.querySelector(".mkd-frame")).getBoundingClientRect();
    // the word's natural width in the text's own font
    const probe = t.cloneNode(false);
    probe.textContent = word;
    probe.style.cssText = "position:absolute;visibility:hidden;white-space:nowrap;width:auto;min-width:0;max-width:none;display:inline-block";
    row.append(probe);
    const wordWidth = probe.getBoundingClientRect().width;
    probe.remove();
    // characters per rendered line, from each character's rectangle
    const walker = document.createTreeWalker(t, NodeFilter.SHOW_TEXT);
    const lines = new Map();
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const s = node.textContent;
      for (let i = 0; i < s.length; i++) {
        if (/\s/.test(s[i])) continue;
        const r = document.createRange();
        r.setStart(node, i);
        r.setEnd(node, i + 1);
        const top = Math.round(r.getBoundingClientRect().top);
        lines.set(top, (lines.get(top) ?? 0) + 1);
      }
    }
    const kids = [...row.children].filter((k) => getComputedStyle(k).display !== "none").map((k) => {
      const b = k.getBoundingClientRect();
      return { name: k.dataset.el || [...k.classList].find((c) => c.startsWith("mkd-")) || k.tagName,
        spacer: k.classList.contains("mkd-spacer"), left: b.left, right: b.right, top: b.top, bottom: b.bottom, width: b.width };
    });
    return { label, textWidth: t.getBoundingClientRect().width, wordWidth, lines: [...lines.values()], kids,
      screen: { left: screen.left, right: screen.right } };
  });
}

function checkRow(r, word) {
  expect.soft(r.missing, `${r.label}: the text is rendered`).toBeUndefined();
  expect.soft(r.textWidth, `${r.label}: text at least as wide as "${word}" (C6)`).toBeGreaterThanOrEqual(r.wordWidth - 1);
  expect.soft(Math.min(...r.lines), `${r.label}: no line holds a single character (C6), lines ${r.lines}`).toBeGreaterThan(1);
  for (const k of r.kids) {
    expect.soft(k.left, `${r.label}: ${k.name} starts inside the screen (C7)`).toBeGreaterThanOrEqual(r.screen.left - 1);
    expect.soft(k.right, `${r.label}: ${k.name} ends inside the screen (C7)`).toBeLessThanOrEqual(r.screen.right + 1);
  }
}

test("R-REND-013 TC-3: the calendar toolbar title keeps its words and the row stays in the window", async ({ page }) => {
  test.setTimeout(120_000);
  const errors = await open(page);
  const mockups = PACKS.map((id) => ({ code: CALENDAR_CODE, label: id,
    attrs: { pack: id, device: CALENDAR.device, caption: "false" } }));
  expect(await page.evaluate(mountMockups, { id: "rows", width: 1600, mockups })).toBe(PACKS.length);
  const rows = await page.evaluate(measureRows, { selector: "#rows mockitdown-mockup", text: TITLE, word: "November" });
  for (const r of rows) checkRow(r, "November");
  // base: the row fits, so it stays on one line and the Spacer takes the free room (C7)
  const base = rows.find((r) => r.label === "base");
  expect(base.kids.length, "base: eight children in the toolbar row").toBe(8);
  for (const a of base.kids) {
    for (const b of base.kids) {
      expect.soft(Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top), `base: ${a.name} and ${b.name} share a line`).toBeGreaterThanOrEqual(0);
    }
  }
  expect(base.kids.find((k) => k.spacer).width, "base: the Spacer is wider than 0").toBeGreaterThan(0);
  expect(errors).toEqual([]);
});

test("R-REND-013 TC-3: a row in a 320-point phone frame keeps its text's words and its children inside", async ({ page }) => {
  const errors = await open(page);
  const code = 'HStack {\n  Button("Today")\n  Text("Quarterly planning review")\n  Button("Done")\n}';
  const mockups = PACKS.map((id) => ({ code, label: `${id} phone`,
    attrs: { pack: id, device: "phone", width: "320", height: "400", caption: "false" } }));
  expect(await page.evaluate(mountMockups, { id: "phone-rows", width: 400, mockups })).toBe(PACKS.length);
  const rows = await page.evaluate(measureRows, { selector: "#phone-rows mockitdown-mockup", text: "Quarterly planning review", word: "Quarterly" });
  for (const r of rows) checkRow(r, "Quarterly");
  expect(errors).toEqual([]);
});
