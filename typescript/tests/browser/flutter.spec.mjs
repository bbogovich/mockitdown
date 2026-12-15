// The flutter pack in a browser (R-PACK-046 TC-1, V1 and TC-2): the podcast app in Material 3 and the reminders app in
// Cupertino rendered through the gallery page (pages/packs.html) in both appearances, checked through computed styles
// and geometry; a Switch beside a CupertinoSwitch at both forms; then every shared example at its own form and at both
// phones, also in a Linux reader's wider letters. Expected values are written by hand from the clauses and from
// Flutter's own metrics.
import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { lowContrastText } from "./contrast-helpers.mjs";
import { open, patternsFor, renderPack } from "./gallery-helpers.mjs";
import { wideLetters, wideLettersLoaded } from "./wide-fonts.mjs";

const read = (pack) => JSON.parse(readFileSync(new URL(`../../../shared/packs/${pack}/pack.json`, import.meta.url), "utf8")).tokens;
const [android, flutter] = [read("android"), read("flutter")];  // the pack's tokens over those it inherits
const tokens = { light: { ...android.light, ...flutter.light }, dark: { ...android.dark, ...flutter.dark } };
const ELEMENTS = Object.keys(JSON.parse(readFileSync(new URL("../../../shared/packs/flutter/pack.json", import.meta.url), "utf8")).elements);
const rgb = (hex) => `rgb(${hex.match(/[0-9a-f]{2}/g).map((h) => parseInt(h, 16)).join(", ")})`;
const at = (appearance, token) => rgb((appearance === "dark" && tokens.dark[token]) || tokens.light[token]);
/** C6: the pack's own examples, first in the gallery. */
const OWN = ["flutter-counter", "flutter-material", "flutter-cupertino"];
/** Text iOS itself, and so Flutter's Cupertino library, draws short of AA; the implementation page lists it: secondary
 * and tertiary labels, unselected tabs, white on the accent colour, the accent and red on grey, the action sheet. */
const KIT_SHORT = [".mkd-button__label", ".mkd-tabs__label", ".mkd-field__input[data-placeholder]", ".mkd-wheel__item", ".mkd-menuitem[data-severity]"]
  .map((part) => `[data-el^="Cupertino"] ${part}`).concat('[data-el="CupertinoListTile"] :is(.mkd-listitem__detail, .mkd-listitem__subtitle)',
    '[data-el="CupertinoActionSheet"] :is(.mkd-dialog__title, .mkd-dialog__message)', '.mkd-button[data-el^="Cupertino"]', '.mkd-menuitem[data-el^="Cupertino"][data-severity]').join(", ");

/** Every example's diagnostics and form, its screen's overflow and its switches' sizes. */
function readExamples() {
  const out = { diagnostics: [], packClass: [], devices: {}, overflow: {}, toggles: [] };
  for (const p of document.querySelectorAll(".pattern")) {
    const m = p.querySelector("mockitdown-mockup");
    const id = p.dataset.pattern;
    for (const d of m?.diagnostics ?? []) out.diagnostics.push(`${id}: ${String(d)}`);
    const frame = m?.shadowRoot?.querySelector(".mkd-frame");
    if (!frame?.closest(".mkd-pack-flutter.mkd-pack-android")) { out.packClass.push(id); continue; }
    out.devices[id] = `${frame.dataset.device} ${frame.dataset.chrome}`;
    for (const t of frame.querySelectorAll(".mkd-toggle__track")) {
      const r = t.getBoundingClientRect();
      const unit = frame.getBoundingClientRect().width / frame.offsetWidth || 1;
      out.toggles.push(`${t.parentElement.dataset.el.startsWith("Cupertino") ? "ios" : "md"} ${Math.round(r.width / unit)}x${Math.round(r.height / unit)}`);
    }
    if (!id.startsWith("flutter-")) continue;
    const screen = frame.querySelector(".mkd-screen");
    const cut = [...frame.querySelectorAll(".mkd-text, .mkd-listitem__title, .mkd-listitem__subtitle, .mkd-listitem__detail, .mkd-button, .mkd-chip, .mkd-appbar__title, .mkd-card__title, .mkd-tabs__label")]
      .filter((e) => e.offsetParent && e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).textOverflow !== "ellipsis").map((e) => e.textContent.trim().slice(0, 30));
    if (screen.scrollWidth > screen.clientWidth + 1) cut.push(`screen wider by ${screen.scrollWidth - screen.clientWidth}`);
    if (screen.scrollHeight > screen.clientHeight + 1) cut.push(`screen taller by ${screen.scrollHeight - screen.clientHeight}`);
    out.overflow[id] = cut;
  }
  return out;
}

