// The ionic pack in a browser (R-PACK-043 TC-1, V1 and TC-2): the travel app rendered through the gallery page
// (pages/packs.html) in both appearances and both modes, checked through computed styles and geometry, one source drawn
// at an iPhone and an Android phone, and the mail app's split pane with every shared example, in both modes, also in a
// Linux reader's wider letters. Expected values are written by hand from the clauses: Ionic's iOS and Material modes.
import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { lowContrastText } from "./contrast-helpers.mjs";
import { open, patternsFor, renderPack } from "./gallery-helpers.mjs";
import { wideLetters, wideLettersLoaded } from "./wide-fonts.mjs";

const { tokens } = JSON.parse(readFileSync(new URL("../../../shared/packs/ionic/pack.json", import.meta.url), "utf8"));
const rgb = (hex) => `rgb(${hex.match(/[0-9a-f]{2}/g).map((h) => parseInt(h, 16)).join(", ")})`;
const PRIMARY = { light: rgb(tokens.light["ion-primary"]), dark: rgb(tokens.dark["ion-primary"]) };
const SVG = /^url\("data:image\/svg\+xml,/;

/** One example's parts, read in the page. */
function readExample(id) {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const text = (e) => e?.textContent.trim();
  const m = document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`);
  const root = m.shadowRoot;
  const q = (s) => root.querySelector(s);
  const css = (e, p) => e && getComputedStyle(e, p);
  const visible = (e) => e && e.checkVisibility({ visibilityProperty: true });
  const frame = q(".mkd-frame");
  const screen = q(".mkd-screen");
  const bar = q(".mkd-tabs__bar");
  const toolbar = q('[data-el="IonHeader"]:not([data-variant]) > [data-el="IonToolbar"]');
  const title = toolbar.querySelector(".mkd-appbar__title");
  const large = q('[data-el="IonTitle"][data-size="large"]');
  const segment = q('[data-el="IonSegment"] .mkd-segmented__item[aria-selected="true"]');
  const tab = q('.mkd-tabs__tab[aria-selected="true"]');
  return {
    diagnostics: m.diagnostics.map(String),
    idiom: frame.dataset.idiom, chrome: frame.dataset.chrome, device: frame.dataset.device,
    screen: { ...box(screen), wider: screen.scrollWidth - screen.clientWidth },
    bar: box(bar), tabs: [...bar.querySelectorAll(".mkd-tabs__label")].map(text),
    tab: { label: text(tab?.querySelector(".mkd-tabs__label")), colour: css(tab).color },
    icon: css(tab.querySelector(".mkd-icon")).maskImage || css(tab.querySelector(".mkd-icon")).webkitMaskImage,
    toolbar: { ...box(toolbar), bg: css(toolbar).backgroundColor },
    title: { text: text(title), shown: visible(title), ...box(title) },
    large: { shown: visible(large), ...box(large) },
    segment: { colour: css(segment).color, shadow: css(segment).boxShadow, transform: css(segment).textTransform },
    cards: [...root.querySelectorAll('[data-el="IonCard"]')].map((c) => ({ ...box(c), radius: css(c).borderTopLeftRadius })),
  };
}

test("TC-1: ionic shows the travel app in the iOS mode at phone and the Material mode at phone-android, nothing fetched (R-PACK-043 C2, C5, C7, C9)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1400, height: 1100 });
  const requests = [];
  page.on("request", (r) => requests.push(r.url()));
  const errors = await open(page, "#pack=ionic&tab=examples");
  const summary = await renderPack(page, "ionic");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  expect(summary.patterns.slice(0, 2)).toEqual(["ionic-tabs-ios", "ionic-tabs-md"]);
  await page.evaluate(() => window.packGallery.tab("examples"));
  const origin = new URL(page.url()).origin;
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    const ios = await page.evaluate(readExample, "ionic-tabs-ios");
    const md = await page.evaluate(readExample, "ionic-tabs-md");
    for (const [s, mode, device, chrome] of [[ios, "ios", "phone", "ios"], [md, "md", "phone-android", "android"]]) {
      expect(s.diagnostics, `${appearance} ${mode}`).toEqual([]);
      expect([s.idiom, s.device, s.chrome]).toEqual([mode, device, chrome]);
      expect(s.screen.wider, `${appearance} ${mode}`).toBeLessThanOrEqual(0);
      // the tab bar at the foot of the screen, Explore selected in the primary colour, drawn by Ionicons (C5)
      expect(s.tabs).toEqual(["Explore", "Trips", "Saved", "Profile"]);
      expect(s.bar.bottom).toBeGreaterThan(s.screen.bottom - 60);
      expect(s.tab).toEqual({ label: "Explore", colour: PRIMARY[appearance] });
      expect(s.icon).toMatch(SVG);
      expect(s.cards).toHaveLength(2);
      for (const c of s.cards) expect(c.right).toBeLessThanOrEqual(s.screen.right);
    }
    // iOS: the large title at the start of the content, the toolbar's own title hidden until the page scrolls,
    // 50-point tab bar, 8-point cards, the segment's selection raised on a grey bar
    expect(ios.large.shown).toBe(true);
    expect(ios.large.left - ios.screen.left).toBeLessThan(30);
    expect(ios.title.shown).toBe(false);
    expect(ios.bar.height).toBeLessThan(md.bar.height);
    expect(ios.cards[0].radius).toBe("8px");
    expect(ios.segment.transform).toBe("none");
    // Material: no large title, the toolbar's title at its start, 56-point tab bar, 4-point cards, the segment in
    // capitals over a primary underline
    expect(md.large.shown).toBe(false);
    expect(md.title).toMatchObject({ text: "Explore", shown: true });
    expect(md.title.left - md.toolbar.left).toBeLessThan(md.toolbar.width / 4);
    expect(md.bar.height).toBeGreaterThanOrEqual(56);
    expect(md.cards[0].radius).toBe("4px");
    expect(md.segment).toMatchObject({ colour: PRIMARY[appearance], transform: "uppercase" });
    expect(md.segment.shadow).toContain(PRIMARY[appearance]);
  }
  expect(requests.filter((u) => !u.startsWith(origin) && !u.startsWith("data:") && !u.startsWith("blob:"))).toEqual([]);
  expect(errors).toEqual([]);
});

test("TC-1: ionic keeps the contrast of its text on its elements and its examples (R-PACK-043 C3)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1400, height: 1100 });
  const errors = await open(page, "#pack=ionic&tab=examples");
  await renderPack(page, "ionic");
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    for (const tab of ["elements", "examples"]) {
      await page.evaluate((name) => window.packGallery.tab(name), tab);
      await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
      // the pack's own examples and its elements; Ionic's own item note in the iOS mode and the Material toast's
      // button fall short, as the implementation page records
      await page.evaluate(() => { for (const p of document.querySelectorAll('.pattern:not([data-pattern^="ionic-"])')) p.style.display = "none"; });
      const { measured, found } = await page.evaluate(lowContrastText, {
        skip: '.mkd-frame:not([data-idiom="md"]) :is([data-el="IonItem"] .mkd-listitem__detail, [data-el="IonNote"]), .mkd-frame[data-idiom="md"] .mkd-toast__action',
      });
      expect(measured, `${appearance} ${tab}`).toBeGreaterThan(20);
      expect(found, `${appearance} ${tab}`).toEqual({});
    }
  }
  expect(errors).toEqual([]);
});

test("V1: one source shows a centred title and an iOS switch at phone, a leading title and a Material switch at phone-android, and .mode overrides the form (R-PACK-043 C2, C9)", async ({ page }) => {
  const errors = await open(page, "#pack=ionic");
  const SOURCE = 'IonApp {\n  IonHeader { IonToolbar("Settings") }\n  IonContent { IonItem("Wi-Fi", end: { IonToggle(isOn: true) }) }\n}';
  const read = (device, extra = "") => page.evaluate(async ([dev, body]) => {
    const m = document.createElement("mockitdown-mockup");
    m.setAttribute("pack", "ionic");
    m.setAttribute("device", dev);
    const script = document.createElement("script");
    script.type = "text/mockitdown";
    script.textContent = body;
    m.append(script);
    document.body.replaceChildren(m);
    await m.rendered;
    const root = m.shadowRoot;
    const bar = root.querySelector('[data-el="IonToolbar"]').getBoundingClientRect();
    const title = root.querySelector(".mkd-appbar__title").getBoundingClientRect();
    const track = root.querySelector(".mkd-toggle__track").getBoundingClientRect();
    return { diagnostics: m.diagnostics.map(String), idiom: root.querySelector(".mkd-frame").dataset.idiom,
      offset: (title.left + title.width / 2) - (bar.left + bar.width / 2), start: title.left - bar.left,
      track: [Math.round(track.width), Math.round(track.height)] };
  }, [device, SOURCE + extra]);
  const ios = await read("phone");
  const md = await read("phone-android");
  const forced = await read("phone", "\n.mode(.md)");
  for (const s of [ios, md, forced]) expect(s.diagnostics).toEqual([]);
  expect(ios.idiom).toBe("ios");
  expect(Math.abs(ios.offset)).toBeLessThan(2);  // centred
  expect(ios.track).toEqual([51, 31]);  // the iOS switch
  expect(md.idiom).toBe("md");
  expect(md.start).toBeLessThan(30);  // at the start
  expect(md.track).toEqual([36, 14]);  // the Material track
  expect(forced.idiom).toBe("md");
  expect(forced.track).toEqual([36, 14]);
  expect(errors).toEqual([]);
});

const WIDE = ", in a Linux reader's wider letters";
/** C7: the pack's own examples, first in the gallery. */
const OWN = ["ionic-tabs-ios", "ionic-tabs-md", "ionic-split-pane"];
/** Text Ionic itself draws short of AA, in its own elements only (TC-1's skip; the implementation page records it). */
const KIT_SHORT = '.mkd-frame:not([data-idiom="md"]) :is([data-el="IonItem"] .mkd-listitem__detail, [data-el="IonNote"]), .mkd-frame[data-idiom="md"] .mkd-toast__action';

/** Every example's diagnostics, mode, overflow and switches, and the split pane's parts. */
function readExamples(own) {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const css = (e, p) => getComputedStyle(e, p);
  const out = { diagnostics: [], packClass: [], idioms: {}, overflow: {}, toggles: [] };
  for (const p of document.querySelectorAll(".pattern")) {
    const m = p.querySelector("mockitdown-mockup");
    for (const d of m?.diagnostics ?? []) out.diagnostics.push(`${p.dataset.pattern}: ${String(d)}`);
    const frame = m?.shadowRoot?.querySelector(".mkd-frame");
    if (!frame?.closest(".mkd-pack-ionic")) out.packClass.push(p.dataset.pattern);
    out.idioms[p.dataset.pattern] = frame?.dataset.idiom;
    // every switch, the core's Toggle too, is Ionic's in its frame's mode (C7: the kit's style)
    for (const t of frame?.querySelectorAll(".mkd-toggle__track") ?? []) {
      const r = t.getBoundingClientRect();
      out.toggles.push(`${frame.dataset.idiom} ${Math.round(r.width)}x${Math.round(r.height)}`);
    }
    if (!own.includes(p.dataset.pattern) || !frame) continue;
    const screen = frame.querySelector(".mkd-screen");
    const cut = [...frame.querySelectorAll(".mkd-text, .mkd-listitem__title, .mkd-listitem__subtitle, .mkd-listitem__detail, .mkd-button, .mkd-appbar__title, .mkd-card__title, .mkd-tabs__label")]
      .filter((e) => e.offsetParent && e.scrollWidth > e.clientWidth + 1 && css(e).textOverflow !== "ellipsis").map((e) => e.textContent.trim().slice(0, 30));
    if (screen.scrollWidth > screen.clientWidth + 1) cut.push(`screen wider by ${screen.scrollWidth - screen.clientWidth}`);
    if (screen.scrollHeight > screen.clientHeight + 1) cut.push(`screen taller by ${screen.scrollHeight - screen.clientHeight}`);
    out.overflow[p.dataset.pattern] = cut;
  }
  const root = document.querySelector('.pattern[data-pattern="ionic-split-pane"] mockitdown-mockup').shadowRoot;
  const menu = root.querySelector('[data-el="IonMenu"]');
  const content = root.querySelector('.mkd-split__col[data-col="content"]');
  const selected = menu.querySelector('[data-el="IonItem"][data-selected="true"]');
  const toolbar = content.querySelector('[data-el="IonToolbar"]');
  const title = toolbar.querySelector(".mkd-appbar__title");
  out.split = {
    device: root.querySelector(".mkd-frame").dataset.device, screen: box(root.querySelector(".mkd-screen")), menu: box(menu), content: box(content),
    hairline: css(menu).boxShadow,
    headers: [...menu.querySelectorAll('[data-el="IonListHeader"]')].map((h) => h.textContent.trim()),
    note: menu.querySelector('.mkd-listitem--wrap > [data-el="IonNote"]').textContent.trim(),
    items: menu.querySelectorAll('[data-el="IonItem"]').length,
    selected: { label: selected.querySelector(".mkd-listitem__title").textContent.trim(), colour: css(selected).color,
      icon: css(selected.querySelector(".mkd-icon")).color, bg: css(selected).backgroundColor, menuBg: css(menu.querySelector('[data-el="IonContent"]')).backgroundColor },
    title: { text: title.textContent.trim(), offset: (box(title).left + box(title).width / 2) - (box(toolbar).left + box(toolbar).width / 2) },
    menuButton: root.querySelectorAll('[data-el="IonMenuButton"]').length,
    messages: content.querySelectorAll('[data-el="IonItem"]').length,
    unread: [...content.querySelectorAll('[data-el="IonItem"] .mkd-listitem__leading .mkd-shape')].filter((s) => css(s).backgroundColor !== "rgba(0, 0, 0, 0)" || css(s).fill !== "none").length,
  };
  return out;
}

for (const wide of [false, true]) test(`TC-2: ionic shows its travel app in both modes and its mail app's split pane first, then every shared example in light and dark and in both modes (R-PACK-043 C3, C4, C7, C9)${wide ? WIDE : ""}`, async ({ page }) => {
  test.setTimeout(240_000);
  await page.setViewportSize({ width: 1700, height: 1100 });
  const origin = "http://127.0.0.1";
  const external = [];
  page.on("request", (r) => { const u = r.url(); if (!u.startsWith(origin) && !u.startsWith("data:") && !u.startsWith("blob:")) external.push(u); });
  if (wide) { await wideLetters(page, "Roboto"); await wideLetters(page, "-apple-system"); }
  const errors = await open(page, "#pack=ionic&tab=examples");
  if (wide) test.skip(!await wideLettersLoaded(page), "neither DejaVu Sans nor Verdana is installed");
  const summary = await renderPack(page, "ionic");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  expect(summary.patterns.slice(0, OWN.length)).toEqual(OWN);  // the pack's own first (C7)
  expect(summary.patterns).toEqual(patternsFor("ionic").map((p) => p.id));
  expect(summary.patterns.length).toBeGreaterThan(OWN.length + 5);
  await page.evaluate(() => window.packGallery.tab("examples"));
  const shared = summary.patterns.filter((id) => !OWN.includes(id));
  let drawnIn = null;  // each shared example's mode as the gallery draws it
  for (const flipped of [false, true]) {
    if (flipped) {
      // every shared example again in the other mode: .mode(_:) on its screen (C2)
      await page.evaluate(async () => {
        for (const p of document.querySelectorAll('.pattern:not([data-pattern^="ionic-"])')) {
          const m = p.querySelector("mockitdown-mockup");
          m.code = `${m.code}\n.mode(.${m.shadowRoot.querySelector(".mkd-frame").dataset.idiom === "md" ? "ios" : "md"})`;
        }
      });
    }
    for (const appearance of ["light", "dark"]) {
      const at = `${appearance}${flipped ? ", other mode" : ""}`;
      await page.selectOption("#appearance", appearance);
      await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
      const s = await page.evaluate(readExamples, OWN);
      expect(s.diagnostics, at).toEqual([]);
      expect(s.packClass, at).toEqual([]);
      for (const id of OWN) expect(s.overflow[id], `${at} ${id}`).toEqual([]);
      drawnIn ??= s.idioms;
      for (const id of shared) expect(s.idioms[id] === drawnIn[id], `${at} ${id}`).toBe(!flipped);
      const modes = new Set(shared.map((id) => s.idioms[id]));
      expect([...modes].sort(), at).toEqual(["ios", "md"]);  // phone examples in one mode, desktop ones in the other
      expect(s.toggles.length, at).toBeGreaterThanOrEqual(2);
      for (const t of s.toggles) expect(["ios 51x31", "md 36x14"], at).toContain(t);
      // the split pane: the menu at the left at 28 % of the width, a hairline beside it, the content filling the rest;
      // the list headers and the account, the selected mailbox in the primary colour on the menu's own ground (iOS),
      // the inbox's centred title and its six messages, two of them unread; no menu button while the menu shows
      const sp = s.split;
      expect(sp.device, at).toBe("tablet");
      expect(Math.round(sp.menu.left), at).toBe(Math.round(sp.screen.left));
      expect(sp.menu.width, at).toBeGreaterThanOrEqual(270);
      expect(Math.abs(sp.menu.width - 0.28 * sp.screen.width), at).toBeLessThan(2);
      expect(sp.hairline, at).toContain("inset");
      expect(Math.round(sp.content.left), at).toBe(Math.round(sp.menu.right));
      expect(Math.round(sp.content.right), at).toBe(Math.round(sp.screen.right));
      expect([sp.headers, sp.note, sp.items], at).toEqual([["Inbox", "Labels"], "mira@harbour.example", 10]);
      expect(sp.selected, at).toEqual({ label: "Inbox", colour: PRIMARY[appearance], icon: PRIMARY[appearance], bg: sp.selected.menuBg, menuBg: sp.selected.menuBg });
      expect(sp.title.text, at).toBe("Inbox");
      expect(Math.abs(sp.title.offset), at).toBeLessThan(2);
      expect([sp.menuButton, sp.messages, sp.unread], at).toEqual([0, 6, 2]);
      // every example's text readable in this appearance and mode (C3, C7), but where Ionic itself falls short
      const { measured, found } = await page.evaluate(lowContrastText, { skip: KIT_SHORT });
      expect(measured, at).toBeGreaterThan(500);
      expect(found, at).toEqual({});
    }
  }
  expect(external).toEqual([]);  // nothing fetched at run time (C5)
  expect(errors).toEqual([]);
});

