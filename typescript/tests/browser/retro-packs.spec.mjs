// The retro packs in a browser, one test per pack (R-PACK-019, R-PACK-020, R-PACK-021, R-PACK-022 …, TC-1 step 3; gsos's system examples, R-PACK-021 TC-1 step 6): the pack's gallery example
// and element samples are rendered through the gallery page (pages/packs.html) and checked through computed
// styles and geometry. Expected colours are written by hand from the requirement's clauses.
import { expect, test } from "@playwright/test";
import { open, renderPack } from "./gallery-helpers.mjs";

// win1's EGA colours (R-PACK-020.C3, C4; R-PACK-031.C1)
const BLUE = "rgb(85, 85, 255)";
const CYAN = "rgb(85, 255, 255)";
const GREEN = "rgb(85, 255, 85)";
const YELLOW = "rgb(255, 255, 85)";
const RED = "rgb(255, 85, 85)";
const WHITE = "rgb(255, 255, 255)";

/** Computed styles of the parts of the win1 example and samples, read in the page. */
function readWin1() {
  const style = (e) => (e ? getComputedStyle(e) : null);
  const pick = (e) => {
    const s = style(e);
    return s && { bg: s.backgroundColor, image: s.backgroundImage, size: s.backgroundSize, fg: s.color,
      border: s.borderTopColor, box: (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect()) };
  };
  const example = document.querySelector('.pattern[data-pattern="win1-calendar-cardfile"] mockitdown-mockup')?.shadowRoot;
  const sample = (name) => document.querySelector(`.element[data-name="${name}"] mockitdown-mockup`)?.shadowRoot;
  const ex = (sel) => pick(example?.querySelector(sel));
  const windows = [...(example?.querySelectorAll('.mkd-card[data-el="Window"]') ?? [])];
  const active = windows.find((w) => w.dataset.variant !== "inactive");
  const inactive = windows.find((w) => w.dataset.variant === "inactive");
  const vs = sample("VScrollBar");
  return {
    menubar: ex('.mkd-toolbar[data-el="MenuBar"]'),
    menubarItem: ex('.mkd-toolbar[data-el="MenuBar"] .mkd-button__label, .mkd-toolbar[data-el="MenuBar"] .mkd-button'),
    activeCaption: pick(active?.querySelector(":scope > .mkd-card__header")),
    activeTitle: pick(active?.querySelector(".mkd-card__titles")),
    inactiveCaption: pick(inactive?.querySelector(":scope > .mkd-card__header")),
    inactiveTitle: pick(inactive?.querySelector(".mkd-card__titles")),
    desktop: ex('.mkd-vstack[data-el="Desktop"]'),
    iconArea: ex('.mkd-hstack[data-el="IconArea"]'),
    track: pick(example?.querySelector('.mkd-slider[data-orientation="vertical"] .mkd-slider__track')),
    thumb: pick(example?.querySelector('.mkd-slider[data-orientation="vertical"] .mkd-slider__thumb')),
    sampleTrack: pick(vs?.querySelector(".mkd-slider__track")),
    selectedDay: ex('.mkd-calendar__day[aria-selected="true"]'),
    popup: pick(sample("PopupMenu")?.querySelector(".mkd-menu__popup")),
    popupHilite: pick(sample("PopupMenu")?.querySelector('.mkd-menuitem[data-selected="true"]')),
    sampleMenubar: pick(sample("MenuBar")?.querySelector('.mkd-toolbar[data-el="MenuBar"]')),
    sampleDesktop: pick(sample("Desktop")?.querySelector('.mkd-vstack[data-el="Desktop"]')),
    sampleIconArea: pick(sample("IconArea")?.querySelector('.mkd-hstack[data-el="IconArea"]')),
    sampleCard: pick(sample("IndexCard")?.querySelector(".mkd-card")),
    sampleStack: pick(sample("CardStack")?.querySelector('.mkd-zstack[data-el="CardStack"]')),
  };
}

/** The rgb() colours of a background-image, in order. */
const colours = (image) => image.match(/rgb\([^)]*\)/g) ?? [];

test("TC-1: win1 shows the Windows 1.0 default colours (R-PACK-020 C4–C7)", async ({ page }) => {
  test.setTimeout(120_000);
  const errors = await open(page, "#pack=win1");
  const summary = await renderPack(page, "win1");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  expect(summary.patterns.some((p) => p.startsWith("win1"))).toBe(true);
  await page.evaluate(() => window.packGallery.tab("examples"));
  const s = await page.evaluate(readWin1);

  // C6: yellow menu bars with black items; an open menu is a white box with a black border, its item inverted
  expect(s.menubar.bg).toBe(YELLOW);
  expect(s.menubar.fg).toBe("rgb(0, 0, 0)");
  expect(s.sampleMenubar.bg).toBe(YELLOW);
  expect(s.popup.bg).toBe(WHITE);
  expect(s.popup.border).toBe("rgb(0, 0, 0)");
  expect(s.popupHilite.bg).toBe("rgb(0, 0, 0)");
  expect(s.popupHilite.fg).toBe("rgb(255, 255, 255)");

  // C5: blue captions; the active one dotted black and white, the title white on a black field
  expect(s.activeCaption.bg).toBe(BLUE);
  expect(colours(s.activeCaption.image)).toEqual(expect.arrayContaining(["rgb(0, 0, 0)", "rgb(255, 255, 255)"]));
  expect(s.activeTitle.bg).toBe("rgb(0, 0, 0)");
  expect(s.activeTitle.fg).toBe("rgb(255, 255, 255)");
  expect(s.inactiveCaption.bg).toBe(BLUE);
  expect(s.inactiveCaption.image).toBe("none");
  expect(s.inactiveTitle.bg).toBe("rgb(0, 0, 0)");
  // the title field sits centred in its caption
  const mid = (b) => (b.left + b.right) / 2;
  expect(Math.abs(mid(s.activeTitle.box) - mid(s.activeCaption.box))).toBeLessThan(3);

  // C4: one-pixel checkerboards: the desktop blue and cyan, the icon area cyan and green
  for (const d of [s.desktop, s.sampleDesktop]) {
    expect(colours(d.image)).toEqual(expect.arrayContaining([BLUE, CYAN]));
    expect(d.size).toBe("2px 2px");
  }
  for (const d of [s.iconArea, s.sampleIconArea]) {
    expect(colours(d.image)).toEqual(expect.arrayContaining([CYAN, GREEN]));
    expect(d.size).toBe("2px 2px");
  }
  // the icon area runs along the bottom, under the tiled windows
  expect(s.iconArea.box.top).toBeGreaterThanOrEqual(s.activeCaption.box.bottom);

  // C7: red scroll track, white thumb outlined in black; a selected calendar cell inverted
  expect(s.track.bg).toBe(RED);
  expect(s.sampleTrack.bg).toBe(RED);
  expect(s.thumb.bg).toBe(WHITE);
  expect(s.thumb.border).toBe("rgb(0, 0, 0)");
  expect(s.selectedDay.bg).toBe("rgb(0, 0, 0)");
  expect(s.selectedDay.fg).toBe("rgb(255, 255, 255)");

  // C8: the index card is white; the card stack stands on the blue application workspace
  expect(s.sampleCard.bg).toBe(WHITE);
  expect(s.sampleStack.bg).toBe(BLUE);
  expect(errors).toEqual([]);
});

/** Geometry and computed styles of win1's system examples and of the shared examples it shows, read in the page. */
function readWin1Examples() {
  const root = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`)?.shadowRoot;
  const box = (e) => e && (({ left, right, top, bottom }) => ({ left, right, top, bottom }))(e.getBoundingClientRect());
  const windows = (r) => [...(r?.querySelectorAll('.mkd-card[data-el="Window"]') ?? [])].map((w) => ({
    title: w.querySelector(".mkd-card__title")?.textContent, inactive: w.dataset.variant === "inactive",
    caption: getComputedStyle(w.querySelector(":scope > .mkd-card__header")).backgroundImage, ...box(w) }));
  const icons = (r) => [...(r?.querySelectorAll('.mkd-label[data-el="IconicWindow"]') ?? [])]
    .map((l) => l.querySelector(".mkd-label__title")?.textContent);
  const desk = root("win1-desktop");
  const run = root("win1-running");
  const drive = desk?.querySelector('.mkd-chip[data-el="DriveIcon"][data-selected="true"]');
  const swatches = [...(run?.querySelectorAll(".mkd-swatches__swatch") ?? [])].map((s) => getComputedStyle(s).backgroundColor);
  const admin = root("admin-console")?.querySelector('.mkd-navitem[data-selected="true"] > .mkd-navitem__row');
  const metas = [...(root("kanban-board")?.querySelectorAll(".mkd-kanbancard__meta .mkd-icon--text") ?? [])]
    .map((i) => ({ width: i.getBoundingClientRect().width, text: i.scrollWidth }));
  const events = [...(root("calendar")?.querySelectorAll(".mkd-schedule__event") ?? [])].map((e) => ({
    title: box(e.querySelector(".mkd-schedule__event-title")), time: box(e.querySelector(".mkd-schedule__event-time")),
    titleHeight: e.querySelector(".mkd-schedule__event-title")?.getBoundingClientRect().height }));
  const areas = [...(root("dashboard")?.querySelectorAll(".mkd-chart__area") ?? [])].map((a) => getComputedStyle(a).opacity);
  const stats = [...(root("admin-console")?.querySelectorAll(".mkd-stat__value") ?? [])].map((v) => ({ value: v.scrollWidth, box: v.clientWidth }));
  return {
    desktop: { windows: windows(desk), icons: icons(desk), iconArea: box(desk?.querySelector('.mkd-hstack[data-el="IconArea"]')),
      screen: box(desk?.querySelector('.mkd-vstack[data-el="Desktop"]')), drive: drive && getComputedStyle(drive).backgroundColor,
      files: desk?.querySelectorAll('.mkd-text[data-el="FileName"]').length ?? 0 },
    running: { windows: windows(run), icons: icons(run), iconArea: box(run?.querySelector('.mkd-hstack[data-el="IconArea"]')),
      canvas: run && getComputedStyle(run.querySelector(".mkd-canvas")).backgroundColor, swatches },
    admin: admin && { bg: getComputedStyle(admin).backgroundColor, fg: getComputedStyle(admin).color },
    metas, events, areas, stats,
  };
}

test("TC-1: win1 shows the MS-DOS Executive desktop, Write and Paint running, and the shared examples faithfully (R-PACK-020 C11, C12)", async ({ page }) => {
  test.setTimeout(120_000);
  const errors = await open(page, "#pack=win1&tab=examples");
  const summary = await renderPack(page, "win1");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  // C11: the pack's own examples first, the accepted Calendar and Cardfile, then the two desktops
  expect(summary.patterns.slice(0, 3)).toEqual(["win1-calendar-cardfile", "win1-desktop", "win1-running"]);
  await page.evaluate(() => window.packGallery.tab("examples"));
  const s = await page.evaluate(readWin1Examples);

  // the desktop: the MS-DOS Executive alone, active, across the screen, above the empty icon area
  expect(s.desktop.windows.map((w) => [w.title, w.inactive])).toEqual([["MS-DOS Executive", false]]);
  const [exec] = s.desktop.windows;
  expect(exec.caption).toContain("rgb(0, 0, 0)");
  expect(exec.right - exec.left).toBeGreaterThan((s.desktop.screen.right - s.desktop.screen.left) - 4);
  expect(s.desktop.iconArea.top).toBeGreaterThanOrEqual(exec.bottom - 1);
  expect(s.desktop.icons).toEqual([]);
  expect(s.desktop.drive).toBe("rgb(0, 0, 0)");
  expect(s.desktop.files).toBeGreaterThanOrEqual(12);

  // running: Write (active) and Paint (inactive) tiled side by side, never overlapping; MS-DOS and Notepad iconic
  expect(s.running.windows.map((w) => [w.title, w.inactive])).toEqual([["Write - LETTER.WRI", false], ["Paint - FLYER.MSP", true]]);
  const [write, paint] = s.running.windows;
  expect(write.right).toBeLessThanOrEqual(paint.left + 1);
  expect(Math.abs(write.top - paint.top)).toBeLessThan(1);
  expect(s.running.iconArea.top).toBeGreaterThanOrEqual(write.bottom - 1);
  expect(s.running.icons).toEqual(["MS-DOS", "Notepad"]);
  // Paint drew in black and white: a white canvas, a palette of black, white and the two greys
  expect(s.running.canvas).toBe(WHITE);
  expect(s.running.swatches.length).toBeGreaterThan(0);
  for (const c of s.running.swatches) expect(["rgb(0, 0, 0)", WHITE, "rgb(85, 85, 85)", "rgb(170, 170, 170)"]).toContain(c);

  // C12: the shared examples — a selected navigation item inverted, icon words not cut off,
  // an event's title above its time, a chart's area a solid colour, a statistic's figure inside its box
  expect(s.admin).toEqual({ bg: "rgb(0, 0, 0)", fg: WHITE });
  expect(s.metas.length).toBeGreaterThan(0);
  for (const m of s.metas) expect(m.width).toBeGreaterThanOrEqual(m.text - 0.5);
  expect(s.events.length).toBeGreaterThan(0);
  for (const e of s.events) {
    expect(e.titleHeight).toBeGreaterThan(8);
    if (e.time) expect(e.time.top).toBeGreaterThanOrEqual(e.title.bottom - 0.5);
  }
  expect(s.areas.length).toBeGreaterThan(0);
  for (const a of s.areas) expect(a).toBe("1");
  expect(s.stats.length).toBe(4);
  for (const v of s.stats) expect(v.value).toBeLessThanOrEqual(v.box);
  expect(errors).toEqual([]);
});

/** Geometry and computed styles of the gsos example and samples, read in the page. */
function readGsos() {
  const box = (e) => e && (({ left, right, top, bottom }) => ({ left, right, top, bottom }))(e.getBoundingClientRect());
  const example = document.querySelector('.pattern[data-pattern="gsos-desktop"] mockitdown-mockup')?.shadowRoot;
  const sample = (name) => document.querySelector(`.element[data-name="${name}"] mockitdown-mockup`)?.shadowRoot;
  const desktopParts = (root) => {
    const desktop = root?.querySelector('.mkd-canvas[data-el="Desktop"]');
    const volumes = [...(desktop?.querySelectorAll(':scope > .mkd-label:is([data-el="Disk525"], [data-el="Disk35"], [data-el="RamDisk"], [data-el="HardDisk"])') ?? [])];
    return { desktop: box(desktop), volumes: volumes.map((v) => ({ el: v.dataset.el, ...box(v) })),
      trash: box(desktop?.querySelector(':scope > .mkd-label[data-el="TrashIcon"]')) };
  };
  const iconFill = (label) => label && getComputedStyle(label.querySelector(".mkd-label__icon"), "::before").backgroundColor;
  const italic = (label) => label && getComputedStyle(label.querySelector(".mkd-label__title")).fontStyle;
  return {
    sample: desktopParts(sample("Desktop")),
    example: desktopParts(example),
    sampleAlias: italic(sample("AliasIcon")?.querySelector('.mkd-label[data-el="AliasIcon"]')),
    exampleAlias: italic(example?.querySelector('.mkd-label[data-el="AliasIcon"]')),
    redFolder: iconFill(sample("Folder")?.querySelector('.mkd-label[data-color="red"]')),
    exampleColoured: [...(example?.querySelectorAll(".mkd-label[data-color]") ?? [])].map((l) => [l.dataset.color, iconFill(l)]),
    logo: sample("AppleMenu") && getComputedStyle(sample("AppleMenu").querySelector(".mkd-menu[data-el=\"AppleMenu\"] .mkd-button__icon"), "::before").backgroundImage,
  };
}

/** A column down the right edge: every icon's right edge near the desktop's, the icons one above another. */
function expectRightColumn(parts) {
  expect(parts.volumes.length).toBeGreaterThanOrEqual(3);
  for (const v of parts.volumes) {
    expect(parts.desktop.right - v.right).toBeLessThan(16);
    expect(v.left).toBeGreaterThan((parts.desktop.left + parts.desktop.right) / 2);
  }
  for (let i = 1; i < parts.volumes.length; i++) expect(parts.volumes[i].top).toBeGreaterThanOrEqual(parts.volumes[i - 1].bottom);
  // the Trash at the bottom right, below the volumes
  expect(parts.desktop.right - parts.trash.right).toBeLessThan(16);
  expect(parts.desktop.bottom - parts.trash.bottom).toBeLessThan(16);
  expect(parts.trash.top).toBeGreaterThanOrEqual(parts.volumes.at(-1).bottom);
}

test("TC-1: gsos shows the desktop volumes, aliases and coloured icons (R-PACK-021 C3, C6)", async ({ page }) => {
  test.setTimeout(120_000);
  const errors = await open(page, "#pack=gsos");
  const summary = await renderPack(page, "gsos");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  expect(summary.patterns).toContain("gsos-desktop");
  // the samples are measured on the Elements tab, the example on the Examples tab (a hidden tab has no geometry)
  const samples = await page.evaluate(readGsos);
  await page.evaluate(() => window.packGallery.tab("examples"));
  const s = { ...samples, ...Object.fromEntries(Object.entries(await page.evaluate(readGsos)).filter(([k]) => k.startsWith("example"))) };

  // C6: the volumes in a column down the right edge, the Trash at the bottom right
  expectRightColumn(s.sample);
  expectRightColumn(s.example);
  expect(s.sample.volumes.map((v) => v.el)).toEqual(["HardDisk", "Disk35", "Disk525", "Disk525", "RamDisk"]);
  // an alias shows its name in italics
  expect(s.sampleAlias).toBe("italic");
  expect(s.exampleAlias).toBe("italic");
  // C3, C6: .iconColor(.red) fills the icon with the Color menu's red
  expect(s.redFolder).toBe("rgb(221, 0, 51)");
  expect(s.exampleColoured.length).toBeGreaterThan(0);
  for (const [, fill] of s.exampleColoured) expect(fill).not.toBe("rgb(255, 255, 255)");
  // C3: the Apple menu's six-colour stripes, light green to blue, in colours of the Color menu
  // a stop with two positions computes as two stops of one colour
  expect([...new Set(colours(s.logo))]).toEqual(["rgb(17, 221, 0)", "rgb(255, 255, 0)", "rgb(255, 102, 0)", "rgb(221, 0, 51)",
    "rgb(221, 34, 221)", "rgb(34, 34, 255)"]);
  expect(errors).toEqual([]);
});

/** The parts of the gsos system examples (R-PACK-021.C12), read on the Examples tab. */
function readGsosExamples() {
  const box = (e) => e && (({ left, right, top, bottom }) => ({ left, right, top, bottom }))(e.getBoundingClientRect());
  const root = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`)?.shadowRoot;
  const desktop = root("gsos-desktop");
  // elementFromPoint finds only what is in the viewport
  desktop?.host.scrollIntoView({ block: "center" });
  const windows = [...(desktop?.querySelectorAll('.mkd-card[data-el="FinderWindow"]') ?? [])];
  const [back, front] = windows.map(box);
  // the middle of the overlap: the topmost element there belongs to the front window
  const hit = back && front && desktop.elementFromPoint((Math.max(back.left, front.left) + Math.min(back.right, front.right)) / 2,
    (Math.max(back.top, front.top) + Math.min(back.bottom, front.bottom)) / 2);
  const wp = root("gsos-word-processor");
  const ruler = wp?.querySelector('.mkd-canvas[data-el="Ruler"]');
  const stack = root("gsos-card-stack");
  const paint = root("gsos-paint");
  const swatches = [...(paint?.querySelectorAll('[data-el="ColorSwatches"] .mkd-swatches__swatch') ?? [])];
  return {
    windows: windows.length,
    back, front,
    frontOnTop: !!hit && hit.closest('.mkd-card[data-el="FinderWindow"]') === windows[1],
    // innerText: the sort mark, hidden in GS/OS (the sorted column is underlined), is not read
    frontColumns: [...(windows[1]?.querySelectorAll(".mkd-table thead th") ?? [])].map((th) => th.innerText.trim()),
    screen: box(desktop?.querySelector(".mkd-screen")),
    ruler: box(ruler),
    stops: [...(ruler?.querySelectorAll('[data-el="TabStop"]') ?? [])].map(box),
    rulerText: box(wp?.querySelector('[data-el="Window"] .mkd-scroll')),
    styles: [...(wp?.querySelectorAll('[data-el="Window"] .mkd-scroll .mkd-text') ?? [])].map((t) => {
      const c = getComputedStyle(t);
      return [c.fontWeight, c.fontStyle, c.textDecorationLine];
    }),
    stackScreen: box(stack?.querySelector(".mkd-screen")),
    palettes: [...(stack?.querySelectorAll('.mkd-card[data-el="Palette"]') ?? [])].map((p) => ({ title: p.querySelector(".mkd-card__title")?.textContent, ...box(p) })),
    roundRects: stack?.querySelectorAll('.mkd-button[data-el="Button"]').length ?? 0,
    paletteTools: stack?.querySelectorAll('.mkd-card[data-el="Palette"] [data-el="ToolButton"]').length ?? 0,
    iconButtons: stack?.querySelectorAll('[data-el="IconButton"]').length ?? 0,
    fields: stack?.querySelectorAll(':is([data-el="TextEdit"], [data-el="LineEdit"])').length ?? 0,
    paintScreen: box(paint?.querySelector(".mkd-screen")),
    canvas: box(paint?.querySelector('.mkd-canvas[data-el="Canvas"]')),
    tools: [...(paint?.querySelectorAll('[data-el="ToolButton"]') ?? [])].map(box),
    swatches: swatches.map((w) => ({ bg: getComputedStyle(w).backgroundColor, ...box(w) })),
  };
}

const inside = (inner, outer) => inner.left >= outer.left - 1 && inner.right <= outer.right + 1 && inner.top >= outer.top - 1 && inner.bottom <= outer.bottom + 1;

test("TC-1: gsos shows the Finder with a list window and three application mimics (R-PACK-021 C12–C14)", async ({ page }) => {
  test.setTimeout(120_000);
  const errors = await open(page, "#pack=gsos&tab=examples");
  const summary = await renderPack(page, "gsos");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  // the pack's own examples first (R-WEB-004.C33)
  expect(summary.patterns.slice(0, 5)).toEqual(["gsos-desktop", "gsos-running", "gsos-word-processor", "gsos-card-stack", "gsos-paint"]);
  await page.evaluate(() => window.packGallery.tab("examples"));
  const s = await page.evaluate(readGsosExamples);

  // the Finder: a second window, in list view with three columns, over the first
  expect(s.windows).toBe(2);
  expect(s.frontColumns).toEqual(["Name", "Size", "Kind"]);
  expect(s.front.left).toBeLessThan(s.back.right);
  expect(s.front.top).toBeLessThan(s.back.bottom);
  expect(s.front.top).toBeGreaterThan(s.back.top);
  expect(s.frontOnTop).toBe(true);
  expect(inside(s.front, s.screen)).toBe(true);
  // C14: the bezel is outside the screen, which keeps all 640 x 400 points
  for (const box of [s.screen, s.stackScreen, s.paintScreen]) {
    expect(Math.round(box.right - box.left)).toBe(640);
    expect(Math.round(box.bottom - box.top)).toBe(400);
  }

  // the word processor: a ruler with tab stops above a letter in several styles
  expect(s.ruler).not.toBeNull();
  expect(s.stops.length).toBeGreaterThanOrEqual(3);
  for (const stop of s.stops) expect(inside(stop, s.ruler)).toBe(true);
  expect(s.ruler.bottom).toBeLessThanOrEqual(s.rulerText.top + 1);
  const styles = s.styles.flat();
  expect(styles).toContain("700");
  expect(styles).toContain("italic");
  expect(styles).toContain("underline");

  // the card stack: the Tools and Navigation palettes on the screen, fields, round-rect and icon buttons
  expect(s.palettes.map((p) => p.title)).toEqual(["Tools", "Navigation"]);
  for (const p of s.palettes) expect(inside(p, s.stackScreen)).toBe(true);
  expect(s.fields).toBeGreaterThanOrEqual(3);
  expect(s.roundRects).toBeGreaterThanOrEqual(2);
  expect(s.iconButtons).toBeGreaterThanOrEqual(3);
  expect(s.paletteTools).toBeGreaterThanOrEqual(18);

  // the paint program: the tool column right of the canvas, the 16-colour palette bar along the bottom
  expect(s.tools.length).toBeGreaterThanOrEqual(12);
  for (const t of s.tools) expect(t.left).toBeGreaterThanOrEqual(s.canvas.right - 1);
  expect(s.swatches.map((w) => w.bg)).toEqual([
    "rgb(0, 0, 0)", "rgb(0, 0, 153)", "rgb(136, 85, 0)", "rgb(85, 85, 85)", "rgb(0, 119, 34)", "rgb(34, 34, 255)",
    "rgb(255, 102, 0)", "rgb(170, 170, 170)", "rgb(221, 0, 51)", "rgb(221, 34, 221)", "rgb(255, 255, 0)",
    "rgb(255, 153, 136)", "rgb(17, 221, 0)", "rgb(102, 170, 255)", "rgb(255, 255, 255)", "rgb(136, 136, 136)"]);
  for (const w of s.swatches) {
    expect(w.top).toBe(s.swatches[0].top);
    expect(w.top).toBeGreaterThanOrEqual(s.canvas.bottom - 1);
    expect(inside(w, s.paintScreen)).toBe(true);
  }
  expect(errors).toEqual([]);
});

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

// gem: the Atari ST's medium-resolution palette (R-PACK-022.C3) and its monochrome high resolution (dark)
const ST_GREEN = "rgb(0, 224, 0)";
const ST_BLACK = "rgb(0, 0, 0)";
const ST_WHITE = "rgb(255, 255, 255)";

