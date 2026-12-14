// The retro pack wince in a browser, as its requirement's test cases name it: the pack's examples and element
// samples are rendered through the gallery page (pages/packs.html) and checked through computed styles and
// geometry. Expected colours are written by hand from the requirement's clauses.
import { expect, test } from "@playwright/test";
import { open, renderPack } from "./gallery-helpers.mjs";
import { wideLetters, wideLettersLoaded } from "./wide-fonts.mjs";

/** The second run of a test that is also made with the letters a Linux reader sees (R-WEB-005.C7). */
const WIDE = ", in a Linux reader's wider letters";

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

for (const wide of [false, true]) test(`TC-1: wince shows applications running: Pocket Word with the input panel and Calendar's day (R-PACK-028 C7, C11, R-PACK-008 C10)${wide ? WIDE : ""}`, async ({ page }) => {
  test.setTimeout(120_000);
  if (wide) await wideLetters(page, "Tahoma");
  const errors = await open(page, "#pack=wince&tab=examples");
  if (wide) test.skip(!await wideLettersLoaded(page), "neither DejaVu Sans nor Verdana is installed");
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
  // C7: nothing of the command bar is cut off: its items side by side, the input-panel button whole at its right
  for (const bar of [r.cmd, s.calendar.cmd]) {
    bar.items.forEach((i, n) => { if (n) expect(i.left).toBeGreaterThanOrEqual(bar.items[n - 1].right - 0.5); });
    expect(bar.sip.right).toBeLessThanOrEqual(bar.right + 0.5);
  }
  // Calendar: the day strip under the bar with today selected, the hours in a table, a view button pressed,
  // and the reminder below the navigation bar
  const c = s.calendar;
  expect(Math.abs(c.strip.top - c.nav.bottom)).toBeLessThan(2);
  expect(c.stripSel.bg).toBe(WC_NAV);
  expect(c.cells.length).toBeGreaterThanOrEqual(16);
  expect(c.pressed).not.toBeNull();
  expect(c.notice.top).toBeGreaterThanOrEqual(c.nav.bottom - 1);
  expect(c.notice.bottom).toBeLessThan(c.cmd.top);
  // the shared sign-in form: each button inside its card's padding (2 + 16 points); a text too long for it ends in an ellipsis
  const form = await page.evaluate(() => {
    const card = document.querySelector('.pattern[data-pattern="sign-in"] mockitdown-mockup').shadowRoot.querySelector(".mkd-card");
    return { right: card.getBoundingClientRect().right, over: card.scrollWidth - card.clientWidth,
      buttons: [...card.querySelectorAll(".mkd-button")].map((b) => { const l = b.querySelector(".mkd-button__label"); return {
        text: l.textContent, right: b.getBoundingClientRect().right, label: l.getBoundingClientRect().right, cut: getComputedStyle(l).textOverflow }; }) };
  });
  expect(form.over).toBe(0);
  expect(form.buttons.map((b) => b.text)).toEqual(["Sign in", "Continue with single sign-on"]);
  for (const b of form.buttons) {
    expect(b.right, b.text).toBeLessThanOrEqual(form.right - 17.5);
    expect(b.label, b.text).toBeLessThanOrEqual(b.right - 13.5);
    expect(b.cut, b.text).toBe("ellipsis");
  }
  expect(errors).toEqual([]);
});
