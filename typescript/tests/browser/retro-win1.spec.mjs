// The retro pack win1 in a browser, as its requirement's test cases name it: the pack's examples and element
// samples are rendered through the gallery page (pages/packs.html) and checked through computed styles and
// geometry. Expected colours are written by hand from the requirement's clauses.
import { expect, test } from "@playwright/test";
import { open, renderPack } from "./gallery-helpers.mjs";
import { colours } from "./retro-helpers.mjs";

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