/** Geometry and computed styles of the gem samples (Elements tab) or examples (Examples tab), read in the page. */
function readGem() {
  const box = (e) => e && (({ left, right, top, bottom }) => ({ left, right, top, bottom }))(e.getBoundingClientRect());
  const css = (e, pseudo) => {
    if (!e) return null;
    const s = getComputedStyle(e, pseudo);
    return { bg: s.backgroundColor, image: s.backgroundImage, fg: s.color, border: s.borderTopColor,
      borderWidth: parseFloat(s.borderTopWidth), shadow: s.boxShadow, ...box(e) };
  };
  const root = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`)?.shadowRoot;
  const sample = (name) => document.querySelector(`.element[data-name="${name}"] mockitdown-mockup`)?.shadowRoot;
  const desktopParts = (r) => {
    const desk = r?.querySelector('.mkd-canvas[data-el="Desktop"]');
    if (!desk) return null;
    const windows = [...desk.querySelectorAll('.mkd-card[data-el="Window"], .mkd-card[data-el="ControlPanel"]')].map((w) => ({
      el: w.dataset.el, title: w.querySelector(".mkd-card__title")?.textContent, inactive: w.dataset.state === "inactive",
      mover: css(w.querySelector(":scope > .mkd-card__header")), info: w.querySelector('[data-el="InfoLine"]')?.textContent ?? null,
      ...box(w) }));
    return {
      desktop: css(desk),
      menubar: css(desk.querySelector('.mkd-toolbar[data-el="MenuBar"]')),
      titles: [...desk.querySelectorAll('.mkd-toolbar[data-el="MenuBar"] .mkd-menu__trigger')].map((t) => t.textContent.trim()),
      drives: [...desk.querySelectorAll(':scope > .mkd-label[data-el="DriveIcon"]')].map((d) => ({
        letter: d.dataset.kind, label: d.querySelector(".mkd-label__title")?.textContent, ...box(d) })),
      trash: box(desk.querySelector(':scope > .mkd-label[data-el="TrashIcon"]')),
      icons: [...desk.querySelectorAll(".mkd-card .mkd-label")].map((l) => l.dataset.el),
      windows,
    };
  };
  const alert = sample("Alert");
  const selector = sample("ItemSelector");
  const menu = sample("MenuTitle");
  return {
    sampleDesktop: desktopParts(sample("Desktop")),
    alertButtons: [...(alert?.querySelectorAll(".mkd-dialog__actions .mkd-button") ?? [])].map((b) => ({
      variant: b.dataset.variant, width: parseFloat(getComputedStyle(b).borderTopWidth) })),
    alertIcon: alert?.querySelector(".mkd-dialog__icon svg")?.getAttribute("data-icon") ?? null,
    selector: selector && {
      title: selector.querySelector(".mkd-dialog__title")?.textContent,
      fields: [...selector.querySelectorAll(".mkd-field__label")].map((l) => l.textContent),
      list: selector.querySelectorAll(".mkd-list .mkd-listitem").length,
      buttons: [...selector.querySelectorAll(".mkd-button")].map((b) => b.textContent.trim()),
    },
    popup: css(menu?.querySelector(".mkd-menu__popup")),
    disabled: css(menu?.querySelector('.mkd-menuitem[data-state="disabled"]'), "::after"),
    desktop: desktopParts(root("gem-desktop")),
    running: desktopParts(root("gem-running")),
    basic: root("gem-basic") && { buttons: root("gem-basic").querySelectorAll(".mkd-button").length },
  };
}

/** The rgb() colours of a computed background-image. */
const rgbs = (image) => image?.match(/rgb\([^)]*\)/g) ?? [];

test("TC-1: gem shows the GEM Desktop in the Atari ST's medium-resolution colours (R-PACK-022 C3–C7)", async ({ page }) => {
  test.setTimeout(120_000);
  const errors = await open(page, "#pack=gem");
  const summary = await renderPack(page, "gem");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  // C9, R-PACK-008.C10: the pack's own examples first: the desktop, then the desktop with applications running
  expect(summary.patterns.slice(0, 3)).toEqual(["gem-desktop", "gem-running", "gem-basic"]);
  const samples = await page.evaluate(readGem);
  await page.evaluate(() => window.packGallery.tab("examples"));
  const ex = await page.evaluate(readGem);

  // C4: the green desktop, the drives A and B labelled FLOPPY DISK down the top left, the trash can at the bottom left
  for (const d of [ex.desktop, samples.sampleDesktop]) {
    expect(d.desktop.bg).toBe(ST_GREEN);
    expect(d.drives.map((x) => [x.letter, x.label])).toEqual([["A", "FLOPPY DISK"], ["B", "FLOPPY DISK"]]);
    const [a, b] = d.drives;
    expect(a.left - d.desktop.left).toBeLessThan(24);
    expect(b.left - d.desktop.left).toBeLessThan(24);
    expect(a.top - d.menubar.bottom).toBeLessThan(24);
    expect(b.top).toBeGreaterThanOrEqual(a.bottom);
    expect(d.trash.left - d.desktop.left).toBeLessThan(24);
    expect(d.desktop.bottom - d.trash.bottom).toBeLessThan(24);
    expect(d.trash.top).toBeGreaterThan((d.desktop.top + d.desktop.bottom) / 2);
  }

  // C5: the white menu bar with Desk, File, View and Options; an open menu a white box with a black border and a
  // one-point shadow, a disabled item under a grey dither
  expect(ex.desktop.menubar.bg).toBe(ST_WHITE);
  expect(ex.desktop.titles).toEqual(["Desk", "File", "View", "Options"]);
  expect(samples.popup.bg).toBe(ST_WHITE);
  expect(samples.popup.border).toBe(ST_BLACK);
  expect(samples.popup.shadow).toContain("rgb(0, 0, 0) 1px 2px 0px");
  expect(samples.disabled.image).toContain("repeating-conic-gradient");

  // C6: the active window's mover dithered black and white, an inactive one plain white; the info line under the title
  const active = ex.desktop.windows.find((w) => !w.inactive);
  const inactive = ex.desktop.windows.find((w) => w.inactive);
  expect(rgbs(active.mover.image)).toEqual(expect.arrayContaining([ST_BLACK, ST_WHITE]));
  expect(inactive.mover.image).toBe("none");
  expect(inactive.mover.bg).toBe(ST_WHITE);
  expect(active.info).toMatch(/bytes used in \d+ items?\./);
  expect(ex.desktop.icons).toEqual(expect.arrayContaining(["FolderIcon", "ProgramIcon", "FileIcon"]));

  // C7: the alert's icon and its default exit button with a thicker border than the other
  expect(samples.alertIcon).toBe("gem:exclamation");
  const def = samples.alertButtons.find((b) => b.variant === "primary");
  const other = samples.alertButtons.find((b) => b.variant !== "primary");
  expect(def.width).toBeGreaterThan(other.width);
  // C7: the item selector: its title, the Directory and Selection fields, the file list, OK and Cancel
  expect(samples.selector.title).toBe("ITEM SELECTOR");
  expect(samples.selector.fields).toEqual(expect.arrayContaining(["Directory:", "Selection:"]));
  expect(samples.selector.list).toBeGreaterThanOrEqual(4);
  expect(samples.selector.buttons).toEqual(expect.arrayContaining(["OK", "Cancel"]));

  // C3 dark: the monochrome high resolution, black on white windows over a grey dither desktop
  await page.selectOption("#appearance", "dark");
  await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
  const dark = await page.evaluate(readGem);
  expect(rgbs(dark.desktop.desktop.image)).toEqual(expect.arrayContaining([ST_BLACK, ST_WHITE]));
  expect(dark.desktop.menubar.bg).toBe(ST_WHITE);
  expect(dark.desktop.windows.find((w) => w.inactive).mover.bg).toBe(ST_WHITE);
  expect(errors).toEqual([]);
});

test("TC-1: gem shows applications running: a word processor with the Control Panel, and a BASIC editor (R-PACK-022 C9, R-PACK-008 C10)", async ({ page }) => {
  test.setTimeout(120_000);
  const errors = await open(page, "#pack=gem&tab=examples");
  const summary = await renderPack(page, "gem");
  expect(summary.errors).toEqual([]);
  await page.evaluate(() => window.packGallery.tab("examples"));
  const s = await page.evaluate(readGem);
  // the word processor owns the menu bar; its document window and the Control Panel accessory over the green desktop
  expect(s.running.desktop.bg).toBe(ST_GREEN);
  expect(s.running.titles).toEqual(expect.arrayContaining(["Desk", "File", "Block", "Style"]));
  expect(s.running.drives).toEqual([]);
  const doc = s.running.windows.find((w) => w.el === "Window");
  const panel = s.running.windows.find((w) => w.el === "ControlPanel");
  expect(doc.title).toBe("A:\\LETTER.DOC");
  expect(doc.inactive).toBe(true);
  expect(panel.inactive).toBe(false);
  // every window inside the screen, under the menu bar
  for (const w of s.running.windows) {
    expect(w.top).toBeGreaterThanOrEqual(s.running.menubar.bottom - 1);
    expect(w.right).toBeLessThanOrEqual(s.running.desktop.right + 1);
    expect(w.bottom).toBeLessThanOrEqual(s.running.desktop.bottom + 1);
  }
  // the BASIC editor's function-key buttons
  expect(s.basic.buttons).toBeGreaterThanOrEqual(10);
  expect(errors).toEqual([]);
});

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

// riscos: Acorn RISC OS 3.11 in mode 20 (R-PACK-024.C3): the Wimp's sixteen colours
const RO_DESKTOP = "rgb(119, 119, 119)";
const RO_WORK = "rgb(221, 221, 221)";
const RO_TITLE = "rgb(187, 187, 187)";
const RO_FOCUS = "rgb(238, 238, 187)";
const RO_WELL = "rgb(153, 153, 153)";
const RO_BLACK = "rgb(0, 0, 0)";
const RO_WHITE = "rgb(255, 255, 255)";
const RO_RED = "rgb(221, 0, 0)";
const RO_GREEN = "rgb(0, 204, 0)";
const RO_BLUE = "rgb(0, 68, 153)";
const RO_CYAN = "rgb(0, 187, 255)";

/** Geometry and computed styles of the riscos samples (Elements tab) or examples (Examples tab), read in the page. */
function readRiscos() {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const css = (e, pseudo) => {
    if (!e) return null;
    const s = getComputedStyle(e, pseudo);
    return { bg: s.backgroundColor, image: s.backgroundImage, fg: s.color, border: s.borderTopColor,
      borderWidth: parseFloat(s.borderTopWidth), shadow: s.boxShadow, outline: s.outlineColor, outlineWidth: parseFloat(s.outlineWidth),
      content: s.content, ...box(e), pw: parseFloat(s.width), ph: parseFloat(s.height), left0: s.left, right0: s.right };
  };
  const host = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`)?.shadowRoot;
  const sample = (name) => document.querySelector(`.element[data-name="${name}"] mockitdown-mockup`)?.shadowRoot;
  const win = (w) => w && {
    ...css(w), focused: w.dataset.state === "focused", title: w.querySelector(".mkd-card__title")?.textContent,
    header: css(w.querySelector(":scope > .mkd-card__header")),
    titles: css(w.querySelector(":scope > .mkd-card__header .mkd-card__titles")),
    furnitureLeft: css(w.querySelector(":scope > .mkd-card__header"), "::before"),
    furnitureRight: css(w.querySelector(":scope > .mkd-card__header"), "::after"),
    vscroll: css(w, "::before"), hscroll: css(w, "::after"), adjust: css(w.querySelector(":scope > .mkd-card__body"), "::after"),
    body: css(w.querySelector(":scope > .mkd-card__body")),
  };
  const screen = (r) => {
    const frame = r?.querySelector(".mkd-frame");
    const root = r?.querySelector('.mkd-canvas[data-el="Desktop"]');
    if (!root) return null;
    const bar = root.querySelector(':scope > [data-el="IconBar"]');
    const icons = [...(bar?.querySelectorAll(':scope > .mkd-label') ?? [])].map((i) => ({ ...css(i), el: i.dataset.el, kind: i.dataset.kind ?? "" }));
    return {
      frame: frame && { ...css(frame), clientWidth: frame.clientWidth, clientHeight: frame.clientHeight },
      root: css(root),
      bar: css(bar),
      icons,
      windows: [...root.querySelectorAll('.mkd-card:is([data-el="Window"], [data-el="FilerWindow"], [data-el="TaskManager"])')].map(win),
      filerIcons: [...root.querySelectorAll('[data-el="FilerIcon"]')].map((i) => ({ ...css(i), selected: i.dataset.selected === "true",
        name: css(i.querySelector(".mkd-label__title")) })),
      menu: css(root.querySelector('.mkd-menu[data-el="Menu"] > .mkd-menu__trigger')),
      menuPopup: css(root.querySelector('.mkd-menu[data-el="Menu"] > .mkd-menu__popup')),
      hot: css(root.querySelector('.mkd-menuitem[data-state="hover"]')),
      bars: [...root.querySelectorAll('[data-el="TaskManager"] .mkd-progress__bar')].map((b) => css(b)),
      saveBox: css(root.querySelector('.mkd-dialog[data-el="SaveBox"]')),
      tools: root.querySelectorAll('[data-el="Toolbox"] .mkd-button').length,
    };
  };
  const menu = sample("Menu");
  const opt = sample("OptionIcon");
  const chk = sample("CheckIcon");
  const save = sample("SaveBox");
  return {
    sampleDesk: screen(sample("Desktop")),
    sampleWindow: win(sample("Window")?.querySelector('.mkd-card[data-el="Window"]')),
    menuTitle: css(menu?.querySelector(".mkd-menu__trigger")),
    menuPopup: css(menu?.querySelector(".mkd-menu__popup")),
    menuItems: [...(menu?.querySelectorAll(".mkd-menuitem") ?? [])].map((i) => ({ ...css(i), hover: i.dataset.state === "hover",
      submenu: i.dataset.kind === "submenu" || !!i.querySelector(".mkd-menuitem__chevron"),
      arrow: i.querySelector('[data-icon="riscos:arrow-right"]') !== null || getComputedStyle(i, "::after").backgroundImage !== "none" })),
    separator: css(menu?.querySelector(".mkd-menu__popup > .mkd-divider")),
    optionOn: css(opt?.querySelector('.mkd-radio[data-checked="true"] .mkd-radio__dot')),
    checkOn: css(chk?.querySelector('.mkd-checkbox[data-checked="true"] .mkd-checkbox__box')),
    saveField: css(save?.querySelector(".mkd-dialog__message")),
    saveIcon: css(save?.querySelector(".mkd-dialog__icon")),
    saveOk: css(save?.querySelector(".mkd-dialog__actions .mkd-button")),
    action: css(sample("ActionButton")?.querySelector(".mkd-button")),
    defaultAction: css(sample("DefaultActionButton")?.querySelector(".mkd-button")),
    bump: css(sample("BumpIcon")?.querySelector(".mkd-button")),
    writable: css(sample("WritableIcon")?.querySelector(".mkd-field__control")),
    caret: css(sample("WritableIcon")?.querySelector(".mkd-field__input"), "::after"),
    desktop: screen(host("riscos-desktop")),
    running: screen(host("riscos-running")),
    draw: screen(host("riscos-draw")),
  };
}

test("TC-1: riscos shows the RISC OS 3.11 desktop with its icon bar and windows (R-PACK-024 C2–C7)", async ({ page }) => {
  test.setTimeout(120_000);
  const errors = await open(page, "#pack=riscos");
  const summary = await renderPack(page, "riscos");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  // C9, R-PACK-008.C10: the pack's own examples first: the desktop, then applications running, then Draw
  expect(summary.patterns.slice(0, 3)).toEqual(["riscos-desktop", "riscos-running", "riscos-draw"]);
  const samples = await page.evaluate(readRiscos);
  await page.evaluate(() => window.packGallery.tab("examples"));
  const ex = await page.evaluate(readRiscos);
  const d = ex.desktop;

  // C2: the whole 640 x 512 mode 20 screen, the monitor drawn outside it (R-DEV-001.C4); C3: the mid grey desktop
  expect([d.frame.clientWidth, d.frame.clientHeight]).toEqual([640, 512]);
  expect(d.frame.outlineWidth).toBeGreaterThan(0);
  expect(d.root.bg).toBe(RO_DESKTOP);

  // C4: the icon bar along the bottom, light grey under a black rule; discs at the left, applications at the right,
  // the Acorn last at the right end
  for (const s of [d, samples.sampleDesk]) {
    expect(s.root.bottom - s.bar.bottom).toBeLessThan(2);
    expect(s.bar.width).toBeGreaterThan(s.root.width - 2);
    expect(s.bar.bg).toBe(RO_WORK);
    expect(s.bar.border).toBe(RO_BLACK);
    const devices = s.icons.filter((i) => i.kind === "device");
    const apps = s.icons.filter((i) => i.kind !== "device");
    expect(devices.length).toBeGreaterThanOrEqual(2);
    expect(devices[0].left - s.bar.left).toBeLessThan(24);
    expect(apps[0].left).toBeGreaterThan((s.bar.left + s.bar.right) / 2);
    expect(s.icons.at(-1).el).toBe("TaskManagerIcon");
    expect(s.bar.right - s.icons.at(-1).right).toBeLessThan(24);
  }
  expect(d.icons.map((i) => i.el)).toContain("DiscIcon");

  // C5: windows: the title bar between the back and close icons at its left and the toggle-size icon at its right;
  // the focused window's title bar cream, the others light grey; scroll bars in mid grey wells; the adjust-size icon
  // (a Filer window never takes the input focus: the desktop's windows are all grey; the Window sample has it)
  expect(samples.sampleWindow.focused).toBe(true);
  expect(samples.sampleWindow.header.bg).toBe(RO_FOCUS);
  expect(d.windows.length).toBeGreaterThanOrEqual(2);
  for (const w of d.windows.filter((x) => !x.focused)) expect(w.header.bg).toBe(RO_TITLE);
  for (const w of [...d.windows, samples.sampleWindow]) {
    expect(w.border).toBe(RO_BLACK);
    // the back and close icons at the left of the title bar, the toggle-size icon at its right
    expect([w.furnitureLeft.pw, w.furnitureLeft.left0]).toEqual([42, "0px"]);
    expect([w.furnitureRight.pw, w.furnitureRight.right0]).toEqual([21, "0px"]);
    // the title centred between them
    expect(Math.abs((w.titles.left + w.titles.right) / 2 - (w.header.left + 42 + w.header.right - 21) / 2)).toBeLessThan(4);
    // the vertical scroll bar down the right, the horizontal one along the bottom, both mid grey wells
    expect([w.vscroll.pw, w.vscroll.right0]).toEqual([21, "0px"]);
    expect(w.vscroll.bg).toBe(RO_WELL);
    expect(w.hscroll.ph).toBe(21);
    expect(w.hscroll.bg).toBe(RO_WELL);
    // the adjust-size icon in the bottom right corner
    expect([w.adjust.pw, w.adjust.ph, w.adjust.right0]).toEqual([21, 21, "0px"]);
  }
  expect(d.windows.find((w) => w.title === "ADFS::HardDisc4.$").body.bg).toBe(RO_WORK);
  // a selected filer icon has its name inverted
  const sel = d.filerIcons.find((i) => i.selected);
  expect(sel.name.bg).toBe(RO_BLACK);
  expect(sel.name.fg).toBe(RO_WHITE);

  // C6: a menu: its title in a light grey bar, the items black on white, a rule between groups, the arrow of a
  // submenu, the highlighted item inverted
  expect(samples.menuTitle.bg).toBe(RO_TITLE);
  expect(samples.menuTitle.fg).toBe(RO_BLACK);
  expect(samples.menuPopup.top).toBeGreaterThanOrEqual(samples.menuTitle.bottom - 2);
  expect(samples.menuPopup.bg).toBe(RO_WHITE);
  expect(samples.menuPopup.border).toBe(RO_BLACK);
  expect(samples.separator.height).toBeGreaterThan(0);
  const sub = samples.menuItems.filter((i) => i.submenu);
  expect(sub.length).toBeGreaterThanOrEqual(2);
  for (const i of sub) expect(i.arrow).toBe(true);
  const hot = samples.menuItems.find((i) => i.hover);
  expect(hot.bg).toBe(RO_BLACK);
  expect(hot.fg).toBe(RO_WHITE);
  expect(samples.menuItems.find((i) => !i.hover).bg).toBe(RO_WHITE);

  // C7: the save box: the file icon above, a white writable name field with a black border and OK; buttons grey
  // boxes with black borders, the default one with an extra outline; option icons diamonds with a green centre,
  // check icons squares marked in dark blue; the caret red; bump icons light blue
  expect(samples.saveField.bg).toBe(RO_WHITE);
  expect(samples.saveField.border).toBe(RO_BLACK);
  expect(samples.saveIcon.bottom).toBeLessThanOrEqual(samples.saveField.top + 1);
  expect(samples.saveOk.left).toBeGreaterThan(samples.saveField.right - 1);
  expect(samples.action.bg).toBe(RO_WORK);
  expect(samples.action.border).toBe(RO_BLACK);
  expect(samples.defaultAction.outlineWidth > 0 || samples.defaultAction.shadow !== "none").toBe(true);
  expect(samples.optionOn.image).toContain(RO_GREEN);
  expect(samples.checkOn.image).toContain(RO_BLUE);
  expect(samples.writable.bg).toBe(RO_WHITE);
  expect(samples.caret.bg).toBe(RO_RED);
  expect(samples.bump.bg).toBe(RO_CYAN);

  // C3 dark: RISC OS 3 had one look; the dark appearance repeats it
  await page.selectOption("#appearance", "dark");
  await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
  const dark = await page.evaluate(readRiscos);
  expect(dark.desktop.root.bg).toBe(RO_DESKTOP);
  expect(dark.desktop.bar.bg).toBe(RO_WORK);
  expect(errors).toEqual([]);
});

test("TC-1: riscos shows applications running: Edit with its menu and the Task Manager, and Draw (R-PACK-024 C9, R-PACK-008 C10)", async ({ page }) => {
  test.setTimeout(120_000);
  const errors = await open(page, "#pack=riscos&tab=examples");
  const summary = await renderPack(page, "riscos");
  expect(summary.errors).toEqual([]);
  await page.evaluate(() => window.packGallery.tab("examples"));
  const s = await page.evaluate(readRiscos);
  const r = s.running;
  // Edit's document window has the input focus: a cream title bar over a white work area
  const edit = r.windows.find((w) => w.title.startsWith("ADFS::HardDisc4.$.Letter"));
  expect(edit.focused).toBe(true);
  expect(edit.header.bg).toBe(RO_FOCUS);
  expect(edit.body.bg).toBe(RO_WHITE);
  // its menu popped up over it with a highlighted item
  expect(r.menu.bg).toBe(RO_TITLE);
  expect(r.hot.bg).toBe(RO_BLACK);
  // the Task Manager window, its memory bars red
  expect(r.windows.some((w) => w.title === "Task Manager")).toBe(true);
  expect(r.bars.length).toBeGreaterThanOrEqual(3);
  for (const b of r.bars) expect(b.bg).toBe(RO_RED);
  // the running applications' icons on the icon bar, the Acorn last
  expect(r.icons.filter((i) => i.kind !== "device").length).toBeGreaterThanOrEqual(3);
  expect(r.icons.at(-1).el).toBe("TaskManagerIcon");
  // Draw: its toolbox and the save box
  expect(s.draw.tools).toBeGreaterThanOrEqual(8);
  expect(s.draw.saveBox).not.toBeNull();
  expect(s.draw.windows.some((w) => w.focused)).toBe(true);
  expect(errors).toEqual([]);
});

// beos: BeOS R5 (R-PACK-025.C3): the default colours of the Interface Kit and the Tracker
const BE_DESKTOP = "rgb(51, 102, 152)";
const BE_TAB = "rgb(255, 203, 0)";
const BE_TAB_OFF = "rgb(232, 232, 232)";
const BE_PANEL = "rgb(216, 216, 216)";
const BE_SELECTION = "rgb(184, 184, 184)";
const BE_WHITE = "rgb(255, 255, 255)";
const BE_MARK = "rgb(27, 82, 140)";
const BE_MENU = "rgb(219, 219, 219)";
const BE_MENU_SEL = "rgb(152, 152, 152)";
const BE_STATUS = "rgb(50, 150, 255)";

