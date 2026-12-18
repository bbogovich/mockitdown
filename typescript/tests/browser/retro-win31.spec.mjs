// The retro pack win31 in a browser, as its requirement's test cases name it: the pack's examples and element
// samples are rendered through the gallery page (pages/packs.html) and checked through computed styles and
// geometry. Expected colours are written by hand from the requirement's clauses.
import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";
import { open, renderPack } from "./gallery-helpers.mjs";
import { drawAlone } from "./retro-helpers.mjs";
import { allWide } from "./wide-fonts.mjs";

// win31: Windows 3.1 in the Windows Default colour scheme on a 16-colour Super VGA screen, as toastytech's Windows 3.1
// screenshots show it (R-PACK-008 C10, C11, C24, C25)
const W31_NAVY = "rgb(0, 0, 128)";
const W31_GREY = "rgb(192, 192, 192)";
const W31_GREEN = "rgb(0, 128, 0)";
const W31_BLACK = "rgb(0, 0, 0)";
const W31_WHITE = "rgb(255, 255, 255)";

/** Geometry and computed styles of the win31 system examples, read in the page. */
function readWin31System() {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const host = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`)?.shadowRoot;
  const screen = (r) => {
    const frame = r?.querySelector(".mkd-frame");
    if (!frame) return null;
    frame.scrollIntoView({ block: "center" });  // elementFromPoint sees only the viewport
    const desktop = frame.querySelector('.mkd-zstack[data-el="Desktop"]');
    const tops = desktop ? [...desktop.children].map((c) => c.matches('.mkd-card[data-kind="window"], .mkd-dialog') ? c
      : c.querySelector(":scope > .mkd-dialog")).filter(Boolean) : [];
    const windows = tops.map((w) => {
      const dialog = w.matches(".mkd-dialog");
      const header = w.querySelector(dialog ? ":scope > .mkd-dialog__header" : ":scope > .mkd-card__header");
      const menubar = w.querySelector(':scope > .mkd-card__body > .mkd-toolbar[data-variant="menubar"]');
      const b = box(w);
      const probe = (x, y) => w.contains(r.elementFromPoint(x, y));
      return { title: header?.textContent.trim(), dialog, ...b,
        caption: header && getComputedStyle(header).backgroundColor, captionFg: header && getComputedStyle(header).color,
        menus: menubar ? [...menubar.querySelectorAll(":scope > .mkd-menu > .mkd-menu__trigger, :scope > .mkd-button")]
          .map((m) => m.textContent.trim()) : [],
        onTop: [[b.left + 24, b.top + 10], [b.right - 50, b.top + 10], [b.left + 24, b.bottom - 8], [b.right - 24, b.bottom - 8]]
          .every(([x, y]) => probe(x, y)) };
    });
    const logo = frame.querySelector('svg[data-icon="win31:windowsLogo"]');
    const ls = logo && getComputedStyle(logo);
    const glyphs = (sel) => [...frame.querySelectorAll(sel)].map((i) => i.querySelector("[data-icon]")?.getAttribute("data-icon") ?? null);
    return {
      frame: { clientWidth: frame.clientWidth, clientHeight: frame.clientHeight },
      screen: box(frame.querySelector(".mkd-screen")),
      desktopBg: desktop && getComputedStyle(desktop).backgroundColor,
      windows,
      children: [...frame.querySelectorAll('.mkd-card[data-el="ProgramGroup"], .mkd-card[data-el="DirectoryWindow"]')].map((c) => ({
        title: c.querySelector(".mkd-card__title")?.textContent, ...box(c),
        caption: getComputedStyle(c.querySelector(":scope > .mkd-card__header")).backgroundColor })),
      items: glyphs('.mkd-label[data-el="ProgramItem"]'),
      itemNames: [...frame.querySelectorAll('.mkd-label[data-el="ProgramItem"] .mkd-label__title')].map((t) => t.textContent),
      groups: [...frame.querySelectorAll('.mkd-label[data-el="ProgramGroupIcon"] .mkd-label__title')].map((t) => t.textContent),
      icons: [...frame.querySelectorAll('.mkd-label[data-el="DesktopIcon"]')].map((i) => ({
        name: i.querySelector(".mkd-label__title")?.textContent, glyph: i.querySelector("[data-icon]")?.getAttribute("data-icon"), ...box(i) })),
      tools: glyphs('.mkd-button[data-el="PaintTool"]'),
      swatches: frame.querySelectorAll('[data-el="PaintPalette"] .mkd-swatches__swatch').length,
      cards: [...frame.querySelectorAll('.mkd-label[data-el="PlayingCard"]')].map((c) => c.dataset.kind),
      felt: (() => { const s = frame.querySelector('[data-el="Solitaire"], .mkd-zstack[data-kind="felt"]'); return s && getComputedStyle(s).backgroundColor; })(),
      files: frame.querySelectorAll('.mkd-list[data-variant="files"] .mkd-listitem').length,
      drives: [...frame.querySelectorAll('.mkd-button[data-variant="drive"]')].map((d) => d.textContent.trim()),
      logo: logo ? { ...box(logo), mask: ls.maskImage || ls.webkitMaskImage, image: ls.backgroundImage } : null,
      text: frame.textContent,
    };
  };
  return { desktop: screen(host("win31-desktop")), running: screen(host("win31-running")), write: screen(host("win31-write")) };
}

test("TC-2: win31 shows Program Manager, File Manager with Paintbrush and Solitaire, and Write's About box with the Windows logo (R-PACK-008 C10, C11, C24, C25)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1400, height: 1000 });
  const errors = await open(page, "#pack=win31&tab=examples");
  const summary = await renderPack(page, "win31");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  // the pack's own examples first, in index order
  expect(summary.patterns.slice(0, 3)).toEqual(["win31-desktop", "win31-running", "win31-write"]);
  await page.evaluate(() => window.packGallery.tab("examples"));
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    const s = await page.evaluate(readWin31System);
    const light = appearance === "light";
    for (const [id, x] of Object.entries(s)) {
      const at = `${appearance} ${id}`;
      // the whole 800 x 600 Super VGA screen, the Windows Default desktop light grey (black in dark)
      expect(x.frame, at).toEqual({ clientWidth: 800, clientHeight: 600 });
      expect(x.desktopBg, at).toBe(light ? W31_GREY : W31_BLACK);
      // every window inside the screen; exactly one active, its caption navy, on top; the others' white
      for (const w of x.windows) {
        const wt = `${at} ${w.title}`;
        expect(w.left, wt).toBeGreaterThanOrEqual(x.screen.left - 0.5);
        expect(w.right, wt).toBeLessThanOrEqual(x.screen.right + 0.5);
        expect(w.top, wt).toBeGreaterThanOrEqual(x.screen.top - 0.5);
        expect(w.bottom, wt).toBeLessThanOrEqual(x.screen.bottom + 0.5);
        if (light) expect([w.caption, w.captionFg], wt).toEqual(w.caption === W31_NAVY ? [W31_NAVY, W31_WHITE] : [W31_WHITE, W31_BLACK]);
      }
      const active = x.windows.filter((w) => w.caption === (light ? W31_NAVY : "rgb(128, 0, 128)"));
      expect(active.length, at).toBe(1);
      expect(active[0].onTop, `${at} ${active[0].title}`).toBe(true);
      // minimised applications: the pack's own icon above the name, at the bottom of the screen
      for (const i of x.icons) {
        expect(i.glyph, `${at} ${i.name}`).toMatch(/^win31:/);
        expect(i.bottom, `${at} ${i.name}`).toBeLessThanOrEqual(x.screen.bottom + 0.5);
      }
    }
    // Program Manager: its menus, the Main group open with File Manager selected, four groups minimised
    expect(s.desktop.windows.map((w) => w.title)).toEqual(["Program Manager"]);
    expect(s.desktop.windows[0].menus).toEqual(["File", "Options", "Window", "Help"]);
    expect(s.desktop.children.map((c) => c.title)).toEqual(["Main"]);
    expect(s.desktop.itemNames).toEqual(["File Manager", "Control Panel", "Print Manager", "Clipboard Viewer",
      "MS-DOS Prompt", "Windows Setup", "PIF Editor", "Read Me"]);
    expect(s.desktop.items).toEqual(["win31:winfile", "win31:control", "win31:printman", "win31:clipbrd", "win31:msdos",
      "win31:setup", "win31:pifedit", "win31:readme"]);
    expect(s.desktop.groups).toEqual(["Accessories", "Games", "StartUp", "Applications"]);
    // running: File Manager behind Paintbrush behind Solitaire, Program Manager minimised
    expect(s.running.windows.map((w) => [w.title, w.caption === (light ? W31_NAVY : "rgb(128, 0, 128)")])).toEqual([
      ["File Manager", false], ["Paintbrush - HARBOUR.BMP", false], ["Solitaire", true]]);
    expect(s.running.windows[0].menus).toEqual(["File", "Disk", "Tree", "View", "Options", "Window", "Help"]);
    expect(s.running.windows[1].menus).toEqual(["File", "Edit", "View", "Text", "Pick", "Options", "Help"]);
    expect(s.running.windows[2].menus).toEqual(["Game", "Help"]);
    expect(s.running.drives).toEqual(["a", "b", "c"]);
    expect(s.running.files).toBeGreaterThanOrEqual(12);
    expect(s.running.tools.length).toBe(18);
    for (const t of s.running.tools) expect(t).toMatch(/^win31:/);
    expect(s.running.swatches).toBe(28);
    expect(s.running.cards.filter((k) => k === "back").length).toBeGreaterThanOrEqual(1);
    expect(s.running.cards.filter((k) => k === "empty").length).toBe(4);
    expect(s.running.cards.filter((k) => ["hearts", "diamonds", "spades", "clubs"].includes(k)).length).toBeGreaterThanOrEqual(7);
    expect(s.running.felt).toBe(W31_GREEN);
    expect(s.running.icons.map((i) => [i.name, i.glyph])).toEqual([["Program Manager", "win31:progman"]]);
    // Write behind its About box, which shows the Windows logo: the flag masked from SVG, in its four colours
    expect(s.write.windows.map((w) => [w.title, w.dialog])).toEqual([["Write - LETTER.WRI", false], ["About Write", true]]);
    expect(s.write.windows[0].menus).toEqual(["File", "Edit", "Find", "Character", "Paragraph", "Document", "Help"]);
    expect(s.write.text).toContain("Microsoft Windows Write");
    expect(s.write.text).toContain("Version 3.1");
    expect(s.write.text).toContain("386 Enhanced Mode");
    expect(s.write.logo.mask).toContain("data:image/svg+xml");
    expect(s.write.logo.width).toBe(32);
    for (const c of ["rgb(255, 0, 0)", W31_GREEN, "rgb(0, 0, 255)", "rgb(255, 255, 0)"]) expect(s.write.logo.image).toContain(c);
  }
  expect(errors).toEqual([]);
});

// #235: a program item's or group icon's title wraps between its words, never inside one ("Accessorie / s"), in the
// pack's letters and in the wider letters of wide-fonts.mjs, and no icon's title runs past its group or Program Manager.
test("TC-2: win31 icon titles break between words only, also in wider letters (R-PACK-008 C24)", async ({ page }) => {
  test.setTimeout(120_000);
  const errors = await open(page);
  test.skip(!await allWide(page), "neither DejaVu Sans nor Verdana is installed");
  for (const id of ["win31-desktop", "win31-running", "win31-write"]) {
    const code = readFileSync(new URL(`../../../shared/patterns/${id}.mockitdown`, import.meta.url), "utf8");
    for (const wide of [false, true]) {
      const found = await drawAlone(page, { pack: "win31", code, wide, attrs: { device: "desktop", chrome: "none" },
        selector: '.mkd-card:is([data-el="ProgramGroup"], [data-el="ProgramManager"])', words: ".mkd-label__title" });
      expect(found, `${id}${wide ? ", wider letters" : ""}`).toEqual([]);
    }
  }
  expect(errors).toEqual([]);
});
