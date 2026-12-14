// The retro pack amiga in a browser, as its requirement's test cases name it: the pack's examples and element
// samples are rendered through the gallery page (pages/packs.html) and checked through computed styles and
// geometry. Expected colours are written by hand from the requirement's clauses.
import { expect, test } from "@playwright/test";
import { open, renderPack } from "./gallery-helpers.mjs";
import { colours } from "./retro-helpers.mjs";

/** Computed styles of the parts of the amiga example and samples, read in the page. */
function readAmiga() {
  const pick = (e) => {
    if (!e) return null;
    const s = getComputedStyle(e);
    return { bg: s.backgroundColor, fg: s.color, border: s.borderTopColor, borderStyle: s.borderTopStyle };
  };
  const example = document.querySelector('.pattern[data-pattern="amiga-desktop"] mockitdown-mockup')?.shadowRoot;
  const sample = (name) => document.querySelector(`.element[data-name="${name}"] mockitdown-mockup`)?.shadowRoot;
  // the windows: the Workbench disk's window (inactive) and the Utilities drawer
  const windows = [...(example?.querySelectorAll('.mkd-card:is([data-el="Window"], [data-el="Shell"], [data-el="Clock"])') ?? [])];
  const active = windows.find((w) => w.dataset.state !== "inactive");
  const inactive = windows.find((w) => w.dataset.state === "inactive");
  const guru = sample("GuruMeditation")?.querySelector('.mkd-dialog[data-el="GuruMeditation"]');
  return {
    windows: windows.length,
    screen: pick(example?.querySelector('.mkd-canvas[data-el="WorkbenchScreen"]')),
    sampleScreen: pick(sample("WorkbenchScreen")?.querySelector('.mkd-canvas[data-el="WorkbenchScreen"]')),
    titleBar: pick(example?.querySelector('.mkd-toolbar[data-el="ScreenTitleBar"]')),
    titleText: pick(example?.querySelector('.mkd-toolbar[data-el="ScreenTitleBar"] .mkd-toolbar__title')),
    activeFrame: pick(active),
    activeTitle: pick(active?.querySelector(":scope > .mkd-card__header")),
    activeBody: pick(active?.querySelector(":scope > .mkd-card__body")),
    inactiveTitle: pick(inactive?.querySelector(":scope > .mkd-card__header")),
    popup: pick(sample("Menu")?.querySelector(".mkd-menu__popup")),
    item: pick(sample("Menu")?.querySelector('.mkd-menuitem:not([data-state="hover"])')),
    hilite: pick(sample("Menu")?.querySelector('.mkd-menuitem[data-state="hover"]')),
    well: pick(sample("PropGadget")?.querySelector(".mkd-slider__track")),
    knob: pick(sample("PropGadget")?.querySelector(".mkd-slider__thumb")),
    guru: pick(guru),
    guruText: pick(guru?.querySelector(".mkd-dialog__title")),
  };
}

test("TC-1: amiga shows the Workbench 1.3 screen in its four colours (R-PACK-019 C3–C7)", async ({ page }) => {
  test.setTimeout(120_000);
  const errors = await open(page, "#pack=amiga");
  const summary = await renderPack(page, "amiga");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  expect(summary.patterns).toContain("amiga-desktop");
  const samples = await page.evaluate(readAmiga);
  await page.evaluate(() => window.packGallery.tab("examples"));
  const ex = await page.evaluate(readAmiga);
  const AMIGA_BLUE = "rgb(0, 85, 170)";
  const WB_WHITE = "rgb(255, 255, 255)";
  const WB_BLACK = "rgb(0, 0, 0)";
  const WB_ORANGE = "rgb(255, 136, 0)";

  // C3, C4: the blue screen under a white screen title bar whose text is blue
  expect(ex.screen.bg).toBe(AMIGA_BLUE);
  expect(samples.sampleScreen.bg).toBe(AMIGA_BLUE);
  expect(ex.titleBar.bg).toBe(WB_WHITE);
  expect(ex.titleText.fg).toBe(AMIGA_BLUE);

  // C5: white frames; the active title bar filled white, an inactive one left blue; blue window interiors
  expect(ex.windows).toBeGreaterThanOrEqual(2);
  expect(ex.activeFrame.border).toBe(WB_WHITE);
  expect(ex.activeTitle.bg).toBe(WB_WHITE);
  expect(ex.activeTitle.fg).toBe(AMIGA_BLUE);
  expect(ex.inactiveTitle.bg).toBe(AMIGA_BLUE);
  expect(ex.activeBody.bg).toBe(AMIGA_BLUE);
  // C5: the proportional gadget's knob in a blue well
  expect(samples.well.bg).toBe(AMIGA_BLUE);
  expect(samples.knob.bg).toBe(WB_WHITE);

  // C6: menu items blue on white, the highlighted one complemented: orange on black (#115)
  expect(samples.popup.bg).toBe(WB_WHITE);
  expect(samples.item.fg).toBe(AMIGA_BLUE);
  expect(samples.hilite.bg).toBe(WB_BLACK);
  expect(samples.hilite.fg).toBe(WB_ORANGE);

  // C7: the Guru Meditation alert: red on black inside a red border
  expect(samples.guru.bg).toBe(WB_BLACK);
  expect(samples.guru.border).toBe("rgb(255, 0, 0)");
  expect(samples.guru.borderStyle).toBe("solid");
  expect(samples.guruText.fg).toBe("rgb(255, 0, 0)");
  expect(errors).toEqual([]);
});