/** Draws one source alone and reads the named elements. */
const draw = (page, source, device, appearance, selectors) => page.evaluate(async ([src, dev, look, sels]) => {
  const m = document.createElement("mockitdown-mockup");
  for (const [k, v] of Object.entries({ pack: "flutter", device: dev, appearance: look })) m.setAttribute(k, v);
  const script = document.createElement("script");
  script.type = "text/mockitdown";
  script.textContent = src;
  m.append(script);
  document.body.replaceChildren(m);
  await m.rendered;
  const root = m.shadowRoot;
  const out = { diagnostics: m.diagnostics.map(String), chrome: root.querySelector(".mkd-frame").dataset.chrome };
  for (const [name, sel] of Object.entries(sels)) {
    const e = root.querySelector(sel);
    const r = e.getBoundingClientRect();
    const css = getComputedStyle(e);
    out[name] = { left: r.left, right: r.right, top: r.top, bottom: r.bottom, width: Math.round(r.width), height: Math.round(r.height), mid: r.left + r.width / 2,
      bg: css.backgroundColor, colour: css.color, weight: css.fontWeight, check: getComputedStyle(e, "::before").display };
  }
  return out;
}, [source, device, appearance, selectors]);

test("TC-1: flutter shows the reminders app in Cupertino on an iPhone and the podcast app in Material 3, nothing fetched (R-PACK-046 C2, C3, C5, C6)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1400, height: 1100 });
  const requests = [];
  page.on("request", (r) => requests.push(r.url()));
  const errors = await open(page, "#pack=flutter&tab=examples");
  const summary = await renderPack(page, "flutter");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  expect(summary.patterns.slice(0, OWN.length)).toEqual(OWN);
  const origin = new URL(page.url()).origin;
  for (const appearance of ["light", "dark"]) {
    const ios = await draw(page, readFileSync(new URL("../../../shared/patterns/flutter-cupertino.mockitdown", import.meta.url), "utf8"), "phone-ios", appearance, {
      screen: ".mkd-screen", page: '[data-el="CupertinoPageScaffold"]', title: '[data-el="CupertinoSliverNavigationBar"] .mkd-appbar__title',
      edit: '[data-el="CupertinoSliverNavigationBar"] [data-el="CupertinoButton"]', search: '[data-el="CupertinoSearchTextField"] .mkd-field__control',
      section: '[data-el="CupertinoListSection"] > .mkd-section__body', row: '[data-el="CupertinoListTile"]', status: ".mkd-chrome--status",
      on: '[data-el="CupertinoSwitch"][data-on="true"] .mkd-toggle__track', bar: '[data-el="CupertinoTabBar"]',
      tab: '[data-el="CupertinoTabBar"] [aria-selected="true"]', home: ".mkd-chrome--home", tabbar: '[data-el="CupertinoTabBar"] > .mkd-tabs__bar',
    });
    expect(ios, appearance).toMatchObject({ diagnostics: [], chrome: "ios" });
    // the large title, bold at the start, below the bar's blue button at the right
    expect(ios.title.left - ios.screen.left, appearance).toBeLessThan(20);
    expect([ios.title.weight, ios.title.colour], appearance).toEqual(["700", at(appearance, "ios-fg")]);
    expect(ios.edit.bottom, appearance).toBeLessThanOrEqual(ios.title.top + 1);
    expect(ios.screen.right - ios.edit.right, appearance).toBeLessThan(20);
    expect(ios.edit.colour, appearance).toBe(at(appearance, "ios-accent"));
    // white inset rows on the grouped ground, which the status bar continues; the green switch; the tab bar at the foot
    expect([ios.page.bg, ios.status.bg], appearance).toEqual([at(appearance, "ios-grouped-bg"), at(appearance, "ios-grouped-bg")]);
    expect(ios.section.bg, appearance).toBe(at(appearance, "ios-cell-bg"));
    expect(ios.section.left - ios.screen.left, appearance).toBeGreaterThan(15);
    expect([ios.on.bg, ios.on.width, ios.on.height], appearance).toEqual([at(appearance, "switch-on"), 51, 31]);
    expect(ios.row.height, appearance).toBeGreaterThanOrEqual(44);
    expect(Math.abs(ios.bar.bottom - ios.screen.bottom), appearance).toBeLessThan(2);
    expect(ios.bar.height, appearance).toBe(50);
    expect([ios.tab.colour, ios.home.bg], appearance).toEqual([at(appearance, "ios-accent"), ios.tabbar.bg]);

    const md = await draw(page, readFileSync(new URL("../../../shared/patterns/flutter-material.mockitdown", import.meta.url), "utf8"), "phone", appearance, {
      screen: ".mkd-screen", bar: '[data-el="NavigationBar"] > .mkd-tabs__bar', pill: '[data-el="NavigationBar"] [aria-selected="true"] .mkd-tabs__icon',
      button: '[data-el="FilledButton"]', card: '[data-el="Card"]',
    });
    expect(md, appearance).toMatchObject({ diagnostics: [], chrome: "android" });
    expect([md.screen.bg, md.bar.bg, md.pill.bg, md.button.bg, md.card.bg], appearance)
      .toEqual(["surface", "surface-container", "secondary-container", "primary", "surface-container-highest"].map((t) => at(appearance, t)));
    expect([md.bar.height, md.button.height], appearance).toEqual([80, 40]);
  }
  expect(requests.filter((u) => !u.startsWith(origin) && !u.startsWith("data:") && !u.startsWith("blob:"))).toEqual([]);
  expect(errors).toEqual([]);
});

