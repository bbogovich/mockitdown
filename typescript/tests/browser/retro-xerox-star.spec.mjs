// The retro pack xerox-star in a browser, as its requirement's test cases name it: the pack's examples and element
// samples are rendered through the gallery page (pages/packs.html) and checked through computed styles and
// geometry. Expected colours are written by hand from the requirement's clauses.
import { expect, test } from "@playwright/test";
import { open, renderPack } from "./gallery-helpers.mjs";
import { readFileSync } from "node:fs";
import { drawAlone, overlap } from "./retro-helpers.mjs";
import { allWide } from "./wide-fonts.mjs";

// xerox-star: the Xerox Star 8010 (1981) on its 1-bit 1024 x 808 screen (R-PACK-008.C14, C15)
const XS_BLACK = "rgb(0, 0, 0)";
const XS_WHITE = "rgb(255, 255, 255)";

/** Geometry and computed styles of the xerox-star examples, read in the page. */
function readXeroxStar() {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const host = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`)?.shadowRoot;
  const screen = (r) => {
    const frame = r?.querySelector(".mkd-frame");
    if (!frame) return null;
    const win = (w) => {
      const header = w.querySelector(":scope > .mkd-card__header");
      const title = header?.querySelector(".mkd-card__title");
      const actions = header?.querySelector(".mkd-card__header-actions");
      return { el: w.dataset.el, title: title?.textContent, ...box(w), headerImage: getComputedStyle(header).backgroundImage,
        titleBox: { ...box(title), bg: getComputedStyle(title).backgroundColor, border: getComputedStyle(title).borderTopColor },
        actions: box(actions), commands: [...(actions?.querySelectorAll(".mkd-button") ?? [])].map((b) => b.textContent.trim()) };
    };
    const icons = [...frame.querySelectorAll('.mkd-label[data-el="DesktopIcon"]')].map((i) => {
      const pict = i.querySelector(".mkd-label__icon");
      return { name: i.querySelector(".mkd-label__title")?.textContent, ...box(i), ghost: i.dataset.state === "disabled",
        selected: i.dataset.selected === "true", glyph: i.querySelector("svg")?.getAttribute("data-icon"),
        bg: getComputedStyle(pict).backgroundColor, border: getComputedStyle(pict).borderTopColor,
        titleInside: box(i.querySelector(".mkd-label__title")).bottom <= box(pict).bottom + 0.5 };
    });
    return {
      frame: { clientWidth: frame.clientWidth, clientHeight: frame.clientHeight },
      screen: box(frame.querySelector(".mkd-screen")),
      message: box(frame.querySelector('.mkd-toolbar[data-el="MessageLine"]')),
      windows: [...frame.querySelectorAll('.mkd-card[data-el="StarWindow"]')].map(win),
      sheets: [...frame.querySelectorAll('.mkd-card[data-variant="sheet"]')].map(win),
      icons,
      charts: [...frame.querySelectorAll(".mkd-chart svg")].map((s) => getComputedStyle(s).filter),
      tables: frame.querySelectorAll(".mkd-table tbody tr").length,
      folderEntries: frame.querySelectorAll('[data-el="FolderEntry"]').length,
      text: frame.textContent,
    };
  };
  return { desktop: screen(host("xerox-star-desktop")), running: screen(host("xerox-star-running")), records: screen(host("xerox-star-records")) };
}

test("TC-2: xerox-star shows the Star desktop, the document editor with a property sheet and records processing (R-PACK-008 C10, C14, C15)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1600, height: 1000 });
  const errors = await open(page, "#pack=xerox-star&tab=examples");
  const summary = await renderPack(page, "xerox-star");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  // the pack's own examples first, in index order
  expect(summary.patterns.slice(0, 3)).toEqual(["xerox-star-desktop", "xerox-star-running", "xerox-star-records"]);
  await page.evaluate(() => window.packGallery.tab("examples"));
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    const s = await page.evaluate(readXeroxStar);
    const [ink, paper] = appearance === "light" ? [XS_BLACK, XS_WHITE] : [XS_WHITE, XS_BLACK];
    for (const [id, x] of Object.entries(s)) {
      // the whole 1024 x 808 screen (R-DEV-001.C4), the message line across its top
      expect(x.frame, id).toEqual({ clientWidth: 1024, clientHeight: 808 });
      expect(x.message.top - x.screen.top, id).toBeLessThan(1);
      expect(x.message.width, id).toBeGreaterThan(1020);
      // application windows tiled at the left: inside the screen, never overlapping one another, left of every icon
      const iconsLeft = Math.min(...x.icons.map((i) => i.left));
      for (const w of x.windows) {
        expect(w.left, `${id} ${w.title}`).toBeGreaterThanOrEqual(x.screen.left);
        expect(w.bottom, `${id} ${w.title}`).toBeLessThanOrEqual(x.screen.bottom + 0.5);
        expect(w.right, `${id} ${w.title}`).toBeLessThanOrEqual(iconsLeft);
        expect(w.top, `${id} ${w.title}`).toBeGreaterThanOrEqual(x.message.bottom - 0.5);
      }
      for (let i = 0; i < x.windows.length; i++) for (let j = i + 1; j < x.windows.length; j++) {
        expect(overlap(x.windows[i], x.windows[j]), `${id} ${x.windows[i].title} / ${x.windows[j].title}`).toBe(false);
      }
      // every header: a band of black and white lines, the name in a box at its centre, the commands below it
      for (const w of [...x.windows, ...x.sheets]) {
        expect(w.headerImage, `${id} ${w.title}`).toContain("repeating-linear-gradient");
        expect(w.headerImage).toContain(XS_BLACK);
        expect(w.headerImage).toContain(XS_WHITE);
        expect(w.titleBox.bg).toBe(paper);
        expect(w.titleBox.border).toBe(ink);
        expect(Math.abs((w.titleBox.left + w.titleBox.right) / 2 - (w.left + w.right) / 2), `${id} ${w.title}`).toBeLessThan(3);
        expect(w.actions.top, `${id} ${w.title}`).toBeGreaterThanOrEqual(w.titleBox.bottom);
        expect(w.commands[0]).toBe("?");
      }
      // the icons: down the right half, the pack's own pictograms; documents and folders named inside theirs
      expect(x.icons.length, id).toBeGreaterThanOrEqual(6);
      for (const i of x.icons) {
        expect(i.left, `${id} ${i.name}`).toBeGreaterThan((x.screen.left + x.screen.right) / 2);
        expect(i.glyph, `${id} ${i.name}`).toMatch(/^xerox-star:/);
        if (/:(document|recordfile|folder)$/.test(i.glyph)) expect(i.titleInside, `${id} ${i.name}`).toBe(true);
        // an opened icon is a ghost: white without its outline
        if (i.ghost) expect([i.bg, i.border], `${id} ${i.name}`).toEqual([paper, paper]);
        if (i.selected) expect(i.bg, `${id} ${i.name}`).toBe(ink);
      }
      // the original Star had no waste basket
      expect(x.text.toLowerCase(), id).not.toMatch(/trash|waste/);
    }
    // the desktop: one folder window, the folder's icon a ghost, one icon selected
    expect(s.desktop.windows.map((w) => [w.title, w.commands])).toEqual([["Projects", ["?", "Close"]]]);
    expect(s.desktop.folderEntries).toBeGreaterThanOrEqual(6);
    expect(s.desktop.icons.filter((i) => i.ghost).map((i) => i.name)).toEqual(["Projects"]);
    expect(s.desktop.icons.filter((i) => i.selected).length).toBe(1);
    expect(s.desktop.sheets).toEqual([]);
    // running: the document editor above the record file, both ghosted, the paragraph's property sheet over them
    expect(s.running.windows.map((w) => w.title)).toEqual(["Q3 Report", "Customers"]);
    expect(s.running.windows[0].bottom).toBeLessThanOrEqual(s.running.windows[1].top + 0.5);
    expect(s.running.icons.filter((i) => i.ghost).map((i) => i.name)).toEqual(["Q3 Report", "Customers"]);
    expect(s.running.sheets.map((w) => [w.title, w.commands])).toEqual([["Paragraph Properties", ["?", "Done", "Cancel", "Defaults"]]]);
    expect(s.running.charts.length).toBe(1);
    expect(s.running.charts[0]).toContain("url(");
    expect(s.running.tables).toBeGreaterThanOrEqual(5);
    // records processing: the table above the record's form, the filter's option sheet over them
    expect(s.records.windows.map((w) => w.title)).toEqual(["Customers", "Customers: Bayside Supply"]);
    expect(s.records.sheets.map((w) => w.title)).toEqual(["Filter Options"]);
    expect(s.records.tables).toBeGreaterThanOrEqual(7);
    expect(s.records.icons.filter((i) => i.ghost).map((i) => i.name)).toEqual(["Customers"]);
  }
  expect(errors).toEqual([]);
});

// #235: the running example's property sheet holds its fields, a row of choices wrapping inside the sheet rather than
// running past its right edge, in the pack's letters and in the wider letters of wide-fonts.mjs.
test("TC-2: the Paragraph Properties sheet of xerox-star-running holds its choices, also in wider letters (R-PACK-008 C14)", async ({ page }) => {
  test.setTimeout(120_000);
  const errors = await open(page);
  test.skip(!await allWide(page), "neither DejaVu Sans nor Verdana is installed");
  const code = readFileSync(new URL("../../../shared/patterns/xerox-star-running.mockitdown", import.meta.url), "utf8");
  for (const wide of [false, true]) {
    for (const appearance of ["light", "dark"]) {
      const found = await drawAlone(page, { pack: "xerox-star", code, wide, selector: '.mkd-card[data-variant="sheet"]',
        attrs: { device: "desktop", chrome: "none", height: "808", appearance } });
      expect(found, `${appearance}${wide ? ", wider letters" : ""}`).toEqual([]);
    }
  }
  expect(errors).toEqual([]);
});

// #251: a name written inside a document's, record file's or folder's pictogram breaks between its words ("Customers",
// not "Custome / rs") in the pack's letters; in the wider letters of wide-fonts.mjs it still stays inside its pictogram.
test("TC-2: names inside the xerox-star pictograms break between words and stay inside them (R-PACK-008 C14)", async ({ page }) => {
  test.setTimeout(120_000);
  const errors = await open(page);
  const wider = await allWide(page);
  for (const id of ["xerox-star-desktop", "xerox-star-running", "xerox-star-records"]) {
    const code = readFileSync(new URL(`../../../shared/patterns/${id}.mockitdown`, import.meta.url), "utf8");
    for (const wide of wider ? [false, true] : [false]) {
      const found = await drawAlone(page, { pack: "xerox-star", code, wide, selector: '.mkd-label[data-el="DesktopIcon"]',
        words: wide ? null : '.mkd-label[data-el="DesktopIcon"]:has(svg:is([data-icon$=":document"], [data-icon$=":recordfile"], [data-icon$=":folder"])) .mkd-label__title',
        attrs: { device: "desktop", chrome: "none", height: "808" } });
      expect(found, `${id}${wide ? ", wider letters" : ""}`).toEqual([]);
    }
  }
  expect(errors).toEqual([]);
});
