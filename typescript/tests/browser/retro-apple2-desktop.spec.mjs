// The retro pack apple2-desktop in a browser (R-PACK-052 TC-1): the pack's examples are rendered through the gallery
// page (pages/packs.html) and checked through computed styles and geometry. Expected colours are written by hand from
// the requirement's clauses and the pack page's sources: double high resolution in black and white, black on white,
// swapped in dark (DeskTop had no dark mode); the 560 x 192 screen drawn at 560 x 384 with each row doubled.
import { expect, test } from "@playwright/test";
import { open, renderPack } from "./gallery-helpers.mjs";

const BLACK = "rgb(0, 0, 0)";
const WHITE = "rgb(255, 255, 255)";

/** Geometry and computed styles of the apple2-desktop system examples, read in the page. */
function readDeskTop() {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const host = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`)?.shadowRoot;
  const screen = (r) => {
    const frame = r?.querySelector(".mkd-frame");
    const root = frame?.querySelector('[data-el="Desktop"]');
    if (!root) return null;
    frame.scrollIntoView({ block: "center" });
    const menubar = root.querySelector('[data-el="MenuBar"]');
    const header = (w) => w.querySelector(":scope > .mkd-card__header");
    return {
      frame: { clientWidth: frame.clientWidth, clientHeight: frame.clientHeight, ...box(frame) },
      bg: getComputedStyle(frame.querySelector(".mkd-screen") ?? frame).backgroundColor,
      fg: getComputedStyle(root).color,
      menubar: box(menubar),
      menuText: menubar.textContent.replace(/\s+/g, " "),
      menuOpen: root.querySelectorAll('[data-el="MenuBar"] .mkd-menu[data-open="true"]').length,
      volumes: [...root.querySelectorAll('[data-kind="volume"]')].map(box),
      trash: box(root.querySelector('[data-el="TrashIcon"]')),
      windows: [...root.querySelectorAll('[data-el="DiskWindow"]')].map((w) => ({
        inactive: w.getAttribute("data-state") === "inactive",
        stripes: getComputedStyle(header(w)).backgroundImage,
        ...box(w),
      })),
      progress: !!frame.querySelector('.mkd-progress'),
    };
  };
  return {
    desktop: screen(host("apple2-desktop-desktop")),
    running: screen(host("apple2-desktop-running")),
    calculator: screen(host("apple2-desktop-calculator")),
  };
}

test("TC-1: apple2-desktop draws DeskTop's 560 x 192 black-and-white screen, its menu bar, windows, volumes and Trash (R-PACK-052 C2-C5)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1400, height: 1000 });
  const errors = await open(page, "#pack=apple2-desktop&tab=examples");
  const summary = await renderPack(page, "apple2-desktop");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  // the pack's own examples first, in index order
  expect(summary.patterns.slice(0, 3)).toEqual(["apple2-desktop-desktop", "apple2-desktop-running", "apple2-desktop-calculator"]);
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    await page.evaluate(() => window.packGallery.tab("examples"));
    const s = await page.evaluate(readDeskTop);
    const light = appearance === "light";
    for (const [id, x] of Object.entries(s)) {
      const at = `${appearance} ${id}`;
      expect(x, at).not.toBeNull();
      // C2: 560 x 192 drawn at 560 x 384; C3: black on white, swapped in dark
      expect([x.frame.clientWidth, x.frame.clientHeight], at).toEqual([560, 384]);
      expect(x.bg, at).toBe(light ? WHITE : BLACK);
      expect(x.fg, at).toBe(light ? BLACK : WHITE);
      // C4: the menu bar across the top, File to Selector in order
      expect(x.menubar.top - x.frame.top, at).toBeLessThan(4);
      expect(x.menubar.width, at).toBeGreaterThan(540);
      const order = ["File", "View", "Special", "Startup", "Selector"].map((m) => x.menuText.indexOf(m));
      for (const i of order) expect(i, at).toBeGreaterThanOrEqual(0);
      expect([...order].sort((a, b) => a - b), at).toEqual(order);
      // C4: the volumes down the right edge, the Trash at the bottom right, all inside the screen
      expect(x.volumes.length, at).toBeGreaterThanOrEqual(2);
      for (const v of x.volumes) {
        expect(x.frame.right - v.right, at).toBeLessThan(24);
        expect(v.right, at).toBeLessThanOrEqual(x.frame.right + 0.5);
      }
      for (let i = 1; i < x.volumes.length; i++) expect(x.volumes[i].top, at).toBeGreaterThanOrEqual(x.volumes[i - 1].bottom - 0.5);
      expect(x.frame.right - x.trash.right, at).toBeLessThan(24);
      expect(x.frame.bottom - x.trash.bottom, at).toBeLessThan(24);
      expect(x.trash.top, at).toBeGreaterThan(x.volumes.at(-1).bottom);
    }
    // C4: the active window's title bar striped, the inactive one plain
    for (const id of ["desktop", "running"]) {
      const w = s[id].windows;
      expect(w.length, id).toBeGreaterThanOrEqual(1);
      for (const win of w) {
        if (win.inactive) expect(win.stripes, id).toBe("none");
        else expect(win.stripes, id).toContain("repeating-linear-gradient");
      }
    }
    expect(s.desktop.windows.filter((w) => !w.inactive).length).toBe(1);
    expect(s.desktop.windows.filter((w) => w.inactive).length).toBe(1);
    // C4: the File menu pulled down with the open-apple letters; the copy's progress bar
    expect(s.running.menuOpen).toBe(1);
    expect(s.running.menuText).toContain("⌘Y");
    expect(s.running.progress).toBe(true);
  }
  expect(errors).toEqual([]);
});