test("V1: a Switch and a CupertinoSwitch side by side show Material's and iOS's at both forms; the AppBar's title is centred on iOS alone (R-PACK-046 C2, C5)", async ({ page }) => {
  const errors = await open(page, "#pack=flutter");
  const source = (bar) => `Scaffold {\n  AppBar("Sound"${bar})\n  Column(spacing: 12) {\n    Switch(checked: true)\n    CupertinoSwitch(value: true)\n  }\n}`;
  const parts = { md: '[data-el="Switch"] .mkd-toggle__track', mdThumb: '[data-el="Switch"] .mkd-toggle__thumb', ios: '[data-el="CupertinoSwitch"] .mkd-toggle__track',
    iosThumb: '[data-el="CupertinoSwitch"] .mkd-toggle__thumb', bar: '[data-el="AppBar"]', title: ".mkd-appbar__title" };
  for (const appearance of ["light", "dark"]) {
    for (const [device, centred] of [["phone", false], ["phone-ios", true]]) {
      const s = await draw(page, source(""), device, appearance, parts);
      const where = `${appearance} ${device}`;
      expect(s.diagnostics, where).toEqual([]);
      expect([s.md.width, s.md.height, s.md.bg], where).toEqual([52, 32, at(appearance, "primary")]);
      expect([s.mdThumb.width, s.mdThumb.check], where).toEqual([24, "none"]);  // no icon in the thumb
      expect([s.ios.width, s.ios.height, s.ios.bg], where).toEqual([51, 31, at(appearance, "switch-on")]);
      expect([s.iosThumb.width, s.iosThumb.height, s.iosThumb.bg], where).toEqual([27, 27, "rgb(255, 255, 255)"]);
      expect(s.bar.height, where).toBe(56);
      expect(Math.abs(s.title.mid - s.bar.mid) < 2, where).toBe(centred);
    }
    // two actions: the title stays at the start on iOS too; centerTitle: true centres it on Android
    const two = await draw(page, source(", actions: { IconButton(Icons.search); IconButton(Icons.more_vert) }"), "phone-ios", appearance, parts);
    expect(two.title.left - two.bar.left, appearance).toBeLessThan(20);
    const forced = await draw(page, source(", centerTitle: true"), "phone", appearance, parts);
    expect(Math.abs(forced.title.mid - forced.bar.mid), appearance).toBeLessThan(2);
  }
  expect(errors).toEqual([]);
});