/** Geometry and computed colours of the amiga system examples (Examples tab), read in the page. */
function readAmigaExamples() {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const css = (e, pseudo) => {
    if (!e) return null;
    const s = getComputedStyle(e, pseudo);
    return { bg: s.backgroundColor, fg: s.color, border: s.borderTopColor,
      stroke: parseFloat(s.borderTopWidth) > 0 && s.borderTopStyle !== "none" ? s.borderTopColor : null, ...box(e) };
  };
  // a circle is drawn by its ::before (R-PACK-007), every other shape by its own box
  const shape = (e) => css(e, e.dataset.shape === "circle" ? "::before" : undefined);
  const screen = (id) => {
    const root = document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`)?.shadowRoot;
    const frame = root?.querySelector(".mkd-frame");
    const desk = root?.querySelector('.mkd-canvas[data-el="WorkbenchScreen"]');
    if (!desk) return null;
    // every colour painted on the screen: backgrounds, text and borders of everything inside it
    const painted = new Set();
    for (const e of [desk, ...desk.querySelectorAll("*")]) {
      if (getComputedStyle(e).display === "none") continue;
      for (const pseudo of [undefined, "::before"]) {
        const s = getComputedStyle(e, pseudo);
        if (s.visibility === "hidden" || (pseudo && s.content === "none")) continue;
        if (s.backgroundColor !== "rgba(0, 0, 0, 0)") painted.add(s.backgroundColor);
        if (!pseudo && e.textContent.trim() && !e.children.length) painted.add(s.color);
        if (parseFloat(s.borderTopWidth) > 0 && s.borderTopStyle !== "none") painted.add(s.borderTopColor);
      }
    }
    return {
      frame: { clientWidth: frame.clientWidth, clientHeight: frame.clientHeight, ...box(frame) },
      desk: css(desk),
      titleBar: css(desk.querySelector(':scope > [data-el="ScreenTitleBar"]')),
      disks: [...desk.querySelectorAll(':scope > .mkd-label:is([data-el="DiskIcon"], [data-el="RamDiskIcon"])')].map(box),
      windows: [...desk.querySelectorAll('.mkd-card:is([data-el="Window"], [data-el="Shell"], [data-el="Clock"])')].map((w) => ({
        el: w.dataset.el, title: w.querySelector(".mkd-card__title")?.textContent, inactive: w.dataset.state === "inactive",
        header: css(w.querySelector(":scope > .mkd-card__header")), body: css(w.querySelector(":scope > .mkd-card__body")),
        text: w.querySelector(":scope > .mkd-card__body")?.textContent ?? "", ...css(w) })),
      gadgets: [...desk.querySelectorAll('.mkd-button[data-el="BoolGadget"]')].map((g) => ({ ...css(g),
        label: g.textContent.trim(), selected: g.dataset.selected === "true" })),
      canvas: css(desk.querySelector('.mkd-canvas[data-el="Canvas"]')),
      shapes: [...desk.querySelectorAll('.mkd-canvas[data-el="Canvas"] .mkd-shape')].map(shape),
      painted: [...painted],
    };
  };
  return { desktop: screen("amiga-desktop"), running: screen("amiga-running"), paint: screen("amiga-paint"),
    basic: screen("amiga-basic") };
}

test("TC-1: amiga shows the desktop, applications running, a paint program and a BASIC interpreter (R-PACK-019 C9, C11, R-PACK-008 C10)", async ({ page }) => {
  test.setTimeout(120_000);
  const errors = await open(page, "#pack=amiga&tab=examples");
  const summary = await renderPack(page, "amiga");
  expect(summary.errors).toEqual([]);
  await page.evaluate(() => window.packGallery.tab("examples"));
  const s = await page.evaluate(readAmigaExamples);
  const BLUE = "rgb(0, 85, 170)";
  const WHITE = "rgb(255, 255, 255)";
  const BLACK = "rgb(0, 0, 0)";
  const ORANGE = "rgb(255, 136, 0)";
  const PENS = [BLUE, WHITE, BLACK, ORANGE];
  const inside = (a, b) => a.left >= b.left - 1 && a.right <= b.right + 1 && a.top >= b.top - 1 && a.bottom <= b.bottom + 1;

  for (const [id, ex] of Object.entries(s)) {
    // the whole 640 x 512 screen, blue under the white screen title bar, painted in the four pens only (C2, C3)
    expect(ex, id).not.toBeNull();
    expect([ex.frame.clientWidth, ex.frame.clientHeight], id).toEqual([640, 512]);
    expect(ex.desk.bg, id).toBe(BLUE);
    expect(ex.titleBar.bg, id).toBe(WHITE);
    expect(ex.titleBar.top, id).toBeLessThanOrEqual(ex.frame.top + 1);
    for (const c of ex.painted) expect(PENS, `${id} paints ${c}`).toContain(c);
    for (const w of ex.windows) expect(inside(w, ex.frame), `${id}: ${w.title}`).toBe(true);
  }

  // the desktop: the disks and the RAM disk down the right edge; the Workbench window inactive behind the active
  // Utilities drawer with the tools (C4, C5, C9)
  const d = s.desktop;
  expect(d.disks.length).toBe(3);
  for (const k of d.disks) expect(k.right).toBeGreaterThan(d.frame.left + 560);
  for (let i = 1; i < d.disks.length; i++) expect(d.disks[i].top).toBeGreaterThan(d.disks[i - 1].bottom - 1);
  const wb = d.windows.find((w) => w.title === "Workbench1.3");
  const util = d.windows.find((w) => w.title === "Utilities");
  expect(wb.inactive).toBe(true);
  expect(wb.header.bg).toBe(BLUE);
  expect(util.inactive).toBe(false);
  expect(util.header.bg).toBe(WHITE);
  expect(util.header.fg).toBe(BLUE);
  expect(util.text).toContain("Clock");
  expect(util.text).toContain("Notepad");
  expect(wb.text).toContain("Trashcan");

  // applications running: Notepad the one active window, the Calculator, the AmigaShell and the Clock beside it (C11)
  const r = s.running;
  const active = r.windows.filter((w) => !w.inactive);
  expect(active.map((w) => w.title)).toEqual(["Notepad - Letter"]);
  expect(active[0].header.bg).toBe(WHITE);
  expect(active[0].text).toContain("Dear Kate,");
  for (const title of ["Workbench1.3", "Calculator", "AmigaShell"]) {
    const w = r.windows.find((x) => x.title === title);
    expect(w?.inactive, title).toBe(true);
    expect(w.header.bg, title).toBe(BLUE);
  }
  expect(r.windows.some((w) => w.el === "Clock")).toBe(true);
  const keys = r.gadgets.filter((g) => /^[0-9.=+*-]$|^CA$/.test(g.label));
  expect(keys.length).toBe(16);
  const calc = r.windows.find((x) => x.title === "Calculator");
  for (const k of keys) expect(inside(k, calc), k.label).toBe(true);
  expect(r.disks.length).toBe(3);

  // the paint program: the picture fills the screen left of the toolbox; the tools in two columns, the rectangle
  // chosen in orange; every shape in one of the four pens (C11)
  const p = s.paint;
  expect(p.canvas.width).toBeGreaterThanOrEqual(560);
  expect(p.canvas.top).toBeGreaterThanOrEqual(p.titleBar.bottom - 1);
  expect(p.gadgets.length).toBe(18);
  for (const g of p.gadgets) expect(g.left).toBeGreaterThanOrEqual(p.canvas.right - 1);
  expect(new Set(p.gadgets.map((g) => Math.round(g.left))).size).toBe(2);
  const chosen = p.gadgets.filter((g) => g.selected);
  expect(chosen.map((g) => g.label)).toEqual(["□"]);
  expect(chosen[0].bg).toBe(ORANGE);
  expect(p.shapes.length).toBeGreaterThanOrEqual(10);
  for (const sh of p.shapes) expect(PENS).toContain(sh.bg);
  expect(new Set(p.shapes.map((sh) => sh.bg)).size).toBe(3);

  // the BASIC interpreter: the List window active over the BASIC output window with what the program drew (C11)
  const b = s.basic;
  const list = b.windows.find((w) => w.title === "List");
  const output = b.windows.find((w) => w.title === "BASIC");
  expect(list.inactive).toBe(false);
  expect(output.inactive).toBe(true);
  expect(list.text).toContain("FOR i = 1 TO 3");
  expect(output.text).toContain("Box 3 of 3");
  expect(b.shapes.length).toBe(6);
  expect(b.shapes.map((sh) => sh.stroke)).toEqual([WHITE, BLACK, ORANGE, WHITE, BLACK, ORANGE]);
  expect(errors).toEqual([]);
});

// amiga: Workbench 1.3 as toastytech's Workbench 1.x pages show it (R-PACK-019 C5, C6, C12, C13; R-PACK-008.C10, C11)
const AM_BLUE = "rgb(0, 85, 170)";
const AM_WHITE = "rgb(255, 255, 255)";
const AM_BLACK = "rgb(0, 0, 0)";
const AM_ORANGE = "rgb(255, 136, 0)";

/** Geometry and computed styles of the amiga system examples, the menus and the Amiga key, read in the page. */
function readAmigaSystem() {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const host = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`)?.shadowRoot;
  const sample = (name) => document.querySelector(`.element[data-name="${name}"] mockitdown-mockup`)?.shadowRoot;
  const screen = (r) => {
    const frame = r?.querySelector(".mkd-frame");
    if (!frame) return null;
    frame.scrollIntoView({ block: "center" });
    const desk = frame.querySelector('.mkd-canvas[data-el="WorkbenchScreen"]');
    const windows = [...desk.querySelectorAll(':scope > .mkd-card')].map((w) => {
      const b = box(w);
      const probe = (x, y) => w.contains(r.elementFromPoint(x, y));
      const header = w.querySelector(":scope > .mkd-card__header");
      const hs = getComputedStyle(header);
      return { title: w.querySelector(".mkd-card__title")?.textContent, active: w.dataset.state !== "inactive", ...b,
        headerBg: hs.backgroundColor, headerImage: hs.backgroundImage, headerFg: hs.color,
        onTop: probe(b.left + 30, b.top + 10) && probe(b.right - 30, b.bottom - 6) };
    });
    const icons = [...desk.querySelectorAll(".mkd-label[data-kind]")].map((l) => {
      const svg = l.querySelector(".mkd-label__icon svg");
      return { el: l.dataset.el, title: l.textContent.trim(), icon: svg?.getAttribute("data-icon") ?? null,
        shown: !!svg && svg.checkVisibility(), ...(svg ? { w: box(svg).width, h: box(svg).height } : {}) };
    });
    return { frame: { clientWidth: frame.clientWidth, clientHeight: frame.clientHeight }, screen: box(frame.querySelector(".mkd-screen")),
      windows, icons, text: frame.querySelectorAll(".mkd-icon--text").length };
  };
  const menu = sample("Menu");
  const shortcut = (item) => {
    const e = item?.querySelector(".mkd-menuitem__shortcut");
    if (!e) return null;
    const p = getComputedStyle(e, "::before");
    return { bg: p.backgroundColor, fg: getComputedStyle(e).color, mask: p.maskImage || p.webkitMaskImage,
      w: parseFloat(p.width), h: parseFloat(p.height), content: p.content };
  };
  const strip = sample("MenuStrip")?.querySelector('.mkd-menu[data-open="true"] > .mkd-menu__trigger');
  return {
    desktop: screen(host("amiga-desktop")), running: screen(host("amiga-running")),
    key: shortcut(menu?.querySelector('.mkd-menuitem:not([data-state="hover"])')),
    hiliteKey: shortcut(menu?.querySelector('.mkd-menuitem[data-state="hover"]')),
    openTitle: strip && { bg: getComputedStyle(strip).backgroundColor, fg: getComputedStyle(strip).color },
  };
}