test("TC-M1 of #176: a closed IonAccordion's chevron points down, an open one's up (R-PACK-043 C9)", async ({ page }) => {
  const errors = await open(page, "#pack=ionic");
  const angles = await page.evaluate(async () => {
    const m = document.createElement("mockitdown-mockup");
    m.setAttribute("pack", "ionic");
    const script = document.createElement("script");
    script.type = "text/mockitdown";
    script.textContent = 'IonAccordionGroup {\n  IonAccordion("Baggage", expanded: true) { Text("One cabin bag.") }\n  IonAccordion("Seats") { Text("At check-in.") }\n  DisclosureGroup("Meals") { Text("On board.") }\n}';
    m.append(script);
    document.body.replaceChildren(m);
    await m.rendered;
    return [...m.shadowRoot.querySelectorAll(".mkd-accordion")].map((a) => [a.dataset.expanded, getComputedStyle(a.querySelector(".mkd-accordion__chevron .mkd-icon")).transform]);
  });
  // rotate(180deg) on the open one's chevron.down: up; rotate(90deg) on a closed one's chevron.right: down
  expect(angles).toEqual([["true", "matrix(-1, 0, 0, -1, 0, 0)"], ["false", "matrix(0, 1, -1, 0, 0, 0)"], ["false", "matrix(0, 1, -1, 0, 0, 0)"]]);
  expect(errors).toEqual([]);
});

