// The retro pack riscos in a browser, as its requirement's test cases name it: the pack's examples and element
// samples are rendered through the gallery page (pages/packs.html) and checked through computed styles and
// geometry. Expected colours are written by hand from the requirement's clauses.
import { expect, test } from "@playwright/test";
import { open, renderPack } from "./gallery-helpers.mjs";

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
