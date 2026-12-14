// The retro pack beos in a browser, as its requirement's test cases name it: the pack's examples and element
// samples are rendered through the gallery page (pages/packs.html) and checked through computed styles and
// geometry. Expected colours are written by hand from the requirement's clauses.
import { expect, test } from "@playwright/test";
import { open, renderPack } from "./gallery-helpers.mjs";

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