test("TC-2: the split pane's menu in the Material mode: the selected mailbox in primary on a tint, its icon too (R-PACK-043 C7, C9)", async ({ page }) => {
  const errors = await open(page, "#pack=ionic");
  const source = readFileSync(new URL("../../../shared/patterns/ionic-split-pane.mockitdown", import.meta.url), "utf8");
  for (const appearance of ["light", "dark"]) {
    const s = await page.evaluate(async ([src, look]) => {
      const m = document.createElement("mockitdown-mockup");
      for (const [k, v] of Object.entries({ pack: "ionic", device: "tablet", appearance: look })) m.setAttribute(k, v);
      const script = document.createElement("script");
      script.type = "text/mockitdown";
      script.textContent = src;
      m.append(script);
      document.body.replaceChildren(m);
      await m.rendered;
      const [selected, other] = m.shadowRoot.querySelectorAll('[data-el="IonMenu"] [data-el="IonItem"]');
      const css = (e) => getComputedStyle(e);
      return { diagnostics: m.diagnostics.map(String), idiom: m.shadowRoot.querySelector(".mkd-frame").dataset.idiom,
        colour: css(selected).color, icon: css(selected.querySelector(".mkd-icon")).color,
        tinted: css(selected).backgroundColor !== css(other).backgroundColor, otherIcon: css(other.querySelector(".mkd-icon")).color };
    }, [`${source}\n.mode(.md)`, appearance]);
    expect(s, appearance).toMatchObject({ diagnostics: [], idiom: "md", colour: PRIMARY[appearance], icon: PRIMARY[appearance], tinted: true });
    expect(s.otherIcon, appearance).not.toBe(PRIMARY[appearance]);
  }
  expect(errors).toEqual([]);
});

