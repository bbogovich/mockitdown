// The modern operating-system packs' system examples in a browser (R-PACK-008 TC-2 steps 18 to 22), here Android: the pack's
// own examples are rendered through the gallery page (pages/packs.html) and checked through computed styles and
// geometry. A modern pack has no period (ADR-25.C2). Expected values are written by hand from the clauses.
import { expect, test } from "@playwright/test";
import { open, renderPack } from "./gallery-helpers.mjs";
import { wideLetters, wideLettersLoaded } from "./wide-fonts.mjs";

/** The second run of a test that is also made with the letters a Linux reader sees (R-WEB-005.C7). */
const WIDE = ", in a Linux reader's wider letters";

// android: the Android 16 home screen and Recents overview, as the screenshots of Wikimedia Commons show them, and
// Gmail, Google Maps and Messages, as those of Wikipedia's articles do (R-PACK-008 C10, C11, C40)
const ANDROID = ["android-desktop", "android-running", "android-gmail", "android-maps", "android-messages"];

/** Geometry and computed styles of the android system examples, read in the page. */
function readAndroidSystem(ids) {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  return Object.fromEntries(ids.map((id) => {
    const r = document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`).shadowRoot;
    const frame = r.querySelector(".mkd-frame");
    const el = (name, from = frame) => from.querySelector(`[data-el="${name}"]`);
    const all = (name, from = frame) => [...from.querySelectorAll(`[data-el="${name}"]`)];
    const bg = (e) => e && getComputedStyle(e).backgroundColor;
    const apps = (from) => from && all("AppIcon", from).map((a) => {
      const svg = a.querySelector("svg");
      const title = a.querySelector(".mkd-label__title");
      return { icon: svg.dataset.icon, ...box(svg), radius: getComputedStyle(svg).borderTopLeftRadius,
        named: getComputedStyle(title).display !== "none", title: box(title) };
    });
    const map = el("StreetMap");
    return [id, {
      frame: box(frame), screen: box(frame.querySelector(".mkd-screen")),
      wallpaper: getComputedStyle(frame).backgroundImage, frameBg: bg(frame),
      status: { ...box(frame.querySelector(".mkd-chrome--status")), color: getComputedStyle(frame.querySelector(".mkd-chrome--status")).color },
      home: box(frame.querySelector(".mkd-chrome--home")),
      date: box(el("AtAGlance")), grid: apps(el("AppGrid")), hotseat: apps(el("Hotseat")),
      search: el("SearchWidget") && { ...box(el("SearchWidget")), radius: parseFloat(getComputedStyle(el("SearchWidget")).borderTopLeftRadius),
        icons: [...el("SearchWidget").querySelectorAll("svg")].map((i) => i.dataset.icon), bg: bg(el("SearchWidget")) },
      cards: all("RecentsCard").map((c) => ({ icon: box(c.querySelector(".mkd-card__header svg")), name: c.querySelector(".mkd-card__header svg").dataset.icon,
        body: box(c.querySelector(".mkd-card__body")) })),
      actions: all("OverviewAction").map(box),
      app: bg(el("GoogleApp")),
      map: map && { ...box(map), art: getComputedStyle(map, "::before").backgroundImage, filter: getComputedStyle(map, "::before").filter },
      places: all("MapPlace").map(box), panel: map && box(map.nextElementSibling),
      fabs: [...frame.querySelectorAll(".mkd-fab")].map((f) => ({ ...box(f), bg: bg(f) })),
      tabs: [...frame.querySelectorAll(".mkd-tabs__tab")].map((t) => ({ ...box(t), selected: t.getAttribute("aria-selected") === "true",
        pill: bg(t.querySelector(".mkd-tabs__icon")) })),
    }];
  }));
}

for (const wide of [false, true]) test(`TC-2: android shows the home screen with the hotseat and the search box, the Recents overview, Gmail, Google Maps and Messages (R-PACK-008 C10, C11, C40)${wide ? WIDE : ""}`, async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1400, height: 1100 });
  if (wide) await wideLetters(page, "Roboto");
  const errors = await open(page, "#pack=android&tab=examples");
  if (wide) test.skip(!await wideLettersLoaded(page), "neither DejaVu Sans nor Verdana is installed");
  const summary = await renderPack(page, "android");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  expect(summary.patterns.slice(0, 5)).toEqual(ANDROID);  // the pack's own first
  await page.evaluate(() => window.packGallery.tab("examples"));
  const middle = (b) => (b.left + b.right) / 2;
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    const s = await page.evaluate(readAndroidSystem, ANDROID);
    const dark = appearance === "dark";
    const inside = (b, o, at) => {
      expect(b.left, at).toBeGreaterThanOrEqual(o.left - 0.5);
      expect(b.right, at).toBeLessThanOrEqual(o.right + 0.5);
      expect(b.top, at).toBeGreaterThanOrEqual(o.top - 0.5);
      expect(b.bottom, at).toBeLessThanOrEqual(o.bottom + 0.5);
    };

    // the home screen: the wallpaper behind the white status bar, the date, the apps, the hotseat, the search box
    const h = s["android-desktop"];
    expect(h.wallpaper, appearance).toContain("data:image/svg+xml");
    expect(h.status.color, appearance).toBe("rgb(255, 255, 255)");
    expect(h.date.left, appearance).toBeLessThan(h.screen.left + 40);
    expect(h.date.top, appearance).toBeGreaterThan(h.status.bottom);
    expect([h.grid.length, h.hotseat.length], appearance).toEqual([5, 5]);
    for (const row of [h.grid, h.hotseat]) {
      for (const [i, a] of row.entries()) {
        const at = `${appearance} ${a.icon}`;
        expect(a.icon, at).toMatch(/^android:.*App$/);
        expect([a.width, a.height], at).toEqual([54, 54]);
        expect(a.radius, at).toBe("50%");
        expect(a.top, at).toBeCloseTo(row[0].top, 0);
        expect(middle(a), at).toBeCloseTo(middle(h.hotseat[i]), 0);
        expect(a.named, at).toBe(row === h.grid);
        inside(a, h.screen, at);
      }
    }
    expect(h.hotseat.map((a) => a.icon), appearance).toEqual(["android:phoneApp", "android:messagesApp", "android:playStoreApp", "android:chromeApp", "android:cameraApp"]);
    expect(h.grid[0].title.bottom, appearance).toBeLessThan(h.hotseat[0].top);
    expect(h.hotseat[0].bottom, appearance).toBeLessThan(h.search.top);
    expect(h.search.icons, appearance).toEqual(["android:googleG", "android:voiceMic", "android:lens"]);
    expect(h.search.radius, appearance).toBeCloseTo(h.search.height / 2, 0);
    expect(middle(h.search), appearance).toBeCloseTo(middle(h.screen), 0);
    expect(h.search.bottom, appearance).toBeLessThanOrEqual(h.home.top);
    expect(h.search.bg, appearance).toBe(dark ? "rgb(40, 42, 47)" : "rgb(255, 255, 255)");

    // the overview: the last app in the middle under its icon, the one before cut off by the left edge
    const o = s["android-running"], [maps, chrome] = o.cards;
    expect([maps.name, chrome.name], appearance).toEqual(["android:mapsApp", "android:chromeApp"]);
    expect(middle(chrome.body), appearance).toBeCloseTo(middle(o.screen), 0);
    expect(middle(chrome.icon), appearance).toBeCloseTo(middle(chrome.body), 0);
    expect(chrome.icon.bottom, appearance).toBeLessThan(chrome.body.top);
    expect(chrome.body.width, appearance).toBeCloseTo(272, 0);
    expect(maps.body.left, appearance).toBeLessThan(o.screen.left);
    expect(maps.body.right, appearance).toBeGreaterThan(o.screen.left + 20);
    expect(maps.body.right, appearance).toBeLessThan(chrome.body.left);
    for (const a of o.actions) {
      expect(a.top, appearance).toBeGreaterThan(chrome.body.bottom);
      inside(a, o.screen, `${appearance} action`);
    }

    // Google's apps: their blue scheme, not the baseline purple
    for (const id of ["android-gmail", "android-maps", "android-messages"]) {
      expect(s[id].app, `${appearance} ${id}`).toBe(dark ? "rgb(19, 19, 20)" : "rgb(255, 255, 255)");
    }
    const g = s["android-gmail"], t = s["android-messages"], m = s["android-maps"];
    expect(g.fabs[0].bg, appearance).toBe(dark ? "rgb(8, 66, 160)" : "rgb(211, 227, 253)");
    expect(g.fabs[0].bottom, appearance).toBeLessThan(g.tabs[0].top);
    expect(g.tabs.map((x) => x.selected), appearance).toEqual([true, false]);
    expect(g.tabs[0].pill, appearance).toBe(dark ? "rgb(0, 74, 119)" : "rgb(194, 231, 255)");
    expect(t.fabs[0].bg, appearance).toBe(dark ? "rgb(168, 199, 250)" : "rgb(11, 87, 208)");
    expect(t.fabs[0].right, appearance).toBeGreaterThan(t.screen.right - 24);

    // Google Maps: the drawn map up to the top, recoloured in dark; places on it; the panel over its bottom; teal
    expect(m.map.art, appearance).toContain("data:image/svg+xml");
    expect(m.map.filter === "none", appearance).toBe(!dark);
    expect(m.places.length, appearance).toBe(5);
    for (const p of m.places) inside(p, m.screen, `${appearance} place`);
    inside(m.search, m.screen, `${appearance} Search here`);
    expect(m.panel.top, appearance).toBeLessThan(m.map.bottom);
    expect(m.panel.bottom, appearance).toBeLessThanOrEqual(m.tabs[0].top);
    expect(m.fabs.length, appearance).toBe(3);
    expect(m.fabs[2].bg, appearance).toBe(dark ? "rgb(127, 211, 221)" : "rgb(0, 123, 131)");
    for (const f of m.fabs) expect(f.bottom, appearance).toBeLessThan(m.panel.top);
    expect(m.tabs.map((x) => x.selected), appearance).toEqual([true, false, false]);
  }
  expect(errors).toEqual([]);
});
