// The retro pack psion in a browser (R-PACK-051 TC-1): the pack's examples are rendered through the gallery page
// (pages/packs.html) and checked through computed styles and geometry. Expected colours are written by hand from the
// requirement's clauses and the pack page's sources: the Series 3a's grey screen #b2b2b2 and its black ink, as
// GUIdebook's screenshots show them, swapped in dark (the Series 3a had no dark mode); the case and the key row
// printed below the screen.
import { expect, test } from "@playwright/test";
import { open, renderPack } from "./gallery-helpers.mjs";

const PS_SCREEN = "rgb(178, 178, 178)";
const PS_INK = "rgb(0, 0, 0)";

/** Geometry and computed styles of the psion system examples, read in the page. */
function readPsion() {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const host = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`)?.shadowRoot;
  const screen = (r) => {
    const frame = r?.querySelector(".mkd-frame");
    const root = frame?.querySelector('.mkd-canvas[data-el="PsionScreen"]');
    if (!root) return null;
    frame.scrollIntoView({ block: "center" });
    const status = root.querySelector(':scope > [data-el="StatusWindow"]');
    const keys = getComputedStyle(frame, "::after");
    const caseBelow = getComputedStyle(frame, "::before");
    const weight = (e) => e && Number(getComputedStyle(e).fontWeight);
    return {
      frame: { clientWidth: frame.clientWidth, clientHeight: frame.clientHeight, ...box(frame) },
      screen: box(frame.querySelector(".mkd-screen")),
      bg: getComputedStyle(frame.querySelector(".mkd-screen")).backgroundColor,
      fg: getComputedStyle(root).color,
      status: box(status),
      clock: !!status?.querySelector('[data-el="StatusClock"]'),
      columns: [...root.querySelectorAll('[data-el="AppColumn"]')].map(box),
      running: [...root.querySelectorAll('[data-state="running"]')].map((e) => weight(e.querySelector(".mkd-label__title") ?? e)),
      selected: [...root.querySelectorAll('[data-el="FileName"][data-selected="true"]')].map((e) => getComputedStyle(e).backgroundColor),
      menuOpen: root.querySelectorAll('[data-el="MenuBar"] .mkd-menu[data-open="true"]').length,
      menubar: box(root.querySelector('[data-el="MenuBar"]')),
      keys: { content: keys.content, mask: keys.maskImage || keys.webkitMaskImage, top: parseFloat(keys.top), height: parseFloat(keys.height), bg: keys.backgroundColor },
      caseBelow: { content: caseBelow.content, bg: caseBelow.backgroundColor },
    };
  };
  return { desktop: screen(host("psion-desktop")), running: screen(host("psion-running")), data: screen(host("psion-data")) };
}

test("TC-1: psion draws the Series 3a's 480 x 160 grey screen, the System screen, the status window and the key row below (R-PACK-051 C2-C5, C7)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1400, height: 1000 });
  const errors = await open(page, "#pack=psion&tab=examples");
  const summary = await renderPack(page, "psion");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  // the pack's own examples first, in index order (C7)
  expect(summary.patterns.slice(0, 3)).toEqual(["psion-desktop", "psion-running", "psion-data"]);
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    await page.evaluate(() => window.packGallery.tab("examples"));
    const s = await page.evaluate(readPsion);
    const light = appearance === "light";
    for (const [id, x] of Object.entries(s)) {
      const at = `${appearance} ${id}`;
      // C2: 480 x 160 at two points a pixel; C3: black on the grey screen, swapped in dark
      expect([x.frame.clientWidth, x.frame.clientHeight], at).toEqual([960, 320]);
      expect(x.bg, at).toBe(light ? PS_SCREEN : PS_INK);
      expect(x.fg, at).toBe(light ? PS_INK : PS_SCREEN);
      // C4: the status window down the right edge, inside the screen, with the clock
      expect(x.status.right, at).toBeLessThanOrEqual(x.screen.right + 0.5);
      expect(x.screen.right - x.status.right, at).toBeLessThan(12);
      expect(x.status.bottom, at).toBeLessThanOrEqual(x.screen.bottom + 0.5);
      expect(x.clock, at).toBe(true);
      // C2: the case and the key row of eight printed icons below the screen, outside the 960 x 320
      expect(x.keys.content, at).not.toBe("none");
      expect(x.keys.mask, at).toContain("svg");
      expect(x.keys.top, at).toBeGreaterThanOrEqual(320);
      expect(x.keys.height, at).toBeGreaterThan(0);
      expect(x.caseBelow.content, at).not.toBe("none");
    }
    // C4: the System screen's columns side by side, running entries bold, the highlight bar inverted
    const d = s.desktop;
    expect(d.columns.length).toBeGreaterThanOrEqual(5);
    for (let i = 1; i < d.columns.length; i++) {
      expect(d.columns[i].left).toBeGreaterThanOrEqual(d.columns[i - 1].right - 0.5);
      expect(Math.abs(d.columns[i].top - d.columns[0].top)).toBeLessThan(1);
    }
    for (const c of d.columns) expect(c.right).toBeLessThanOrEqual(d.status.left + 0.5);
    expect(d.running.length).toBeGreaterThanOrEqual(2);
    for (const w of d.running) expect(w).toBeGreaterThanOrEqual(700);
    expect(d.selected).toEqual([light ? PS_INK : PS_SCREEN]);
    // C5: Agenda's menu bar dropped at the top centre, one menu open
    const r = s.running;
    expect(r.menuOpen).toBe(1);
    expect(r.menubar.top - r.screen.top).toBeLessThan(40);
    expect(Math.abs((r.menubar.left + r.menubar.right) / 2 - (r.screen.left + r.screen.right) / 2)).toBeLessThan(120);
  }
  expect(errors).toEqual([]);
});
