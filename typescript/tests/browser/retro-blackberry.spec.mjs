// The retro pack blackberry in a browser, as its requirement's test cases name it: the pack's examples and element
// samples are rendered through the gallery page (pages/packs.html) and checked through computed styles and
// geometry. Expected colours are written by hand from the requirement's clauses.
import { expect, test } from "@playwright/test";
import { open, renderPack } from "./gallery-helpers.mjs";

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