/** Geometry and computed styles of the beos samples (Elements tab) or examples (Examples tab), read in the page. */
function readBeos() {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const css = (e, pseudo) => {
    if (!e) return null;
    const s = getComputedStyle(e, pseudo);
    return { bg: s.backgroundColor, image: s.backgroundImage, fg: s.color, border: s.borderTopColor,
      borderWidth: parseFloat(s.borderTopWidth), radius: parseFloat(s.borderTopLeftRadius), shadow: s.boxShadow,
      outline: s.outlineColor, outlineWidth: parseFloat(s.outlineWidth), content: s.content, display: s.display,
      ...box(e), pw: parseFloat(s.width), ph: parseFloat(s.height) };
  };
  const host = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`)?.shadowRoot;
  const sample = (name) => document.querySelector(`.element[data-name="${name}"] mockitdown-mockup`)?.shadowRoot;
  const win = (w) => w && {
    ...css(w), el: w.dataset.el, focused: w.dataset.state === "focused", title: w.querySelector(".mkd-card__title")?.textContent,
    tab: css(w.querySelector(":scope > .mkd-card__header")),
    close: css(w.querySelector(":scope > .mkd-card__header"), "::before"),
    zoom: css(w.querySelector(":scope > .mkd-card__header"), "::after"),
    body: css(w.querySelector(":scope > .mkd-card__body")),
    heads: [...w.querySelectorAll(".mkd-table__head")].map((h) => h.textContent),
    count: css(w.querySelector(":scope > .mkd-card__header .mkd-card__subtitle")),
  };
  const screen = (r) => {
    const frame = r?.querySelector(".mkd-frame");
    const root = r?.querySelector('.mkd-canvas[data-el="Desktop"]');
    if (!root) return null;
    const bar = root.querySelector(':scope > [data-el="Deskbar"]');
    return {
      frame: frame && { ...css(frame), clientWidth: frame.clientWidth, clientHeight: frame.clientHeight },
      root: css(root),
      bar: css(bar),
      logo: css(bar?.querySelector('[data-el="BeMenu"] > .mkd-menu__trigger')),
      logoIcon: bar?.querySelector('[data-el="BeMenu"] [data-icon="beos:beos-logo"]') !== null,
      tray: css(bar?.querySelector('[data-el="DeskbarTray"]')),
      clock: css(bar?.querySelector('[data-el="DeskbarClock"]')),
      items: [...(bar?.querySelectorAll('[data-el="DeskbarItem"]') ?? [])].map((i) => ({ ...css(i), title: i.textContent })),
      windows: [...root.querySelectorAll('.mkd-card:is([data-el="Window"], [data-el="TrackerWindow"])')].map(win),
      icons: [...root.querySelectorAll(':scope > [data-el="DesktopIcon"]')].map((i) => ({ ...css(i),
        name: css(i.querySelector(".mkd-label__title")) })),
      beMenu: css(root.querySelector('[data-el="BeMenu"][data-open="true"] > .mkd-menu__popup')),
      bars: [...root.querySelectorAll('[data-el="BStatusBar"] .mkd-progress__bar')].map((b) => css(b)),
    };
  };
  const menu = sample("BeMenu");
  return {
    sampleDesk: screen(sample("Desktop")),
    sampleWindow: win(sample("Window")?.querySelector('.mkd-card[data-el="Window"]')),
    menuPopup: css(menu?.querySelector(".mkd-menu__popup")),
    menuItems: [...(menu?.querySelectorAll(".mkd-menuitem") ?? [])].map((i) => ({ ...css(i), hover: i.dataset.state === "hover",
      submenu: i.dataset.kind === "submenu", arrow: getComputedStyle(i, "::after").backgroundImage !== "none" })),
    button: css(sample("BButton")?.querySelector(".mkd-button")),
    defaultButton: css(sample("BButton")?.querySelector('.mkd-button[data-variant="default"]')),
    checkOn: css(sample("BCheckBox")?.querySelector('.mkd-checkbox[data-checked="true"] .mkd-checkbox__box')),
    radioOn: css(sample("BRadioButton")?.querySelector('.mkd-radio[data-checked="true"] .mkd-radio__dot')),
    radioMark: css(sample("BRadioButton")?.querySelector('.mkd-radio[data-checked="true"] .mkd-radio__dot'), "::after"),
    field: css(sample("BTextControl")?.querySelector(".mkd-field__control")),
    menuField: css(sample("BMenuField")?.querySelector(".mkd-field__control")),
    menuFieldArrow: css(sample("BMenuField")?.querySelector(".mkd-field__control"), "::after"),
    scrollTrack: css(sample("BScrollBar")?.querySelector(".mkd-slider__track")),
    scrollKnob: css(sample("BScrollBar")?.querySelector(".mkd-slider__thumb")),
    scrollGrip: css(sample("BScrollBar")?.querySelector(".mkd-slider__thumb"), "::after"),
    status: css(sample("BStatusBar")?.querySelector(".mkd-progress__bar")),
    alert: css(sample("BAlert")?.querySelector(".mkd-dialog")),
    alertStrip: css(sample("BAlert")?.querySelector(".mkd-dialog"), "::before"),
    alertIcon: css(sample("BAlert")?.querySelector(".mkd-dialog__icon")),
    alertActions: css(sample("BAlert")?.querySelector(".mkd-dialog__actions")),
    list: css(sample("BListView")?.querySelector(".mkd-list")),
    listSelected: css(sample("BListView")?.querySelector('.mkd-listitem[data-selected="true"]')),
    tracker: win(sample("TrackerWindow")?.querySelector('.mkd-card[data-el="TrackerWindow"]')),
    desktop: screen(host("beos-desktop")),
    running: screen(host("beos-running")),
    media: screen(host("beos-mediaplayer")),
  };
}

test("TC-1: beos shows the BeOS R5 desktop, the Deskbar and the yellow tab (R-PACK-025 C2–C7)", async ({ page }) => {
  test.setTimeout(120_000);
  // wide enough that the gallery shows the 1024-point screen at its own size
  await page.setViewportSize({ width: 1600, height: 1000 });
  const errors = await open(page, "#pack=beos");
  const summary = await renderPack(page, "beos");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  // C9, R-PACK-008.C10: the pack's own examples first: the desktop, then applications running, then MediaPlayer
  expect(summary.patterns.slice(0, 3)).toEqual(["beos-desktop", "beos-running", "beos-mediaplayer"]);
  const samples = await page.evaluate(readBeos);
  await page.evaluate(() => window.packGallery.tab("examples"));
  const ex = await page.evaluate(readBeos);
  const d = ex.desktop;

  // C2: the whole 1024 x 768 screen, the monitor drawn outside it (R-DEV-001.C4); C3: the blue desktop
  expect([d.frame.clientWidth, d.frame.clientHeight]).toEqual([1024, 768]);
  expect(d.frame.outlineWidth).toBeGreaterThan(0);
  expect(d.root.bg).toBe(BE_DESKTOP);
  expect(samples.sampleDesk.root.bg).toBe(BE_DESKTOP);

  // C5: the Deskbar at the top right: the BeOS logo on top, the tray with the clock below it, then the applications
  for (const s of [d, samples.sampleDesk]) {
    expect(s.bar.top - s.root.top).toBeLessThan(2);
    expect(s.root.right - s.bar.right).toBeLessThan(2);
    expect(s.bar.width).toBeLessThanOrEqual(160);
    expect(s.logoIcon).toBe(true);
    expect(s.tray.top).toBeGreaterThanOrEqual(s.logo.bottom - 1);
    expect(s.clock.right).toBeGreaterThan(s.tray.right - 16);
    expect(s.items[0].top).toBeGreaterThanOrEqual(s.tray.bottom - 1);
    expect(s.items[0].title).toContain("Tracker");
  }
  // desktop icons stand on the blue with white names: the volume, home and the Trash
  expect(d.icons.length).toBeGreaterThanOrEqual(3);
  for (const i of d.icons) expect(i.name.fg).toBe(BE_WHITE);

  // C4: a window's title in a tab narrower than the window at its top left, the close box at the tab's left and
  // the zoom box at its right; the focused tab yellow, the others light grey
  expect(samples.sampleWindow.focused).toBe(true);
  expect(samples.sampleWindow.tab.bg).toBe(BE_TAB);
  for (const w of [...d.windows, samples.sampleWindow, samples.tracker]) {
    expect(w.tab.width).toBeLessThan(w.width - 20);
    expect(Math.abs(w.tab.left - w.left)).toBeLessThan(2);
    expect(w.tab.bottom).toBeLessThanOrEqual(w.body.top + 1);
    expect(w.close.left - w.tab.left).toBeLessThan(10);
    expect(w.tab.right - w.zoom.right).toBeLessThan(10);
    expect(w.close.pw).toBe(w.close.ph);
    // a window's frame is the grey panel; a Tracker window's list or icon view is white
    expect(w.body.bg).toBe(w.el === "TrackerWindow" ? BE_WHITE : BE_PANEL);
    if (!w.focused) expect(w.tab.bg).toBe(BE_TAB_OFF);
  }
  expect(d.windows.some((w) => w.focused)).toBe(true);
  for (const w of d.windows.filter((x) => x.focused)) expect(w.tab.bg).toBe(BE_TAB);

  // C7: a Tracker window in the list view: the columns Name, Size and Modified; its count at the bottom left
  const home = d.windows.find((w) => w.title === "home");
  expect(home.heads).toEqual(["Name", "Size", "Modified"]);
  expect(home.count.bottom).toBeGreaterThan(home.body.bottom - 20);
  expect(home.count.left - home.left).toBeLessThan(12);

  // C6: buttons rounded with a bevel, the default one in a darker frame; marks blue-grey; a menu field's down arrow;
  // the scroll bar's knob with three grip lines; the status bar blue
  expect(samples.button.radius).toBeGreaterThan(0);
  expect(samples.button.bg).toBe(BE_PANEL);
  expect(samples.defaultButton.outlineWidth > 0 || samples.defaultButton.shadow !== "none").toBe(true);
  expect(samples.checkOn.image).toContain(BE_MARK);
  expect(samples.radioOn.radius).toBeGreaterThan(samples.radioOn.width / 3);
  expect(samples.radioMark.bg).toBe(BE_MARK);
  expect(samples.field.bg).toBe(BE_WHITE);
  expect(samples.menuField.bg).toBe(BE_PANEL);
  expect(samples.menuFieldArrow.display).not.toBe("none");
  expect(samples.scrollKnob.display).not.toBe("none");
  expect(samples.scrollGrip.image.match(/linear-gradient/g)?.length ?? 0).toBeGreaterThanOrEqual(3);
  expect(samples.status.bg).toBe(BE_STATUS);

  // C7: an alert: the icon at the left on a tinted strip, the buttons at the bottom right
  expect(samples.alertStrip.bg).not.toBe(samples.alert.bg);
  expect(samples.alertIcon.left - samples.alert.left).toBeLessThan(40);
  expect(samples.alertActions.right).toBeGreaterThan(samples.alert.right - 20);
  expect(samples.alertActions.bottom).toBeGreaterThan(samples.alert.bottom - 20);

  // a list: white, the selection grey
  expect(samples.list.bg).toBe(BE_WHITE);
  expect(samples.listSelected.bg).toBe(BE_SELECTION);

  // C5: the Be menu: light grey items, the highlighted one darker, arrows on items leading on
  expect(samples.menuPopup.bg).toBe(BE_MENU);
  const sub = samples.menuItems.filter((i) => i.submenu);
  expect(sub.length).toBeGreaterThanOrEqual(3);
  for (const i of sub) expect(i.arrow).toBe(true);
  expect(samples.menuItems.find((i) => i.hover).bg).toBe(BE_MENU_SEL);

  // C3 dark: BeOS R5 had one look; the dark appearance repeats it
  await page.selectOption("#appearance", "dark");
  await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
  const dark = await page.evaluate(readBeos);
  expect(dark.desktop.root.bg).toBe(BE_DESKTOP);
  expect(dark.desktop.windows.find((w) => w.focused).tab.bg).toBe(BE_TAB);
  expect(errors).toEqual([]);
});

test("TC-1: beos shows applications running: NetPositive, StyledEdit and the Be menu, and MediaPlayer (R-PACK-025 C9, R-PACK-008 C10)", async ({ page }) => {
  test.setTimeout(120_000);
  const errors = await open(page, "#pack=beos&tab=examples");
  const summary = await renderPack(page, "beos");
  expect(summary.errors).toEqual([]);
  await page.evaluate(() => window.packGallery.tab("examples"));
  const s = await page.evaluate(readBeos);
  const r = s.running;
  // NetPositive has the focus: its tab yellow; StyledEdit's grey
  const net = r.windows.find((w) => w.title.startsWith("BeNews"));
  expect(net.focused).toBe(true);
  expect(net.tab.bg).toBe(BE_TAB);
  expect(r.windows.find((w) => w.title.startsWith("To do")).tab.bg).toBe(BE_TAB_OFF);
  // the Be menu open to the left of the Deskbar, under the logo
  expect(r.beMenu.right).toBeLessThanOrEqual(r.bar.left + 2);
  expect(r.beMenu.bg).toBe(BE_MENU);
  // the running applications on the Deskbar, Tracker first
  expect(r.items.map((i) => i.title.trim())).toEqual(["Tracker", "NetPositive", "StyledEdit"]);
  // MediaPlayer: its window focused, the Pulse monitor's bars, the Deskbar lists it
  const m = s.media;
  expect(m.windows.find((w) => w.title === "waves.mpg").focused).toBe(true);
  expect(m.windows.some((w) => w.title === "Pulse")).toBe(true);
  expect(m.bars.length).toBeGreaterThanOrEqual(2);
  expect(m.items.some((i) => i.title.includes("MediaPlayer"))).toBe(true);
  expect(errors).toEqual([]);
});

// newton: Newton OS 2.1 on the MessagePad 2000/2100 (R-PACK-026.C3): the grey-green LCD and the backlit screen
const NW_PAPER = "rgb(200, 204, 190)";
const NW_INK = "rgb(26, 26, 26)";
const NW_BACKLIT = "rgb(31, 58, 51)";
const NW_BACKLIT_INK = "rgb(216, 238, 228)";

/** Geometry and computed styles of the newton samples (Elements tab) or examples (Examples tab), read in the page. */
function readNewton() {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const css = (e, pseudo) => {
    if (!e) return null;
    const s = getComputedStyle(e, pseudo);
    return { bg: s.backgroundColor, image: s.backgroundImage, fg: s.color, border: s.borderTopColor,
      borderWidth: parseFloat(s.borderTopWidth), radius: parseFloat(s.borderTopLeftRadius), shadow: s.boxShadow,
      outlineWidth: parseFloat(s.outlineWidth), content: s.content, display: s.display, font: s.fontFamily,
      mask: s.maskImage || s.webkitMaskImage, pw: parseFloat(s.width), ph: parseFloat(s.height),
      // a pseudo-element has no box of its own: its offsets as computed
      ...(pseudo ? { position: s.position, offsetRight: parseFloat(s.right), offsetBottom: parseFloat(s.bottom) } : box(e)) };
  };
  const host = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`)?.shadowRoot;
  const sample = (name) => document.querySelector(`.element[data-name="${name}"] mockitdown-mockup`)?.shadowRoot;
  const item = (i) => ({ ...css(i), title: i.querySelector(".mkd-label__title")?.textContent ?? "",
    icon: css(i.querySelector(".mkd-label__icon")), name: css(i.querySelector(".mkd-label__title")) });
  const bar = (b) => b && {
    ...css(b),
    items: [...b.querySelectorAll('[data-el="ButtonBarItem"]')].map(item),
    keyboard: css(b.querySelector('[data-el="KeyboardButton"]')),
    clock: css(b.querySelector('[data-el="ButtonBarClock"]')),
  };
  const screen = (r) => {
    const frame = r?.querySelector(".mkd-frame");
    const root = r?.querySelector('.mkd-canvas[data-el="MessagePad"]');
    if (!root) return null;
    const app = root.querySelector(':scope > :is([data-el="Notepad"], [data-el="ExtrasDrawer"], .mkd-vstack)');
    return {
      frame: frame && { ...css(frame), clientWidth: frame.clientWidth, clientHeight: frame.clientHeight },
      root: css(root),
      app: css(app),
      bar: bar(root.querySelector(':scope > [data-el="ButtonBar"]')),
      tab: css(root.querySelector('[data-el="FolderTab"] > .mkd-label__title')),
      icons: [...root.querySelectorAll('[data-el="AppIcon"]')].map(item),
      status: css(root.querySelector('[data-el="StatusBar"]')),
      close: css(root.querySelector('[data-el="StatusBar"] [data-el="CloseBox"]')),
      rules: [...root.querySelectorAll('[data-el="NoteRule"]')].map((n) => ({ ...css(n), text: n.textContent })),
      ink: css(root.querySelector('[data-el="Ink"]')),
      text: css(root.querySelector('[data-el="Note"] > [data-el="Text"]')),
      keyboard: css(root.querySelector('[data-el="Keyboard"]')),
      keys: [...root.querySelectorAll('[data-el="Keyboard"] .mkd-kbd__key')].map((k) => css(k)),
      header: css(root.querySelector('[data-el="DateHeader"]')),
      slip: css(r.querySelector('.mkd-dialog[data-el="Slip"]')),
    };
  };
  const slip = sample("Slip")?.querySelector('.mkd-dialog[data-el="Slip"]');
  const picker = sample("Picker");
  return {
    sampleScreen: screen(sample("MessagePad")),
    sampleBar: bar(sample("ButtonBar")?.querySelector('[data-el="ButtonBar"]')),
    slip: css(slip),
    slipClose: css(slip, "::after"),
    pickerLabel: css(picker?.querySelector(".mkd-field__label")),
    pickerDiamond: css(picker?.querySelector(".mkd-field__label"), "::before"),
    pickerPopup: css(picker?.querySelector(".mkd-select__popup")),
    pickerChecked: css(picker?.querySelector('.mkd-select__option[aria-selected="true"]'), "::before"),
    pickerUnchecked: css(picker?.querySelector('.mkd-select__option[aria-selected="false"]'), "::before"),
    button: css(sample("TextButton")?.querySelector(".mkd-button")),
    closeBox: css(sample("CloseBox")?.querySelector(".mkd-button")),
    check: css(sample("CheckBox")?.querySelector(".mkd-checkbox__box")),
    radio: css(sample("RadioButton")?.querySelector(".mkd-radio__dot")),
    line: css(sample("InputLine")?.querySelector(".mkd-field__control")),
    desktop: screen(host("newton-desktop")),
    running: screen(host("newton-running")),
    dates: screen(host("newton-dates")),
  };
}

test("TC-1: newton shows the MessagePad's screen, the button bar, the Extras drawer and its slips (R-PACK-026 C2–C7)", async ({ page }) => {
  test.setTimeout(120_000);
  const errors = await open(page, "#pack=newton");
  const summary = await renderPack(page, "newton");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  // C9, R-PACK-008.C10: the pack's own examples first: the Extras drawer, the Notepad running, then Dates
  expect(summary.patterns.slice(0, 3)).toEqual(["newton-desktop", "newton-running", "newton-dates"]);
  const samples = await page.evaluate(readNewton);
  await page.evaluate(() => window.packGallery.tab("examples"));
  const ex = await page.evaluate(readNewton);
  const d = ex.desktop;

  // C2: the whole 320 x 480 screen, the MessagePad's case drawn outside it (R-DEV-001.C4); C3: the grey-green LCD
  expect([d.frame.clientWidth, d.frame.clientHeight]).toEqual([320, 480]);
  expect(d.frame.outlineWidth).toBeGreaterThan(0);
  expect(d.root.bg).toBe(NW_PAPER);
  expect(d.root.fg).toBe(NW_INK);

  // C4: the button bar along the bottom: six buttons, each an icon above its name, the keyboard and clock at the right
  for (const b of [d.bar, samples.sampleBar]) {
    expect(b.items.map((i) => i.title)).toEqual(["Names", "Dates", "Extras", "Undo", "Find", "Assist"]);
    for (const i of b.items) expect(i.icon.bottom).toBeLessThanOrEqual(i.name.top + 1);
    expect(b.keyboard.left).toBeGreaterThanOrEqual(b.items[5].right - 1);
    expect(b.clock.left).toBeGreaterThanOrEqual(b.keyboard.left);
    expect(b.clock.right).toBeGreaterThan(b.right - 50);
  }
  expect(d.root.bottom - d.bar.bottom).toBeLessThan(2);
  expect(d.bar.width).toBeGreaterThan(d.root.width - 2);

  // C7: the Extras drawer above the button bar: the folder tab at the top right, a grid of icons with names,
  // the status bar at its bottom with the close box at the right
  expect(d.app.top - d.root.top).toBeLessThan(2);
  expect(d.app.bottom).toBeLessThanOrEqual(d.bar.top + 1);
  expect(d.root.right - d.tab.right).toBeLessThan(12);
  expect(d.icons.length).toBeGreaterThanOrEqual(12);
  expect(d.icons[1].top).toBe(d.icons[0].top);
  expect(d.icons[2].top).toBe(d.icons[0].top);
  for (const i of d.icons) expect(i.icon.bottom).toBeLessThanOrEqual(i.name.top + 1);
  expect(d.status.bottom).toBeGreaterThan(d.app.bottom - 2);
  expect(d.close.right).toBeGreaterThan(d.status.right - 12);

  // C6: a slip: a thick border with rounded corners, the close box (an X in a circle) at its bottom right
  expect(samples.slip.borderWidth).toBeGreaterThanOrEqual(3);
  expect(samples.slip.radius).toBeGreaterThanOrEqual(4);
  expect(samples.slipClose.display).not.toBe("none");
  expect(samples.slipClose.pw).toBe(samples.slipClose.ph);
  expect(samples.slipClose.position).toBe("absolute");
  expect(samples.slipClose.offsetRight).toBeLessThan(12);
  expect(samples.slipClose.offsetBottom).toBeLessThan(12);
  expect(samples.closeBox.radius).toBeGreaterThanOrEqual(samples.closeBox.width / 2 - 1);
  // a picker: a diamond before its label, its list framed, a check mark on the chosen item only
  expect(samples.pickerDiamond.display).not.toBe("none");
  expect(samples.pickerDiamond.pw).toBeGreaterThan(0);
  expect(samples.pickerDiamond.mask).not.toBe("none");
  expect(samples.pickerPopup.borderWidth).toBeGreaterThan(0);
  expect(samples.pickerChecked.mask).not.toBe("none");
  expect(samples.pickerUnchecked.bg).toBe("rgba(0, 0, 0, 0)");

  // C7: buttons rounded with a one-point border, check boxes square, radio buttons round, an input line's rule
  expect(samples.button.radius).toBeGreaterThan(0);
  expect(samples.button.borderWidth).toBe(1);
  expect(samples.check.pw).toBe(samples.check.ph);
  expect(samples.check.radius).toBe(0);
  expect(samples.radio.radius).toBeGreaterThanOrEqual(samples.radio.pw / 2 - 1);
  expect(samples.line.bg).toBe("rgba(0, 0, 0, 0)");

  // C3 dark: the backlit screen, light ink on the dark blue-green
  await page.selectOption("#appearance", "dark");
  await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
  const dark = await page.evaluate(readNewton);
  expect(dark.desktop.root.bg).toBe(NW_BACKLIT);
  expect(dark.desktop.root.fg).toBe(NW_BACKLIT_INK);
  expect(errors).toEqual([]);
});

test("TC-1: newton shows applications running: the Notepad with ink and the keyboard, and Dates with a slip (R-PACK-026 C5, C9, R-PACK-008 C10)", async ({ page }) => {
  test.setTimeout(120_000);
  const errors = await open(page, "#pack=newton&tab=examples");
  const summary = await renderPack(page, "newton");
  expect(summary.errors).toEqual([]);
  await page.evaluate(() => window.packGallery.tab("examples"));
  const s = await page.evaluate(readNewton);
  const r = s.running;
  // the Notepad fills the screen above the button bar: the folder tab "Unfiled Notes" at the top right
  expect([r.frame.clientWidth, r.frame.clientHeight]).toEqual([320, 480]);
  expect(r.app.top - r.root.top).toBeLessThan(2);
  expect(r.app.bottom).toBeLessThanOrEqual(r.bar.top + 1);
  expect(r.root.right - r.tab.right).toBeLessThan(12);
  // C5: notes separated by rules carrying the date at the left, ink in another hand than the typed text
  expect(r.rules.length).toBeGreaterThanOrEqual(2);
  expect(r.rules[0].text).toBe("11/23");
  expect(r.ink.font).not.toBe(r.text.font);
  // the keyboard slip over the Notepad, its keys framed
  expect(r.keys.length).toBeGreaterThanOrEqual(40);
  expect(r.keys[0].borderWidth).toBeGreaterThan(0);
  expect(r.keyboard.bottom).toBeLessThanOrEqual(r.bar.top + 1);
  // Dates: its header at the top, a slip over the day
  const t = s.dates;
  expect(t.header.top - t.root.top).toBeLessThan(30);
  expect(t.slip.borderWidth).toBeGreaterThanOrEqual(3);
  expect(t.app.bottom).toBeLessThanOrEqual(t.bar.top + 1);
  expect(errors).toEqual([]);
});

// palm: Palm OS 3.5 on the Palm V (R-PACK-027.C3): the grey-green LCD and the backlight's inverted screen
const PM_PAPER = "rgb(184, 196, 168)";
const PM_INK = "rgb(16, 16, 16)";

/** Geometry and computed styles of the palm samples (Elements tab) or examples (Examples tab), read in the page. */
function readPalm() {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const css = (e, pseudo) => {
    if (!e) return null;
    const s = getComputedStyle(e, pseudo);
    return { bg: s.backgroundColor, image: s.backgroundImage, fg: s.color, border: s.borderTopColor,
      borderStyle: s.borderTopStyle, borderWidth: parseFloat(s.borderTopWidth), bottomStyle: s.borderBottomStyle,
      radius: parseFloat(s.borderTopLeftRadius), radiusRight: parseFloat(s.borderTopRightRadius),
      outlineWidth: parseFloat(s.outlineWidth), content: s.content, display: s.display, weight: s.fontWeight,
      mask: s.maskImage || s.webkitMaskImage, pw: parseFloat(s.width), ph: parseFloat(s.height),
      ...(pseudo ? {} : box(e)) };
  };
  const host = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`)?.shadowRoot;
  const sample = (name) => document.querySelector(`.element[data-name="${name}"] mockitdown-mockup`)?.shadowRoot;
  const item = (i) => ({ ...css(i), title: i.querySelector(".mkd-label__title")?.textContent ?? "",
    icon: css(i.querySelector(".mkd-label__icon")), name: css(i.querySelector(".mkd-label__title")) });
  const title = (t) => t && { ...css(t), tab: css(t.querySelector(".mkd-toolbar__title")),
    trigger: css(t.querySelector('[data-el="CategoryTrigger"]')),
    triangle: css(t.querySelector('[data-el="CategoryTrigger"]'), "::before"),
    label: css(t.querySelector('[data-el="CategoryTrigger"] .mkd-button__label')),
    battery: css(t.querySelector('[data-el="BatteryGauge"]')) };
  const screen = (r) => {
    const frame = r?.querySelector(".mkd-frame");
    const root = r?.querySelector('.mkd-canvas[data-el="PalmScreen"]');
    if (!root) return null;
    const app = root.querySelector(':scope > :is([data-el="Launcher"], [data-el="Form"])');
    return {
      frame: frame && { ...css(frame), clientWidth: frame.clientWidth, clientHeight: frame.clientHeight },
      root: css(root),
      app: css(app),
      title: title(app?.querySelector('[data-el="FormTitle"]')),
      silk: css(root.querySelector(':scope > [data-el="SilkscreenArea"]')),
      silkPrint: css(root.querySelector(':scope > [data-el="SilkscreenArea"]'), "::before"),
      icons: [...root.querySelectorAll('[data-el="AppIcon"]')].map(item),
      menubar: css(root.querySelector('[data-el="MenuBar"]')),
      menu: css(root.querySelector('[data-el="MenuBar"] .mkd-menu__popup')),
      openTitle: css(root.querySelector('[data-el="MenuBar"] .mkd-menu[data-open="true"] > .mkd-menu__trigger')),
      shortcut: css(root.querySelector('[data-el="MenuBar"] .mkd-menuitem__shortcut')),
      field: css(root.querySelector('[data-el="Field"] .mkd-field__control')),
      buttons: [...root.querySelectorAll('.mkd-button[data-el="Button"]')].map((b) => css(b)),
      push: [...root.querySelectorAll('.mkd-button[data-el="PushButton"]')].map((b) => ({ ...css(b), selected: b.dataset.selected === "true" })),
      table: css(root.querySelector('[data-el="Table"]')),
      cells: [...root.querySelectorAll('[data-el="Table"] td')].map((c) => css(c)),
      scroll: css(root.querySelector('[data-el="ScrollBar"]')),
    };
  };
  const alert = sample("Alert")?.querySelector('.mkd-dialog[data-el="Alert"]');
  return {
    sampleScreen: screen(sample("PalmScreen")),
    formTitle: title(sample("FormTitle")?.querySelector('[data-el="FormTitle"]')),
    alert: css(alert),
    alertTitle: css(alert?.querySelector(".mkd-dialog__header")),
    alertIcon: css(alert?.querySelector(".mkd-dialog__icon")),
    button: css(sample("Button")?.querySelector(".mkd-button")),
    push: [...(sample("PushButtonGroup")?.querySelectorAll(".mkd-button") ?? [])].map((b) => ({ ...css(b), selected: b.dataset.selected === "true" })),
    popup: css(sample("PopupTrigger")?.querySelector(".mkd-button")),
    popupTriangle: css(sample("PopupTrigger")?.querySelector(".mkd-button"), "::before"),
    popupLabel: css(sample("PopupTrigger")?.querySelector(".mkd-button__label")),
    selector: css(sample("SelectorTrigger")?.querySelector(".mkd-button")),
    check: css(sample("CheckBox")?.querySelector(".mkd-checkbox__box")),
    field: css(sample("Field")?.querySelector(".mkd-field__control")),
    scroll: css(sample("ScrollBar")?.querySelector(".mkd-slider")),
    desktop: screen(host("palm-desktop")),
    running: screen(host("palm-running")),
    datebook: screen(host("palm-datebook")),
  };
}

test("TC-1: palm shows the Palm V's screen, the form title tab, the Launcher and the silkscreen (R-PACK-027 C2–C7)", async ({ page }) => {
  test.setTimeout(120_000);
  const errors = await open(page, "#pack=palm");
  const summary = await renderPack(page, "palm");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  // C9, R-PACK-008.C10: the pack's own examples first: the Launcher, Memo Pad running, then Date Book
  expect(summary.patterns.slice(0, 3)).toEqual(["palm-desktop", "palm-running", "palm-datebook"]);
  const samples = await page.evaluate(readPalm);
  await page.evaluate(() => window.packGallery.tab("examples"));
  const ex = await page.evaluate(readPalm);
  const d = ex.desktop;

  // C2: the whole 320 x 440 face, the case drawn outside it (R-DEV-001.C4): the 320 x 320 screen above the
  // 120-point silkscreen; C3: the grey-green LCD
  expect([d.frame.clientWidth, d.frame.clientHeight]).toEqual([320, 440]);
  expect(d.frame.outlineWidth).toBeGreaterThan(0);
  expect(d.root.bg).toBe(PM_PAPER);
  expect(d.root.fg).toBe(PM_INK);
  expect(d.app.top - d.root.top).toBeLessThan(1);
  expect(Math.round(d.app.height)).toBe(320);
  expect(Math.round(d.silk.top - d.root.top)).toBe(320);
  expect(Math.round(d.silk.height)).toBe(120);

  // C4: the title in a black tab at the top left, white and bold, a black rule across the rest of the top
  for (const t of [d.title, samples.formTitle]) {
    expect(t.tab.bg).toBe(PM_INK);
    expect(t.tab.fg).toBe(PM_PAPER);
    expect(Number(t.tab.weight)).toBeGreaterThanOrEqual(700);
    expect(t.tab.left - t.left).toBeLessThan(1);
    expect(t.tab.radiusRight).toBeGreaterThan(0);
    expect(t.width).toBeGreaterThan(t.tab.width + 100);
    expect(t.image).toContain("gradient");
  }
  // C7: the category trigger at the top right, its triangle before the word; the battery gauge in the title
  expect(d.title.right - d.title.trigger.right).toBeLessThan(6);
  expect(d.title.triangle.display).not.toBe("none");
  expect(d.title.triangle.mask).not.toBe("none");
  expect(d.title.battery.left).toBeGreaterThanOrEqual(d.title.tab.right - 1);
  expect(d.title.battery.right).toBeLessThan(d.title.trigger.left);
  // C7: the Launcher's icons in rows of four, each above its name
  expect(d.icons.length).toBeGreaterThanOrEqual(10);
  expect(d.icons[3].top).toBe(d.icons[0].top);
  expect(d.icons[4].top).toBeGreaterThan(d.icons[0].top);
  expect(d.icons[4].left).toBe(d.icons[0].left);
  for (const i of d.icons) expect(i.icon.bottom).toBeLessThanOrEqual(i.name.top + 1);

  // C5: the silkscreen printed in dark grey: the Applications, Menu, Calc and Find icons and the Graffiti area
  expect(d.silk.bg).toBe(PM_PAPER);
  expect(d.silkPrint.bg).toBe("rgb(72, 76, 67)");
  expect(d.silkPrint.mask).not.toBe("none");

  // C6: buttons rounded with a one-pixel frame; push buttons adjacent, the selected one inverted;
  // pop-up triggers a triangle and a word; selector triggers dotted boxes; fields on a dotted line
  expect(samples.button.radius).toBeGreaterThan(2);
  expect(samples.button.borderWidth).toBe(2);
  expect(samples.push.length).toBe(3);
  expect(samples.push[1].left - samples.push[0].right).toBeLessThan(1);
  expect(samples.push.filter((p) => p.selected).map((p) => p.bg)).toEqual([PM_INK]);
  expect(samples.push.filter((p) => !p.selected)[0].bg).toBe(PM_PAPER);
  expect(samples.popup.borderWidth).toBe(0);
  expect(samples.popupTriangle.mask).not.toBe("none");
  expect(samples.selector.borderStyle).toBe("dotted");
  expect(samples.field.bottomStyle).toBe("dotted");
  expect(samples.check.pw).toBe(samples.check.ph);
  // the alert: a modal form, its title across its whole top, an icon at the left
  expect(samples.alert.borderWidth).toBeGreaterThanOrEqual(2);
  expect(samples.alertTitle.bg).toBe(PM_INK);
  expect(samples.alertTitle.width).toBeGreaterThan(samples.alert.width - 10);
  expect(samples.alertIcon.left - samples.alert.left).toBeLessThan(30);
  // a scroll bar standing upright
  expect(samples.scroll.height).toBeGreaterThan(samples.scroll.width * 3);

  // C3 dark: the backlight inverts the screen, light ink on dark; the silkscreen stays printed
  await page.selectOption("#appearance", "dark");
  await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
  const dark = await page.evaluate(readPalm);
  expect(dark.desktop.root.bg).toBe(PM_INK);
  expect(dark.desktop.root.fg).toBe(PM_PAPER);
  expect(dark.desktop.silk.bg).toBe(PM_PAPER);
  expect(errors).toEqual([]);
});

test("TC-1: palm shows applications running: Memo Pad with its menu and Date Book's day (R-PACK-027 C6, C9, R-PACK-008 C10)", async ({ page }) => {
  test.setTimeout(120_000);
  const errors = await open(page, "#pack=palm&tab=examples");
  const summary = await renderPack(page, "palm");
  expect(summary.errors).toEqual([]);
  await page.evaluate(() => window.packGallery.tab("examples"));
  const s = await page.evaluate(readPalm);
  const r = s.running;
  // Memo Pad fills the screen above the silkscreen
  expect([r.frame.clientWidth, r.frame.clientHeight]).toEqual([320, 440]);
  expect(Math.round(r.app.height)).toBe(320);
  // C6: the menu bar drops over the title at the top, one menu open, its title inverted, shortcuts at the right
  expect(r.menubar.top - r.root.top).toBeLessThan(1);
  expect(r.menubar.left - r.root.left).toBeLessThan(1);
  expect(r.openTitle.bg).toBe(PM_INK);
  expect(r.menu.top).toBeGreaterThanOrEqual(r.menubar.bottom - 2);
  expect(r.shortcut.right).toBeGreaterThan(r.menu.right - 20);
  // the memo's lines dotted, the scroll bar beside them, Done and Details... along the bottom
  expect(r.field.image).toContain("gradient");
  expect(r.scroll.height).toBeGreaterThan(r.scroll.width * 3);
  expect(r.buttons.length).toBeGreaterThanOrEqual(2);
  expect(r.app.bottom - r.buttons[0].bottom).toBeLessThan(10);
  // Date Book: the day's times in a table, the view push buttons with the day selected
  const b = s.datebook;
  expect(b.cells.length).toBeGreaterThanOrEqual(16);
  expect(b.push.some((p) => p.selected && p.bg === PM_INK)).toBe(true);
  expect(b.app.bottom - b.buttons[0].bottom).toBeLessThan(10);
  expect(errors).toEqual([]);
});

// wince: Pocket PC 2002 on Windows CE 3.0 (R-PACK-028.C3): the default theme's blues, the command bar's grey
const WC_NAV = "rgb(10, 36, 106)";
const WC_NAV_2 = "rgb(58, 110, 165)";
const WC_GREY = "rgb(214, 211, 206)";
const WC_WHITE = "rgb(255, 255, 255)";
const WC_BLACK = "rgb(0, 0, 0)";

/** Geometry and computed styles of the wince samples (Elements tab) or examples (Examples tab), read in the page. */
function readWince() {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const css = (e, pseudo) => {
    if (!e) return null;
    const s = getComputedStyle(e, pseudo);
    return { bg: s.backgroundColor, image: s.backgroundImage, fg: s.color, border: s.borderTopColor,
      borderStyle: s.borderTopStyle, borderWidth: parseFloat(s.borderTopWidth), radius: parseFloat(s.borderTopLeftRadius),
      outlineWidth: parseFloat(s.outlineWidth), display: s.display, weight: s.fontWeight, position: s.position,
      mask: s.maskImage || s.webkitMaskImage, pw: parseFloat(s.width), ph: parseFloat(s.height),
      ...(pseudo ? {} : box(e)) };
  };
  const host = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`)?.shadowRoot;
  const sample = (name) => document.querySelector(`.element[data-name="${name}"] mockitdown-mockup`)?.shadowRoot;
  const nav = (n) => n && { ...css(n), flag: css(n.querySelector(".mkd-appbar__logo")),
    title: css(n.querySelector(".mkd-appbar__title")), actions: css(n.querySelector(".mkd-appbar__actions")),
    ok: css(n.querySelector('[data-el="OkButton"]')) };
  const bar = (c) => c && { ...css(c), items: [...c.querySelectorAll(":scope > *")].map((e) => css(e)),
    newMenu: css(c.querySelector('[data-kind="new"]')), newArrow: css(c.querySelector('[data-kind="new"] > .mkd-menu__trigger'), "::after"),
    sip: css(c.querySelector('[data-kind="sip"]')),
    popup: css(c.querySelector('.mkd-menu[data-open="true"] > .mkd-menu__popup')) };
  const screen = (r) => {
    const frame = r?.querySelector(".mkd-frame");
    const root = r?.querySelector('.mkd-canvas[data-el="PocketPC"]');
    if (!root) return null;
    const start = root.querySelector('[data-el="StartMenu"] .mkd-menu__popup');
    return {
      frame: frame && { ...css(frame), clientWidth: frame.clientWidth, clientHeight: frame.clientHeight },
      root: css(root),
      nav: nav(root.querySelector(':scope > [data-el="NavigationBar"]')),
      cmd: bar(root.querySelector(':scope > [data-el="CommandBar"]')),
      today: css(root.querySelector(':scope > [data-el="TodayScreen"]')),
      items: [...root.querySelectorAll('[data-el="TodayItem"]')].map((i) => ({ ...css(i),
        icon: css(i.querySelector(".mkd-listitem__leading")), text: css(i.querySelector(".mkd-listitem__text")) })),
      start: css(start),
      recent: css(start?.querySelector('[data-el="RecentPrograms"]')),
      startItems: [...(start?.querySelectorAll(':scope > .mkd-menuitem') ?? [])].map((i) => ({ ...css(i),
        label: i.querySelector(".mkd-menuitem__label")?.textContent ?? "" })),
      sep: css(start?.querySelector(":scope > .mkd-divider")),
      doc: css(root.querySelector('[data-variant="document"] .mkd-field__control')),
      panel: css(root.querySelector(':scope > [data-el="InputPanel"]')),
      keys: [...root.querySelectorAll('[data-el="InputPanel"] .mkd-kbd__key')].map((k) => css(k)),
      strip: css(root.querySelector('[data-el="DayStrip"]')),
      stripSel: css(root.querySelector('[data-el="DayStrip"] [data-selected="true"]')),
      cells: [...root.querySelectorAll('.mkd-table td')].map((c) => css(c)),
      pressed: css(root.querySelector('[data-el="CommandBarButton"][data-selected="true"]')),
      notice: css(r.querySelector('.mkd-dialog[data-variant="notification"]')),
      noticeHead: css(r.querySelector('.mkd-dialog[data-variant="notification"] .mkd-dialog__header')),
    };
  };
  const tabs = sample("TabControl")?.querySelector(".mkd-tabs");
  const msg = sample("MessageBox")?.querySelector('.mkd-dialog[data-el="MessageBox"]');
  return {
    sampleScreen: screen(sample("PocketPC")),
    nav: nav(sample("NavigationBar")?.querySelector('[data-el="NavigationBar"]')),
    ok: css(sample("OkButton")?.querySelector(".mkd-button")),
    cmd: bar(sample("CommandBar")?.querySelector('[data-el="CommandBar"]')),
    menuTrigger: css(sample("CommandBarMenu")?.querySelector('[data-el="CommandBarMenu"] > .mkd-menu__trigger')),
    menuPopup: css(sample("CommandBarMenu")?.querySelector('[data-el="CommandBarMenu"] > .mkd-menu__popup')),
    tabBar: css(tabs?.querySelector(".mkd-tabs__bar")),
    tabPanel: css(tabs?.querySelector(".mkd-tabs__panel")),
    tabSel: css(tabs?.querySelector('.mkd-tabs__tab[aria-selected="true"]')),
    tabOther: css(tabs?.querySelector('.mkd-tabs__tab[aria-selected="false"]')),
    msg: css(msg),
    msgHead: css(msg?.querySelector(".mkd-dialog__header")),
    msgIcon: css(msg?.querySelector(".mkd-dialog__icon")),
    button: css(sample("Button")?.querySelector(".mkd-button")),
    check: css(sample("CheckBox")?.querySelector(".mkd-checkbox__box")),
    radio: css(sample("RadioButton")?.querySelector(".mkd-radio__dot")),
    edit: css(sample("Edit")?.querySelector(".mkd-field__control")),
    combo: css(sample("ComboBox")?.querySelector(".mkd-field__control")),
    comboArrow: css(sample("ComboBox")?.querySelector(".mkd-field__icon")),
    listSel: css(sample("ListView")?.querySelector('.mkd-listitem[data-selected="true"]')),
    scroll: css(sample("ScrollBar")?.querySelector(".mkd-slider")),
    desktop: screen(host("wince-desktop")),
    running: screen(host("wince-running")),
    calendar: screen(host("wince-calendar")),
  };
}

