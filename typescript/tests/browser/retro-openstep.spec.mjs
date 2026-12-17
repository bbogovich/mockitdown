// The retro pack openstep in a browser (R-PACK-050 TC-1): the pack's examples are rendered through the gallery page
// (pages/packs.html) and checked through computed styles and geometry. Expected colours are written by hand from
// the requirement's clauses and the pack page's sources: the Application Kit's greys for frames, menus and
// controls (NSColor lightGray 2/3, darkGray 1/3), the workspace's blue-grey #555577 measured in OPENSTEP 4.2
// screenshots, and the icons in colour.
import { expect, test } from "@playwright/test";
import { open, renderPack } from "./gallery-helpers.mjs";

const OS_BLACK = "rgb(0, 0, 0)";
const OS_DARK = "rgb(85, 85, 85)";
const OS_LIGHT = "rgb(170, 170, 170)";
const OS_WHITE = "rgb(255, 255, 255)";
const OS_WORKSPACE = "rgb(85, 85, 119)";

/** Geometry, computed styles and icon fills of the openstep system examples, read in the page. */
function readOpenstepSystem() {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const host = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`)?.shadowRoot;
  const greys = new Set(["#000", "#000000", "#fff", "#ffffff", "#555", "#555555", "#aaa", "#aaaaaa", "#ddd", "#dddddd", "currentcolor"]);
  const screen = (r) => {
    const frame = r?.querySelector(".mkd-frame");
    if (!frame) return null;
    frame.scrollIntoView({ block: "center" });
    const ws = frame.querySelector('.mkd-canvas[data-el="Workspace"]');
    const cards = ws ? [...ws.querySelectorAll(":scope > .mkd-card")] : [];
    const windows = cards.filter((c) => ["key", "main", "inactive"].includes(c.dataset.variant)).map((w) => {
      const header = w.querySelector(":scope > .mkd-card__header");
      return { title: w.querySelector(".mkd-card__title")?.textContent, key: w.dataset.variant === "key", ...box(w),
        headerBg: getComputedStyle(header).backgroundColor };
    });
    const menus = cards.filter((c) => ["menu", "torn"].includes(c.dataset.variant)).map((m) => ({
      title: m.querySelector(".mkd-card__title")?.textContent, ...box(m),
      cellBg: getComputedStyle(m.querySelector(".mkd-menuitem")).backgroundColor }));
    const dock = ws?.querySelector(':scope > .mkd-vstack[data-el="Dock"]');
    const tiles = dock ? [...dock.querySelectorAll(':scope > .mkd-button[data-el="DockTile"]')].map((t) => t.querySelector("[data-icon]")?.getAttribute("data-icon")) : [];
    // whether an icon is drawn in a colour other than black, white and the greys
    const coloured = (svg) => [...svg.querySelectorAll("[fill]")].map((p) => p.getAttribute("fill").toLowerCase()).some((f) => !greys.has(f) && f !== "none");
    const icons = [...frame.querySelectorAll('svg[data-icon^="openstep:"]')].map((s) => [s.getAttribute("data-icon"), coloured(s)]);
    return {
      frame: { clientWidth: frame.clientWidth, clientHeight: frame.clientHeight },
      screen: box(frame.querySelector(".mkd-screen")),
      desktop: ws && getComputedStyle(ws).backgroundColor,
      windows, menus, dock: box(dock), tiles, icons,
    };
  };
  return { desktop: screen(host("openstep-desktop")), running: screen(host("openstep-running")),
    builder: screen(host("openstep-project-builder")) };
}

test("TC-1: openstep keeps nextstep's grey frames and draws its icons and workspace in colour (R-PACK-050 C3, C4, C5, C7, C8)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1800, height: 1000 });
  const errors = await open(page, "#pack=openstep&tab=examples");
  const summary = await renderPack(page, "openstep");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  // the pack's own examples first, in index order (C7)
  expect(summary.patterns.slice(0, 3)).toEqual(["openstep-desktop", "openstep-running", "openstep-project-builder"]);
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    await page.evaluate(() => window.packGallery.tab("examples"));
    const s = await page.evaluate(readOpenstepSystem);
    const light = appearance === "light";
    for (const [id, x] of Object.entries(s)) {
      const at = `${appearance} ${id}`;
      // the 1120 x 832 colour screen (C3); the workspace keeps its blue-grey in both appearances (C4, C5)
      expect(x.frame, at).toEqual({ clientWidth: 1120, clientHeight: 832 });
      expect(x.desktop, at).toBe(OS_WORKSPACE);
      // the title bars and menu cells stay grey, turned round in dark (C4, C5)
      for (const w of x.windows) {
        expect(w.headerBg, `${at} ${w.title}`).toBe(w.key ? (light ? OS_BLACK : OS_WHITE) : (light ? OS_LIGHT : OS_DARK));
        expect(w.left, `${at} ${w.title}`).toBeGreaterThanOrEqual(x.screen.left - 0.5);
        expect(w.right, `${at} ${w.title}`).toBeLessThanOrEqual(x.dock.left + 0.5);
        expect(w.bottom, `${at} ${w.title}`).toBeLessThanOrEqual(x.screen.bottom + 0.5);
      }
      for (const m of x.menus) expect(m.cellBg, `${at} ${m.title}`).toBe(light ? OS_LIGHT : OS_DARK);
      expect(x.windows.filter((w) => w.key).length, at).toBe(1);
      // the Dock at the right edge, the NeXT logo in colour on its first tile, the Recycler at its foot (C8)
      expect(Math.abs(x.dock.right - x.screen.right), at).toBeLessThan(1.5);
      expect(x.tiles[0], at).toBe("openstep:nextLogo");
      expect(x.tiles[x.tiles.length - 1], at).toBe("openstep:recycler");
      // the Workspace's icons in colour (C4)
      const coloured = Object.fromEntries(x.icons);
      for (const icon of ["openstep:nextLogo", "openstep:recycler", "openstep:clock"]) expect(coloured[icon], `${at} ${icon}`).toBe(true);
    }
    const desktopIcons = Object.fromEntries(s.desktop.icons);
    for (const icon of ["openstep:folder", "openstep:home", "openstep:computer", "openstep:picture"]) expect(desktopIcons[icon], `${appearance} ${icon}`).toBe(true);
  }
  expect(errors).toEqual([]);
});
