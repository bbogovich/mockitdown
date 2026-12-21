// The retro pack globalview in a browser (R-PACK-055 TC-1): the pack's examples are rendered through the gallery
// page (pages/packs.html) and checked through computed styles and geometry. Expected colours are written by hand
// from the pack page's sources (Xerox's GlobalView 2.1 manuals of January 1996 and Toastytech's screenshots): the
// 1024 x 768 screen, the violet workspace, the message area across the top, the commands in each window's header and
// a coloured window's header in its colour; in dark the greys turn round and the colours are kept (GlobalView had no
// dark mode).
import { expect, test } from "@playwright/test";
import { open, renderPack } from "./gallery-helpers.mjs";

const VIOLET = "rgb(208, 0, 208)";
const GREEN = "rgb(0, 168, 0)";
const PAPER = { light: "rgb(255, 255, 255)", dark: "rgb(0, 0, 0)" };
// the Outbasket as Toastytech's screenshot shows it: a purple tile, a yellow outline, a white name (#258)
const OUTBASKET = { bg: "rgb(160, 0, 160)", border: "rgb(255, 255, 0)", name: "rgb(255, 255, 255)" };

/** Geometry and computed styles of the globalview system examples, read in the page. */
function readGlobalView() {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const host = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`)?.shadowRoot;
  const screen = (r) => {
    const frame = r?.querySelector(".mkd-frame");
    const root = frame?.querySelector('[data-el="Workspace"]');
    if (!root) return null;
    frame.scrollIntoView({ block: "center" });
    const area = root.querySelector('[data-el="MessageArea"]');
    return {
      frame: { clientWidth: frame.clientWidth, clientHeight: frame.clientHeight, ...box(frame) },
      bg: getComputedStyle(root).backgroundColor,
      area: { ...box(area), bg: getComputedStyle(area).backgroundColor },
      outbasket: [...root.querySelectorAll('[data-el="DesktopIcon"][data-color="purple"]')].map((t) => ({
        bg: getComputedStyle(t).backgroundColor,
        border: getComputedStyle(t).borderTopColor,
        name: getComputedStyle(t.querySelector(".mkd-label__title")).color,
      })),
      windows: [...root.querySelectorAll('.mkd-card:is([data-el="Window"], [data-el="PropertySheet"], [data-el="OptionSheet"])')].map((w) => {
        const header = w.querySelector(":scope > .mkd-card__header");
        return {
          color: w.getAttribute("data-color"),
          header: getComputedStyle(header).backgroundColor,
          commands: [...header.querySelectorAll('[data-el="WindowCommand"]')].map((c) => c.textContent.trim()),
          ...box(w),
        };
      }),
    };
  };
  return {
    desktop: screen(host("globalview-desktop")),
    running: screen(host("globalview-running")),
    mail: screen(host("globalview-mail")),
  };
}

test("TC-1: globalview draws GlobalView 2.1's 1024 x 768 workspace, the message area across the top and its windows (R-PACK-055 C2-C5)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1400, height: 1000 });
  const errors = await open(page, "#pack=globalview&tab=examples");
  const summary = await renderPack(page, "globalview");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  // the pack's own examples first, in index order
  expect(summary.patterns.slice(0, 3)).toEqual(["globalview-desktop", "globalview-running", "globalview-mail"]);
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    await page.evaluate(() => window.packGallery.tab("examples"));
    const s = await page.evaluate(readGlobalView);
    for (const [id, x] of Object.entries(s)) {
      const at = `${appearance} ${id}`;
      expect(x, at).not.toBeNull();
      // C2: the whole 1024 x 768 screen; C3, C4: the violet workspace in both appearances
      expect([x.frame.clientWidth, x.frame.clientHeight], at).toEqual([1024, 768]);
      expect(x.bg, at).toBe(VIOLET);
      // C3: the message area across the top, the whole width, on paper
      expect(x.area.top - x.frame.top, at).toBeLessThan(2);
      expect(x.area.width, at).toBeGreaterThan(1000);
      expect(x.area.height, at).toBeLessThan(26);
      expect(x.area.bg, at).toBe(PAPER[appearance]);
      // C3: every window below the message area, with its commands in its header
      expect(x.windows.length, at).toBeGreaterThan(0);
      for (const w of x.windows) {
        expect(w.top, at).toBeGreaterThanOrEqual(x.area.bottom - 0.5);
        expect(w.commands.length, at).toBeGreaterThan(0);
        if (w.color === "green") expect(w.header, at).toBe(GREEN);
      }
      // C3: the Outbasket's name white on its purple tile in its yellow outline, in both appearances (#258)
      expect(x.outbasket.length, at).toBe(1);
      for (const t of x.outbasket) expect(t, at).toEqual(OUTBASKET);
    }
    // C6: the document open for editing has its green header and Save & Edit; the property sheet over it
    expect(s.running.windows.some((w) => w.color === "green" && w.commands.includes("Save & Edit"))).toBe(true);
    expect(s.running.windows.some((w) => w.commands.includes("Done"))).toBe(true);
  }
  expect(errors).toEqual([]);
});
