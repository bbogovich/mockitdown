// The retro pack magic-cap in a browser (R-PACK-056 TC-1): the pack's examples are rendered through the gallery page
// (pages/packs.html) and checked through computed styles and geometry. Expected colours are written by hand from the
// requirement's clauses and the pack page's sources: the Magic Link's 480 x 320 screen in four levels of grey (Sony's
// PIC-1000 User's Guide, 1994), white paper and black ink, inverted in dark (Magic Cap had no dark mode).
import { expect, test } from "@playwright/test";
import { open, renderPack } from "./gallery-helpers.mjs";

const MC_PAPER = "rgb(255, 255, 255)";
const MC_INK = "rgb(0, 0, 0)";

/** Geometry and computed styles of the magic-cap system examples, read in the page. */
function readMagicCap() {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const host = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`)?.shadowRoot;
  const screen = (r) => {
    const frame = r?.querySelector(".mkd-frame");
    const root = frame?.querySelector('.mkd-canvas[data-el="MagicCapScreen"]');
    if (!root) return null;
    frame.scrollIntoView({ block: "center" });
    const tools = [...root.querySelectorAll('[data-el="ControlBar"] > [data-el="Tool"]')];
    return {
      frame: { clientWidth: frame.clientWidth, clientHeight: frame.clientHeight, ...box(frame) },
      screen: box(frame.querySelector(".mkd-screen")),
      bg: getComputedStyle(frame.querySelector(".mkd-screen")).backgroundColor,
      fg: getComputedStyle(root).color,
      namebar: box(root.querySelector(':scope > [data-el="NameBar"]')),
      controlbar: box(root.querySelector(':scope > [data-el="ControlBar"]')),
      tools: tools.map(box),
      selectedTool: tools.filter((t) => t.dataset.selected === "true").map((t) => t.querySelector(".mkd-label__title")?.textContent),
      drawer: box(root.querySelector('[data-el="Drawer"]')),
      lesson: box(root.querySelector('[data-el="LessonBox"]')),
      doors: [...root.querySelectorAll('[data-el="Door"]')].map(box),
      wall: [...root.querySelectorAll('[data-el="DeskObject"][data-kind="wall"]')].map(box),
      desk: [...root.querySelectorAll('[data-el="DeskObject"]:not([data-kind="wall"])')].map(box),
    };
  };
  return { desktop: screen(host("magic-cap-desktop")), running: screen(host("magic-cap-running")), hallway: screen(host("magic-cap-hallway")) };
}

test("TC-1: magic-cap draws the 480 x 320 four-grey screen with the name bar, a scene and the control bar of tools (R-PACK-056 C2-C4, C6)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1400, height: 1000 });
  const errors = await open(page, "#pack=magic-cap&tab=examples");
  const summary = await renderPack(page, "magic-cap");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  // the pack's own examples first, in index order (C6)
  expect(summary.patterns.slice(0, 3)).toEqual(["magic-cap-desktop", "magic-cap-running", "magic-cap-hallway"]);
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    await page.evaluate(() => window.packGallery.tab("examples"));
    const s = await page.evaluate(readMagicCap);
    const light = appearance === "light";
    for (const [id, x] of Object.entries(s)) {
      const at = `${appearance} ${id}`;
      // C2: 480 x 320 at two points a pixel; C3, C4: black ink on white paper, inverted in dark
      expect([x.frame.clientWidth, x.frame.clientHeight], at).toEqual([960, 640]);
      expect(x.bg, at).toBe(light ? MC_PAPER : MC_INK);
      expect(x.fg, at).toBe(light ? MC_INK : MC_PAPER);
      // C3: the name bar along the top, the control bar along the bottom, the seven tools left to right in one row
      expect(x.namebar.top - x.screen.top, at).toBeLessThan(2);
      expect(x.screen.bottom - x.controlbar.bottom, at).toBeLessThan(2);
      expect(x.tools.length, at).toBe(7);
      for (let i = 1; i < x.tools.length; i++) {
        expect(x.tools[i].left, at).toBeGreaterThanOrEqual(x.tools[i - 1].right - 0.5);
        expect(Math.abs(x.tools[i].top - x.tools[0].top), at).toBeLessThan(1);
      }
      expect(x.tools[6].right, at).toBeLessThanOrEqual(x.screen.right + 0.5);
    }
    // C3: the desk's wall objects above the objects on the desk top
    const d = s.desktop;
    expect(d.wall.length).toBeGreaterThanOrEqual(3);
    expect(d.desk.length).toBeGreaterThanOrEqual(4);
    expect(Math.max(...d.wall.map((b) => b.bottom))).toBeLessThanOrEqual(Math.min(...d.desk.map((b) => b.top)) + 0.5);
    // C6: the stamper's drawer open just above the control bar, the stamper chosen
    const r = s.running;
    expect(r.selectedTool).toEqual(["Stamper"]);
    expect(r.drawer.bottom).toBeLessThanOrEqual(r.controlbar.top + 0.5);
    expect(r.controlbar.top - r.drawer.bottom).toBeLessThan(4);
    // C3, C6: the hallway's doors in a row between the bars, a lesson box over the scene
    const h = s.hallway;
    expect(h.doors.length).toBeGreaterThanOrEqual(4);
    for (const door of h.doors) {
      expect(door.top).toBeGreaterThanOrEqual(h.namebar.bottom - 0.5);
      expect(door.bottom).toBeLessThanOrEqual(h.controlbar.top + 0.5);
    }
    expect(h.lesson.top).toBeGreaterThanOrEqual(h.namebar.bottom - 0.5);
    expect(h.lesson.right).toBeLessThanOrEqual(h.screen.right + 0.5);
  }
  expect(errors).toEqual([]);
});
