// The retro pack palm in a browser, as its requirement's test cases name it: the pack's examples and element
// samples are rendered through the gallery page (pages/packs.html) and checked through computed styles and
// geometry. Expected colours are written by hand from the requirement's clauses.
import { expect, test } from "@playwright/test";
import { open, renderPack } from "./gallery-helpers.mjs";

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
