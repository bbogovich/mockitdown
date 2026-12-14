// The retro pack lisa in a browser, as its requirement's test cases name it: the pack's examples and element
// samples are rendered through the gallery page (pages/packs.html) and checked through computed styles and
// geometry. Expected colours are written by hand from the requirement's clauses.
import { expect, test } from "@playwright/test";
import { open, renderPack } from "./gallery-helpers.mjs";

// lisa: the Apple Lisa and its Office System 1.0 (1983) on the 1-bit 720 x 364 screen (R-PACK-008.C16, C17)
const LISA_BLACK = "rgb(0, 0, 0)";
const LISA_WHITE = "rgb(255, 255, 255)";

/** Geometry and computed styles of the lisa examples, read in the page. */
function readLisa() {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const host = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`)?.shadowRoot;
  const screen = (r) => {
    const frame = r?.querySelector(".mkd-frame");
    if (!frame) return null;
    const desktop = frame.querySelector('.mkd-zstack[data-el="Desktop"]');
    const windows = [...desktop.querySelectorAll(':scope > .mkd-card:is([data-el="DocumentWindow"], [data-el="FolderWindow"])')].map((w) => {
      const title = w.querySelector(":scope > .mkd-card__header .mkd-card__title");
      const ts = getComputedStyle(title);
      return { title: title.textContent, active: w.dataset.state !== "inactive", ...box(w), titleBg: ts.backgroundColor, titleFg: ts.color,
        titleImage: ts.backgroundImage, titleCentre: (box(title).left + box(title).right) / 2 };
    });
    const icons = [...desktop.querySelectorAll(':scope > .mkd-label[data-el="DesktopIcon"]')].map((i) => {
      const p = getComputedStyle(i, "::before");
      return { name: i.querySelector(".mkd-label__title")?.textContent, ...box(i), open: i.dataset.state === "open",
        bg: p.backgroundColor, image: p.backgroundImage, border: p.borderTopColor };
    });
    const shortcuts = [...frame.querySelectorAll(".mkd-menuitem__shortcut")].map((s) => {
      const p = getComputedStyle(s, "::before");
      return { text: s.textContent, mask: p.maskImage || p.webkitMaskImage, bg: p.backgroundColor, w: parseFloat(p.width) };
    });
    return {
      frame: { clientWidth: frame.clientWidth, clientHeight: frame.clientHeight },
      screen: box(frame.querySelector(".mkd-screen")),
      menubar: box(frame.querySelector('.mkd-toolbar[data-el="MenuBar"]')),
      menus: [...frame.querySelectorAll('.mkd-toolbar[data-el="MenuBar"] .mkd-menu > .mkd-menu__trigger')].map((m) => m.textContent.trim()),
      desktopImage: getComputedStyle(desktop).backgroundImage,
      windows, icons, shortcuts,
      apples: [...frame.querySelectorAll('svg[data-icon="lisa:appleLogo"]')].length,
      tools: frame.querySelectorAll('[data-el="Tool"]').length,
      canvas: !!frame.querySelector(".mkd-canvas"),
      cells: frame.querySelectorAll(".mkd-spreadsheet__cell").length,
      text: frame.textContent,
    };
  };
  return { desktop: screen(host("lisa-desktop")), running: screen(host("lisa-running")), draw: screen(host("lisa-draw")) };
}

test("TC-2: lisa shows the Desktop Manager, LisaWrite over LisaCalc and LisaDraw (R-PACK-008 C10, C16, C17)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1400, height: 1000 });
  const errors = await open(page, "#pack=lisa&tab=examples");
  const summary = await renderPack(page, "lisa");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  // the pack's own examples first, in index order
  expect(summary.patterns.slice(0, 3)).toEqual(["lisa-desktop", "lisa-running", "lisa-draw"]);
  await page.evaluate(() => window.packGallery.tab("examples"));
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    const s = await page.evaluate(readLisa);
    const [ink, paper] = appearance === "light" ? [LISA_BLACK, LISA_WHITE] : [LISA_WHITE, LISA_BLACK];
    for (const [id, x] of Object.entries(s)) {
      // the whole 720 x 364 screen (R-DEV-001.C4), the menu bar across its top, no Apple menu
      expect(x.frame, id).toEqual({ clientWidth: 720, clientHeight: 364 });
      expect(x.menubar.top - x.screen.top, id).toBeLessThan(1);
      expect(x.menubar.width, id).toBeGreaterThan(716);
      expect(x.menus[0], id).toBe("File/Print");
      // the grey desktop: the 50 % dither of black and white
      expect(x.desktopImage, id).toContain("repeating-conic-gradient");
      // the icons stand along the bottom of the desktop
      const iconsTop = Math.min(...x.icons.map((i) => i.top));
      expect(x.icons.length, id).toBeGreaterThanOrEqual(5);
      for (const i of x.icons) {
        expect(i.bottom, `${id} ${i.name}`).toBeLessThanOrEqual(x.screen.bottom + 0.5);
        expect(i.top, `${id} ${i.name}`).toBeGreaterThan(x.screen.bottom - 80);
        // an opened object stays on the desktop as a white silhouette, without its outline
        if (i.open) expect([i.bg, i.image, i.border], `${id} ${i.name}`).toEqual([paper, "none", paper]);
      }
      expect(x.icons.map((i) => i.name), id).toEqual(expect.arrayContaining(["Wastebasket", "Preferences", "Clipboard", "Profile"]));
      // the windows lie inside the screen, below the menu bar and above the icons; one is active, its title
      // reversed at the centre of the title bar between stripes, the others' titles plain
      for (const w of x.windows) {
        expect(w.left, `${id} ${w.title}`).toBeGreaterThanOrEqual(x.screen.left);
        expect(w.right, `${id} ${w.title}`).toBeLessThanOrEqual(x.screen.right);
        expect(w.top, `${id} ${w.title}`).toBeGreaterThanOrEqual(x.menubar.bottom - 0.5);
        expect(w.bottom, `${id} ${w.title}`).toBeLessThanOrEqual(iconsTop);
        expect(Math.abs(w.titleCentre - (w.left + w.right) / 2), `${id} ${w.title}`).toBeLessThan(10);
        if (w.active) {
          expect([w.titleBg, w.titleFg], `${id} ${w.title}`).toEqual([ink, paper]);
          expect(w.titleImage, `${id} ${w.title}`).toContain("linear-gradient");
        } else {
          expect([w.titleBg, w.titleFg], `${id} ${w.title}`).toEqual([paper, ink]);
        }
      }
      expect(x.windows.filter((w) => w.active).length, id).toBe(1);
    }
    // the desktop: the Profile open in its window, its icon a ghost
    expect(s.desktop.menus).toEqual(["File/Print", "Edit", "View", "Disk"]);
    expect(s.desktop.windows.map((w) => w.title)).toEqual(["Profile"]);
    expect(s.desktop.icons.filter((i) => i.open).map((i) => i.name)).toEqual(["Profile"]);
    expect(s.desktop.text).toContain("blocks free");
    // running: LisaWrite's document active over LisaCalc's, both icons ghosts; the Apple key twice in LisaCalc
    expect(s.running.menus).toEqual(["File/Print", "Edit", "Search", "Type Style", "Format", "Page Layout"]);
    expect(s.running.windows.map((w) => [w.title, w.active])).toEqual([["Sales Forecast", false], ["Sales Memo", true]]);
    expect(s.running.icons.filter((i) => i.open).map((i) => i.name)).toEqual(["Sales Memo", "Sales Forecast"]);
    expect(s.running.apples).toBe(2);
    expect(s.running.cells).toBeGreaterThanOrEqual(40);
    // LisaDraw: the tool palette, the dotted canvas, Edit pulled down with the Apple key before a shortcut
    expect(s.draw.menus).toEqual(["File/Print", "Edit", "Type Style", "Page Layout", "Arrangement", "Lines", "Shades"]);
    expect(s.draw.windows.map((w) => w.title)).toEqual(["Office Plan"]);
    expect(s.draw.tools).toBeGreaterThanOrEqual(9);
    expect(s.draw.canvas).toBe(true);
    expect(s.draw.shortcuts.map((c) => c.text)).toEqual(["D"]);
    for (const c of s.draw.shortcuts) {
      expect(c.mask).toContain("data:image/svg+xml");
      expect(c.bg).toBe(ink);
      expect(c.w).toBeGreaterThan(6);
    }
  }
  expect(errors).toEqual([]);
});