test("TC-1: wince shows the Today screen, the Start menu, the navigation and command bars (R-PACK-028 C2–C7)", async ({ page }) => {
  test.setTimeout(120_000);
  const errors = await open(page, "#pack=wince");
  const summary = await renderPack(page, "wince");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  // C9, R-PACK-008.C10: the pack's own examples first: the Today screen, Pocket Word running, then Calendar
  expect(summary.patterns.slice(0, 3)).toEqual(["wince-desktop", "wince-running", "wince-calendar"]);
  const samples = await page.evaluate(readWince);
  await page.evaluate(() => window.packGallery.tab("examples"));
  const ex = await page.evaluate(readWince);
  const d = ex.desktop;

  // C2: the whole 480 x 640 screen, the case drawn outside it (R-DEV-001.C4); C3: white content
  expect([d.frame.clientWidth, d.frame.clientHeight]).toEqual([480, 640]);
  expect(d.frame.outlineWidth).toBeGreaterThan(0);
  expect(d.root.bg).toBe(WC_WHITE);
  // C4: the navigation bar across the top, 52 points tall, a gradient from the dark blue, white text; the flag
  // and the title at its left, the icons and the time at its right
  for (const n of [d.nav, samples.nav]) {
    expect(n.image).toContain("gradient");
    expect(n.image).toContain(WC_NAV);
    expect(n.image).toContain(WC_NAV_2);
    expect(n.title.fg).toBe(WC_WHITE);
    expect(Number(n.title.weight)).toBeGreaterThanOrEqual(700);
    expect(n.flag.left - n.left).toBeLessThan(12);
    expect(n.flag.right).toBeLessThanOrEqual(n.title.left + 1);
    expect(n.right - n.actions.right).toBeLessThan(8);
  }
  expect(d.nav.top - d.root.top).toBeLessThan(1);
  expect(Math.round(d.nav.height)).toBe(52);
  // the ok button: a circle at the right of the bar
  expect(samples.nav.ok.right).toBeGreaterThan(samples.nav.right - 12);
  expect(samples.ok.radius).toBeGreaterThanOrEqual(samples.ok.height / 2 - 1);
  // C7: the command bar along the bottom, grey, New at its left and the input-panel button at its right
  expect(Math.round(d.root.bottom - d.cmd.bottom)).toBe(0);
  expect(Math.round(d.cmd.height)).toBe(52);
  expect(d.cmd.bg).toBe(WC_GREY);
  expect(d.cmd.newMenu.left - d.cmd.left).toBeLessThan(8);
  expect(d.cmd.newArrow.mask).not.toBe("none");
  expect(d.cmd.right - d.cmd.sip.right).toBeLessThan(6);
  // C5: the Start menu drops from the flag: white, framed, below the bar at the left, the recent icons first,
  // Programs, Settings, Find and Help after a separator
  expect(d.start.bg).toBe(WC_WHITE);
  expect(d.start.borderWidth).toBeGreaterThan(0);
  expect(Math.abs(d.start.top - d.nav.bottom)).toBeLessThan(2);
  expect(d.start.left - d.root.left).toBeLessThan(2);
  expect(d.start.bottom).toBeLessThanOrEqual(d.cmd.top + 1);
  expect(d.recent.top - d.start.top).toBeLessThan(8);
  expect(d.startItems.map((i) => i.label).slice(-4)).toEqual(["Programs", "Settings", "Find", "Help"]);
  const programs = d.startItems.find((i) => i.label === "Programs");
  expect(d.sep.top).toBeLessThan(programs.top);
  // C6: the Today screen: the date first, then the rows, each icon at the left of its text
  expect(d.items.length).toBeGreaterThanOrEqual(5);
  for (const i of d.items) expect(i.icon.right).toBeLessThanOrEqual(i.text.left + 1);
  expect(d.items[0].top - d.today.top).toBeLessThan(60);

  // controls: a framed grey button, a square check box, a round radio button, a framed white edit, a combo box
  // with its arrow at the right, the selection in the dark blue, an upright scroll bar
  expect(samples.button.bg).toBe(WC_GREY);
  expect(samples.button.borderWidth).toBe(2);
  expect(samples.check.pw).toBe(samples.check.ph);
  expect(samples.check.borderWidth).toBe(2);
  expect(samples.radio.radius).toBeGreaterThanOrEqual(samples.radio.pw / 2 - 1);
  expect(samples.edit.bg).toBe(WC_WHITE);
  expect(samples.edit.border).toBe(WC_BLACK);
  expect(samples.combo.right - samples.comboArrow.right).toBeLessThan(6);
  expect(samples.listSel.bg).toBe(WC_NAV);
  expect(samples.listSel.fg).toBe(WC_WHITE);
  expect(samples.scroll.height).toBeGreaterThan(samples.scroll.width * 3);
  // C7: a tab control's tabs below its page, the selected tab white and joined to it
  expect(samples.tabBar.top).toBeGreaterThanOrEqual(samples.tabPanel.bottom - 2);
  expect(samples.tabSel.bg).toBe(WC_WHITE);
  expect(samples.tabOther.bg).toBe(WC_GREY);
  // a message box: framed, its title in a blue bar across its top, its icon at the left
  expect(samples.msg.borderWidth).toBeGreaterThan(0);
  expect(samples.msgHead.image).toContain(WC_NAV);
  expect(samples.msgHead.width).toBeGreaterThan(samples.msg.width - 10);
  expect(samples.msgIcon.left - samples.msg.left).toBeLessThan(30);
  // a menu of the command bar opens upwards
  expect(samples.menuPopup.bottom).toBeLessThanOrEqual(samples.menuTrigger.top + 2);
  expect(d.cmd.popup).toBeNull();

  // C3 dark: the same theme
  await page.selectOption("#appearance", "dark");
  await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
  const dark = await page.evaluate(readWince);
  expect(dark.desktop.root.bg).toBe(WC_WHITE);
  expect(dark.desktop.nav.image).toContain(WC_NAV);
  expect(errors).toEqual([]);
});

test("TC-1: wince shows applications running: Pocket Word with the input panel and Calendar's day (R-PACK-028 C7, C11, R-PACK-008 C10)", async ({ page }) => {
  test.setTimeout(120_000);
  const errors = await open(page, "#pack=wince&tab=examples");
  const summary = await renderPack(page, "wince");
  expect(summary.errors).toEqual([]);
  await page.evaluate(() => window.packGallery.tab("examples"));
  const s = await page.evaluate(readWince);
  const r = s.running;
  // Pocket Word fills the screen between the navigation bar and the input panel, above the command bar
  expect([r.frame.clientWidth, r.frame.clientHeight]).toEqual([480, 640]);
  expect(r.doc.bg).toBe(WC_WHITE);
  expect(r.doc.top).toBeGreaterThanOrEqual(r.nav.bottom - 1);
  expect(r.doc.bottom).toBeLessThanOrEqual(r.panel.top + 1);
  expect(Math.round(r.panel.height)).toBe(160);
  expect(Math.round(r.cmd.top - r.panel.bottom)).toBe(0);
  expect(r.keys.length).toBe(60);
  // the keys in five rows on the panel's grey
  expect(new Set(r.keys.map((k) => Math.round(k.top))).size).toBe(5);
  expect(r.panel.bg).toBe(WC_GREY);
  // Calendar: the day strip under the bar with today selected, the hours in a table, a view button pressed,
  // and the reminder below the navigation bar
  const c = s.calendar;
  expect(Math.abs(c.strip.top - c.nav.bottom)).toBeLessThan(2);
  expect(c.stripSel.bg).toBe(WC_NAV);
  expect(c.cells.length).toBeGreaterThanOrEqual(16);
  expect(c.pressed).not.toBeNull();
  expect(c.notice.top).toBeGreaterThanOrEqual(c.nav.bottom - 1);
  expect(c.notice.bottom).toBeLessThan(c.cmd.top);
  expect(errors).toEqual([]);
});

// blackberry: BlackBerry OS 5.0 on the Bold 9700 (R-PACK-029.C3): the Precision theme's dark banner, the blue
// focus highlight, white lists
const BB_DARK_1 = "rgb(27, 27, 27)";
const BB_DARK_2 = "rgb(58, 58, 58)";
const BB_HL_1 = "rgb(47, 123, 201)";
const BB_HL_2 = "rgb(26, 79, 139)";
const BB_WHITE = "rgb(255, 255, 255)";
const BB_TITLE_1 = "rgb(244, 244, 244)";

/** Geometry and computed styles of the blackberry samples (Elements tab) or examples (Examples tab), read in the page. */
function readBlackberry() {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const css = (e) => {
    if (!e) return null;
    const s = getComputedStyle(e);
    return { bg: s.backgroundColor, image: s.backgroundImage, fg: s.color, borderWidth: parseFloat(s.borderTopWidth),
      borderBottom: parseFloat(s.borderBottomWidth), radius: parseFloat(s.borderTopLeftRadius),
      outlineWidth: parseFloat(s.outlineWidth), display: s.display, weight: s.fontWeight,
      pw: parseFloat(s.width), ph: parseFloat(s.height), ...box(e) };
  };
  const host = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`)?.shadowRoot;
  const sample = (name) => document.querySelector(`.element[data-name="${name}"] mockitdown-mockup`)?.shadowRoot;
  const icons = (c) => [...(c?.querySelectorAll('[data-el="AppIcon"]') ?? [])].map((a) => ({ ...css(a),
    selected: a.dataset.selected === "true", icon: css(a.querySelector(".mkd-label__icon")),
    title: css(a.querySelector(".mkd-label__title")) }));
  const screen = (r) => {
    const frame = r?.querySelector(".mkd-frame");
    const root = r?.querySelector('.mkd-canvas:is([data-el="HomeScreen"], [data-el="MainScreen"])');
    if (!root) return null;
    const banner = root.querySelector(':scope > [data-el="Banner"]');
    const menu = root.querySelector(':scope > [data-el="MenuPopup"] > .mkd-menu__popup');
    return {
      frame: frame && { ...css(frame), clientWidth: frame.clientWidth, clientHeight: frame.clientHeight },
      root: css(root),
      banner: css(banner),
      bannerItems: [...(banner?.children ?? [])].map((e) => ({ ...css(e), el: e.dataset.el ?? "", text: e.textContent })),
      battery: css(banner?.querySelector('[data-icon="blackberry:battery"]')),
      title: css(root.querySelector(':scope > [data-el="TitleBar"]')),
      grid: css(root.querySelector(':scope > [data-el="IconGrid"]')),
      icons: icons(root.querySelector(':scope > [data-el="IconGrid"]')),
      rows: [...root.querySelectorAll('[data-el="ListRow"]')].map((e) => ({ ...css(e), kind: e.dataset.kind ?? "",
        selected: e.dataset.selected === "true" })),
      menu: css(menu),
      menuItems: [...(menu?.querySelectorAll(":scope > .mkd-menuitem") ?? [])].map((e) => ({ ...css(e),
        selected: e.dataset.selected === "true" })),
      lines: [...root.querySelectorAll('[data-el="LabelField"]')].map((e) => ({ ...css(e),
        name: css(e.querySelector("strong")) })),
      edit: css(root.querySelector(':scope > [data-el="EditField"]')),
      dialog: css(r.querySelector(".mkd-dialog")),
      dialogButtons: [...(r.querySelectorAll(".mkd-dialog__actions .mkd-button") ?? [])].map((e) => css(e)),
      cells: [...root.querySelectorAll(".mkd-table td")].map((c) => css(c)),
    };
  };
  const dlg = sample("Dialog")?.querySelector(".mkd-dialog");
  const choice = sample("ObjectChoiceField");
  return {
    sampleHome: screen(sample("HomeScreen")),
    dock: css(sample("Dock")?.querySelector('[data-el="Dock"]')),
    dockIcons: icons(sample("Dock")?.querySelector('[data-el="Dock"]')),
    titleBar: css(sample("TitleBar")?.querySelector('[data-el="TitleBar"]')),
    titleText: css(sample("TitleBar")?.querySelector(".mkd-appbar__title")),
    listRows: [...(sample("ListField")?.querySelectorAll('[data-el="ListRow"]') ?? [])].map((e) => ({ ...css(e),
      kind: e.dataset.kind ?? "", selected: e.dataset.selected === "true" })),
    dialog: css(dlg),
    dialogIcon: css(dlg?.querySelector(".mkd-dialog__icon")),
    dialogMessage: css(dlg?.querySelector(".mkd-dialog__message")),
    dialogButtons: [...(dlg?.querySelectorAll(".mkd-dialog__actions .mkd-button") ?? [])].map((e) => css(e)),
    choiceValue: css(choice?.querySelector(".mkd-field__input")),
    choiceArrow: css(choice?.querySelector(".mkd-field__icon")),
    choiceControl: css(choice?.querySelector(".mkd-field__control")),
    check: css(sample("CheckboxField")?.querySelector(".mkd-checkbox__box")),
    edit: css(sample("EditField")?.querySelector(".mkd-field__control")),
    button: css(sample("ButtonField")?.querySelector(".mkd-button")),
    desktop: screen(host("blackberry-desktop")),
    running: screen(host("blackberry-running")),
    messenger: screen(host("blackberry-messenger")),
    calendar: screen(host("blackberry-calendar")),
  };
}

test("TC-1: blackberry shows the Home screen, the banner, lists, the menu and dialogs (R-PACK-029 C2–C7)", async ({ page }) => {
  test.setTimeout(120_000);
  const errors = await open(page, "#pack=blackberry");
  const summary = await renderPack(page, "blackberry");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  // C9, R-PACK-008.C10: the pack's own examples first: the Home screen, Messages running, Messenger, Calendar
  expect(summary.patterns.slice(0, 4)).toEqual(["blackberry-desktop", "blackberry-running", "blackberry-messenger",
    "blackberry-calendar"]);
  const samples = await page.evaluate(readBlackberry);
  await page.evaluate(() => window.packGallery.tab("examples"));
  const ex = await page.evaluate(readBlackberry);
  const d = ex.desktop;

  // C2: the whole 480 x 360 screen, the case drawn outside it (R-DEV-001.C4)
  expect([d.frame.clientWidth, d.frame.clientHeight]).toEqual([480, 360]);
  expect(d.frame.outlineWidth).toBeGreaterThan(0);
  // C3, C4: the banner across the top on the dark gradient, the time first and the battery at the right
  expect(d.banner.top - d.root.top).toBeLessThan(1);
  expect(d.banner.width).toBeGreaterThan(d.root.width - 1);
  expect(d.banner.image).toContain("gradient");
  expect(d.banner.image).toContain(BB_DARK_2);
  expect(d.banner.fg).toBe(BB_WHITE);
  expect(d.bannerItems[0].text).toBe("10:42");
  expect(d.bannerItems[0].left - d.banner.left).toBeLessThan(14);
  expect(d.banner.right - d.battery.right).toBeLessThan(14);
  for (const s of [ex.running, ex.messenger, ex.calendar]) {
    expect(s.banner.top - s.root.top).toBeLessThan(1);
    expect(s.banner.image).toContain(BB_DARK_1);
    expect(s.banner.right - s.battery.right).toBeLessThan(12);
  }
  // C4: the grid of the applications over the wallpaper, the focused icon framed by the blue highlight and only
  // its name shown, above the icons
  expect(d.root.image).toContain(BB_DARK_1);
  expect(d.icons.length).toBe(18);
  expect(new Set(d.icons.map((i) => Math.round(i.top))).size).toBe(3);
  const focused = d.icons.filter((i) => i.selected);
  expect(focused.length).toBe(1);
  expect(focused[0].icon.image).toContain(BB_HL_1);
  expect(focused[0].icon.image).toContain(BB_HL_2);
  expect(d.icons.filter((i) => i.title.display !== "none").length).toBe(1);
  expect(focused[0].title.bottom).toBeLessThanOrEqual(Math.min(...d.icons.map((i) => i.icon.top)) + 1);
  expect(focused[0].title.fg).toBe(BB_WHITE);
  expect(d.grid.bottom).toBeLessThanOrEqual(d.root.bottom + 1);
  // the dock: its icons in one row along the bottom of the Home screen, the focused name above the dock
  const home = samples.sampleHome;
  const dock = home.root && samples.dock;
  expect(dock).not.toBeNull();
  expect(new Set(samples.dockIcons.map((i) => Math.round(i.top))).size).toBe(1);
  const dockFocused = samples.dockIcons.find((i) => i.selected);
  expect(dockFocused.title.bottom).toBeLessThanOrEqual(samples.dock.top + 1);
  // the title bar: a light grey gradient, the title in bold
  expect(samples.titleBar.image).toContain(BB_TITLE_1);
  expect(Number(samples.titleText.weight)).toBeGreaterThanOrEqual(700);

  // C5: one row per item with a thin rule, the focused row in the blue highlight with white text, a grey date row
  const r = ex.running;
  expect([r.frame.clientWidth, r.frame.clientHeight]).toEqual([480, 360]);
  expect(Math.abs(r.title.top - r.banner.bottom)).toBeLessThan(1);
  const rowSel = r.rows.filter((x) => x.selected);
  expect(rowSel.length).toBe(1);
  expect(rowSel[0].image).toContain(BB_HL_1);
  expect(rowSel[0].fg).toBe(BB_WHITE);
  for (const row of r.rows.filter((x) => !x.selected && x.kind !== "date")) {
    expect(row.borderBottom).toBe(1);
    expect(row.image).toBe("none");
  }
  expect(r.rows.find((x) => x.kind === "date").bg).toBe("rgb(230, 230, 230)");
  for (let i = 1; i < samples.listRows.length; i++) expect(samples.listRows[i].top).toBeGreaterThanOrEqual(samples.listRows[i - 1].bottom - 1);
  // C6: the menu at the right of the screen, the full height of it, the focused item highlighted
  expect(Math.abs(r.menu.right - r.root.right)).toBeLessThan(1);
  expect(Math.abs(r.menu.top - r.root.top)).toBeLessThan(1);
  expect(Math.abs(r.menu.bottom - r.root.bottom)).toBeLessThan(1);
  expect(r.menu.width).toBeLessThan(r.root.width / 2);
  expect(r.menu.bg).toBe(BB_WHITE);
  expect(r.menuItems.filter((i) => i.selected).length).toBe(1);
  expect(r.menuItems.find((i) => i.selected).image).toContain(BB_HL_2);
  // C6: a dialog: its icon at the left of the message, the buttons stacked below, the first focused
  expect(samples.dialogIcon.right).toBeLessThanOrEqual(samples.dialogMessage.left + 1);
  expect(samples.dialogButtons.length).toBe(3);
  for (let i = 1; i < 3; i++) expect(samples.dialogButtons[i].top).toBeGreaterThanOrEqual(samples.dialogButtons[i - 1].bottom);
  expect(samples.dialogButtons[0].image).toContain(BB_HL_1);
  expect(samples.dialogButtons[1].image).not.toContain(BB_HL_1);
  expect(samples.dialog.radius).toBeGreaterThan(0);
  // C7: a choice field's value with its down arrow at the right, a square check box, an edit field's underline
  expect(samples.choiceArrow.left).toBeGreaterThanOrEqual(samples.choiceValue.right - 1);
  expect(samples.choiceControl.borderWidth).toBe(0);
  expect(samples.check.pw).toBe(samples.check.ph);
  expect(samples.check.borderWidth).toBe(1);
  expect(samples.edit.borderWidth).toBe(0);
  expect(samples.edit.borderBottom).toBe(1);
  expect(samples.button.radius).toBeGreaterThan(0);
  expect(samples.button.image).toContain(BB_HL_1);

  // C3 dark: the same theme
  await page.selectOption("#appearance", "dark");
  await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
  const dark = await page.evaluate(readBlackberry);
  expect(dark.running.root.bg).toBe(BB_WHITE);
  expect(dark.running.banner.image).toContain(BB_DARK_2);
  expect(errors).toEqual([]);
});

test("TC-1: blackberry shows applications running: BlackBerry Messenger and Calendar's reminder (R-PACK-029 C11, R-PACK-008 C10)", async ({ page }) => {
  test.setTimeout(120_000);
  const errors = await open(page, "#pack=blackberry&tab=examples");
  const summary = await renderPack(page, "blackberry");
  expect(summary.errors).toEqual([]);
  await page.evaluate(() => window.packGallery.tab("examples"));
  const s = await page.evaluate(readBlackberry);
  // Messenger: the contact in the title bar under the banner, the conversation with each sender's name in bold,
  // the message being typed at the bottom of the screen
  const m = s.messenger;
  expect([m.frame.clientWidth, m.frame.clientHeight]).toEqual([480, 360]);
  expect(Math.abs(m.title.top - m.banner.bottom)).toBeLessThan(1);
  expect(m.lines.length).toBe(5);
  for (const line of m.lines) {
    expect(Number(line.name.weight)).toBeGreaterThanOrEqual(700);
    expect(line.top).toBeGreaterThanOrEqual(m.title.bottom - 1);
  }
  expect(m.lines[0].name.fg).toBe(BB_HL_2);
  expect(Math.abs(m.edit.bottom - m.root.bottom)).toBeLessThan(1);
  // Calendar: the hours in a table under the title bar, the reminder in the middle of the screen with its
  // buttons stacked
  const c = s.calendar;
  expect(c.cells.length).toBeGreaterThanOrEqual(16);
  const mid = (b) => ({ x: (b.left + b.right) / 2, y: (b.top + b.bottom) / 2 });
  expect(Math.abs(mid(c.dialog).x - mid(c.root).x)).toBeLessThan(2);
  expect(Math.abs(mid(c.dialog).y - mid(c.root).y)).toBeLessThan(2);
  expect(c.dialogButtons.length).toBe(3);
  expect(c.dialogButtons[1].top).toBeGreaterThanOrEqual(c.dialogButtons[0].bottom);
  expect(errors).toEqual([]);
});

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

/** Two boxes overlap (by more than a border's width). */
const overlap = (a, b) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 2 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 2;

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

// gsos: GS/OS System 6.0.1 as the toastytech GS/OS screenshots show it (R-PACK-021 C15, C16; R-PACK-008.C10, C11)
const GS_RAINBOW = ["rgb(17, 221, 0)", "rgb(255, 255, 0)", "rgb(255, 102, 0)", "rgb(221, 0, 51)", "rgb(221, 34, 221)", "rgb(34, 34, 255)"];

/** Geometry and computed styles of the gsos system examples and the logo's places, read in the page. */
function readGsosSystem() {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const host = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`)?.shadowRoot;
  /** A pseudo-element painting the logo: its stripes and its mask. */
  const logo = (el, pseudo = "::before") => {
    if (!el) return null;
    const p = getComputedStyle(el, pseudo);
    return { image: p.backgroundImage, mask: p.maskImage || p.webkitMaskImage, w: parseFloat(p.width), h: parseFloat(p.height) };
  };
  const screen = (r) => {
    const frame = r?.querySelector(".mkd-frame");
    if (!frame) return null;
    frame.scrollIntoView({ block: "center" });
    const desktop = frame.querySelector('.mkd-canvas[data-el="Desktop"]');
    const menubar = desktop?.querySelector(':scope > .mkd-toolbar[data-el="MenuBar"]');
    const cards = desktop ? [...desktop.querySelectorAll(':scope > .mkd-card')].map((w) => {
      const b = box(w);
      const probe = (x, y) => w.contains(r.elementFromPoint(x, y));
      return { el: w.dataset.el, title: w.querySelector(".mkd-card__title")?.textContent, active: w.dataset.state !== "inactive", ...b,
        onTop: probe(b.left + 20, b.top + 30) && probe(b.right - 20, b.bottom - 20) };
    }) : [];
    return {
      frame: { clientWidth: frame.clientWidth, clientHeight: frame.clientHeight },
      screen: box(frame.querySelector(".mkd-screen")),
      desktopImage: desktop && getComputedStyle(desktop).backgroundImage,
      menubar: box(menubar),
      menus: menubar ? [...menubar.querySelectorAll(':scope > .mkd-menu:not([data-el="AppleMenu"])')].map((m) => m.textContent.trim()) : [],
      apple: logo(menubar?.querySelector('.mkd-menu[data-el="AppleMenu"] .mkd-button__icon')),
      appleFirst: menubar?.querySelector(":scope > .mkd-menu")?.dataset.el,
      cards,
      volumes: desktop ? desktop.querySelectorAll(':scope > .mkd-label:is([data-el="HardDisk"], [data-el="Disk35"], [data-el="Disk525"], [data-el="RamDisk"], [data-el="TrashIcon"])').length : 0,
    };
  };
  const sample = (name) => document.querySelector(`.element[data-name="${name}"] mockitdown-mockup`)?.shadowRoot;
  return {
    desktop: screen(host("gsos-desktop")), running: screen(host("gsos-running")),
    boot: logo(sample("BootScreen")?.querySelector('.mkd-card[data-el="BootScreen"] > .mkd-card__header')),
    about: logo(sample("AboutBox")?.querySelector('.mkd-dialog[data-el="AboutBox"] .mkd-dialog__header')),
  };
}