test("TC-2: amiga shows the Workbench with its own icons, applications running and the Amiga key (R-PACK-008 C10, C11; R-PACK-019 C5, C6, C12, C13)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1400, height: 1000 });
  const errors = await open(page, "#pack=amiga&tab=examples");
  const summary = await renderPack(page, "amiga");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    await page.evaluate(() => window.packGallery.tab("examples"));
    const ex = await page.evaluate(readAmigaSystem);
    await page.evaluate(() => window.packGallery.tab("elements"));
    const el = await page.evaluate(readAmigaSystem);
    for (const id of ["desktop", "running"]) {
      const x = ex[id];
      const at = `${appearance} ${id}`;
      // the whole 640 x 512 screen (the Workbench had no dark mode: dark is the same screen)
      expect(x.frame, at).toEqual({ clientWidth: 640, clientHeight: 512 });
      // every icon draws one of the pack's own glyphs, at least 32 points wide; no icon falls back to words
      expect(x.icons.length, at).toBeGreaterThanOrEqual(id === "desktop" ? 18 : 8);
      for (const i of x.icons) {
        expect(i.icon, `${at} ${i.title}`).toMatch(/^amiga:/);
        expect(i.shown, `${at} ${i.title}`).toBe(true);
        expect(i.w, `${at} ${i.title}`).toBeGreaterThanOrEqual(32);
      }
      expect(x.text, at).toBe(0);
      // exactly one window is active, drawn on top: white title bar, blue title, blue stripes; the others blue with white stripes
      const active = x.windows.filter((w) => w.active);
      expect(active.length, at).toBe(1);
      expect(active[0].onTop, `${at} ${active[0].title}`).toBe(true);
      for (const w of x.windows) {
        expect(w.left, `${at} ${w.title}`).toBeGreaterThanOrEqual(x.screen.left - 0.5);
        expect(w.right, `${at} ${w.title}`).toBeLessThanOrEqual(x.screen.right + 0.5);
        expect(w.bottom, `${at} ${w.title}`).toBeLessThanOrEqual(x.screen.bottom + 0.5);
        expect(w.headerBg, `${at} ${w.title}`).toBe(w.active ? AM_WHITE : AM_BLUE);
        expect(w.headerFg, `${at} ${w.title}`).toBe(w.active ? AM_BLUE : AM_WHITE);
        expect(colours(w.headerImage), `${at} ${w.title}`).toContain(w.active ? AM_BLUE : AM_WHITE);
      }
    }
    // the tools each draw their own icon
    const byTitle = Object.fromEntries(ex.desktop.icons.map((i) => [i.title, i.icon]));
    expect(byTitle).toMatchObject({ "Workbench1.3": "amiga:disk", "RAM DISK": "amiga:ramdisk", Utilities: "amiga:drawer",
      Trashcan: "amiga:trashcan", Clock: "amiga:clock", Notepad: "amiga:notepad", Calculator: "amiga:calculator",
      Shell: "amiga:shell" });
    expect(ex.running.windows.filter((w) => w.active).map((w) => w.title)).toEqual(["Notepad - Letter"]);
    // the menu shortcut: the Amiga key masked from SVG, painted in the item's pen, before the letter
    for (const [k, fg] of [[el.key, AM_BLUE], [el.hiliteKey, AM_ORANGE]]) {
      expect(k.fg, appearance).toBe(fg);
      expect(k.bg, appearance).toBe(fg);
      expect(k.mask, appearance).toContain("data:image/svg+xml");
      expect(k.content, appearance).toBe('""');
      expect(k.w, appearance).toBeGreaterThanOrEqual(12);
      expect(k.h, appearance).toBeGreaterThanOrEqual(12);
    }
    // the open menu's title complemented like a highlighted item: orange on black
    expect(el.openTitle, appearance).toEqual({ bg: AM_BLACK, fg: AM_ORANGE });
  }
  expect(errors).toEqual([]);
});