/** Renders `code` in the ionic pack and reads, in the page, the styles `parts` names: {name: [selector, property, pseudo]}. */
const styles = (page, code, appearance, parts) => page.evaluate(async ([src, look, want]) => {
  const m = document.createElement("mockitdown-mockup");
  for (const [k, v] of Object.entries({ pack: "ionic", device: "phone", appearance: look })) m.setAttribute(k, v);
  const script = document.createElement("script");
  script.type = "text/mockitdown";
  script.textContent = src;
  m.append(script);
  document.body.replaceChildren(m);
  await m.rendered;
  return { diagnostics: m.diagnostics.map(String), ...Object.fromEntries(Object.entries(want).map(([name, [selector, property, pseudo]]) =>
    [name, getComputedStyle(m.shadowRoot.querySelector(selector), pseudo)[property]])) };
}, [code, appearance, parts]);

test("TC-2 of #186: the core's fields, pickers, cards and lists have the form of Ionic's, in light and dark and in both modes (R-PACK-043 C7)", async ({ page }) => {
  test.setTimeout(120_000);
  const errors = await open(page, "#pack=ionic");
  const control = [".mkd-field__control", ["borderTopWidth", "borderTopLeftRadius", "backgroundColor", "minHeight", "boxShadow"]];
  const card = [".mkd-card", ["borderTopWidth", "borderTopLeftRadius", "backgroundColor", "boxShadow", "color"]];
  const title = [".mkd-card__title", ["fontSize", "fontWeight", "color"]];
  const item = [".mkd-listitem", ["minHeight", "backgroundColor", "borderBottomWidth", "fontSize"]];
  const line = [".mkd-listitem", ["left", "height", "transform", "backgroundColor"], "::after"];
  const pairs = [
    ['IonInput("Name", text: "Ana")', 'TextField("Name", text: "Ana")', [control]],
    ['IonInput("Name", text: "Ana")', 'SecureField("Password")', [control]],
    ['IonTextarea("Notes", text: "Ana")', 'TextEditor(text: "Ana")', [control]],
    ['IonSelect("Size", options: ["S", "M"], value: "S")', 'Picker("Size", selection: "S") { Text("S"); Text("M") }', [control, [".mkd-field__label", ["fontSize", "color"]]]],
    ['IonSelect("Size", options: ["S", "M"], value: "S")', 'DatePicker("Start")', [control]],
    ['IonCard("Lisbon") { Text("Hills") }', 'Card("Lisbon") { Text("Hills") }', [card, title]],
    ['IonCard("Lisbon") { Text("Hills") }', 'GroupBox("Lisbon") { Text("Hills") }', [card, title]],
    ['IonList { IonItem("Lisbon"); IonItem("Porto") }', 'List { ListItem("Lisbon"); ListItem("Porto") }', [item, line]],
    ['IonDatetime(value: "2026-05-14")', 'DatePicker("Day").datePickerStyle(.graphical)', [[".mkd-calendar__day", ["fontSize"]], [".mkd-calendar__header", ["backgroundColor", "paddingTop"]]]],
  ];
  for (const mode of ["ios", "md"]) for (const appearance of ["light", "dark"]) {
    for (const [ion, core, checks] of pairs) {
      const parts = Object.fromEntries(checks.flatMap(([selector, properties, pseudo]) => properties.map((p) => [`${selector}${pseudo ?? ""} ${p}`, [selector, p, pseudo]])));
      const want = await styles(page, `${ion}\n.mode(.${mode})`, appearance, parts);
      expect(want.diagnostics, ion).toEqual([]);
      expect(await styles(page, `${core}\n.mode(.${mode})`, appearance, parts), `${core} ${mode} ${appearance}`).toEqual(want);
    }
    const at = `${mode} ${appearance}`;
    // the form itself, by hand: no box around a field, the item's line under it; the search field's own ground
    const field = await styles(page, `TextField("Name", text: "Ana")\n.mode(.${mode})`, appearance, { border: [".mkd-field__control", "borderTopWidth"], ground: [".mkd-field__control", "backgroundColor"], height: [".mkd-field__control", "minHeight"] });
    expect(field, at).toMatchObject({ border: "0px", ground: "rgba(0, 0, 0, 0)" });
    expect(parseFloat(field.height), at).toBeGreaterThan(20);
    const search = await styles(page, `SearchField("Search")\n.mode(.${mode})`, appearance, { border: [".mkd-field__control", "borderTopWidth"], shadow: [".mkd-field__control", "boxShadow"], ground: [".mkd-field__control", "backgroundColor"] });
    expect(search.border, at).toBe("0px");
    expect(search.shadow === "none", at).toBe(mode === "ios");
    expect(search.ground, at).not.toBe("rgba(0, 0, 0, 0)");
    // a list inside a card lies on the card's ground
    const inCard = await styles(page, `Card("Team") { List { ListItem("Ana") } }\n.mode(.${mode})`, appearance, { list: [".mkd-list", "backgroundColor"], item: [".mkd-listitem", "backgroundColor"] });
    expect(inCard, at).toEqual({ diagnostics: [], list: "rgba(0, 0, 0, 0)", item: "rgba(0, 0, 0, 0)" });
    // an error is told by the danger colour, under Ionic's inputs and the core's
    for (const el of ["IonInput", "TextField"]) {
      const bad = await styles(page, `${el}("Name", text: "Ana", error: "Too short")\n.mode(.${mode})`, appearance, { line: [".mkd-field__control", "boxShadow"], text: [".mkd-field__helper", "color"] });
      expect(bad.text, `${el} ${at}`).toBe(rgb(tokens[appearance]["ion-danger"]));
      expect(bad.line, `${el} ${at}`).toContain(rgb(tokens[appearance]["ion-danger"]));
    }
  }
  expect(errors).toEqual([]);
});

