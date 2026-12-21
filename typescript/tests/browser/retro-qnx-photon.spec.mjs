// The retro pack qnx-photon in a browser (R-PACK-053 TC-1): the pack's examples are rendered through the gallery page
// (pages/packs.html) and checked through computed styles and geometry. Expected colours are written by hand from the
// pack page's sources (GUIdebook's screenshots of QNX 6.2.1): the 1024 x 768 screen, the lavender desktop, the shelf
// down the right edge, the taskbar along the bottom, the focused window's blue title bar and the pale one of the
// others; in dark the greys turn round and the desktop and the blue title bars are kept (Photon had no dark mode).
import { expect, test } from "@playwright/test";
import { open, renderPack } from "./gallery-helpers.mjs";

const DESKTOP = "rgb(176, 178, 217)";
const TITLE_TOP = "rgb(102, 149, 233)";
const TITLE_OFF_TOP = "rgb(187, 203, 227)";
const PANEL = { light: "rgb(217, 217, 217)", dark: "rgb(38, 38, 38)" };

/** Geometry and computed styles of the qnx-photon system examples, read in the page. */
function readPhoton() {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) =>
    ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const host = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`)?.shadowRoot;
  const screen = (r) => {
    const frame = r?.querySelector(".mkd-frame");
    const root = frame?.querySelector('[data-el="Desktop"]');
    if (!root) return null;
    frame.scrollIntoView({ block: "center" });
    const shelf = root.querySelector('[data-el="Shelf"]');
    const taskbar = root.querySelector('[data-el="Taskbar"]');
    return {
      frame: { clientWidth: frame.clientWidth, clientHeight: frame.clientHeight, ...box(frame) },
      bg: getComputedStyle(root).backgroundColor,
      shelf: { ...box(shelf), bg: getComputedStyle(shelf).backgroundColor },
      taskbar: { ...box(taskbar), bg: getComputedStyle(taskbar).backgroundColor },
      launch: box(root.querySelector('[data-el="LaunchMenu"]')),
      menuOpen: [...root.querySelectorAll(
        '[data-el="LaunchMenu"] [data-el="MenuItem"], [data-el="LaunchMenu"] .mkd-menuitem')]
        .filter((e) => e.getBoundingClientRect().height > 0).map((e) => e.textContent.trim()),
      windows: [...root.querySelectorAll('[data-el="Window"]')].map((w) => ({
        focused: w.getAttribute("data-state") === "focused",
        title: getComputedStyle(w.querySelector(":scope > .mkd-card__header")).backgroundImage,
        ...box(w),
      })),
    };
  };
  return {
    desktop: screen(host("qnx-photon-desktop")),
    running: screen(host("qnx-photon-running")),
    fileManager: screen(host("qnx-photon-file-manager")),
  };
}

test("TC-1: qnx-photon draws Photon's 1024 x 768 screen, the shelf, the taskbar and pwm's windows "
  + "(R-PACK-053 C2-C5)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1400, height: 1000 });
  const errors = await open(page, "#pack=qnx-photon&tab=examples");
  const summary = await renderPack(page, "qnx-photon");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  // the pack's own examples first, in index order
  expect(summary.patterns.slice(0, 3)).toEqual(["qnx-photon-desktop", "qnx-photon-running", "qnx-photon-file-manager"]);
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    await page.evaluate(() => window.packGallery.tab("examples"));
    const s = await page.evaluate(readPhoton);
    for (const [id, x] of Object.entries(s)) {
      const at = `${appearance} ${id}`;
      expect(x, at).not.toBeNull();
      // C2: the whole 1024 x 768 screen; C5: the lavender desktop in both appearances
      expect([x.frame.clientWidth, x.frame.clientHeight], at).toEqual([1024, 768]);
      expect(x.bg, at).toBe(DESKTOP);
      // C3: the shelf down the right edge, above the taskbar along the bottom, both in the panel grey
      expect(x.frame.right - x.shelf.right, at).toBeLessThan(2);
      expect(x.shelf.right, at).toBeLessThanOrEqual(x.frame.right + 0.5);
      expect(x.shelf.bottom, at).toBeLessThanOrEqual(x.taskbar.top + 0.5);
      expect(x.frame.bottom - x.taskbar.bottom, at).toBeLessThan(2);
      expect(x.taskbar.width, at).toBeGreaterThan(1000);
      expect(x.taskbar.bg, at).toBe(PANEL[appearance]);
      // C3: the Launch button at the left of the taskbar
      expect(x.launch.left - x.taskbar.left, at).toBeLessThan(12);
      // C3, C5: one window with the focus, its title bar the blue gradient; the others pale
      expect(x.windows.filter((w) => w.focused).length, at).toBe(1);
      for (const w of x.windows) {
        expect(w.title, at).toContain("linear-gradient");
        expect(w.title, at).toContain(w.focused ? TITLE_TOP : TITLE_OFF_TOP);
        expect(w.right, at).toBeLessThanOrEqual(x.shelf.left + 0.5);
      }
    }
    // C3: the Launch menu open upward over the taskbar with pwm's desktop menu
    expect(s.running.menuOpen).toEqual(expect.arrayContaining(["Terminal", "Shutdown..."]));
    expect(s.desktop.menuOpen).toEqual([]);
    expect(s.running.windows.length).toBe(2);
  }
  expect(errors).toEqual([]);
});