test("TC-2: gsos shows the Finder desktop and Teach with desk accessories under the rainbow Apple logo (R-PACK-008 C10, C11; R-PACK-021 C15, C16)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1400, height: 1000 });
  const errors = await open(page, "#pack=gsos&tab=examples");
  const summary = await renderPack(page, "gsos");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    await page.evaluate(() => window.packGallery.tab("examples"));
    const ex = await page.evaluate(readGsosSystem);
    await page.evaluate(() => window.packGallery.tab("elements"));
    const el = await page.evaluate(readGsosSystem);
    for (const id of ["desktop", "running"]) {
      const x = ex[id];
      const at = `${appearance} ${id}`;
      // the whole 640 x 400 super hi-res screen, the dithered desktop pattern, the menu bar across the top
      expect(x.frame, at).toEqual({ clientWidth: 640, clientHeight: 400 });
      expect(x.desktopImage, at).toContain("repeating-conic-gradient");
      expect(Math.abs(x.menubar.top - x.screen.top), at).toBeLessThan(1);
      expect(Math.round(x.menubar.width), at).toBe(640);
      // the Apple menu first, titled with the rainbow Apple logo: six stripes masked by the logo's SVG
      expect(x.appleFirst, at).toBe("AppleMenu");
      expect([...new Set(colours(x.apple.image))], at).toEqual(GS_RAINBOW);
      expect(x.apple.mask, at).toContain("data:image/svg+xml");
      expect(x.apple.w, at).toBeGreaterThanOrEqual(12);
      expect(x.apple.h, at).toBeGreaterThanOrEqual(14);
      // every window inside the screen below the menu bar; exactly one active, drawn on top of the others
      for (const w of x.cards) {
        expect(w.left, `${at} ${w.title}`).toBeGreaterThanOrEqual(x.screen.left - 0.5);
        expect(w.right, `${at} ${w.title}`).toBeLessThanOrEqual(x.screen.right + 0.5);
        expect(w.top, `${at} ${w.title}`).toBeGreaterThanOrEqual(x.menubar.bottom - 0.5);
        expect(w.bottom, `${at} ${w.title}`).toBeLessThanOrEqual(x.screen.bottom + 0.5);
      }
      const active = x.cards.filter((w) => w.active);
      expect(active.length, at).toBe(1);
      expect(active[0].onTop, `${at} ${active[0].title}`).toBe(true);
    }
    // the Finder: the System 6.0.1 menus, the volumes and the Trash
    expect(ex.desktop.menus).toEqual(["File", "Edit", "Windows", "View", "Disk", "Special", "Colors", "Extras"]);
    expect(ex.desktop.volumes).toBeGreaterThanOrEqual(5);
    // Teach running: its menus, the document behind the Calculator and Find File, the Finder's icons gone
    expect(ex.running.menus).toEqual(["File", "Edit", "Font", "Style", "Size"]);
    expect(ex.running.cards.map((w) => [w.el, w.title, w.active])).toEqual([["TeachWindow", "Harbour.Notes", false],
      ["FindFile", "Find File", false], ["Calculator", "Calculator", true]]);
    expect(ex.running.volumes).toBe(0);
    // the boot screen and the About box draw the same logo
    for (const [name, l] of [["BootScreen", el.boot], ["AboutBox", el.about]]) {
      expect([...new Set(colours(l.image))], `${appearance} ${name}`).toEqual(GS_RAINBOW);
      expect(l.mask, `${appearance} ${name}`).toContain("data:image/svg+xml");
    }
    expect(el.boot.h).toBeGreaterThanOrEqual(40);
  }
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

// nextstep: NeXTSTEP 3.3 on the MegaPixel display as toastytech's NeXTSTEP 2.0 and 3.3 screenshots show it
// (R-PACK-008 C10, C11, C22, C23)
const NX_BLACK = "rgb(0, 0, 0)";
const NX_DARK = "rgb(85, 85, 85)";
const NX_LIGHT = "rgb(170, 170, 170)";
const NX_WHITE = "rgb(255, 255, 255)";

/** Geometry and computed styles of the nextstep system examples, read in the page. */
function readNextstepSystem() {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const host = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`)?.shadowRoot;
  const screen = (r) => {
    const frame = r?.querySelector(".mkd-frame");
    if (!frame) return null;
    frame.scrollIntoView({ block: "center" });
    const ws = frame.querySelector('.mkd-canvas[data-el="Workspace"]');
    const cards = ws ? [...ws.querySelectorAll(":scope > .mkd-card")] : [];
    const windows = cards.filter((c) => ["key", "main", "inactive"].includes(c.dataset.variant)).map((w) => {
      const b = box(w);
      const probe = (x, y) => w.contains(r.elementFromPoint(x, y));
      const header = w.querySelector(":scope > .mkd-card__header");
      return { title: w.querySelector(".mkd-card__title")?.textContent, key: w.dataset.variant === "key", ...b,
        headerBg: getComputedStyle(header).backgroundColor, headerFg: getComputedStyle(header).color,
        onTop: probe(b.left + 30, b.top + 12) && probe(b.right - 30, b.bottom - 20) };
    });
    const menus = cards.filter((c) => ["menu", "torn"].includes(c.dataset.variant)).map((m) => ({
      title: m.querySelector(".mkd-card__title")?.textContent, torn: m.dataset.variant === "torn", ...box(m),
      items: [...m.querySelectorAll(".mkd-menuitem")].map((i) => {
        const shortcut = i.querySelector(".mkd-menuitem__shortcut")?.textContent ?? "";
        return i.textContent.trim().slice(0, i.textContent.trim().length - shortcut.trim().length).trim();
      }) }));
    const dock = ws?.querySelector(':scope > .mkd-vstack[data-el="Dock"]');
    const tiles = dock ? [...dock.querySelectorAll(':scope > .mkd-button[data-el="DockTile"]')].map((t) => ({
      ...box(t), icon: t.querySelector("[data-icon]")?.getAttribute("data-icon"), idle: t.dataset.variant === "idle" })) : [];
    const logo = dock?.querySelector('svg[data-icon="nextstep:nextLogo"]');
    const ls = logo && getComputedStyle(logo);
    return {
      frame: { clientWidth: frame.clientWidth, clientHeight: frame.clientHeight },
      screen: box(frame.querySelector(".mkd-screen")),
      desktop: ws && getComputedStyle(ws).backgroundColor,
      windows, menus, dock: box(dock), tiles,
      logo: logo ? { ...box(logo), mask: ls.maskImage || ls.webkitMaskImage, bg: ls.backgroundColor } : null,
      miniwindows: ws ? [...ws.querySelectorAll(':scope > .mkd-button[data-el="MiniWindow"]')].map(box) : [],
      columns: frame.querySelectorAll('.mkd-list[data-el="BrowserColumn"]').length,
      pathIcons: frame.querySelectorAll('[data-el="PathView"] [data-el="FileIcon"]').length,
      shelfIcons: frame.querySelectorAll('[data-el="Shelf"] [data-el="FileIcon"]').length,
      categoryTiles: [...frame.querySelectorAll('.mkd-chip[data-variant="category"]')].map((t) => t.textContent.trim()),
      rows: frame.querySelectorAll(".mkd-table tbody tr").length,
      chart: !!frame.querySelector(".mkd-chart svg"),
      text: frame.textContent,
    };
  };
  return { desktop: screen(host("nextstep-desktop")), running: screen(host("nextstep-running")), improv: screen(host("nextstep-improv")) };
}

test("TC-2: nextstep shows the Workspace Manager, Mail in front of Edit and Lotus Improv under the NeXT logo (R-PACK-008 C10, C11, C22, C23)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1800, height: 1000 });
  const errors = await open(page, "#pack=nextstep&tab=examples");
  const summary = await renderPack(page, "nextstep");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  // the pack's own examples first, in index order
  expect(summary.patterns.slice(0, 3)).toEqual(["nextstep-desktop", "nextstep-running", "nextstep-improv"]);
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    await page.evaluate(() => window.packGallery.tab("examples"));
    const s = await page.evaluate(readNextstepSystem);
    const light = appearance === "light";
    for (const [id, x] of Object.entries(s)) {
      const at = `${appearance} ${id}`;
      // the whole 1120 x 832 MegaPixel screen, the workspace dark grey (black in dark)
      expect(x.frame, at).toEqual({ clientWidth: 1120, clientHeight: 832 });
      expect(x.desktop, at).toBe(light ? NX_DARK : NX_BLACK);
      // the active application's main menu at the top-left corner of the screen
      const main = x.menus.find((m) => !m.torn);
      expect(Math.abs(main.left - x.screen.left), at).toBeLessThan(1.5);
      expect(Math.abs(main.top - x.screen.top), at).toBeLessThan(1.5);
      expect(main.items.slice(-2), at).toEqual(["Hide", main.title === "Workspace" ? "Log Out" : "Quit"]);
      // the Dock down the right edge: the NeXT logo on its first tile, masked from SVG, the Recycler at its foot
      expect(Math.abs(x.dock.right - x.screen.right), at).toBeLessThan(1.5);
      expect(Math.abs(x.dock.top - x.screen.top), at).toBeLessThan(1.5);
      expect(x.tiles[0].icon, at).toBe("nextstep:nextLogo");
      expect(x.logo.mask, at).toContain("data:image/svg+xml");
      expect(x.logo.bg, at).toBe(NX_BLACK);
      expect(x.logo.width, at).toBeGreaterThanOrEqual(48);
      const recycler = x.tiles[x.tiles.length - 1];
      expect(recycler.icon, at).toBe("nextstep:recycler");
      expect(Math.abs(recycler.bottom - x.screen.bottom), at).toBeLessThan(1.5);
      for (const t of x.tiles) expect(t.icon, at).toMatch(/^nextstep:/);
      // every window inside the screen and left of the Dock; exactly one key window, black-titled, on top
      for (const w of x.windows) {
        expect(w.left, `${at} ${w.title}`).toBeGreaterThanOrEqual(x.screen.left - 0.5);
        expect(w.right, `${at} ${w.title}`).toBeLessThanOrEqual(x.dock.left + 0.5);
        expect(w.top, `${at} ${w.title}`).toBeGreaterThanOrEqual(x.screen.top - 0.5);
        expect(w.bottom, `${at} ${w.title}`).toBeLessThanOrEqual(x.screen.bottom + 0.5);
        expect(w.headerBg, `${at} ${w.title}`).toBe(w.key ? (light ? NX_BLACK : NX_WHITE) : (light ? NX_LIGHT : NX_DARK));
        expect(w.headerFg, `${at} ${w.title}`).toBe(w.key ? (light ? NX_WHITE : NX_BLACK) : (light ? NX_BLACK : NX_WHITE));
      }
      const key = x.windows.filter((w) => w.key);
      expect(key.length, at).toBe(1);
      expect(key[0].onTop, `${at} ${key[0].title}`).toBe(true);
    }
    // the Workspace Manager: the Workspace menu, the File Viewer with its shelf, path and browser; no application running
    expect(s.desktop.menus.map((m) => m.title)).toEqual(["Workspace"]);
    expect(s.desktop.menus[0].items).toEqual(["Info", "File", "Edit", "Disk", "View",
      "Tools", "Windows", "Services", "Hide", "Log Out"]);
    expect(s.desktop.windows.map((w) => w.title)).toEqual(["File Viewer"]);
    expect(s.desktop.text).toContain("available on hard disk");
    expect(s.desktop.shelfIcons).toBeGreaterThanOrEqual(3);
    expect(s.desktop.pathIcons).toBe(2);
    expect(s.desktop.columns).toBeGreaterThanOrEqual(3);
    expect(s.desktop.tiles.slice(1, -1).filter((t) => !t.idle).length).toBe(1);
    // Mail running: its menu and the torn-off Message menu, its mailbox key in front of Edit, two miniwindows
    expect(s.running.menus.map((m) => [m.title, m.torn])).toEqual([["Mail", false], ["Message", true]]);
    expect(s.running.windows.map((w) => [w.title, w.key])).toEqual([["north-quay.rtf — ~/Survey", false],
      ["Active.mbox — ~/Mailboxes", true]]);
    expect(s.running.rows).toBeGreaterThanOrEqual(5);
    expect(s.running.miniwindows.length).toBe(2);
    for (const m of s.running.miniwindows) expect(Math.abs(m.bottom - s.running.screen.bottom)).toBeLessThan(1.5);
    expect(s.running.tiles.filter((t) => ["nextstep:mail", "nextstep:edit"].includes(t.icon)).map((t) => t.idle)).toEqual([false, false]);
    // Lotus Improv: the category tiles, the worksheet key beside the inactive chart
    expect(s.improv.menus.map((m) => m.title)).toEqual(["Improv"]);
    expect(s.improv.windows.map((w) => [w.title, w.key])).toEqual([["Sales Plan: Chart", false], ["Sales Plan: Worksheet", true]]);
    expect(s.improv.categoryTiles).toEqual(["Product", "Year", "Quarter"]);
    expect(s.improv.rows).toBeGreaterThanOrEqual(5);
    expect(s.improv.chart).toBe(true);
  }
  expect(errors).toEqual([]);
});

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

// irix: SGI IRIX 6.5 with the IRIX Interactive Desktop (R-PACK-033 TC-1 step 3): the default scheme read from the
// GUI Gallery's IRIX 6.5 screenshots (SRC-26#refs), written here by hand
const IX_DESKTOP = "rgb(76, 113, 158)";
const IX_KHAKI = "rgb(165, 159, 128)";
const IX_GREY = "rgb(128, 128, 128)";
const IX_PANEL = "rgb(193, 193, 193)";
const IX_PATH = "rgb(185, 142, 142)";
const IX_VIEW = "rgb(114, 156, 156)";

/** Geometry and computed styles of the irix desktop example and of mockups made in the page, read in the page. */
function readIrix() {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const css = (e, pseudo) => {
    if (!e) return null;
    const s = getComputedStyle(e, pseudo);
    return { bg: s.backgroundColor, image: s.backgroundImage, fg: s.color, mask: s.maskImage || s.webkitMaskImage,
      font: s.fontStyle, outlineWidth: parseFloat(s.outlineWidth), content: s.content, ...box(e), pw: parseFloat(s.width),
      cl: s.left, cr: s.right, position: s.position };
  };
  const win = (w) => w && { ...css(w), el: w.dataset.el, inactive: w.dataset.variant === "inactive",
    title: w.querySelector(".mkd-card__title")?.textContent, header: css(w.querySelector(":scope > .mkd-card__header")),
    menuButton: css(w.querySelector(":scope > .mkd-card__header"), "::before"),
    buttons: css(w.querySelector(":scope > .mkd-card__header"), "::after") };
  const host = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`)?.shadowRoot;
  const r = host("irix-desktop");
  const frame = r?.querySelector(".mkd-frame");
  const root = r?.querySelector('.mkd-canvas[data-el="IrixDesktop"]');
  const chest = root?.querySelector(':scope > [data-el="Toolchest"]');
  const dv = root?.querySelector(':scope > [data-el="DirectoryView"]');
  return {
    frame: frame && { clientWidth: frame.clientWidth, clientHeight: frame.clientHeight, outline: parseFloat(getComputedStyle(frame).outlineWidth) },
    root: css(root),
    chest: chest && { ...win(chest), titles: [...chest.querySelectorAll('[data-el="ToolchestMenu"] > .mkd-menu__trigger')].map((t) => t.textContent.trim()),
      drawer: css(chest.querySelector('[data-el="ToolchestMenu"] > .mkd-menu__trigger'), "::after") },
    icons: [...(root?.querySelectorAll(":scope > .mkd-label") ?? [])].map((i) => ({ ...css(i), el: i.dataset.el,
      name: css(i.querySelector(".mkd-label__title")), svg: css(i.querySelector("svg.mkd-icon")), glyph: i.querySelector("svg")?.dataset.icon })),
    dv: dv && { ...win(dv), path: css(dv.querySelector('.mkd-textfield .mkd-field__control')),
      roller: css(dv.querySelector('.mkd-slider[data-el="Thumbwheel"][data-orientation="vertical"] .mkd-slider__track')),
      view: css(dv.querySelector('[data-el="IconView"]')), viewer: css(dv.querySelector('[data-el="ContentViewer"]')),
      count: css(dv.querySelector(".mkd-card__subtitle")) },
  };
}

/** Render `source` in the irix pack in a mockup added to the page; what `read` returns about its shadow root. */
async function irixMockup(page, source, read) {
  return page.evaluate(async ([src, fn]) => {
    const m = document.createElement("mockitdown-mockup");
    m.setAttribute("pack", "irix");
    m.setAttribute("device", "fit");
    const script = document.createElement("script");
    script.type = "text/mockitdown";
    script.textContent = src;
    m.append(script);
    document.body.append(m);
    await m.rendered;
    return new Function("r", fn)(m.shadowRoot);
  }, [source, read]);
}

test("TC-1: irix shows the IRIX 6.5 desktop, 4Dwm windows, the Toolchest, vector icons and the SGI cube (R-PACK-033 C2–C7, C11)", async ({ page }) => {
  test.setTimeout(180_000);
  // wide enough that the gallery shows the 1280-point screen at its own size
  await page.setViewportSize({ width: 1800, height: 1300 });
  const external = [];
  page.on("request", (req) => { if (!req.url().startsWith("http://127.0.0.1") && !req.url().startsWith("data:")) external.push(req.url()); });
  const errors = await open(page, "#pack=irix");
  const summary = await renderPack(page, "irix");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  // C9: the pack's own examples first, in index order
  expect(summary.patterns.slice(0, 5)).toEqual(["irix-desktop", "irix-running", "irix-winterm", "irix-jot",
    "irix-system-manager"]);
  await page.evaluate(() => window.packGallery.tab("examples"));
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    const d = await page.evaluate(readIrix);
    const at = appearance;
    // C2: the whole 1280 x 1024 screen, the monitor drawn outside it (R-DEV-001.C4); C3: the blue desktop in both
    expect(d.frame.clientWidth, at).toBe(1280);
    expect(d.frame.clientHeight, at).toBe(1024);
    expect(d.frame.outline, at).toBeGreaterThan(0);
    expect(d.root.bg, at).toBe(IX_DESKTOP);
    // C5: the Toolchest at the top left, its titles, each with its drawer; inactive here, so its title bar grey
    expect(d.chest.left - d.root.left, at).toBeLessThan(20);
    expect(d.chest.top - d.root.top, at).toBeLessThan(20);
    expect(d.chest.titles, at).toEqual(["Desktop", "Selected", "Find", "System", "Demos", "Help"]);
    expect(d.chest.drawer.image, at).toContain("data:image/svg+xml");
    expect(d.chest.header.bg, at).toBe(IX_GREY);
    // C5: the unpositioned icons line up down the right edge, vector pictures over italic names
    expect(d.icons.map((i) => i.el), at).toEqual(["CameraIcon", "MicIcon", "HomeIcon", "DumpsterIcon", "CdromIcon"]);
    for (const [k, i] of d.icons.entries()) {
      expect(d.root.right - i.right, `${at} ${i.el}`).toBeLessThan(40);
      if (k > 0) expect(i.top, `${at} ${i.el}`).toBeGreaterThan(d.icons[k - 1].bottom);
      expect(i.glyph, `${at} ${i.el}`).toMatch(/^irix:/);
      expect(i.svg.width, `${at} ${i.el}`).toBe(56);
      expect(i.name.font, `${at} ${i.el}`).toBe("italic");
    }
    // C4: the active Directory View: khaki frame and title bar, the window-menu button at its left, the minimise and
    // maximise buttons at its right, the italic title
    expect(d.dv.inactive, at).toBe(false);
    expect(d.dv.header.bg, at).toBe(IX_KHAKI);
    expect(d.dv.bg, at).toBe(IX_KHAKI);
    expect(d.dv.header.font, at).not.toBe("");
    // (the buttons are the title bar's pseudo-elements, placed in the frame's 5-point border box)
    expect([d.dv.menuButton.position, d.dv.menuButton.cl, d.dv.menuButton.pw], at).toEqual(["absolute", "5px", 22]);
    expect(d.dv.menuButton.image, at).toContain("data:image/svg+xml");
    expect([d.dv.buttons.position, d.dv.buttons.cr, d.dv.buttons.pw], at).toEqual(["absolute", "5px", 44]);
    expect(d.dv.header.left - d.dv.left, at).toBeLessThan(8);
    expect(d.dv.right - d.dv.header.right, at).toBeLessThan(8);
    // C7: the path in the pink field, the roller at the left of the teal icon view, the Content Viewer below it,
    // the count along the bottom
    expect(d.dv.path.bg, at).toBe(IX_PATH);
    expect(d.dv.view.bg, at).toBe(IX_VIEW);
    expect(d.dv.roller.right, at).toBeLessThanOrEqual(d.dv.view.left);
    expect(d.dv.roller.image, at).toContain("repeating-linear-gradient");
    expect(d.dv.viewer.top, at).toBeGreaterThanOrEqual(d.dv.view.bottom);
    expect(d.dv.count.bottom, at).toBeGreaterThan(d.dv.viewer.bottom);
    expect(d.dv.count.bottom, at).toBeLessThanOrEqual(d.dv.bottom);
  }

  // C4: an inactive window's title bar grey, the active one's khaki
  const wins = await irixMockup(page, `VStack(spacing: 8) {
  Window("Active") { Text("x") }.frame(width: 240, height: 90)
  Window("Inactive") { Text("y") }.inactive().frame(width: 240, height: 90)
}`, `return [...r.querySelectorAll('.mkd-card[data-el="Window"] > .mkd-card__header')].map((h) => getComputedStyle(h).backgroundColor);`);
  expect(wins).toEqual([IX_KHAKI, IX_GREY]);
  // C5: .iconSize(_:) scales the vector icon
  const sizes = await irixMockup(page, `HStack { HomeIcon("small").iconSize(32); HomeIcon("large").iconSize(96) }`,
    `return [...r.querySelectorAll('svg.mkd-icon')].map((s) => [s.tagName, s.getBoundingClientRect().width]);`);
  expect(sizes).toEqual([["svg", 32], ["svg", 96]]);
  // C6: the thumbwheel's ribs and home button; C11: the cube on About This System and atop the System menu, masked
  // from the pack's own SVG
  const parts = await irixMockup(page, `VStack(alignment: .leading, spacing: 8) {
  Thumbwheel("Size", value: 0.5).frame(width: 200)
  AboutIrix { LabeledContent("Model", value: "O2") }.frame(width: 300)
  ToolchestMenu("System", open: true) { SgiLogo(); MenuItem("About This System") }
}`, `const s = (e, p) => getComputedStyle(e, p);
  const about = r.querySelector('[data-el="AboutIrix"] > .mkd-card__body');
  const logo = r.querySelector('.mkd-menu__popup svg[data-icon="irix:sgiLogo"]');
  return { ribs: s(r.querySelector('[data-variant="thumbwheel"] .mkd-slider__track')).backgroundImage,
    home: s(r.querySelector('[data-variant="thumbwheel"] .mkd-slider__control'), "::after").width,
    about: s(about, "::before").maskImage || s(about, "::before").webkitMaskImage, aboutW: s(about, "::before").width,
    menu: logo && (s(logo).maskImage || s(logo).webkitMaskImage),
    first: r.querySelector('.mkd-menu__popup').firstElementChild.dataset.el };`);
  expect(parts.ribs).toContain("repeating-linear-gradient");
  expect(parts.home).toBe("16px");
  expect(parts.about).toContain("data:image/svg+xml");
  expect(parts.aboutW).toBe("64px");
  expect(parts.menu).toContain("data:image/svg+xml");
  expect(parts.first).toBe("SgiLogo");
  expect(external).toEqual([]);
  expect(errors).toEqual([]);
});

