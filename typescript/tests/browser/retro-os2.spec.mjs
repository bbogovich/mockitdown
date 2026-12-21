// The retro pack os2 in a browser (R-PACK-054 TC-1): the pack's examples are rendered through the gallery page
// (pages/packs.html) and checked through computed styles and geometry. Expected colours are written by hand from the
// pack page's sources (GUIdebook's screenshots of OS/2 Warp 4): the 640 x 480 screen, the blue desktop, the WarpCenter
// along the top, the focused window's blue title bar and the grey one of the others; in dark the greys turn round
// and the desktop and the blue title bar are kept (Warp 4 had no dark mode).
import { expect, test } from "@playwright/test";
import { open, renderPack } from "./gallery-helpers.mjs";

const DESKTOP = "rgb(0, 0, 170)";
const TITLE = "rgb(40, 0, 170)";
const TITLE_OFF = { light: "rgb(130, 130, 130)", dark: "rgb(125, 125, 125)" };
const PANEL = { light: "rgb(207, 207, 207)", dark: "rgb(48, 48, 48)" };

/** The WCAG contrast ratio of two computed colours, "rgb(r, g, b)". */
function contrast(a, b) {
  const lum = (css) => {
    const [r, g, bl] = css.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number)
      .map((v) => v / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** Geometry and computed styles of the os2 system examples, read in the page. */
function readOs2() {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) =>
    ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const host = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`)?.shadowRoot;
  const screen = (r) => {
    const frame = r?.querySelector(".mkd-frame");
    const root = frame?.querySelector('[data-el="Desktop"]');
    if (!root) return null;
    frame.scrollIntoView({ block: "center" });
    const center = root.querySelector('[data-el="WarpCenter"]');
    return {
      frame: { clientWidth: frame.clientWidth, clientHeight: frame.clientHeight, ...box(frame) },
      bg: getComputedStyle(root).backgroundImage,
      center: { ...box(center), bg: getComputedStyle(center).backgroundColor },
      // the WarpCenter's search button: its glyph's size and the colours of its ring and handle (#258)
      find: [...center.querySelectorAll("svg")]
        .filter((g) => g.querySelector('path[d="M9.6 9.6l4.6 4.6"]')).map((g) => ({
        width: g.getBoundingClientRect().width,
        ring: getComputedStyle(g.querySelector("circle")).stroke,
        handle: getComputedStyle(g.querySelector('path[d="M9.6 9.6l4.6 4.6"]')).stroke,
      })),
      listOpen: [...root.querySelectorAll(
        '[data-el="WindowList"] .mkd-menu__popup .mkd-menuitem, [data-el="WindowList"] [data-el="MenuItem"]')]
        .filter((e) => e.getBoundingClientRect().height > 0).map((e) => e.textContent.trim()),
      windows: [...root.querySelectorAll('[data-el="Window"], [data-el="Folder"]')].map((w) => ({
        focused: w.getAttribute("data-state") === "focused",
        title: getComputedStyle(w.querySelector(":scope > .mkd-card__header .mkd-card__titles")).backgroundColor,
        ...box(w),
      })),
    };
  };
  return {
    desktop: screen(host("os2-desktop")),
    running: screen(host("os2-running")),
    drives: screen(host("os2-drives")),
  };
}

test("TC-1: os2 draws Warp 4's 640 x 480 screen, the WarpCenter along the top and the Workplace Shell's windows "
  + "(R-PACK-054 C2-C5)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1400, height: 1000 });
  const errors = await open(page, "#pack=os2&tab=examples");
  const summary = await renderPack(page, "os2");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  // the pack's own examples first, in index order
  expect(summary.patterns.slice(0, 3)).toEqual(["os2-desktop", "os2-running", "os2-drives"]);
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    await page.evaluate(() => window.packGallery.tab("examples"));
    const s = await page.evaluate(readOs2);
    for (const [id, x] of Object.entries(s)) {
      const at = `${appearance} ${id}`;
      expect(x, at).not.toBeNull();
      // C2: the whole 640 x 480 screen; C4: the blue desktop in both appearances
      expect([x.frame.clientWidth, x.frame.clientHeight], at).toEqual([640, 480]);
      expect(x.bg, at).toContain("linear-gradient");
      expect(x.bg, at).toContain(DESKTOP);
      // C3: the WarpCenter along the top, the whole width, in the panel grey
      expect(x.center.top - x.frame.top, at).toBeLessThan(2);
      expect(x.center.width, at).toBeGreaterThan(630);
      expect(x.center.height, at).toBeLessThan(30);
      expect(x.center.bg, at).toBe(PANEL[appearance]);
      // C3, C4: the search glyph at 16 px keeps its ring and handle against the WarpCenter's grey (#258)
      expect(x.find.length, at).toBe(1);
      for (const g of x.find) {
        expect(g.width, at).toBe(16);
        expect(contrast(g.ring, x.center.bg), `${at} ring ${g.ring}`).toBeGreaterThanOrEqual(3);
        expect(contrast(g.handle, x.center.bg), `${at} handle ${g.handle}`).toBeGreaterThanOrEqual(3);
      }
      // C3, C4: one window with the focus, its title bar blue; the others grey; all below the WarpCenter
      expect(x.windows.filter((w) => w.focused).length, at).toBe(1);
      for (const w of x.windows) {
        expect(w.title, at).toBe(w.focused ? TITLE : TITLE_OFF[appearance]);
        expect(w.top, at).toBeGreaterThanOrEqual(x.center.bottom - 0.5);
      }
    }
    // C6: the window list open from the WarpCenter, one line per window
    expect(s.running.listOpen).toEqual(expect.arrayContaining(["OS/2 Window", "Mouse - Properties"]));
    expect(s.desktop.listOpen).toEqual([]);
    expect(s.running.windows.length).toBe(2);
  }
  expect(errors).toEqual([]);
});