test("TC-2 of #186: text in each of the core's named colours is readable in light and dark and in both modes; fills keep the colour (R-PACK-043 C3)", async ({ page }) => {
  test.setTimeout(120_000);
  const errors = await open(page, "#pack=ionic");
  const HUES = ["red", "orange", "yellow", "green", "mint", "teal", "cyan", "blue", "indigo", "purple", "pink", "brown", "gray", "success", "warning", "danger"];
  const texts = HUES.map((h) => `Text("${h}").foregroundStyle(.${h})`).join("\n");
  const source = `VStack {\n${texts}\nCard { VStack {\n${texts}\n} }\nList { Label("In stock", systemImage: "star").foregroundStyle(.green) }\nVStack { Text("Late") }.foregroundStyle(.orange)\nStat("Orders", "12", change: "+4%")\n}`;
  for (const mode of ["ios", "md"]) for (const appearance of ["light", "dark"]) {
    const at = `${mode} ${appearance}`;
    const green = await styles(page, `${source}\n.mode(.${mode})`, appearance, { change: [".mkd-stat__change", "color"] });
    expect(green, at).toEqual({ diagnostics: [], change: rgb(tokens[appearance]["ink-green"]) });
    const { measured, found } = await page.evaluate(lowContrastText, {});
    expect(measured, at).toBeGreaterThan(HUES.length * 2);
    expect(found, at).toEqual({});
    // Ionic's success stays the colour of a fill and of Ionic's own components
    const success = rgb(tokens[appearance]["ion-success"]);
    expect(await styles(page, `VStack { Text("New").foregroundStyle(.white).background(.green); Circle().fill(.green).frame(width: 20, height: 20); IonBadge("4", color: .success) }\n.mode(.${mode})`, appearance,
      { ground: [".mkd-text", "backgroundColor"], badge: [".mkd-badge", "backgroundColor"], shape: [".mkd-shape", "backgroundColor", "::before"] }), at)
      .toEqual({ diagnostics: [], ground: success, badge: success, shape: success });
  }
  expect(errors).toEqual([]);
});