const IX_BLACK = "rgb(0, 0, 0)";
const IX_WHITE = "rgb(255, 255, 255)";
const IX_TEAL = "rgb(62, 113, 136)";
const IX_PAGE = "rgb(255, 255, 231)";
const IX_BULLET_ON = "rgb(0, 170, 85)";
const IX_YELLOW = "rgb(255, 255, 0)";

/** Geometry and computed styles of the irix examples with applications running, read in the page. */
function readIrixSystem() {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const host = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`)?.shadowRoot;
  const screen = (r) => {
    const frame = r?.querySelector(".mkd-frame");
    if (!frame) return null;
    frame.scrollIntoView({ block: "center" });  // elementFromPoint sees only the viewport
    const root = frame.querySelector('.mkd-canvas[data-el="IrixDesktop"]');
    const windows = [...root.querySelectorAll(":scope > .mkd-card")].map((w) => {
      const header = w.querySelector(":scope > .mkd-card__header");
      const b = box(w);
      const probe = (x, y) => w.contains(r.elementFromPoint(x, y));
      const menubar = w.querySelector(':scope > .mkd-card__body > .mkd-toolbar[data-el="MenuBar"]');
      return { el: w.dataset.el, title: w.querySelector(".mkd-card__title")?.textContent, ...b,
        inactive: w.dataset.variant === "inactive", caption: getComputedStyle(header).backgroundColor,
        menus: menubar ? [...menubar.querySelectorAll(":scope > .mkd-button")].map((m) => m.textContent.trim()) : [],
        onTop: [[b.left + 40, b.top + 12], [b.right - 60, b.top + 12], [b.left + 12, b.bottom - 8], [b.right - 12, b.bottom - 8]]
          .every(([x, y]) => probe(x, y)) };
    });
    const term = frame.querySelector('[data-el="WinTerm"] > .mkd-card__body');
    const jot = frame.querySelector('[data-el="JotWindow"] > .mkd-card__body');
    const sm = frame.querySelector('[data-el="SystemManager"] > .mkd-card__body');
    const panes = sm ? [...sm.children].filter((c) => c.dataset.el !== "MenuBar") : [];
    const mini = frame.querySelector('.mkd-label[data-el="MinimizedIcon"]');
    const desk = frame.querySelector('.mkd-card[data-el="Desk"][data-selected="true"]');
    return {
      frame: { clientWidth: frame.clientWidth, clientHeight: frame.clientHeight },
      root: { ...box(root), bg: getComputedStyle(root).backgroundColor },
      windows,
      term: term && { bg: getComputedStyle(term).backgroundColor, fg: getComputedStyle(term.querySelector(".mkd-text")).color,
        mono: getComputedStyle(term.querySelector(".mkd-text")).fontFamily, text: term.textContent },
      jot: jot && { bg: getComputedStyle(jot).backgroundColor, lines: jot.querySelectorAll(":scope > .mkd-text").length },
      sm: sm && { left: { ...box(panes[0]), bg: getComputedStyle(panes[0]).backgroundColor },
        right: { ...box(panes[1]), bg: getComputedStyle(panes[1]).backgroundColor },
        links: [...panes[0].querySelectorAll(".mkd-link")].map((l) => [l.textContent, getComputedStyle(l, "::before").backgroundColor]),
        status: (() => { const s = frame.querySelector('[data-el="SystemManager"] .mkd-card__subtitle'); return s && { ...box(s), display: getComputedStyle(s).display, text: s.textContent }; })() },
      mini: mini && { ...box(mini), glyph: mini.querySelector("[data-icon]")?.getAttribute("data-icon") },
      desks: frame.querySelectorAll('.mkd-card[data-el="Desk"]').length,
      current: desk && getComputedStyle(desk).outlineColor,
    };
  };
  return { running: screen(host("irix-running")), winterm: screen(host("irix-winterm")), jot: screen(host("irix-jot")),
    sysmgr: screen(host("irix-system-manager")) };
}

test("TC-1: irix shows winterm in front of jot with the Desks Overview, a shell session, a jot document and System Manager (R-PACK-033 C4, C5, C7, C8, C9)", async ({ page }) => {
  test.setTimeout(180_000);
  await page.setViewportSize({ width: 1800, height: 1300 });
  const errors = await open(page, "#pack=irix&tab=examples");
  const summary = await renderPack(page, "irix");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  await page.evaluate(() => window.packGallery.tab("examples"));
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    const s = await page.evaluate(readIrixSystem);
    for (const [id, x] of Object.entries(s)) {
      const at = `${appearance} ${id}`;
      // C2, C3: the whole 1280 x 1024 screen, the blue desktop in both appearances
      expect(x.frame, at).toEqual({ clientWidth: 1280, clientHeight: 1024 });
      expect(x.root.bg, at).toBe(IX_DESKTOP);
      // C4: every window inside the screen; exactly one active, khaki, on top; the others grey
      for (const w of x.windows) {
        const wt = `${at} ${w.title}`;
        expect(w.left, wt).toBeGreaterThanOrEqual(x.root.left - 0.5);
        expect(w.right, wt).toBeLessThanOrEqual(x.root.right + 0.5);
        expect(w.top, wt).toBeGreaterThanOrEqual(x.root.top - 0.5);
        expect(w.bottom, wt).toBeLessThanOrEqual(x.root.bottom + 0.5);
        expect(w.caption, wt).toBe(w.inactive ? IX_GREY : IX_KHAKI);
      }
      const active = x.windows.filter((w) => !w.inactive);
      expect(active.length, at).toBe(1);
      expect(active[0].onTop, `${at} ${active[0].title}`).toBe(true);
      // C5: the Toolchest at the top left of every desktop
      expect(x.windows[0].el, at).toBe("Toolchest");
    }
    // running: the Desks Overview, jot behind the active winterm, a minimised application down the right edge
    const r = s.running;
    expect(r.windows.map((w) => [w.el, w.inactive])).toEqual([["Toolchest", true], ["DesktopOverview", true],
      ["JotWindow", true], ["WinTerm", false]]);
    expect(r.windows[1].title).toBe("Desks Overview");
    expect(r.windows[1].menus).toEqual(["Overview", "Desk", "Window", "Help"]);
    expect(r.desks).toBe(2);
    expect(r.current).toBe(IX_YELLOW);
    expect(r.mini.glyph).toMatch(/^irix:/);
    expect(r.root.right - r.mini.right).toBeLessThan(40);
    expect(r.term.bg).toBe(IX_BLACK);
    expect(r.jot.bg).toBe(IX_WHITE);
    // winterm: a shell session in the fixed-width font, white on black
    const w = s.winterm;
    expect(w.windows.map((v) => [v.el, v.inactive])).toEqual([["Toolchest", true], ["WinTerm", false]]);
    expect(w.windows[1].title).toBe("winterm");
    expect([w.term.bg, w.term.fg]).toEqual([IX_BLACK, IX_WHITE]);
    expect(w.term.mono).toMatch(/Courier|monospace/);
    for (const needle of ["guest@octane 1% uname -a", "IRIX64 octane 6.5", "hinv", "MIPS R10000"]) expect(w.term.text).toContain(needle);
    // jot: its menu bar over a document on white
    const j = s.jot;
    const jw = j.windows.find((v) => v.el === "JotWindow");
    expect(jw.inactive).toBe(false);
    expect(jw.title).toMatch(/^jot - /);
    expect(jw.menus).toEqual(["File", "Edit", "Search", "Format", "Help"]);
    expect(j.jot.bg).toBe(IX_WHITE);
    expect(j.jot.lines).toBeGreaterThanOrEqual(10);
    // System Manager: its menu bar, the categories on teal at the left with the chosen one's bullet green, the
    // tasks on the pale page at the right, the status line along the bottom
    const m = s.sysmgr;
    const mw = m.windows.find((v) => v.el === "SystemManager");
    expect(mw.title).toBe("System Manager on octane");
    expect(mw.menus).toEqual(["File", "Help"]);
    expect(m.sm.left.bg).toBe(IX_TEAL);
    expect(m.sm.right.bg).toBe(IX_PAGE);
    expect(m.sm.left.right).toBeLessThanOrEqual(m.sm.right.left + 0.5);
    expect(m.sm.links.map(([t]) => t)).toEqual(["Overview", "About This System", "Search", "Software",
      "Hardware and Devices", "Security and Access Control", "Networking and Connectivity", "Files and Data",
      "System Performance"]);
    expect(m.sm.links.filter(([, c]) => c === IX_BULLET_ON).map(([t]) => t)).toEqual(["Hardware and Devices"]);
    expect(m.sm.status.display).not.toBe("none");
    expect(m.sm.status.top).toBeGreaterThanOrEqual(m.sm.left.bottom);
    expect(m.sm.status.bottom).toBeLessThanOrEqual(mw.bottom);
  }
  expect(errors).toEqual([]);
});

// win95: Windows 95 in the Windows Standard colour scheme on an 800 x 600 Super VGA screen in 256 colours, as
// toastytech's Windows 95 screenshots show it (R-PACK-008 C10, C11, C26, C27)
const W95_TEAL = "rgb(0, 128, 128)";
const W95_NAVY = "rgb(0, 0, 128)";
const W95_PURPLE = "rgb(128, 0, 128)";
const W95_GREY = "rgb(128, 128, 128)";
const W95_FACE = "rgb(192, 192, 192)";
const W95_BLACK = "rgb(0, 0, 0)";
const W95_WHITE = "rgb(255, 255, 255)";
const W95_RED = "rgb(255, 0, 0)";

/** Geometry and computed styles of the win95 system examples, read in the page. */
function readWin95System() {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const host = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`)?.shadowRoot;
  const text = (e) => e?.textContent.trim();
  const screen = (r) => {
    const frame = r?.querySelector(".mkd-frame");
    if (!frame) return null;
    frame.scrollIntoView({ block: "center" });  // elementFromPoint sees only the viewport
    const desktop = frame.querySelector('.mkd-canvas[data-el="Desktop"]');
    const windows = desktop ? [...desktop.querySelectorAll('.mkd-card[data-el="Window"]')].filter((w) => !w.parentElement.closest('[data-el="Window"]')).map((w) => {
      const header = w.querySelector(":scope > .mkd-card__header");
      const b = box(w);
      const probe = (x, y) => w.contains(r.elementFromPoint(x, y));
      return { title: text(header.querySelector(".mkd-card__title")), ...b,
        caption: getComputedStyle(header).backgroundColor,
        icon: header.querySelector("[data-icon]")?.getAttribute("data-icon") ?? null,
        menus: [...w.querySelectorAll(':scope > .mkd-card__body > .mkd-toolbar[data-el="MenuBar"] > .mkd-button')].map(text),
        onTop: [[b.left + 30, b.top + 9], [b.right - 60, b.top + 9], [b.left + 8, b.bottom - 6], [b.right - 8, b.bottom - 6]]
          .every(([x, y]) => probe(x, y)) };
    }) : [];
    const taskbar = frame.querySelector('.mkd-hstack[data-el="Taskbar"]');
    const start = taskbar?.querySelector('.mkd-button[data-el="StartButton"]');
    const logo = start?.querySelector('svg[data-icon="win95:windowsLogo"]');
    const ls = logo && getComputedStyle(logo);
    const menu = frame.querySelector('.mkd-card[data-el="StartMenu"]');
    const glyphs = (sel) => [...frame.querySelectorAll(sel)].map((i) => i.querySelector("[data-icon]")?.getAttribute("data-icon") ?? null);
    const counters = [...frame.querySelectorAll('[data-el="MineCounter"]')].map((c) => ({ text: text(c), bg: getComputedStyle(c).backgroundColor, fg: getComputedStyle(c).color }));
    const workspace = frame.querySelector('[data-el="Window"] .mkd-canvas');
    return {
      frame: { clientWidth: frame.clientWidth, clientHeight: frame.clientHeight },
      screen: box(frame.querySelector(".mkd-screen")),
      desktopBg: desktop && getComputedStyle(desktop).backgroundColor,
      desktopBox: box(desktop),
      windows,
      taskbar: taskbar && { ...box(taskbar), bg: getComputedStyle(taskbar).backgroundColor,
        buttons: [...taskbar.querySelectorAll('.mkd-button[data-el="TaskbarButton"]')].map((b) => ({ label: text(b),
          pressed: b.dataset.selected === "true", icon: b.querySelector("[data-icon]")?.getAttribute("data-icon") ?? null })),
        clock: text(taskbar.querySelector('[data-el="Clock"]')) },
      start: start && { label: text(start), pressed: start.dataset.selected === "true", first: taskbar.firstElementChild === start },
      logo: logo ? { ...box(logo), mask: ls.maskImage || ls.webkitMaskImage, image: ls.backgroundImage } : null,
      menu: menu && { ...box(menu), banner: text(menu.querySelector(".mkd-card__title")), banner2: text(menu.querySelector(".mkd-card__subtitle")),
        items: [...menu.querySelectorAll('.mkd-listitem[data-el="StartMenuItem"]')].map((i) => [text(i.querySelector(".mkd-listitem__title")),
          i.querySelector("[data-icon]")?.getAttribute("data-icon") ?? null]) },
      cascade: [...frame.querySelectorAll('[data-el="CascadeMenu"] .mkd-menuitem__label')].map(text),
      icons: [...frame.querySelectorAll('.mkd-label[data-el="DesktopIcon"]')].map((i) => ({
        name: text(i.querySelector(".mkd-label__title")), glyph: i.querySelector("[data-icon]")?.getAttribute("data-icon"), ...box(i) })),
      files: glyphs('.mkd-label[data-el="FileIcon"]'),
      cells: frame.querySelectorAll('[data-el="MineCell"]').length,
      counters,
      face: frame.querySelector('[data-el="FaceButton"] [data-icon]')?.getAttribute("data-icon") ?? null,
      tools: glyphs('.mkd-button[data-el="PaintTool"]'),
      swatches: frame.querySelectorAll('[data-el="ColorBox"] .mkd-swatches__swatch').length,
      workspace: workspace && getComputedStyle(workspace.parentElement).backgroundColor,
      ruler: !!frame.querySelector('[data-el="Ruler"]'),
    };
  };
  return { desktop: screen(host("win95-desktop")), running: screen(host("win95-running")), paint: screen(host("win95-paint")) };
}

test("TC-2: win95 shows the desktop with the Start menu, Explorer, WordPad and Minesweeper running, and Paint, under the Windows logo (R-PACK-008 C10, C11, C26, C27)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1400, height: 1000 });
  const errors = await open(page, "#pack=win95&tab=examples");
  const summary = await renderPack(page, "win95");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  // the pack's own examples first, in index order
  expect(summary.patterns.slice(0, 3)).toEqual(["win95-desktop", "win95-running", "win95-paint"]);
  await page.evaluate(() => window.packGallery.tab("examples"));
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    const s = await page.evaluate(readWin95System);
    const light = appearance === "light";
    const active = light ? W95_NAVY : W95_PURPLE;
    for (const [id, x] of Object.entries(s)) {
      const at = `${appearance} ${id}`;
      // the whole 800 x 600 screen, the desktop teal (black in dark), the taskbar along its bottom
      expect(x.frame, at).toEqual({ clientWidth: 800, clientHeight: 600 });
      expect(x.desktopBg, at).toBe(light ? W95_TEAL : W95_BLACK);
      expect(x.taskbar.bottom, at).toBeCloseTo(x.screen.bottom, 0);
      expect(x.taskbar.height, at).toBeCloseTo(28, 0);
      expect(x.taskbar.width, at).toBeCloseTo(800, 0);
      expect(x.taskbar.bg, at).toBe(light ? W95_FACE : W95_BLACK);
      expect(x.taskbar.clock, at).toMatch(/^\d{1,2}:\d\d [AP]M$/);
      // the Start button first, the Windows logo masked from SVG, painted in red, green, blue and yellow
      expect(x.start, at).toMatchObject({ label: "Start", first: true });
      expect(x.logo.mask, at).toContain("data:image/svg+xml");
      expect(x.logo.width, at).toBe(16);
      for (const c of [W95_RED, "rgb(0, 255, 0)", "rgb(0, 0, 255)", "rgb(255, 255, 0)"]) expect(x.logo.image, at).toContain(c);
      // every window inside the desktop, above the taskbar; the active one's caption navy (purple in dark) and on top,
      // the others' grey; one taskbar button per window, in order, the active window's pressed
      for (const w of x.windows) {
        const wt = `${at} ${w.title}`;
        expect(w.left, wt).toBeGreaterThanOrEqual(x.screen.left - 0.5);
        expect(w.right, wt).toBeLessThanOrEqual(x.screen.right + 0.5);
        expect(w.top, wt).toBeGreaterThanOrEqual(x.screen.top - 0.5);
        expect(w.bottom, wt).toBeLessThanOrEqual(x.taskbar.top + 0.5);
        expect(w.icon, wt).toMatch(/^win95:/);
        if (light) expect(w.caption, wt).toBe(w.caption === W95_NAVY ? W95_NAVY : W95_GREY);
      }
      const front = x.windows.filter((w) => w.caption === active);
      for (const w of front) expect(w.onTop, `${at} ${w.title}`).toBe(true);
      expect(x.taskbar.buttons.map((b) => b.label), at).toEqual(x.windows.map((w) => w.title));
      expect(x.taskbar.buttons.filter((b) => b.pressed).map((b) => b.label), at).toEqual(front.map((w) => w.title));
      for (const b of x.taskbar.buttons) expect(b.icon, `${at} ${b.label}`).toMatch(/^win95:/);
    }
    // the desktop: its icons down the left edge, My Computer open but inactive while the Start menu is open with
    // the Windows 95 banner and the Programs cascade
    const d = s.desktop;
    expect(d.icons.map((i) => [i.name, i.glyph])).toEqual([["My Computer", "win95:computer"],
      ["Network Neighborhood", "win95:network"], ["Inbox", "win95:inbox"], ["Recycle Bin", "win95:recycleBin"],
      ["My Briefcase", "win95:briefcase"]]);
    for (const i of d.icons) expect(i.left).toBeLessThan(d.screen.left + 80);
    expect(d.windows.map((w) => [w.title, w.caption === active])).toEqual([["My Computer", false]]);
    expect(d.windows[0].menus).toEqual(["File", "Edit", "View", "Help"]);
    expect(d.files).toEqual(["win95:floppy", "win95:drive", "win95:cdrom", "win95:controlPanel", "win95:printer"]);
    expect(d.start.pressed).toBe(true);
    expect([d.menu.banner, d.menu.banner2]).toEqual(["Windows", "95"]);
    expect(d.menu.items).toEqual([["Programs", "win95:programs"], ["Documents", "win95:documents"],
      ["Settings", "win95:settings"], ["Find", "win95:find"], ["Help", "win95:help"], ["Run...", "win95:run"],
      ["Shut Down...", "win95:shutDown"]]);
    expect(d.menu.left).toBeLessThanOrEqual(d.screen.left + 3);
    expect(d.menu.bottom).toBeLessThanOrEqual(d.taskbar.top + 3);
    expect(d.cascade).toEqual(expect.arrayContaining(["Accessories", "StartUp", "MS-DOS Prompt", "Windows Explorer"]));
    // running: Explorer behind WordPad behind Minesweeper, which is active
    const r = s.running;
    expect(r.start.pressed).toBe(false);
    expect(r.windows.map((w) => [w.title, w.caption === active])).toEqual([["Exploring - (C:)", false],
      ["Letter - WordPad", false], ["Minesweeper", true]]);
    expect(r.windows[0].menus).toEqual(["File", "Edit", "View", "Tools", "Help"]);
    expect(r.windows[1].menus).toEqual(["File", "Edit", "View", "Insert", "Format", "Help"]);
    expect(r.windows[2].menus).toEqual(["Game", "Help"]);
    expect(r.ruler).toBe(true);
    expect(r.cells).toBe(81);
    expect(r.counters.map((c) => [c.bg, c.fg])).toEqual([[W95_BLACK, W95_RED], [W95_BLACK, W95_RED]]);
    for (const c of r.counters) expect(c.text).toMatch(/^\d{3}$/);
    expect(r.face).toBe("win95:smiley");
    // Paint: its menus, sixteen tools of its own, 28 colours, the grey workspace round the picture
    const p = s.paint;
    expect(p.windows.map((w) => [w.title, w.caption === active])).toEqual([["harbour - Paint", true]]);
    expect(p.windows[0].menus).toEqual(["File", "Edit", "View", "Image", "Options", "Help"]);
    expect(p.tools.length).toBe(16);
    for (const t of p.tools) expect(t).toMatch(/^win95:/);
    expect(p.swatches).toBe(28);
    expect(p.workspace).toBe(light ? W95_GREY : W95_BLACK);
  }
  expect(errors).toEqual([]);
});

// macos9: Mac OS 9.2 with the Platinum appearance on the 800 x 600 screen in millions of colours, as toastytech's
// Mac OS 9.2.2 screenshots show it (R-PACK-008 C10, C11, C28, C29)
const M9_DESKTOP = "rgb(49, 66, 123)";
const M9_DESKTOP_DARK = "rgb(28, 39, 74)";
const M9_PLATINUM = "rgb(221, 221, 221)";
const M9_LOGO = ["rgb(97, 187, 70)", "rgb(253, 184, 39)", "rgb(245, 130, 31)", "rgb(224, 58, 62)", "rgb(150, 61, 151)",
  "rgb(0, 157, 220)"];

