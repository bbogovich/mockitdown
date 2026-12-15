// The ionic pack in a browser (R-PACK-043 TC-1, V1): the travel app rendered through the gallery page (pages/packs.html)
// in both appearances and both modes, checked through computed styles and geometry, and one source drawn at an iPhone
// and an Android phone. Expected values are written by hand from the clauses: Ionic's iOS and Material modes.
import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { lowContrastText } from "./contrast-helpers.mjs";
import { open, renderPack } from "./gallery-helpers.mjs";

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
        skip: '.mkd-frame:not([data-idiom="md"]) :is(.mkd-listitem__detail, [data-el="IonNote"]), .mkd-frame[data-idiom="md"] .mkd-toast__action',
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
