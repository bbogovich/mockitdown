// The retro pack win2 in a browser, as its requirement's test cases name it: the pack's examples and element
// samples are rendered through the gallery page (pages/packs.html) and checked through computed styles and
// geometry. Expected colours are written by hand from the requirement's clauses.
import { expect, test } from "@playwright/test";
import { open, renderPack } from "./gallery-helpers.mjs";

// win2: the Windows 2.03 default colours (R-PACK-008.C20, C21; the toastytech GUI Gallery screenshots)
const W2_CYAN = "rgb(85, 255, 255)";
const W2_BLUE = "rgb(85, 85, 255)";
const W2_RED = "rgb(255, 85, 85)";
const W2_BLACK = "rgb(0, 0, 0)";
const W2_WHITE = "rgb(255, 255, 255)";

/** Geometry and computed styles of the win2 examples, read in the page. */
function readWin2() {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const host = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`)?.shadowRoot;
  const screen = (r) => {
    const frame = r?.querySelector(".mkd-frame");
    if (!frame) return null;
    frame.scrollIntoView({ block: "center" });  // elementFromPoint sees only the viewport
    const desktop = frame.querySelector('.mkd-zstack[data-el="Desktop"]');
    const windows = desktop ? [...desktop.querySelectorAll(':scope > .mkd-card[data-el="Window"]')].map((w) => {
      const header = w.querySelector(":scope > .mkd-card__header");
      const titles = header?.querySelector(".mkd-card__titles");
      const menubar = w.querySelector('.mkd-toolbar[data-el="MenuBar"]');
      const b = box(w);
      // what is drawn at the window's own centre and at each corner of its client area: the window itself when it is on top
      const probe = (x, y) => w.contains(r.elementFromPoint(x, y));
      return { title: w.querySelector(".mkd-card__title")?.textContent, active: w.dataset.variant !== "inactive", ...b,
        caption: header && getComputedStyle(header).backgroundColor, titleBg: titles && getComputedStyle(titles).backgroundColor,
        titleFg: header && getComputedStyle(header.querySelector(".mkd-card__title")).color,
        frameImage: getComputedStyle(w).backgroundImage,
        arrows: header && (getComputedStyle(header, "::after").maskImage || getComputedStyle(header, "::after").webkitMaskImage),
        menus: menubar ? [...menubar.querySelectorAll(":scope > .mkd-button")].map((m) => m.textContent.trim()) : [],
        menuBg: menubar && getComputedStyle(menubar).backgroundColor,
        onTop: [[b.left + 30, b.top + 30], [b.right - 30, b.top + 30], [b.left + 30, b.bottom - 30], [b.right - 30, b.bottom - 30]]
          .every(([x, y]) => probe(x, y)) };
    }) : [];
    const icons = desktop ? [...desktop.querySelectorAll(':scope > .mkd-label[data-el="IconicWindow"]')].map((i) => ({
      name: i.querySelector(".mkd-label__title")?.textContent, title: box(i.querySelector(".mkd-label__title")),
      glyph: i.querySelector(".mkd-icon")?.dataset.icon, ...box(i) })) : [];
    const drive = frame.querySelector('.mkd-chip[data-el="DriveIcon"][data-selected="true"]');
    const status = frame.querySelector('.mkd-toolbar[data-variant="status"]');
    const shaft = frame.querySelector('.mkd-slider[data-variant="scrollbar"] .mkd-slider__track');
    return {
      frame: { clientWidth: frame.clientWidth, clientHeight: frame.clientHeight },
      screen: box(frame.querySelector(".mkd-screen")),
      desktopBg: desktop && getComputedStyle(desktop).backgroundColor,
      windows, icons,
      drives: [...frame.querySelectorAll('.mkd-chip[data-el="DriveIcon"]')].map((d) => d.textContent.trim()),
      drive: drive && getComputedStyle(drive).backgroundColor,
      path: frame.querySelector('.mkd-text[data-el="PathLine"]')?.textContent,
      files: frame.querySelectorAll('.mkd-text[data-el="FileName"]').length,
      clock: box(frame.querySelector('[data-el="ClockFace"]')),
      cells: frame.querySelectorAll(".mkd-spreadsheet__cell").length,
      activeCell: frame.querySelectorAll('.mkd-spreadsheet__cell[data-active="true"]').length,
      ref: frame.querySelector(".mkd-spreadsheet__ref")?.textContent,
      status: status && { text: status.textContent.trim(), bg: getComputedStyle(status).backgroundColor },
      shaft: shaft && getComputedStyle(shaft).backgroundImage,
      tools: frame.querySelectorAll('.mkd-button[data-el="PaletteTool"]').length,
      text: frame.textContent,
    };
  };
  return { desktop: screen(host("win2-desktop")), running: screen(host("win2-running")), pagemaker: screen(host("win2-pagemaker")) };
}

test("TC-2: win2 shows the MS-DOS Executive with the Clock, Excel over Write, and PageMaker (R-PACK-008 C10, C20, C21)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1400, height: 1000 });
  const errors = await open(page, "#pack=win2&tab=examples");
  const summary = await renderPack(page, "win2");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  // the pack's own examples first, in index order
  expect(summary.patterns.slice(0, 3)).toEqual(["win2-desktop", "win2-running", "win2-pagemaker"]);
  await page.evaluate(() => window.packGallery.tab("examples"));
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    const s = await page.evaluate(readWin2);
    const light = appearance === "light";
    for (const [id, x] of Object.entries(s)) {
      // the whole 640 x 480 screen (R-DEV-001.C4)
      expect(x.frame, id).toEqual({ clientWidth: 640, clientHeight: 480 });
      expect(x.desktopBg, id).toBe(light ? W2_CYAN : W2_BLACK);
      // every window inside the screen, framed by the dithered sizing border, its title in a box on the caption
      for (const w of x.windows) {
        const at = `${appearance} ${id} ${w.title}`;
        expect(w.left, at).toBeGreaterThanOrEqual(x.screen.left - 0.5);
        expect(w.right, at).toBeLessThanOrEqual(x.screen.right + 0.5);
        expect(w.top, at).toBeGreaterThanOrEqual(x.screen.top - 0.5);
        expect(w.bottom, at).toBeLessThanOrEqual(x.screen.bottom + 0.5);
        expect(w.frameImage, at).toContain("repeating-conic-gradient");
        expect(w.titleBg, at).toBe(light ? W2_BLACK : W2_WHITE);
        expect(w.titleFg, at).toBe(light ? W2_WHITE : W2_BLACK);
        expect(w.arrows, at).toContain("data:image/svg+xml");
        if (light) expect(w.caption, at).toBe(w.active ? W2_BLUE : W2_WHITE);
        if (light && w.menuBg) expect(w.menuBg, at).toBe(W2_CYAN);
      }
      // exactly one active window, on top of the others
      const active = x.windows.filter((w) => w.active);
      expect(active.length, id).toBe(1);
      expect(active[0].onTop, `${appearance} ${id} ${active[0].title}`).toBe(true);
      // iconised applications stand on the desktop as their icon alone, no name below it (as in Windows 2)
      for (const i of x.icons) {
        expect(i.glyph, `${id} ${i.name}`).toMatch(/^win2:/);
        expect(i.title.width * i.title.height, `${id} ${i.name}`).toBeLessThanOrEqual(1);
        expect(i.bottom, `${id} ${i.name}`).toBeLessThanOrEqual(x.screen.bottom + 0.5);
      }
    }
    // the desktop: the MS-DOS Executive active in front of the Clock, two applications iconised
    expect(s.desktop.windows.map((w) => [w.title, w.active])).toEqual([["Clock", false], ["MS-DOS Executive", true]]);
    expect(s.desktop.windows[1].menus).toEqual(["File", "View", "Special"]);
    expect(s.desktop.drives).toEqual(["A", "B", "C"]);
    expect(s.desktop.drive).toBe(light ? W2_BLACK : W2_WHITE);
    expect(s.desktop.path).toBe("C:\\WINDOWS");
    expect(s.desktop.files).toBeGreaterThanOrEqual(14);
    expect(s.desktop.clock.width).toBeGreaterThan(80);
    expect(s.desktop.icons.map((i) => i.glyph)).toEqual(["win2:calendar", "win2:cardfile"]);
    // running: Excel active in front of Write; the Executive and Paint iconised
    expect(s.running.windows.map((w) => [w.title, w.active])).toEqual([["Write - REPORT.WRI", false],
      ["Microsoft Excel - SALES.XLS", true]]);
    expect(s.running.windows[0].menus).toEqual(["File", "Edit", "Search", "Character", "Paragraph", "Document"]);
    expect(s.running.windows[1].menus).toEqual(["File", "Edit", "Formula", "Format", "Data", "Options", "Macro", "Window"]);
    expect(s.running.cells).toBeGreaterThanOrEqual(60);
    expect(s.running.activeCell).toBe(1);
    expect(s.running.ref).toBe("E6");
    expect(s.running.status).toEqual({ text: "Page 1", bg: light ? W2_BLACK : W2_WHITE });
    expect(s.running.shaft).toContain("repeating-conic-gradient");
    expect(s.running.icons.map((i) => [i.name, i.glyph])).toEqual([["MS-DOS Executive", "win2:executive"], ["Paint - FLYER.MSP", "win2:paint"]]);
    // PageMaker: its menus, the eight tools of the Toolbox, the page on the pasteboard
    expect(s.pagemaker.windows.map((w) => [w.title, w.active])).toEqual([["PageMaker - NEWSLETR.PUB", true]]);
    expect(s.pagemaker.windows[0].menus).toEqual(["File", "Edit", "Options", "Page", "Type", "Lines", "Shades"]);
    expect(s.pagemaker.tools).toBe(8);
    expect(s.pagemaker.text).toContain("Toolbox");
    // an open menu is cyan, its selected command light red with white text, the inverse of the cyan (R-PACK-008.C20)
    await page.evaluate(() => window.packGallery.tab("elements"));
    const menu = await page.evaluate(() => {
      const r = document.querySelector('.element[data-name="PopupMenu"] mockitdown-mockup')?.shadowRoot;
      const item = r?.querySelector('.mkd-menuitem[data-selected="true"]');
      return item && { bg: getComputedStyle(item).backgroundColor, fg: getComputedStyle(item).color,
        popup: getComputedStyle(r.querySelector(".mkd-menu__popup")).backgroundColor };
    });
    expect(menu).toEqual(light ? { bg: W2_RED, fg: W2_WHITE, popup: W2_CYAN } : { bg: W2_WHITE, fg: W2_BLACK, popup: W2_BLACK });
    await page.evaluate(() => window.packGallery.tab("examples"));
  }
  expect(errors).toEqual([]);
});