/** Geometry and computed styles of the macos9 system examples, read in the page. */
function readMacOS9System() {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const host = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`)?.shadowRoot;
  const text = (e) => e?.textContent.trim();
  const icon = (e) => e?.querySelector("[data-icon]")?.getAttribute("data-icon") ?? null;
  const screen = (r) => {
    const frame = r?.querySelector(".mkd-frame");
    if (!frame) return null;
    frame.scrollIntoView({ block: "center" });  // elementFromPoint sees only the viewport
    const desktop = frame.querySelector('.mkd-canvas[data-el="Desktop"]');
    const bar = desktop?.querySelector(':scope > .mkd-toolbar[data-el="MenuBar"]');
    const menus = bar ? [...bar.querySelectorAll(":scope > .mkd-menu")] : [];
    const apple = bar?.querySelector('.mkd-menu[data-el="AppleMenu"]');
    const logo = apple?.querySelector('svg[data-icon="macos9:appleLogo"]');
    const ls = logo && getComputedStyle(logo);
    const appMenu = bar?.querySelector('.mkd-menu[data-el="ApplicationMenu"]');
    const windows = desktop ? [...desktop.querySelectorAll(':scope > .mkd-card:is([data-el="Window"], [data-el="Finder"], [data-el="MetalWindow"])')].map((w) => {
      const header = w.querySelector(":scope > .mkd-card__header");
      const b = box(w);
      const probe = (x, y) => w.contains(r.elementFromPoint(x, y));
      return { title: text(header.querySelector(".mkd-card__title")), el: w.dataset.el, ...b,
        active: w.dataset.state !== "inactive", stripes: getComputedStyle(header).backgroundImage.includes("repeating-linear-gradient"),
        body: getComputedStyle(w).backgroundImage,
        onTop: [[b.left + 30, b.top + 6], [b.right - 30, b.top + 6], [b.left + 6, b.bottom - 6], [b.right - 6, b.bottom - 6]]
          .every(([x, y]) => probe(x, y)) };
    }) : [];
    const label = (sel) => [...frame.querySelectorAll(sel)].map((i) => ({ name: text(i.querySelector(".mkd-label__title")), ...box(i) }));
    const strip = frame.querySelector('.mkd-toolbar[data-el="ControlStrip"]');
    return {
      frame: { clientWidth: frame.clientWidth, clientHeight: frame.clientHeight },
      screen: box(frame.querySelector(".mkd-screen")),
      desktopBg: desktop && getComputedStyle(desktop).backgroundColor,
      bar: bar && { ...box(bar), bg: getComputedStyle(bar).backgroundColor },
      menus: menus.map((m) => [m.dataset.el, text(m.querySelector(".mkd-menu__trigger"))]),
      apple: apple && { first: menus[0] === apple, items: [...apple.querySelectorAll(":scope > .mkd-menu__popup > .mkd-menuitem")]
        .map((i) => [text(i.querySelector(".mkd-menuitem__label")), icon(i)]) },
      logo: logo ? { ...box(logo), mask: ls.maskImage || ls.webkitMaskImage, image: ls.backgroundImage } : null,
      app: appMenu && { last: menus.at(-1) === appMenu, label: text(appMenu.querySelector(".mkd-menu__trigger")), icon: icon(appMenu), ...box(appMenu) },
      windows,
      disks: label('.mkd-label[data-el="Disk"]'),
      trash: label('.mkd-label[data-el="TrashIcon"]'),
      strip: strip && { ...box(strip), modules: [...strip.querySelectorAll(":scope > .mkd-button")].map(icon) },
      ruler: !!frame.querySelector('[data-el="Ruler"]'),
      round: [...frame.querySelectorAll('.mkd-button[data-el="RoundButton"]')].map(icon),
      slider: !!frame.querySelector('[data-el="TimeSlider"]'),
      movie: box(frame.querySelector('[data-el="MetalWindow"] .mkd-canvas')),
    };
  };
  return { desktop: screen(host("macos9-desktop")), running: screen(host("macos9-running")), quicktime: screen(host("macos9-quicktime")) };
}

test("TC-2: macos9 shows the Finder with the Apple menu, AppleWorks and SimpleText running, and QuickTime Player, under the six-colour Apple logo (R-PACK-008 C10, C11, C28, C29)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1400, height: 1000 });
  const errors = await open(page, "#pack=macos9&tab=examples");
  const summary = await renderPack(page, "macos9");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  // the pack's own examples first, in index order
  expect(summary.patterns.slice(0, 3)).toEqual(["macos9-desktop", "macos9-running", "macos9-quicktime"]);
  await page.evaluate(() => window.packGallery.tab("examples"));
  const front = { desktop: "Finder", running: "AppleWorks", quicktime: "QuickTime Player" };
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    const s = await page.evaluate(readMacOS9System);
    const light = appearance === "light";
    for (const [id, x] of Object.entries(s)) {
      const at = `${appearance} ${id}`;
      // the whole 800 x 600 screen, the desktop blue, the Platinum menu bar across its top
      expect(x.frame, at).toEqual({ clientWidth: 800, clientHeight: 600 });
      expect(x.desktopBg, at).toBe(light ? M9_DESKTOP : M9_DESKTOP_DARK);
      expect(x.bar.top, at).toBeCloseTo(x.screen.top, 0);
      expect(x.bar.width, at).toBeCloseTo(800, 0);
      expect(x.bar.height, at).toBeCloseTo(20, 0);
      if (light) expect(x.bar.bg, at).toBe(M9_PLATINUM);
      // the Apple menu first, titled with the Apple logo masked from SVG and painted in its six stripes
      expect(x.apple.first, at).toBe(true);
      expect(x.logo.mask, at).toContain("data:image/svg+xml");
      expect(x.logo.width, at).toBeGreaterThanOrEqual(12);
      for (const c of M9_LOGO) expect(x.logo.image, at).toContain(c);
      // the Application menu last, at the right end, naming the frontmost application with its own icon
      expect(x.app, at).toMatchObject({ last: true, label: front[id] });
      expect(x.app.icon, at).toMatch(/^macos9:/);
      expect(x.app.right, at).toBeGreaterThan(x.screen.right - 12);
      // every window inside the screen below the menu bar; exactly one active, on top, its title bar striped
      // unless it is metal; the inactive ones' title bars plain
      for (const w of x.windows) {
        const wt = `${at} ${w.title}`;
        expect(w.left, wt).toBeGreaterThanOrEqual(x.screen.left - 0.5);
        expect(w.right, wt).toBeLessThanOrEqual(x.screen.right + 0.5);
        expect(w.top, wt).toBeGreaterThanOrEqual(x.bar.bottom - 0.5);
        expect(w.bottom, wt).toBeLessThanOrEqual(x.screen.bottom + 0.5);
        if (!w.active) expect(w.stripes, wt).toBe(false);
        if (w.active && w.el !== "MetalWindow") expect(w.stripes, wt).toBe(true);
      }
      const active = x.windows.filter((w) => w.active);
      expect(active.length, at).toBe(1);
      expect(active[0].onTop, at).toBe(true);
      // the hard disk at the top of the right edge, the Trash at its bottom, the Control Strip at the bottom left
      expect(x.disks[0], at).toMatchObject({ name: "Macintosh HD" });
      expect(x.disks[0].left, at).toBeGreaterThan(x.screen.right - 100);
      expect(x.disks[0].top, at).toBeLessThan(x.screen.top + 80);
      expect(x.trash.map((t) => t.name), at).toEqual(["Trash"]);
      expect(x.trash[0].left, at).toBeGreaterThan(x.screen.right - 100);
      expect(x.trash[0].bottom, at).toBeGreaterThan(x.screen.bottom - 70);
      expect(x.strip.left, at).toBeCloseTo(x.screen.left, 0);
      expect(x.strip.bottom, at).toBeCloseTo(x.screen.bottom, 0);
      expect(x.strip.modules.length, at).toBeGreaterThanOrEqual(6);
      for (const m of x.strip.modules) expect(m, at).toMatch(/^macos9:/);
    }
    // the Finder: the Apple menu pulled down with About This Computer and the Apple Menu Items, each with its icon;
    // the Macintosh HD window active
    const d = s.desktop;
    expect(d.menus.slice(1, -1).map(([, t]) => t)).toEqual(["File", "Edit", "View", "Window", "Special", "Help"]);
    expect(d.apple.items.map(([t]) => t)).toEqual(["About This Computer", "Apple System Profiler", "Calculator", "Chooser",
      "Control Panels", "Favorites", "Key Caps", "Network Browser", "Recent Applications", "Recent Documents",
      "Recent Servers", "Remote Access Status", "Scrapbook", "Sherlock 2", "Speakable Items", "Stickies"]);
    for (const [t, i] of d.apple.items.slice(1)) expect(i, t).toMatch(/^macos9:/);
    expect(d.windows.map((w) => [w.title, w.active])).toEqual([["Macintosh HD", true]]);
    // running: AppleWorks's letter active in front of SimpleText's Read Me
    const r = s.running;
    expect(r.menus.slice(1, -1).map(([, t]) => t)).toEqual(["File", "Edit", "Format", "Font", "Size", "Style", "Outline", "Window"]);
    expect(r.windows.map((w) => [w.title, w.active])).toEqual([["Read Me", false], ["Letter (WP)", true]]);
    expect(r.ruler).toBe(true);
    // QuickTime Player: its metal window in front of the Movies folder, the movie, the time slider and its buttons
    const q = s.quicktime;
    expect(q.menus.slice(1, -1).map(([, t]) => t)).toEqual(["File", "Edit", "Movie", "Favorites", "Window", "Help"]);
    expect(q.windows.map((w) => [w.title, w.active, w.el])).toEqual([["Movies", false, "Finder"], ["Harbour.mov", true, "MetalWindow"]]);
    expect(q.windows[1].body).toContain("gradient");
    expect(q.slider).toBe(true);
    expect(q.round.length).toBeGreaterThanOrEqual(5);
    for (const b of q.round) expect(b).toMatch(/^macos9:/);
    expect(q.movie.width).toBeGreaterThan(300);
  }
  expect(errors).toEqual([]);
});

// cde: the Common Desktop Environment of Solaris 8 in the Solaris default palette on a Sun's 1152 x 900 screen, as
// toastytech's Solaris 8 CDE screenshots show it (R-PACK-008 C10, C11, C30, C31)
const CDE_BACKDROP = "rgb(82, 74, 140)";
const CDE_BACKDROP_DARK = "rgb(47, 52, 55)";
const CDE_ACTIVE = "rgb(181, 74, 123)";
const CDE_INACTIVE = "rgb(173, 181, 198)";
const CDE_WS = "rgb(99, 99, 156)";
const CDE_TEXT = "rgb(255, 247, 239)";

/** Geometry and computed styles of the cde system examples, read in the page. */
function readCdeSystem() {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const host = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`)?.shadowRoot;
  const text = (e) => e?.textContent.trim();
  const icon = (e) => e?.querySelector("[data-icon]")?.getAttribute("data-icon") ?? null;
  const screen = (r) => {
    const frame = r?.querySelector(".mkd-frame");
    if (!frame) return null;
    frame.scrollIntoView({ block: "center" });  // elementFromPoint sees only the viewport
    const ws = frame.querySelector('[data-el="Workspace"]');
    const before = ws && getComputedStyle(ws, "::before");
    const after = ws && getComputedStyle(ws, "::after");
    const panel = frame.querySelector('[data-el="FrontPanel"]');
    const sw = panel?.querySelector('[data-el="WorkspaceSwitch"]');
    const windows = ws ? [...ws.querySelectorAll(':scope > [data-el="DtWindow"]')].map((w) => {
      const b = box(w);
      const probe = (x, y) => w.contains(r.elementFromPoint(x, y));
      const bar = w.querySelector(":scope > .mkd-card__header");
      return { title: text(bar.querySelector(".mkd-card__title")), ...b, active: w.dataset.variant !== "inactive",
        frame: getComputedStyle(w).backgroundColor, titleBg: getComputedStyle(bar).backgroundColor,
        menus: [...w.querySelectorAll('.mkd-button[data-el="XmCascadeButton"]')].map(text),
        onTop: [[b.left + 8, b.top + 40], [b.right - 8, b.top + 40], [b.left + 8, b.bottom - 8], [b.right - 8, b.bottom - 8]]
          .every(([x, y]) => probe(x, y)) };
    }) : [];
    return {
      frame: { clientWidth: frame.clientWidth, clientHeight: frame.clientHeight },
      screen: box(frame.querySelector(".mkd-screen")),
      workspace: ws && { ...box(ws), bg: getComputedStyle(ws).backgroundColor,
        shadow: before.backgroundColor, face: after.backgroundColor,
        masks: [before.maskImage || before.webkitMaskImage, after.maskImage || after.webkitMaskImage] },
      panel: panel && { ...box(panel), controls: [...panel.querySelectorAll(':scope > [data-el="FrontPanelControl"]')]
        .map((c) => ({ icon: icon(c), ...box(c), arrow: getComputedStyle(c, "::before").content })) },
      switch: sw && { ...box(sw), buttons: [...sw.querySelectorAll('[data-el="WorkspaceButton"]')].map((b) => ({ label: text(b),
        bg: getComputedStyle(b).backgroundColor, fg: getComputedStyle(b).color, selected: b.dataset.selected === "true",
        shadow: getComputedStyle(b).boxShadow })), controls: [...sw.querySelectorAll('[data-el="SwitchControl"]')].map(icon) },
      windows,
      icons: [...frame.querySelectorAll('[data-el="DtWindowIcon"]')].map((i) => ({ name: text(i), icon: icon(i), ...box(i) })),
      path: [...frame.querySelectorAll('[data-el="IconPath"] [data-el="DtIcon"]')].map(text),
      grid: [...frame.querySelectorAll('[data-el="DtIconGrid"] [data-el="DtIcon"]')].map(icon),
      gridBg: (() => { const g = frame.querySelector('[data-el="DtIconGrid"]'); return g && getComputedStyle(g).backgroundColor; })(),
      text: [...frame.querySelectorAll('.mkd-field[data-kind="multiline"] .mkd-field__control')].map((t) => getComputedStyle(t).backgroundColor),
      rows: frame.querySelectorAll(".mkd-table tbody tr").length,
      days: frame.querySelectorAll('[data-el="CalendarDay"]').length,
      month: (() => { const m = frame.querySelector('[data-el="CalendarMonth"]'); return m && getComputedStyle(m).gridTemplateColumns.split(" ").length; })(),
      styleIcons: [...frame.querySelectorAll('[data-el="DtIconButton"]')].map(icon),
    };
  };
  return { desktop: screen(host("cde-desktop")), running: screen(host("cde-running")), calendar: screen(host("cde-calendar")) };
}

test("TC-2: cde shows the Solaris 8 desktop with the Front Panel and File Manager, the Text Editor, Mailer and Terminal running, and the Calendar, under the Solaris backdrop (R-PACK-008 C10, C11, C30, C31)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1500, height: 1100 });
  const errors = await open(page, "#pack=cde&tab=examples");
  const summary = await renderPack(page, "cde");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  // the pack's own examples first, in index order
  expect(summary.patterns.slice(0, 3)).toEqual(["cde-desktop", "cde-running", "cde-calendar"]);
  await page.evaluate(() => window.packGallery.tab("examples"));
  const active = { desktop: "File Manager - dana", running: "Text Editor - notes.txt", calendar: "Calendar : dana@kestrel" };
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    const s = await page.evaluate(readCdeSystem);
    const light = appearance === "light";
    for (const [id, x] of Object.entries(s)) {
      const at = `${appearance} ${id}`;
      // the whole 1152 x 900 screen is the workspace, the backdrop the embossed Solaris logo tiled from SVG
      expect(x.frame, at).toEqual({ clientWidth: 1152, clientHeight: 900 });
      expect(x.workspace.width, at).toBeCloseTo(1152, 0);
      expect(x.workspace.height, at).toBeCloseTo(900, 0);
      expect(x.workspace.bg, at).toBe(light ? CDE_BACKDROP : CDE_BACKDROP_DARK);
      for (const m of x.workspace.masks) expect(m, at).toContain("data:image/svg+xml");
      expect(x.workspace.shadow, at).not.toBe(x.workspace.bg);
      expect(x.workspace.face, at).not.toBe(x.workspace.bg);
      // the Front Panel centred along the screen's bottom edge: the controls with their subpanel arrows, each a cde:
      // icon, and the workspace switch with four buttons, the lock, the busy light and Exit
      expect(x.panel.bottom, at).toBeCloseTo(x.screen.bottom, 0);
      expect(Math.abs((x.panel.left + x.panel.right) / 2 - (x.screen.left + x.screen.right) / 2), at).toBeLessThan(2);
      expect(x.panel.controls.length, at).toBe(10);
      for (const c of x.panel.controls) {
        expect(c.icon, at).toMatch(/^cde:/);
        expect(c.arrow, at).not.toBe("none");
      }
      expect(x.panel.controls.slice(0, 5).every((c) => c.right <= x.switch.left + 0.5), at).toBe(true);
      expect(x.panel.controls.slice(5).every((c) => c.left >= x.switch.right - 0.5), at).toBe(true);
      expect(x.switch.buttons.map((b) => b.label), at).toEqual(["One", "Two", "Three", "Four"]);
      expect(x.switch.controls, at).toEqual(["cde:lock", "cde:globe", "cde:exit"]);
      expect(x.switch.buttons.filter((b) => b.selected).map((b) => b.label), at).toEqual(["One"]);
      if (light) for (const b of x.switch.buttons) expect([b.bg, b.fg], at).toEqual([CDE_WS, "rgb(255, 255, 255)"]);
      // every window inside the screen above the Front Panel; exactly one active, in the active colour set, on top
      for (const w of x.windows) {
        const wt = `${at} ${w.title}`;
        expect(w.left, wt).toBeGreaterThanOrEqual(x.screen.left - 0.5);
        expect(w.right, wt).toBeLessThanOrEqual(x.screen.right + 0.5);
        expect(w.top, wt).toBeGreaterThanOrEqual(x.screen.top - 0.5);
        expect(w.bottom, wt).toBeLessThanOrEqual(x.panel.top + 0.5);
        if (light) expect([w.frame, w.titleBg], wt).toEqual(w.active ? [CDE_ACTIVE, CDE_ACTIVE] : [CDE_INACTIVE, CDE_INACTIVE]);
      }
      const front = x.windows.filter((w) => w.active);
      expect(front.map((w) => w.title), at).toEqual([active[id]]);
      expect(front[0].onTop, at).toBe(true);
      // minimised windows are icons down the workspace's left edge, each a cde: icon
      for (const i of x.icons) {
        expect(i.icon, at).toMatch(/^cde:/);
        expect(i.left, at).toBeLessThan(x.screen.left + 20);
      }
    }
    // the File Manager on the home folder: its menus, the icon path, the path, the icons on the select colour
    const d = s.desktop;
    expect(d.windows.map((w) => w.title)).toEqual(["File Manager - dana"]);
    expect(d.windows[0].menus).toEqual(["File", "Selected", "View", "Help"]);
    expect(d.path).toEqual(["/", "export", "home", "dana"]);
    expect(d.grid.length).toBeGreaterThanOrEqual(10);
    for (const i of d.grid) expect(i).toMatch(/^cde:/);
    if (light) expect(d.gridBg).toBe("rgb(148, 148, 165)");
    expect(d.icons.map((i) => i.name)).toEqual(["Terminal", "Calculator"]);
    // running: the Terminal and the Mailer inactive behind the Text Editor, its text on the text colour set
    const r = s.running;
    expect(r.windows.map((w) => [w.title, w.active])).toEqual([["Terminal", false], ["Mailer - Inbox", false], ["Text Editor - notes.txt", true]]);
    expect(r.windows[1].menus).toEqual(["Mailbox", "Message", "Edit", "Attachments", "View", "Compose", "Move", "Help"]);
    expect(r.windows[2].menus).toEqual(["File", "Edit", "Format", "Options", "Help"]);
    expect(r.rows).toBeGreaterThanOrEqual(5);
    if (light) expect(r.text).toContain(CDE_TEXT);
    expect(r.icons.map((i) => i.name)).toEqual(["File Manager"]);
    // the Calendar's month in front of the Style Manager
    const c = s.calendar;
    expect(c.windows.map((w) => [w.title, w.active])).toEqual([["Style Manager", false], ["Calendar : dana@kestrel", true]]);
    expect(c.windows[1].menus).toEqual(["File", "Edit", "View", "Browse", "Help"]);
    expect(c.month).toBe(7);
    expect(c.days).toBe(35);
    expect(c.styleIcons.length).toBe(9);
    for (const i of c.styleIcons) expect(i).toMatch(/^cde:/);
  }
  expect(errors).toEqual([]);
});

// aqua: Mac OS X 10.2 Jaguar on the 1024 x 768 screen in millions of colours, as toastytech's Mac OS X 10.1
// screenshots show it (R-PACK-008 C10, C11, C32, C33)
const AQ_LOGO = ["rgb(155, 199, 244)", "rgb(53, 124, 204)", "rgb(104, 172, 243)"];
const AQ_CLOSE = "rgb(200, 38, 28)";

/** Geometry and computed styles of the aqua system examples, read in the page. */
function readAquaSystem() {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const host = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`)?.shadowRoot;
  const text = (e) => e?.textContent.trim();
  const icon = (e) => e?.querySelector("[data-icon]")?.getAttribute("data-icon") ?? null;
  const screen = (r) => {
    const frame = r?.querySelector(".mkd-frame");
    if (!frame) return null;
    frame.scrollIntoView({ block: "center" });  // elementFromPoint sees only the viewport
    const desktop = frame.querySelector('.mkd-canvas[data-el="Desktop"]');
    const bar = desktop?.querySelector(':scope > .mkd-toolbar[data-el="MenuBar"]');
    const menus = bar ? [...bar.querySelectorAll(":scope > .mkd-menu")] : [];
    const apple = bar?.querySelector('.mkd-menu[data-el="AppleMenu"]');
    const logo = apple?.querySelector('svg[data-icon="aqua:appleLogo"]');
    const ls = logo && getComputedStyle(logo);
    const appMenu = bar?.querySelector('.mkd-menu[data-el="AppMenu"]');
    const windows = desktop ? [...desktop.querySelectorAll(':scope > .mkd-card:is([data-el="Window"], [data-el="MetalWindow"])')].map((w) => {
      const header = w.querySelector(":scope > .mkd-card__header");
      const b = box(w);
      const probe = (x, y) => w.contains(r.elementFromPoint(x, y));
      return { title: text(header.querySelector(".mkd-card__title")), el: w.dataset.el, ...b,
        active: w.dataset.state !== "inactive", close: getComputedStyle(header, "::before").backgroundImage.includes("rgb(200, 38, 28)"),
        onTop: [[b.left + 80, b.top + 6], [b.right - 30, b.top + 6], [b.left + 6, b.bottom - 6], [b.right - 6, b.bottom - 6]]
          .every(([x, y]) => probe(x, y)) };
    }) : [];
    const dock = frame.querySelector('.mkd-toolbar[data-el="Dock"]');
    const items = dock ? [...dock.querySelectorAll(':scope > .mkd-button[data-el="DockItem"]')] : [];
    return {
      frame: { clientWidth: frame.clientWidth, clientHeight: frame.clientHeight },
      screen: box(frame.querySelector(".mkd-screen")),
      desktopImage: desktop && getComputedStyle(desktop).backgroundImage,
      bar: bar && box(bar),
      menus: menus.map((m) => [m.dataset.el, text(m.querySelector(".mkd-menu__trigger"))]),
      apple: apple && { first: menus[0] === apple, open: apple.dataset.open === "true",
        items: [...apple.querySelectorAll(":scope > .mkd-menu__popup > .mkd-menuitem")].map((i) => text(i.querySelector(".mkd-menuitem__label"))) },
      logo: logo ? { ...box(logo), mask: ls.maskImage || ls.webkitMaskImage, image: ls.backgroundImage, bg: ls.backgroundColor } : null,
      app: appMenu && { second: menus[1] === appMenu, label: text(appMenu.querySelector(".mkd-menu__trigger")),
        weight: getComputedStyle(appMenu.querySelector(".mkd-menu__trigger")).fontWeight },
      windows,
      disks: [...frame.querySelectorAll('.mkd-label[data-el="DiskIcon"]')].map((i) => ({ name: text(i.querySelector(".mkd-label__title")), icon: icon(i), ...box(i) })),
      dock: dock && { ...box(dock), items: items.map((i) => ({ name: i.getAttribute("aria-label"), icon: icon(i),
        running: i.dataset.state === "running", tile: getComputedStyle(i.querySelector(".mkd-button__icon")).backgroundImage })) },
      sources: [...frame.querySelectorAll('[data-el="SourceItem"]')].map((i) => [text(i), icon(i)]),
      round: [...frame.querySelectorAll('.mkd-button[data-el="RoundButton"]')].map(icon),
      lcd: !!frame.querySelector('[data-el="StatusDisplay"]'),
      bookmarks: [...frame.querySelectorAll('[data-el="Bookmark"]')].map(text),
      drawer: box(frame.querySelector('[data-el="Drawer"]')),
    };
  };
  return { desktop: screen(host("aqua-desktop")), running: screen(host("aqua-running")), itunes: screen(host("aqua-itunes")),
    safari: screen(host("aqua-safari")) };
}

test("TC-2: aqua shows the Finder with the Apple menu, Mail, Safari and iTunes running, iTunes and Safari, under the blue Apple logo (R-PACK-008 C10, C11, C32, C33)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1400, height: 1000 });
  const errors = await open(page, "#pack=aqua&tab=examples");
  const summary = await renderPack(page, "aqua");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  // the pack's own examples first, in index order
  expect(summary.patterns.slice(0, 4)).toEqual(["aqua-desktop", "aqua-running", "aqua-itunes", "aqua-safari"]);
  await page.evaluate(() => window.packGallery.tab("examples"));
  const front = { desktop: "Finder", running: "Mail", itunes: "iTunes", safari: "Safari" };
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    const s = await page.evaluate(readAquaSystem);
    const light = appearance === "light";
    for (const [id, x] of Object.entries(s)) {
      const at = `${appearance} ${id}`;
      // the whole 1024 x 768 screen, the wave desktop, the menu bar across its top
      expect(x.frame, at).toEqual({ clientWidth: 1024, clientHeight: 768 });
      expect(x.desktopImage, at).toContain("gradient");
      expect(x.bar.top, at).toBeCloseTo(x.screen.top, 0);
      expect(x.bar.width, at).toBeCloseTo(1024, 0);
      expect(x.bar.height, at).toBeCloseTo(22, 0);
      // the Apple menu first, its blue gel Apple logo masked from SVG (graphite in the dark appearance; white on the
      // highlight while the menu is pulled down)
      expect(x.apple.first, at).toBe(true);
      expect(x.logo.mask, at).toContain("data:image/svg+xml");
      expect(x.logo.width, at).toBeGreaterThanOrEqual(13);
      if (x.apple.open) expect(x.logo.bg, at).toBe("rgb(255, 255, 255)");
      else if (light) for (const c of AQ_LOGO) expect(x.logo.image, at).toContain(c);
      else for (const c of AQ_LOGO) expect(x.logo.image, at).not.toContain(c);
      // the application menu next, the frontmost application's name in bold
      expect(x.app, at).toMatchObject({ second: true, label: front[id] });
      expect(Number(x.app.weight), at).toBeGreaterThanOrEqual(700);
      // every window inside the screen below the menu bar; exactly one active and on top, its close button red,
      // the inactive ones' grey
      for (const w of x.windows) {
        const wt = `${at} ${w.title}`;
        expect(w.left, wt).toBeGreaterThanOrEqual(x.screen.left - 0.5);
        expect(w.right, wt).toBeLessThanOrEqual(x.screen.right + 0.5);
        expect(w.top, wt).toBeGreaterThanOrEqual(x.bar.bottom - 0.5);
        expect(w.bottom, wt).toBeLessThanOrEqual(x.screen.bottom + 0.5);
        expect(w.close, wt).toBe(w.active && light);
      }
      const active = x.windows.filter((w) => w.active);
      expect(active.length, at).toBe(1);
      expect(active[0].onTop, at).toBe(true);
      // the hard disk at the top of the right edge, the Dock centred along the bottom, the Trash last
      expect(x.disks[0], at).toMatchObject({ name: "Macintosh HD", icon: "aqua:hardDisk" });
      expect(x.disks[0].right, at).toBeGreaterThan(x.screen.right - 30);
      expect(x.disks[0].top, at).toBeLessThan(x.bar.bottom + 30);
      expect(x.dock.bottom, at).toBeCloseTo(x.screen.bottom, 0);
      expect(Math.abs((x.dock.left + x.dock.right) / 2 - (x.screen.left + x.screen.right) / 2), at).toBeLessThan(2);
      expect(x.dock.items.length, at).toBeGreaterThanOrEqual(8);
      expect(x.dock.items[0], at).toMatchObject({ name: "Finder", icon: "aqua:finder", running: true });
      expect(x.dock.items.at(-1), at).toMatchObject({ name: "Trash", icon: "aqua:trash" });
      // the Dock's icons are the pack's own pictures, without the glossy tile
      for (const i of x.dock.items) {
        expect(i.icon, `${at} ${i.name}`).toMatch(/^aqua:/);
        expect(i.tile, `${at} ${i.name}`).toBe("none");
      }
    }
    // the Finder: the Apple menu pulled down, Macintosh HD the only window, active
    const d = s.desktop;
    expect(d.menus.slice(2).map(([, t]) => t)).toEqual(["File", "Edit", "View", "Go", "Window", "Help"]);
    expect(d.apple.items).toEqual(["About This Mac", "Get Mac OS X Software…", "System Preferences…", "Dock", "Location",
      "Recent Items", "Force Quit…", "Sleep", "Restart…", "Shut Down…", "Log Out…"]);
    expect(d.windows.map((w) => [w.title, w.active])).toEqual([["Macintosh HD", true]]);
    // running: Mail's viewer with its mailbox drawer active in front of Safari and iTunes
    const r = s.running;
    expect(r.menus.slice(2).map(([, t]) => t)).toEqual(["File", "Edit", "View", "Mailbox", "Message", "Format", "Window", "Help"]);
    expect(r.windows.map((w) => [w.el, w.active])).toEqual([["MetalWindow", false], ["MetalWindow", false], ["Window", true]]);
    expect(r.windows[0].title).toBe("iTunes");
    expect(r.windows[2].title).toMatch(/^In/);
    expect(r.drawer).not.toBeNull();
    expect(r.lcd).toBe(true);
    for (const name of ["Finder", "Mail", "Safari", "iTunes"]) {
      expect(r.dock.items.find((i) => i.name === name)?.running, name).toBe(true);
    }
    // iTunes 4: its metal window with the transport buttons, the LCD and the Source list
    const t = s.itunes;
    expect(t.menus.slice(2).map(([, m]) => m)).toEqual(["File", "Edit", "Controls", "Visualizer", "Advanced", "Window", "Help"]);
    expect(t.windows.at(-1)).toMatchObject({ title: "iTunes", el: "MetalWindow", active: true });
    expect(t.round).toEqual(["aqua:previous", "aqua:pause", "aqua:next"]);
    expect(t.lcd).toBe(true);
    expect(t.sources.slice(0, 3)).toEqual([["Library", "aqua:library"], ["Radio", "aqua:radio"], ["Music Store", "aqua:musicStore"]]);
    for (const [name, i] of t.sources) expect(i, name).toMatch(/^aqua:/);
    // Safari 1.0: its metal window with the bookmarks bar, in front of a TextEdit document
    const f = s.safari;
    expect(f.menus.slice(2).map(([, m]) => m)).toEqual(["File", "Edit", "View", "History", "Bookmarks", "Window", "Help"]);
    expect(f.windows.map((w) => [w.el, w.active])).toEqual([["Window", false], ["MetalWindow", true]]);
    expect(f.windows[0].title).toBe("Untitled");
    expect(f.bookmarks.length).toBeGreaterThanOrEqual(4);
  }
  expect(errors).toEqual([]);
});

// winxp: Windows XP in the Luna Blue visual style on the 800 x 600 screen in 32-bit colour, as toastytech's Windows XP
// screenshots show it (R-PACK-008 C10, C11, C34, C35)
const XP_LOGO = ["rgb(255, 110, 19)", "rgb(143, 218, 11)", "rgb(80, 120, 255)", "rgb(254, 205, 11)"];
const XP_SKY = "rgb(44, 101, 232)";
const XP_HILL = "rgb(122, 161, 46)";

/** Geometry and computed styles of the winxp system examples, read in the page. */
function readWinXPSystem() {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const host = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`)?.shadowRoot;
  const text = (e) => e?.textContent.trim();
  const icon = (e) => e?.querySelector("[data-icon]")?.getAttribute("data-icon") ?? null;
  const logoOf = (l) => {
    if (!l) return null;
    const s = getComputedStyle(l);
    return { ...box(l), mask: s.maskImage || s.webkitMaskImage, image: s.backgroundImage };
  };
  const screen = (r) => {
    const frame = r?.querySelector(".mkd-frame");
    if (!frame) return null;
    frame.scrollIntoView({ block: "center" });  // elementFromPoint sees only the viewport
    const desktop = frame.querySelector('.mkd-canvas[data-el="Desktop"]');
    const windows = desktop ? [...desktop.querySelectorAll(':scope > .mkd-card:is([data-el="Window"], [data-el="MediaPlayer"])')].map((w) => {
      const header = w.querySelector(":scope > .mkd-card__header");
      const b = box(w);
      const probe = (x, y) => w.contains(r.elementFromPoint(x, y));
      return { title: w.dataset.el === "MediaPlayer" ? w.getAttribute("aria-label") ?? text(header?.querySelector(".mkd-card__title")) : text(header.querySelector(".mkd-card__title")),
        el: w.dataset.el, ...b, active: w.dataset.variant !== "inactive", icon: icon(header),
        menus: [...w.querySelectorAll(':scope > .mkd-card__body > .mkd-toolbar[data-el="MenuBar"] > .mkd-button')].map(text),
        throbber: logoOf(w.querySelector('[data-el="Throbber"] svg[data-icon="winxp:windowsLogo"]')),
        onTop: [[b.left + 40, b.top + 12], [b.right - 90, b.top + 12], [b.left + 24, b.bottom - 24], [b.right - 24, b.bottom - 24]]
          .every(([x, y]) => probe(x, y)) };
    }) : [];
    const taskbar = frame.querySelector('.mkd-hstack[data-el="Taskbar"]');
    const start = taskbar?.querySelector('.mkd-button[data-el="StartButton"]');
    const menu = frame.querySelector('.mkd-card[data-el="StartMenu"]');
    const cascade = frame.querySelector('[data-el="CascadeMenu"]');
    return {
      frame: { clientWidth: frame.clientWidth, clientHeight: frame.clientHeight },
      screen: box(frame.querySelector(".mkd-screen")),
      desktopImage: desktop && getComputedStyle(desktop).backgroundImage,
      windows,
      taskbar: taskbar && { ...box(taskbar), image: getComputedStyle(taskbar).backgroundImage,
        buttons: [...taskbar.querySelectorAll('.mkd-button[data-el="TaskbarButton"]')].map((b) => ({ label: text(b),
          pressed: b.dataset.selected === "true", icon: icon(b) })),
        clock: text(taskbar.querySelector('[data-el="Clock"]')),
        tray: box(taskbar.querySelector('[data-el="NotificationArea"]')) },
      start: start && { ...box(start), label: text(start), pressed: start.dataset.selected === "true",
        first: taskbar.firstElementChild === start, image: getComputedStyle(start).backgroundImage },
      logo: logoOf(start?.querySelector('svg[data-icon="winxp:windowsLogo"]')),
      menu: menu && { ...box(menu), user: text(menu.querySelector(".mkd-card__title")),
        programs: [...menu.querySelectorAll('[data-el="StartMenuPrograms"] .mkd-listitem[data-el="StartMenuItem"]')].map((i) => [text(i.querySelector(".mkd-listitem__title")), icon(i)]),
        places: [...menu.querySelectorAll('[data-el="StartMenuPlaces"] .mkd-listitem[data-el="StartMenuItem"]')].map((i) => [text(i.querySelector(".mkd-listitem__title")), icon(i)]),
        actions: [...menu.querySelectorAll('.mkd-card__actions .mkd-button')].map((b) => [text(b), icon(b)]) },
      cascade: cascade && { ...box(cascade), items: [...cascade.querySelectorAll(".mkd-menuitem")].map((i) => [text(i.querySelector(".mkd-menuitem__label")), icon(i)]),
        logos: [...cascade.querySelectorAll('svg[data-icon="winxp:windowsLogo"]')].map(logoOf) },
      icons: [...frame.querySelectorAll('.mkd-label[data-el="DesktopIcon"]')].map((i) => ({ name: text(i.querySelector(".mkd-label__title")), icon: icon(i), ...box(i) })),
      files: [...frame.querySelectorAll('.mkd-label[data-el="FileIcon"]')].map(icon),
      groups: [...frame.querySelectorAll('[data-el="GroupHeader"]')].map(text),
      sections: [...frame.querySelectorAll('[data-el="TaskPaneSection"]')].map((s) => text(s.querySelector(".mkd-accordion__title, summary, .mkd-accordion__header"))),
      tasks: [...frame.querySelectorAll('[data-el="PlayerTask"]')].map((t) => [text(t), t.dataset.selected === "true"]),
      playerLogo: logoOf(frame.querySelector('[data-el="PlayerTaskList"] svg[data-icon="winxp:windowsLogo"]')),
      transport: [...frame.querySelectorAll('.mkd-button[data-el="TransportButton"]')].map(icon),
      nowPlaying: box(frame.querySelector('[data-el="NowPlaying"]')),
      nowPlayingBg: frame.querySelector('[data-el="NowPlaying"]') && getComputedStyle(frame.querySelector('[data-el="NowPlaying"]')).backgroundColor,
      playlist: [...frame.querySelectorAll('[data-el="PlaylistItem"]')].map(text),
      status: text(frame.querySelector('[data-el="PlayerStatus"]')),
      folders: [...frame.querySelectorAll('[data-el="TreeViewItem"]')].map((i) => icon(i)),
      toolbar: [...frame.querySelectorAll('.mkd-button[data-el="ToolBarButton"]')].map((b) => [text(b), icon(b)]),
      folderBar: text(frame.querySelector('[data-el="FolderBar"]')),
      preview: !!frame.querySelector('[data-el="PreviewPane"]'),
      tools: [...frame.querySelectorAll('.mkd-button[data-el="PaintTool"]')].map(icon),
      swatches: frame.querySelectorAll('[data-el="ColorBox"] .mkd-swatches__swatch').length,
    };
  };
  return { desktop: screen(host("winxp-desktop")), running: screen(host("winxp-running")), player: screen(host("winxp-media-player")),
    mail: screen(host("winxp-outlook-express")), paint: screen(host("winxp-paint")) };
}