test("TC-1: flutter keeps the contrast of its text on its elements (R-PACK-046 C3)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1400, height: 1100 });
  const errors = await open(page, "#pack=flutter&tab=elements");
  await renderPack(page, "flutter");
  await page.evaluate(() => window.packGallery.tab("elements"));
  // the pack's own elements; the android system's and the base's are measured with their packs
  await page.evaluate((own) => { for (const e of document.querySelectorAll(".element")) if (!own.includes(e.dataset.name)) e.style.display = "none"; }, ELEMENTS);
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    const { measured, found } = await page.evaluate(lowContrastText, { skip: KIT_SHORT });
    expect(measured, appearance).toBeGreaterThan(50);
    expect(found, appearance).toEqual({});
  }
  expect(errors).toEqual([]);
});

for (const wide of [false, true]) test(`TC-2: flutter shows its three examples first, then every shared example in light and dark and at both phones (R-PACK-046 C2, C3, C6)${wide ? ", in a Linux reader's wider letters" : ""}`, async ({ page }) => {
  test.setTimeout(240_000);
  await page.setViewportSize({ width: 1700, height: 1100 });
  const external = [];
  page.on("request", (r) => { const u = r.url(); if (!u.startsWith("http://127.0.0.1") && !u.startsWith("data:") && !u.startsWith("blob:")) external.push(u); });
  if (wide) { await wideLetters(page, "Roboto"); await wideLetters(page, "-apple-system"); }
  const errors = await open(page, "#pack=flutter&tab=examples");
  if (wide) test.skip(!await wideLettersLoaded(page), "neither DejaVu Sans nor Verdana is installed");
  const summary = await renderPack(page, "flutter");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  expect(summary.patterns.slice(0, OWN.length)).toEqual(OWN);
  expect(summary.patterns).toEqual(patternsFor("flutter").map((p) => p.id));
  expect(summary.patterns.length).toBeGreaterThan(OWN.length + 5);
  await page.evaluate(() => window.packGallery.tab("examples"));
  for (const form of [null, "phone", "phone-ios"]) {
    if (form) {
      await page.evaluate((device) => {
        for (const m of document.querySelectorAll('.pattern:not([data-pattern^="flutter-"]) mockitdown-mockup')) m.setAttribute("device", device);
      }, form);
    }
    for (const appearance of ["light", "dark"]) {
      const where = `${form ?? "own form"}, ${appearance}`;
      await page.selectOption("#appearance", appearance);
      await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
      const s = await page.evaluate(readExamples);
      expect(s.diagnostics, where).toEqual([]);
      expect(s.packClass, where).toEqual([]);
      for (const id of OWN) expect(s.overflow[id], `${where} ${id}`).toEqual([]);
      expect([s.devices["flutter-material"], s.devices["flutter-cupertino"]], where).toEqual(["phone android", "phone-ios ios"]);
      if (form) expect(s.devices.settings, where).toBe(form === "phone" ? "phone android" : "phone-ios ios");
      // every switch is Material's but for the reminders app's, which are iOS's
      expect(s.toggles.filter((t) => t.startsWith("md")).length, where).toBeGreaterThanOrEqual(2);
      for (const t of s.toggles) expect(["md 52x32", "ios 51x31"], where).toContain(t);
      const { measured, found } = await page.evaluate(lowContrastText, { skip: KIT_SHORT });
      expect(measured, where).toBeGreaterThan(500);
      expect(found, where).toEqual({});
    }
  }
  expect(external).toEqual([]);
  expect(errors).toEqual([]);
});
