// The retro pack mac-classic in a browser, as its requirement's test cases name it: the pack's examples and element
// samples are rendered through the gallery page (pages/packs.html) and checked through computed styles and
// geometry. Expected colours are written by hand from the requirement's clauses.
import { expect, test } from "@playwright/test";
import { open, renderPack } from "./gallery-helpers.mjs";

// mac-classic: the black-and-white Macintosh, System 1 to System 6, on the 512 x 342 screen (R-PACK-008.C18, C19)
const MAC_BLACK = "rgb(0, 0, 0)";
const MAC_WHITE = "rgb(255, 255, 255)";

/** Geometry and computed styles of the mac-classic examples, read in the page. */
function readMacClassic() {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const host = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`)?.shadowRoot;
  const screen = (r) => {
    const frame = r?.querySelector(".mkd-frame");
    if (!frame) return null;
    const desktop = frame.querySelector('.mkd-zstack[data-el="Desktop"]');
    const apple = frame.querySelector('.mkd-menu[data-el="AppleMenu"] > .mkd-menu__trigger');
    const logo = apple && getComputedStyle(apple.querySelector(".mkd-button__label"));
    const windows = desktop ? [...desktop.querySelectorAll(":scope > .mkd-card")].map((w) => {
      const header = w.querySelector(":scope > .mkd-card__header");
      return { title: w.querySelector(":scope > .mkd-card__header .mkd-card__title")?.textContent, el: w.dataset.el,
        active: w.dataset.state !== "inactive", ...box(w), headerImage: header ? getComputedStyle(header).backgroundImage : "" };
    }) : [];
    const icons = desktop ? [...desktop.querySelectorAll(':scope > .mkd-label[data-el="DesktopIcon"]')].map((i) => ({
      name: i.querySelector(".mkd-label__title")?.textContent, ...box(i), open: i.dataset.state === "open" })) : [];
    return {
      frame: { clientWidth: frame.clientWidth, clientHeight: frame.clientHeight },
      screen: box(frame.querySelector(".mkd-screen")),
      menubar: box(frame.querySelector('.mkd-toolbar[data-el="MenuBar"]')),
      menus: [...frame.querySelectorAll('.mkd-toolbar[data-el="MenuBar"] .mkd-menu:not([data-el="AppleMenu"]) > .mkd-menu__trigger')].map((m) => m.textContent.trim()),
      apple: apple ? { ...box(apple), mask: logo.maskImage || logo.webkitMaskImage, bg: logo.backgroundColor, w: parseFloat(logo.width),
        h: parseFloat(logo.height), open: apple.parentElement.dataset.open === "true" } : null,
      appleItems: [...frame.querySelectorAll('.mkd-menu[data-el="AppleMenu"] .mkd-menuitem')].map((m) => m.textContent.trim()),
      multiFinder: box(frame.querySelector('[data-el="MultiFinderIcon"]')),
      desktopImage: desktop ? getComputedStyle(desktop).backgroundImage : null,
      windows, icons,
      tools: frame.querySelectorAll('[data-el="Tool"]').length,
      patterns: frame.querySelectorAll('[data-el="PatternPalette"] .mkd-swatches__swatch, [data-el="PatternPalette"] > *').length,
      canvas: !!frame.querySelector(".mkd-canvas"),
      ruler: box(frame.querySelector('.mkd-divider[data-kind="ruler"]')),
      stacks: frame.querySelectorAll('[data-el="StackIcon"]').length,
      arrows: frame.querySelectorAll('[data-el="CardArrow"]').length,
      text: frame.textContent,
    };
  };
  return { desktop: screen(host("mac-classic-desktop")), running: screen(host("mac-classic-running")),
    paint: screen(host("mac-classic-paint")), hypercard: screen(host("mac-classic-hypercard")) };
}

test("TC-2: mac-classic shows the Finder, MacWrite over MacPaint, MacPaint and HyperCard (R-PACK-008 C10, C18, C19)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1400, height: 1000 });
  const errors = await open(page, "#pack=mac-classic&tab=examples");
  const summary = await renderPack(page, "mac-classic");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  // the pack's own examples first, in index order
  expect(summary.patterns.slice(0, 4)).toEqual(["mac-classic-desktop", "mac-classic-running", "mac-classic-paint", "mac-classic-hypercard"]);
  await page.evaluate(() => window.packGallery.tab("examples"));
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    const s = await page.evaluate(readMacClassic);
    const ink = appearance === "light" ? MAC_BLACK : MAC_WHITE;
    for (const [id, x] of Object.entries(s)) {
      // the whole 512 x 342 screen (R-DEV-001.C4), the menu bar across its top
      expect(x.frame, id).toEqual({ clientWidth: 512, clientHeight: 342 });
      expect(x.menubar.top - x.screen.top, id).toBeLessThan(1);
      expect(x.menubar.width, id).toBeGreaterThan(508);
      expect(x.menus[0], id).toBe("File");
      // the Apple menu first, titled with the Apple logo masked from SVG in ink (paper when pulled down)
      expect(x.apple.left - x.screen.left, id).toBeLessThan(16);
      expect(x.apple.mask, id).toContain("data:image/svg+xml");
      expect(x.apple.bg, id).toBe(x.apple.open ? (appearance === "light" ? MAC_WHITE : MAC_BLACK) : ink);
      expect(x.apple.w, id).toBeGreaterThanOrEqual(11);
      expect(x.apple.h, id).toBeGreaterThanOrEqual(13);
      // every window lies inside the screen, below the menu bar
      for (const w of x.windows) {
        expect(w.left, `${id} ${w.title}`).toBeGreaterThanOrEqual(x.screen.left - 0.5);
        expect(w.right, `${id} ${w.title}`).toBeLessThanOrEqual(x.screen.right + 0.5);
        expect(w.top, `${id} ${w.title}`).toBeGreaterThanOrEqual(x.menubar.bottom - 0.5);
        expect(w.bottom, `${id} ${w.title}`).toBeLessThanOrEqual(x.screen.bottom + 0.5);
      }
      for (const i of x.icons) {
        expect(i.right, `${id} ${i.name}`).toBeLessThanOrEqual(x.screen.right + 0.5);
        expect(i.bottom, `${id} ${i.name}`).toBeLessThanOrEqual(x.screen.bottom + 0.5);
      }
    }
    for (const id of ["desktop", "running"]) {
      const x = s[id];
      // the grey desktop: the 50 % dither, in both appearances
      expect(x.desktopImage, id).toContain("repeating-conic-gradient");
      // the disks down the right edge, the Trash in the bottom right corner
      const trash = x.icons.find((i) => i.name === "Trash");
      expect(trash.right, id).toBeGreaterThan(x.screen.right - 20);
      expect(trash.bottom, id).toBeGreaterThan(x.screen.bottom - 20);
      const disk = x.icons.find((i) => i.name === "Hard Disk");
      expect(disk.top, id).toBeLessThan(x.menubar.bottom + 20);
      expect(disk.right, id).toBeGreaterThan(x.screen.right - 20);
      // exactly one active window: striped title bar; the others plain
      expect(x.windows.filter((w) => w.active).length, id).toBe(1);
      for (const w of x.windows) {
        if (w.active) expect(w.headerImage, `${id} ${w.title}`).toContain("linear-gradient");
      }
    }
    // the Finder: the Apple menu pulled down with About the Finder and the desk accessories; Hard Disk open
    expect(s.desktop.menus).toEqual(["File", "Edit", "View", "Special"]);
    expect(s.desktop.apple.open).toBe(true);
    expect(s.desktop.appleItems).toEqual(["About the Finder…", "Alarm Clock", "Calculator", "Chooser", "Control Panel",
      "Find File", "Key Caps", "Note Pad", "Scrapbook"]);
    expect(s.desktop.windows.map((w) => w.title)).toEqual(["Hard Disk"]);
    expect(s.desktop.icons.filter((i) => i.open).map((i) => i.name)).toEqual(["Hard Disk"]);
    expect(s.desktop.text).toContain("K available");
    for (const app of ["System Folder", "MacWrite", "MacPaint", "HyperCard"]) expect(s.desktop.text).toContain(app);
    // MultiFinder: MacWrite's letter active over MacPaint's inactive picture, its icon at the menu bar's right end
    expect(s.running.menus).toEqual(["File", "Edit", "Search", "Format", "Font", "Style"]);
    expect(s.running.windows.map((w) => [w.title, w.active])).toEqual([["Harbour", false], ["Letter to Ana", true]]);
    expect(s.running.multiFinder.right).toBeGreaterThan(s.running.screen.right - 12);
    expect(s.running.ruler.height).toBeGreaterThanOrEqual(20);
    expect(s.running.canvas).toBe(true);
    // MacPaint: twenty tools, the line widths, the patterns along the bottom, the picture in its window
    expect(s.paint.menus).toEqual(["File", "Edit", "Goodies", "Font", "FontSize", "Style"]);
    expect(s.paint.windows.map((w) => [w.title, w.active])).toEqual([["Harbour", true]]);
    expect(s.paint.tools).toBe(20);
    expect(s.paint.canvas).toBe(true);
    // HyperCard: the Home card fills the screen below the menu bar, stacks to open and the arrows
    expect(s.hypercard.menus).toEqual(["File", "Edit", "Go"]);
    expect(s.hypercard.text).toContain("Home");
    expect(s.hypercard.stacks).toBeGreaterThanOrEqual(8);
    expect(s.hypercard.arrows).toBe(2);
  }
  expect(errors).toEqual([]);
});