test("TC-2: winxp shows the Luna desktop with the Start menu and All Programs, My Computer, Windows Media Player and Outlook Express running, and Paint, under the Windows flag (R-PACK-008 C10, C11, C34, C35)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1400, height: 1000 });
  const errors = await open(page, "#pack=winxp&tab=examples");
  const summary = await renderPack(page, "winxp");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  // the pack's own examples first, in index order
  expect(summary.patterns.slice(0, 5)).toEqual(["winxp-desktop", "winxp-running", "winxp-media-player", "winxp-outlook-express", "winxp-paint"]);
  await page.evaluate(() => window.packGallery.tab("examples"));
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    const s = await page.evaluate(readWinXPSystem);
    const light = appearance === "light";
    for (const [id, x] of Object.entries(s)) {
      const at = `${appearance} ${id}`;
      // the whole 800 x 600 screen: the hill and sky drawn in the stylesheet (dusk in dark), the taskbar along its bottom
      expect(x.frame, at).toEqual({ clientWidth: 800, clientHeight: 600 });
      expect(x.desktopImage, at).toContain("gradient");
      if (light) for (const c of [XP_SKY, XP_HILL]) expect(x.desktopImage, at).toContain(c);
      else for (const c of [XP_SKY, XP_HILL]) expect(x.desktopImage, at).not.toContain(c);
      expect(x.taskbar.bottom, at).toBeCloseTo(x.screen.bottom, 0);
      expect(x.taskbar.height, at).toBeCloseTo(30, 0);
      expect(x.taskbar.width, at).toBeCloseTo(800, 0);
      expect(x.taskbar.image, at).toContain("gradient");
      expect(x.taskbar.clock, at).toMatch(/^\d{1,2}:\d\d [AP]M$/);
      expect(x.taskbar.tray.right, at).toBeCloseTo(x.screen.right, 0);
      // the green start button first, the Windows flag masked from SVG in red, green, blue and yellow
      expect(x.start, at).toMatchObject({ label: "start", first: true });
      expect(x.start.left, at).toBeCloseTo(x.screen.left, 0);
      expect(x.logo.mask, at).toContain("data:image/svg+xml");
      expect(x.logo.width, at).toBeGreaterThanOrEqual(18);
      for (const c of XP_LOGO) expect(x.logo.image, at).toContain(c);
      // every window inside the desktop above the taskbar; at most one active and on top; one taskbar button per
      // window in order, the active window's pressed, each with the window's own icon
      for (const w of x.windows) {
        const wt = `${at} ${w.title}`;
        expect(w.left, wt).toBeGreaterThanOrEqual(x.screen.left - 0.5);
        expect(w.right, wt).toBeLessThanOrEqual(x.screen.right + 0.5);
        expect(w.top, wt).toBeGreaterThanOrEqual(x.screen.top - 0.5);
        expect(w.bottom, wt).toBeLessThanOrEqual(x.taskbar.top + 0.5);
        if (w.el === "Window") expect(w.icon, wt).toMatch(/^winxp:/);
      }
      const active = x.windows.filter((w) => w.active);
      expect(active.length, at).toBeLessThanOrEqual(1);
      for (const w of active) expect(w.onTop, `${at} ${w.title}`).toBe(true);
      expect(x.taskbar.buttons.map((b) => b.label), at).toEqual(x.windows.map((w) => w.title));
      expect(x.taskbar.buttons.filter((b) => b.pressed).map((b) => b.label), at).toEqual(active.map((w) => w.title));
      for (const b of x.taskbar.buttons) expect(b.icon, `${at} ${b.label}`).toMatch(/^winxp:/);
      // the Recycle Bin at the bottom right of the desktop
      const bin = x.icons.find((i) => i.name === "Recycle Bin");
      expect(bin?.icon, at).toBe("winxp:recycleBin");
      expect(bin.right, at).toBeGreaterThan(x.screen.right - 60);
      expect(bin.bottom, at).toBeGreaterThan(x.taskbar.top - 60);
    }
    // the desktop: the Start menu open over My Computer (inactive), All Programs open with Windows Update under the flag
    const d = s.desktop;
    expect(d.start.pressed).toBe(true);
    expect(d.windows.map((w) => [w.title, w.active])).toEqual([["My Computer", false]]);
    expect(d.windows[0].menus).toEqual(["File", "Edit", "View", "Favorites", "Tools", "Help"]);
    expect(d.windows[0].throbber.mask).toContain("data:image/svg+xml");
    expect(d.sections).toEqual(["System Tasks", "Other Places", "Details"]);
    expect(d.groups).toEqual(["Files Stored on This Computer", "Hard Disk Drives", "Devices with Removable Storage"]);
    for (const f of d.files) expect(f).toMatch(/^winxp:/);
    expect(d.menu.left).toBeCloseTo(d.screen.left, 0);
    expect(d.menu.bottom).toBeCloseTo(d.taskbar.top, 0);
    expect(d.menu.programs.slice(0, 2)).toEqual([["Internet", "winxp:internet"], ["E-mail", "winxp:email"]]);
    expect(d.menu.places).toEqual([["My Documents", "winxp:myDocuments"], ["My Recent Documents", "winxp:recentDocuments"],
      ["My Pictures", "winxp:myPictures"], ["My Music", "winxp:myMusic"], ["My Computer", "winxp:computer"],
      ["Control Panel", "winxp:controlPanel"], ["Printers and Faxes", "winxp:printer"], ["Help and Support", "winxp:help"],
      ["Search", "winxp:find"], ["Run...", "winxp:run"]]);
    expect(d.menu.actions).toEqual([["Log Off", "winxp:logOff"], ["Turn Off Computer", "winxp:turnOff"]]);
    expect(d.cascade.items.slice(0, 2)).toEqual([["Windows Catalog", "winxp:windowsLogo"], ["Windows Update", "winxp:windowsLogo"]]);
    for (const [name, i] of d.cascade.items) expect(i, name).toMatch(/^winxp:/);
    for (const l of d.cascade.logos) for (const c of XP_LOGO) expect(l.image).toContain(c);
    expect(d.cascade.left).toBeGreaterThan(d.menu.left + 150);
    // running: My Computer and Windows Media Player inactive behind Outlook Express
    const r = s.running;
    expect(r.start.pressed).toBe(false);
    expect(r.windows.map((w) => [w.title, w.el, w.active])).toEqual([["My Computer", "Window", false],
      ["Windows Media Player", "MediaPlayer", false], ["Inbox - Outlook Express", "Window", true]]);
    expect(r.folderBar).toBe("Inbox");
    expect(r.preview).toBe(true);
    // Windows Media Player 8: its own skin, the task list with the flag, the black Now Playing pane and the transport
    const p = s.player;
    expect(p.windows.map((w) => [w.title, w.el, w.active])).toEqual([["Windows Media Player", "MediaPlayer", true]]);
    expect(p.tasks).toEqual([["Now Playing", true], ["Media Guide", false], ["Copy from CD", false], ["Media Library", false],
      ["Radio Tuner", false], ["Copy to CD or Device", false], ["Skin Chooser", false]]);
    for (const c of XP_LOGO) expect(p.playerLogo.image).toContain(c);
    expect(p.nowPlayingBg).toBe("rgb(0, 0, 0)");
    expect(p.playlist.length).toBeGreaterThanOrEqual(3);
    expect(p.status).toContain("Ready");
    expect(p.transport.slice(0, 4)).toEqual(["winxp:play", "winxp:stop", "winxp:previous", "winxp:next"]);
    // Outlook Express 6: its menus, toolbar of its own icons, the folder bar, folders, the message list and preview
    const m = s.mail;
    expect(m.windows.map((w) => [w.title, w.active])).toEqual([["Inbox - Outlook Express", true]]);
    expect(m.windows[0].menus).toEqual(["File", "Edit", "View", "Tools", "Message", "Help"]);
    expect(m.toolbar.map(([t]) => t)).toEqual(["Create Mail", "Reply", "Reply All", "Forward", "Print", "Delete", "Send/Recv",
      "Addresses", "Find"]);
    for (const [t, i] of m.toolbar) expect(i, t).toMatch(/^winxp:/);
    expect(m.folderBar).toBe("Inbox");
    for (const i of m.folders) expect(i).toMatch(/^winxp:/);
    expect(m.preview).toBe(true);
    // Paint: its menus, sixteen tools of its own, 28 colours
    const t = s.paint;
    expect(t.windows.map((w) => [w.title, w.active])).toEqual([["untitled - Paint", true]]);
    expect(t.windows[0].menus).toEqual(["File", "Edit", "View", "Image", "Colors", "Help"]);
    expect(t.tools.length).toBe(16);
    for (const i of t.tools) expect(i).toMatch(/^winxp:/);
    expect(t.swatches).toBe(28);
  }
  expect(errors).toEqual([]);
});

// vista: Windows Vista with Aero on the 1024 x 768 screen in 32-bit colour, as toastytech's Windows Vista screenshots
// show it (R-PACK-008 C10, C11, C36, C37)
const VISTA_LOGO = ["rgb(205, 71, 30)", "rgb(128, 174, 59)", "rgb(74, 163, 213)", "rgb(251, 200, 43)"];
const VISTA_AURORA = ["rgb(11, 61, 79)", "rgb(142, 211, 74)"];

/** Geometry and computed styles of the vista system examples, read in the page. */
function readVistaSystem() {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const host = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`)?.shadowRoot;
  const text = (e) => e?.textContent.trim();
  const icon = (e) => e?.querySelector("[data-icon]")?.getAttribute("data-icon") ?? null;
  const logoOf = (l) => {
    if (!l) return null;
    const s = getComputedStyle(l);
    return { ...box(l), mask: s.maskImage || s.webkitMaskImage, image: s.backgroundImage };
  };
  const screen = (r) => {
    const frame = r?.querySelector(".mkd-frame");
    if (!frame) return null;
    frame.scrollIntoView({ block: "center" });  // elementFromPoint sees only the viewport
    const desktop = frame.querySelector('.mkd-canvas[data-el="Desktop"]');
    const windows = desktop ? [...desktop.querySelectorAll(':scope > .mkd-card:is([data-el="Window"], [data-el="MediaPlayer"])')].map((w) => {
      const header = w.querySelector(":scope > .mkd-card__header");
      const b = box(w);
      const probe = (x, y) => w.contains(r.elementFromPoint(x, y));
      return { title: text(header?.querySelector(".mkd-card__title")), el: w.dataset.el, ...b,
        active: w.dataset.variant !== "inactive", icon: icon(header),
        menus: [...w.querySelectorAll('.mkd-toolbar[data-el="MenuBar"] > .mkd-button')].map(text),
        onTop: [[b.left + 40, b.top + 14], [b.right - 120, b.top + 14], [b.left + 24, b.bottom - 24], [b.right - 24, b.bottom - 24]]
          .every(([x, y]) => probe(x, y)) };
    }) : [];
    const taskbar = frame.querySelector('.mkd-hstack[data-el="Taskbar"]');
    const orb = taskbar?.querySelector('.mkd-button[data-el="StartOrb"]');
    const menu = frame.querySelector('.mkd-card[data-el="StartMenu"]');
    const sidebar = frame.querySelector('[data-el="GadgetSidebar"]');
    return {
      frame: { clientWidth: frame.clientWidth, clientHeight: frame.clientHeight },
      screen: box(frame.querySelector(".mkd-screen")),
      desktopImage: desktop && getComputedStyle(desktop).backgroundImage,
      windows,
      taskbar: taskbar && { ...box(taskbar), image: getComputedStyle(taskbar).backgroundImage,
        buttons: [...taskbar.querySelectorAll('.mkd-button[data-el="TaskbarButton"]')].map((b) => ({ label: text(b),
          pressed: b.dataset.selected === "true", icon: icon(b) })),
        quick: [...taskbar.querySelectorAll('[data-el="QuickLaunch"] [data-icon]')].map((i) => i.getAttribute("data-icon")),
        clock: text(taskbar.querySelector('[data-el="Clock"]')),
        tray: box(taskbar.querySelector('[data-el="NotificationArea"]')) },
      orb: orb && { ...box(orb), pressed: orb.dataset.selected === "true", first: taskbar.firstElementChild === orb,
        image: getComputedStyle(orb).backgroundImage },
      logo: logoOf(orb?.querySelector('svg[data-icon="vista:windowsLogo"]')),
      sidebar: sidebar && { ...box(sidebar), clock: !!sidebar.querySelector('[data-el="ClockGadget"]'),
        slides: !!sidebar.querySelector('[data-el="SlideShowGadget"] [data-el="Thumbnail"]'),
        feed: text(sidebar.querySelector('[data-el="FeedGadget"]')) },
      menu: menu && { ...box(menu), picture: icon(menu.querySelector(":scope > .mkd-card__header")),
        programs: [...menu.querySelectorAll('[data-el="StartMenuPrograms"] .mkd-listitem[data-el="StartMenuItem"]')].map((i) => [text(i.querySelector(".mkd-listitem__title")), icon(i)]),
        places: [...menu.querySelectorAll('[data-el="StartMenuPlaces"] .mkd-listitem[data-el="StartMenuItem"]')].map((i) => [text(i.querySelector(".mkd-listitem__title")), icon(i.querySelector(".mkd-listitem__leading"))]),
        power: [...menu.querySelectorAll('[data-el="StartMenuPlaces"] .mkd-button')].map(icon),
        search: !!menu.querySelector('[data-el="StartSearch"]') },
      icons: [...frame.querySelectorAll('.mkd-label[data-el="DesktopIcon"]')].map((i) => ({ name: text(i.querySelector(".mkd-label__title")), icon: icon(i), ...box(i) })),
      groups: [...frame.querySelectorAll('[data-el="GroupHeader"]')].map(text),
      drives: [...frame.querySelectorAll('[data-el="DriveTile"]')].map((d) => [text(d.querySelector(".mkd-listitem__title")), icon(d)]),
      links: [...frame.querySelectorAll('[data-el="FavoriteLink"]')].map(icon),
      commands: [...frame.querySelectorAll('.mkd-button[data-el="CommandButton"]')].map((b) => [text(b), icon(b)]),
      tabs: [...frame.querySelectorAll('[data-el="PlayerTab"]')].map((t) => [text(t), t.dataset.selected === "true"]),
      transport: [...frame.querySelectorAll('.mkd-button[data-el="TransportButton"]')].map((b) => [icon(b), b.dataset.variant]),
      thumbnails: frame.querySelectorAll('[data-el="Thumbnail"]').length,
      thumbImage: (() => { const t = frame.querySelector('[data-el="Thumbnail"]'); return t ? getComputedStyle(t, "::before").backgroundImage : null; })(),
      playlist: [...frame.querySelectorAll('[data-el="PlaylistItem"]')].map(text),
      folders: [...frame.querySelectorAll('[data-el="TreeViewItem"]')].map(icon),
      toolbar: [...frame.querySelectorAll('.mkd-button[data-el="ToolBarButton"]')].map((b) => [text(b), icon(b)]),
      preview: !!frame.querySelector('[data-el="PreviewPane"]'),
    };
  };
  return { desktop: screen(host("vista-desktop")), running: screen(host("vista-running")), player: screen(host("vista-media-player")),
    gallery: screen(host("vista-photo-gallery")), mail: screen(host("vista-mail")) };
}

test("TC-2: vista shows the Aero desktop with the Start menu and the Sidebar, Explorer, Windows Media Player 11, Windows Photo Gallery and Windows Mail, under the Windows logo (R-PACK-008 C10, C11, C36, C37)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1500, height: 1100 });
  const errors = await open(page, "#pack=vista&tab=examples");
  const summary = await renderPack(page, "vista");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  // the pack's own examples first, in index order
  expect(summary.patterns.slice(0, 5)).toEqual(["vista-desktop", "vista-running", "vista-media-player", "vista-photo-gallery", "vista-mail"]);
  await page.evaluate(() => window.packGallery.tab("examples"));
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    const s = await page.evaluate(readVistaSystem);
    const light = appearance === "light";
    for (const [id, x] of Object.entries(s)) {
      const at = `${appearance} ${id}`;
      // the whole 1024 x 768 screen: the aurora drawn in the stylesheet (darker in dark), the taskbar along its bottom
      expect(x.frame, at).toEqual({ clientWidth: 1024, clientHeight: 768 });
      expect(x.desktopImage, at).toContain("gradient");
      if (light) for (const c of VISTA_AURORA) expect(x.desktopImage, at).toContain(c);
      else for (const c of VISTA_AURORA) expect(x.desktopImage, at).not.toContain(c);
      expect(x.taskbar.bottom, at).toBeCloseTo(x.screen.bottom, 0);
      expect(x.taskbar.height, at).toBeCloseTo(30, 0);
      expect(x.taskbar.width, at).toBeCloseTo(1024, 0);
      expect(x.taskbar.image, at).toContain("gradient");
      expect(x.taskbar.clock, at).toMatch(/^\d{1,2}:\d\d [AP]M$/);
      expect(x.taskbar.tray.right, at).toBeCloseTo(x.screen.right, 0);
      expect(x.taskbar.quick.length, at).toBeGreaterThanOrEqual(2);
      for (const q of x.taskbar.quick) expect(q, at).toMatch(/^vista:/);
      // the round Start orb first, the Windows flag masked from SVG in red, green, blue and yellow
      expect(x.orb.first, at).toBe(true);
      expect(x.orb.left, at).toBeLessThan(x.screen.left + 8);
      expect(x.orb.width, at).toBeCloseTo(x.orb.height, 0);
      expect(x.orb.image, at).toContain("radial-gradient");
      expect(x.logo.mask, at).toContain("data:image/svg+xml");
      expect(x.logo.width, at).toBeGreaterThanOrEqual(18);
      for (const c of VISTA_LOGO) expect(x.logo.image, at).toContain(c);
      // the Sidebar along the right edge with the clock, a slide show and the feed headlines
      expect(x.sidebar.right, at).toBeCloseTo(x.screen.right, 0);
      expect(x.sidebar.bottom, at).toBeLessThanOrEqual(x.taskbar.top + 0.5);
      expect([x.sidebar.clock, x.sidebar.slides, x.sidebar.feed], at).toEqual([true, true, "View headlines"]);
      // every window inside the desktop left of the Sidebar and above the taskbar; at most one active and on top;
      // one taskbar button per window in order, the active window's pressed, each with the window's own icon
      for (const w of x.windows) {
        const wt = `${at} ${w.title}`;
        expect(w.left, wt).toBeGreaterThanOrEqual(x.screen.left - 0.5);
        expect(w.right, wt).toBeLessThanOrEqual(x.sidebar.left + 0.5);
        expect(w.top, wt).toBeGreaterThanOrEqual(x.screen.top - 0.5);
        expect(w.bottom, wt).toBeLessThanOrEqual(x.taskbar.top + 0.5);
        if (w.el === "Window") expect(w.icon, wt).toMatch(/^vista:/);
      }
      const active = x.windows.filter((w) => w.active);
      expect(active.length, at).toBeLessThanOrEqual(1);
      for (const w of active) expect(w.onTop, `${at} ${w.title}`).toBe(true);
      expect(x.taskbar.buttons.map((b) => b.label), at).toEqual(x.windows.map((w) => w.title));
      expect(x.taskbar.buttons.filter((b) => b.pressed).map((b) => b.label), at).toEqual(active.map((w) => w.title));
      for (const b of x.taskbar.buttons) expect(b.icon, `${at} ${b.label}`).toMatch(/^vista:/);
      // the Recycle Bin at the top left of the desktop
      const bin = x.icons.find((i) => i.name === "Recycle Bin");
      expect(bin?.icon, at).toBe("vista:recycleBin");
      expect(bin.left, at).toBeLessThan(x.screen.left + 40);
      expect(bin.top, at).toBeLessThan(x.screen.top + 40);
    }
    // the desktop: the Start menu open over Computer (inactive), the orb pressed
    const d = s.desktop;
    expect(d.orb.pressed).toBe(true);
    expect(d.windows.map((w) => [w.title, w.active])).toEqual([["Computer", false]]);
    expect(d.links).toEqual(["vista:documents", "vista:pictures", "vista:music"]);
    expect(d.commands.slice(0, 3)).toEqual([["Organize", "vista:organize"], ["Views", "vista:views"],
      ["System properties", "vista:systemProperties"]]);
    expect(d.groups).toEqual(["Hard Disk Drives (1)", "Devices with Removable Storage (1)"]);
    expect(d.drives).toEqual([["Local Disk (C:)", "vista:drive"], ["DVD Drive (D:)", "vista:dvdDrive"]]);
    expect(d.menu.left).toBeCloseTo(d.screen.left, 0);
    expect(d.menu.bottom).toBeCloseTo(d.taskbar.top, 0);
    expect(d.menu.picture).toBe("vista:userPicture");
    expect(d.menu.programs.slice(0, 2)).toEqual([["Internet", "vista:internet"], ["E-mail", "vista:email"]]);
    for (const [name, i] of d.menu.programs) expect(i, name).toMatch(/^vista:/);
    expect(d.menu.places.map(([t]) => t)).toEqual(["Nathan", "Documents", "Pictures", "Music", "Games", "Search", "Recent Items",
      "Computer", "Network", "Connect To", "Control Panel", "Default Programs", "Help and Support"]);
    for (const [name, i] of d.menu.places) expect(i, name).toBe(null);
    expect(d.menu.power).toEqual(["vista:powerOff", "vista:padlock", "vista:arrowRight"]);
    expect(d.menu.search).toBe(true);
    // running: Pictures and Windows Media Player inactive behind Windows Photo Gallery
    const r = s.running;
    expect(r.orb.pressed).toBe(false);
    expect(r.windows.map((w) => [w.title, w.el, w.active])).toEqual([["Pictures", "Window", false],
      ["Windows Media Player", "MediaPlayer", false], ["All Pictures and Videos - Windows Photo Gallery", "Window", true]]);
    expect(r.thumbnails).toBeGreaterThanOrEqual(6);
    expect(r.thumbImage).toContain("gradient");
    // Windows Media Player 11: the six tabs with Library chosen, the library in album view and the round Pause
    const p = s.player;
    expect(p.windows.map((w) => [w.title, w.el, w.active])).toEqual([["Windows Media Player", "MediaPlayer", true]]);
    expect(p.tabs).toEqual([["Now Playing", false], ["Library", true], ["Rip", false], ["Burn", false], ["Sync", false],
      ["Media Guide", false]]);
    expect(p.transport.map(([i]) => i)).toEqual(["vista:shuffle", "vista:repeat", "vista:stop", "vista:previous", "vista:pause",
      "vista:next", "vista:mute"]);
    expect(p.transport[4][1]).toBe("large");
    expect(p.playlist.length).toBeGreaterThanOrEqual(3);
    for (const i of p.folders) expect(i).toMatch(/^vista:/);
    // Windows Photo Gallery: its command bar of own icons, the tree, the pictures and the round slide-show button
    const g = s.gallery;
    expect(g.windows.map((w) => [w.title, w.active])).toEqual([["All Pictures and Videos - Windows Photo Gallery", true]]);
    expect(g.commands.map(([t]) => t)).toEqual(["File", "Fix", "Info", "Print", "E-mail", "Burn", "Make a Movie", "Open"]);
    for (const [t, i] of g.commands.slice(1)) expect(i, t).toMatch(/^vista:/);
    for (const i of g.folders) expect(i).toMatch(/^vista:/);
    expect(g.thumbnails).toBeGreaterThanOrEqual(8);
    expect(g.transport.map(([i]) => i)).toEqual(["vista:zoomGlass", "vista:actualSize", "vista:previous", "vista:slideShow",
      "vista:next", "vista:rotateLeft", "vista:rotateRight", "vista:wmDelete"]);
    // Windows Mail: its menus, toolbar of own icons, folders and the preview
    const m = s.mail;
    expect(m.windows.map((w) => [w.title, w.active])).toEqual([["Inbox - Windows Mail", true]]);
    expect(m.windows[0].menus).toEqual(["File", "Edit", "View", "Tools", "Message", "Help"]);
    expect(m.toolbar.map(([t]) => t)).toEqual(["Create Mail", "Reply", "Reply All", "Forward", "Send/Receive", "Contacts",
      "Windows Calendar"]);
    for (const [t, i] of m.toolbar) expect(i, t).toMatch(/^vista:/);
    for (const i of m.folders) expect(i).toMatch(/^vista:/);
    expect(m.preview).toBe(true);
  }
  expect(errors).toEqual([]);
});
