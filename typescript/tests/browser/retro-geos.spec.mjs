// The retro pack geos in a browser, as its requirement's test cases name it: the pack's examples and element
// samples are rendered through the gallery page (pages/packs.html) and checked through computed styles and
// geometry. Expected colours are written by hand from the requirement's clauses.
import { expect, test } from "@playwright/test";
import { open, renderPack } from "./gallery-helpers.mjs";
import { rgbs } from "./retro-helpers.mjs";

// geos: GEOS 64 2.0 on the Commodore 64 (R-PACK-023.C3): black on white, the C64's light blue border
const C64_BLUE = "rgb(120, 105, 196)";
const C64_BLACK = "rgb(0, 0, 0)";
const C64_WHITE = "rgb(255, 255, 255)";

/** Geometry and computed styles of the geos samples (Elements tab) or examples (Examples tab), read in the page. */
function readGeos() {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const css = (e, pseudo) => {
    if (!e) return null;
    const s = getComputedStyle(e, pseudo);
    return { bg: s.backgroundColor, image: s.backgroundImage, fg: s.color, border: s.borderTopColor,
      borderWidth: parseFloat(s.borderTopWidth), borderStyle: s.borderBottomStyle, radius: parseFloat(s.borderTopLeftRadius),
      shadow: s.boxShadow, outline: s.outlineColor, outlineWidth: parseFloat(s.outlineWidth), content: s.content,
      width: parseFloat(s.width), height: parseFloat(s.height), ...box(e) };
  };
  const host = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`)?.shadowRoot;
  const sample = (name) => document.querySelector(`.element[data-name="${name}"] mockitdown-mockup`)?.shadowRoot;
  const screen = (r) => {
    const frame = r?.querySelector(".mkd-frame");
    const root = r?.querySelector('.mkd-canvas[data-el="DeskTop"], .mkd-canvas[data-el="AppScreen"]');
    if (!root) return null;
    const page = root.querySelector('[data-el="NotepadPage"]');
    const border = root.querySelector(':scope > [data-el="BorderArea"]');
    return {
      frame: frame && { ...css(frame), clientWidth: frame.clientWidth, clientHeight: frame.clientHeight },
      root: css(root),
      menubar: css(root.querySelector(':scope > .mkd-toolbar[data-el="MenuBar"]')),
      titles: [...root.querySelectorAll(':scope > .mkd-toolbar[data-el="MenuBar"] .mkd-menu__trigger')].map((t) => t.textContent.trim()),
      clock: css(root.querySelector(':scope > [data-el="Clock"]')),
      notepad: css(root.querySelector(':scope > [data-el="Notepad"]')),
      page: page && { ...css(page), files: page.querySelectorAll('[data-el="FileIcon"]').length, ear: css(page, "::before"), number: css(page, "::after") },
      drives: [...root.querySelectorAll(':scope > [data-el="DriveIcon"]')].map((d) => css(d)),
      border: css(border),
      printer: css(border?.querySelector('[data-el="PrinterIcon"]')),
      basket: css(border?.querySelector('[data-el="WasteBasket"]')),
      title: css(root.querySelector(':scope > [data-el="DocumentTitle"]')),
      accessory: css(root.querySelector('[data-el="DeskAccessory"]')),
      tools: root.querySelectorAll('[data-el="GeoPaintToolbox"] .mkd-button').length,
      patterns: root.querySelectorAll('[data-el="PatternPalette"] .mkd-button').length,
    };
  };
  const menu = sample("MenuTitle");
  const dialog = sample("DialogBox");
  return {
    sampleDesk: screen(sample("DeskTop")),
    popup: css(menu?.querySelector(".mkd-menu__popup")),
    items: [...(menu?.querySelectorAll(".mkd-menuitem") ?? [])].map((i) => ({ ...css(i), hover: i.dataset.state === "hover" })),
    openTitle: css(menu?.querySelector(".mkd-menu__trigger")),
    dialog: css(dialog?.querySelector('.mkd-dialog[data-el="DialogBox"]')),
    dialogButtons: [...(dialog?.querySelectorAll(".mkd-dialog__actions .mkd-button") ?? [])].map((b) => ({ ...css(b), text: b.textContent.trim() })),
    desktop: screen(host("geos-desktop")),
    running: screen(host("geos-running")),
    paint: screen(host("geos-paint")),
  };
}

test("TC-1: geos shows the GEOS 64 deskTop inside the C64's light blue border (R-PACK-023 C2–C7)", async ({ page }) => {
  test.setTimeout(120_000);
  const errors = await open(page, "#pack=geos");
  const summary = await renderPack(page, "geos");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  // C9, R-PACK-008.C10: the pack's own examples first: the deskTop, then applications running, then geoPaint
  expect(summary.patterns.slice(0, 3)).toEqual(["geos-desktop", "geos-running", "geos-paint"]);
  const samples = await page.evaluate(readGeos);
  await page.evaluate(() => window.packGallery.tab("examples"));
  const ex = await page.evaluate(readGeos);
  const d = ex.desktop;

  // C2: the whole 640 x 400 screen, the C64's light blue border drawn outside it (R-DEV-001.C4)
  expect([d.frame.clientWidth, d.frame.clientHeight]).toEqual([640, 400]);
  expect(d.frame.outline).toBe(C64_BLUE);
  expect(d.frame.outlineWidth).toBeGreaterThanOrEqual(16);
  // C3: the deskTop is a 50 % dither of black and white
  expect(rgbs(d.root.image)).toEqual(expect.arrayContaining([C64_BLACK, C64_WHITE]));

  // C4: the menu bar a white box at the top left, only as wide as its seven titles (it ends before the clock at the
  // top right)
  for (const s of [d, samples.sampleDesk]) {
    expect(s.titles).toEqual(["geos", "file", "view", "disk", "select", "page", "options"]);
    expect(s.menubar.left - s.root.left).toBeLessThan(4);
    expect(s.menubar.top - s.root.top).toBeLessThan(4);
    expect(s.menubar.right).toBeLessThan(s.clock.left);
    expect(s.menubar.bg).toBe(C64_WHITE);
    expect(s.menubar.border).toBe(C64_BLACK);
    expect(s.root.right - s.clock.right).toBeLessThan(16);
    expect(s.clock.top - s.root.top).toBeLessThan(4);
  }
  // C4: the notepad in the centre, the drive icons at the right edge, right of the notepad
  expect(Math.abs((d.notepad.left + d.notepad.right) / 2 - (d.root.left + d.root.right) / 2)).toBeLessThan(80);
  expect(d.notepad.top).toBeGreaterThan(d.menubar.bottom - 1);
  expect(d.drives.length).toBeGreaterThanOrEqual(2);
  for (const drive of d.drives) {
    expect(drive.left).toBeGreaterThanOrEqual(d.notepad.right);
    expect(d.root.right - drive.right).toBeLessThan(24);
  }
  expect(d.drives[1].top).toBeGreaterThanOrEqual(d.drives[0].bottom);

  // C5: the page: eight files, the dog-eared lower-left corner, the page number
  expect(d.page.files).toBe(8);
  expect(d.page.ear.width).toBeGreaterThan(16);
  expect(d.page.bottom - d.page.ear.bottom).toBeLessThan(4);
  expect(d.page.ear.left - d.page.left).toBeLessThan(4);
  expect(d.page.number.content).toBe('"1"');
  // C5: the border area along the bottom of the screen, the printer and the waste basket at its right
  expect(d.root.bottom - d.border.bottom).toBeLessThan(2);
  expect(d.border.top).toBeGreaterThan(d.notepad.bottom - 1);
  expect(d.border.width).toBeGreaterThan(d.root.width - 4);
  expect(d.printer.left).toBeGreaterThan((d.border.left + d.border.right) / 2);
  expect(d.basket.left).toBeGreaterThan(d.printer.right - 1);
  expect(d.border.right - d.basket.right).toBeLessThan(40);

  // C6: a dialog box: white, a black border and a solid black drop shadow at its bottom right; rounded buttons
  expect(samples.dialog.bg).toBe(C64_WHITE);
  expect(samples.dialog.border).toBe(C64_BLACK);
  expect(samples.dialog.shadow).toMatch(/^rgb\(0, 0, 0\) (\d+)px \1px 0px/);
  expect(parseFloat(samples.dialog.shadow.split(") ")[1])).toBeGreaterThanOrEqual(8);
  expect(samples.dialogButtons.map((b) => b.text)).toEqual(["YES", "NO"]);
  for (const b of samples.dialogButtons) {
    expect(b.radius).toBeGreaterThan(0);
    expect(b.border).toBe(C64_BLACK);
  }

  // C7: a menu opens below its title as a black-bordered box, items separated by dotted rules, the highlighted one inverted
  expect(samples.popup.top).toBeGreaterThanOrEqual(samples.openTitle.bottom - 2);
  expect(samples.popup.border).toBe(C64_BLACK);
  expect(samples.popup.bg).toBe(C64_WHITE);
  expect(samples.items[0].borderStyle).toBe("dotted");
  const hot = samples.items.find((i) => i.hover);
  expect(hot.bg).toBe(C64_BLACK);
  expect(hot.fg).toBe(C64_WHITE);

  // C3 dark: the inverted screen, white on black; the border stays light blue
  await page.selectOption("#appearance", "dark");
  await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
  const dark = await page.evaluate(readGeos);
  expect(dark.desktop.frame.outline).toBe(C64_BLUE);
  expect(dark.desktop.menubar.bg).toBe(C64_BLACK);
  expect(dark.desktop.menubar.fg).toBe(C64_WHITE);
  expect(dark.desktop.page.bg).toBe(C64_BLACK);
  expect(errors).toEqual([]);
});

test("TC-1: geos shows applications running: geoWrite with the Calculator, and geoPaint (R-PACK-023 C9, R-PACK-008 C10)", async ({ page }) => {
  test.setTimeout(120_000);
  const errors = await open(page, "#pack=geos&tab=examples");
  const summary = await renderPack(page, "geos");
  expect(summary.errors).toEqual([]);
  await page.evaluate(() => window.packGallery.tab("examples"));
  const s = await page.evaluate(readGeos);
  // geoWrite owns the screen: white, its menu bar at the top left and the document's title at the top right
  const w = s.running;
  expect(w.root.bg).toBe(C64_WHITE);
  expect(w.titles).toEqual(expect.arrayContaining(["geos", "file", "edit", "font", "style"]));
  expect(w.title.left).toBeGreaterThan(w.menubar.right - 1);
  expect(w.root.right - w.title.right).toBeLessThan(4);
  expect(w.title.top - w.root.top).toBeLessThan(4);
  // the Calculator desk accessory over it, inside the screen, with its solid drop shadow
  expect(w.accessory.shadow).toMatch(/^rgb\(0, 0, 0\) \d+px \d+px 0px/);
  expect(w.accessory.top).toBeGreaterThan(w.menubar.bottom - 1);
  expect(w.accessory.right).toBeLessThanOrEqual(w.root.right);
  expect(w.accessory.bottom).toBeLessThanOrEqual(w.root.bottom);
  // geoPaint: the tool palette and the pattern palette
  expect(s.paint.tools).toBeGreaterThanOrEqual(14);
  expect(s.paint.patterns).toBeGreaterThanOrEqual(8);
  expect(s.paint.title).not.toBeNull();
  expect(errors).toEqual([]);
});
