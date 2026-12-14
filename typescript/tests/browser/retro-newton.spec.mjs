// The retro pack newton in a browser, as its requirement's test cases name it: the pack's examples and element
// samples are rendered through the gallery page (pages/packs.html) and checked through computed styles and
// geometry. Expected colours are written by hand from the requirement's clauses.
import { expect, test } from "@playwright/test";
import { open, renderPack } from "./gallery-helpers.mjs";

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
