// R-DEV-011 C4, C7, C8, C10 for the tv form in a browser (#170, #191): the shared SwiftUI elements in tvOS's forms and
// its Home Screen. Each test renders with the package's Node entry onto a blank page holding only the stylesheet (no
// script) and measures in Chromium; the gallery test opens pages/packs.html.
import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { inspectMockups } from "./geometry.mjs";
import { fig, show } from "./forms-helpers.mjs";
import { open, PATTERNS, renderPack } from "./gallery-helpers.mjs";

// ---------- tvOS (#170): R-DEV-011 C4, C7, C8, C10 for the tv form ----------

const TV_LIST = 'NavigationStack {\n  List {\n    Toggle("Subtitles", isOn: true)\n'
  + '    Picker("Audio", selection: "English") { Text("English"); Text("French") }\n'
  + '    Button("Sign Out") {}\n    Text("Plain row")\n  }\n  .navigationTitle("Settings")\n}';
const TV_CARDS = 'VStack(alignment: .leading) {\n  HStack(spacing: 40) {\n'
  + '    PosterCard("One") { Image(systemName: "moon") }.tint(.teal)\n'
  + '    PosterCard("Two") { Image(systemName: "star") }.tint(.orange).focused()\n'
  + '    PosterCard("Three") { Image(systemName: "sun.max") }.tint(.red)\n  }\n'
  + '  HStack(spacing: 40) { Button("Play") {}; Button("Trailer") {}.focused(); Button("More") {} }\n}';
const TV_TABS = 'TabView {\n  Tab("Watch Now", systemImage: "play") { Text("Up Next").font(.title3) }\n'
  + '  Tab("Films") { Text("Films") }\n  Tab("Search", systemImage: "magnifyingglass") { Text("Search") }\n}';
const tvFig = (source, options) => fig(source, { device: "tv", ...options });
test.beforeEach(async ({ page }, info) => { if (/\btv\b|tvOS/.test(info.title)) await page.setViewportSize({ width: 2100, height: 1300 }); });

test("TC-1.4: at tv, a list's rows are separate focusable rows in large type, a Toggle reads On, in light and dark (C7)", async ({ page }) => {
  await show(page, [tvFig(TV_LIST, { appearance: "both" })], { width: 2000 });
  const frames = await page.locator(".mkd-frame").evaluateAll((all) => all.map((f) => {
    const box = (e) => e.getBoundingClientRect();
    const cs = (e, p) => getComputedStyle(e, p);
    const k = 1920 / f.clientWidth;
    const rows = [...f.querySelectorAll(".mkd-list > .mkd-listitem")];
    const toggle = f.querySelector(".mkd-toggle");
    return {
      appearance: f.dataset.appearance, bg: cs(f).backgroundColor, color: cs(f.querySelector(".mkd-text")).color,
      font: parseFloat(cs(f.querySelector(".mkd-list .mkd-text")).fontSize) * k,
      title: parseFloat(cs(f.querySelector(".mkd-navbar__title")).fontSize) * k, titleShown: cs(f.querySelector(".mkd-navbar__title-text")).visibility,
      rows: rows.map((r) => ({ top: box(r).top, bottom: box(r).bottom, h: box(r).height * k, radius: parseFloat(cs(r).borderTopLeftRadius) * k, bg: cs(r).backgroundColor, sep: cs(r, "::after").display })),
      track: cs(toggle.querySelector(".mkd-toggle__track")).display, on: cs(toggle, "::after").content,
    };
  }));
  expect(frames.map((f) => f.appearance)).toEqual(["light", "dark"]);
  expect(frames[0].bg).toBe("rgb(242, 242, 244)");
  expect(frames[1].bg).toBe("rgb(16, 16, 18)");
  expect(frames[0].color).toBe("rgb(0, 0, 0)");
  expect(frames[1].color).toBe("rgb(255, 255, 255)");
  for (const f of frames) {
    expect(f.font, f.appearance).toBeCloseTo(29, 0);                    // tvOS Body
    expect(f.title).toBeCloseTo(48, 0);                                 // the title in Title 3, shown
    expect(f.titleShown).toBe("visible");
    expect(f.rows.length).toBe(4);
    for (let i = 0; i < f.rows.length; i++) {
      expect(f.rows[i].h).toBeGreaterThanOrEqual(75);
      expect(f.rows[i].radius).toBeGreaterThanOrEqual(15);
      expect(f.rows[i].sep).toBe("none");
      expect(f.rows[i].bg).not.toBe("rgba(0, 0, 0, 0)");
      if (i) expect(f.rows[i].top - f.rows[i - 1].bottom, "rows apart").toBeGreaterThan(5);
    }
    expect(f.track).toBe("none");
    expect(f.on).toBe('"On"');
  }
});

test("TC-1.4: at tv, exactly the view carrying .focused() is raised, enlarged and shadowed; the others flat (C7)", async ({ page }) => {
  await show(page, [tvFig(TV_CARDS, { appearance: "both" })], { width: 2000 });
  const frames = await page.locator(".mkd-frame").evaluateAll((all) => all.map((f) => {
    const cs = (e) => getComputedStyle(e);
    const arts = [...f.querySelectorAll('[data-el="PosterCard"] > .mkd-card__body')];
    const buttons = [...f.querySelectorAll('.mkd-button[data-el="Button"]')];
    const k = 1920 / f.clientWidth;
    return {
      arts: arts.map((a) => ({ w: a.getBoundingClientRect().width * k, shadow: cs(a).boxShadow })),
      buttons: buttons.map((b) => ({ w: b.getBoundingClientRect().width * k, h: b.getBoundingClientRect().height * k, shadow: cs(b).boxShadow, bg: cs(b).backgroundColor, color: cs(b).color, z: cs(b).zIndex, radius: parseFloat(cs(b).borderTopLeftRadius) * k })),
      focused: f.querySelectorAll('[data-state="focused"]').length,
    };
  }));
  for (const f of frames) {
    expect(f.focused).toBe(2);
    const [a, b, c] = f.arts;
    expect(a.w).toBeCloseTo(220, 0);                                    // unfocused posters keep their size, flat
    expect(c.w).toBeCloseTo(220, 0);
    expect(a.shadow).toBe("none");
    expect(c.shadow).toBe("none");
    expect(b.w).toBeCloseTo(242, 0);                                    // the focused one a tenth larger, shadowed
    expect(b.shadow).not.toBe("none");
    const [play, trailer, more] = f.buttons;
    expect(trailer.h / play.h).toBeCloseTo(1.1, 2);
    expect(trailer.shadow).not.toBe("none");
    expect(trailer.bg).toBe("rgb(255, 255, 255)");                      // white with dark text in both appearances
    expect(trailer.color).toBe("rgb(29, 29, 31)");
    expect(play.shadow).toBe("none");
    expect(more.shadow).toBe("none");
    expect(play.bg).not.toBe("rgb(255, 255, 255)");
    expect(play.radius).toBeGreaterThanOrEqual(play.h / 2 - 0.5);      // a capsule
  }
});

test("TC-1.4: at tv, content lies inside the safe area and a TabView is the tab bar at the top centre (C4, C7)", async ({ page }) => {
  await show(page, [tvFig(TV_TABS), tvFig('VStack(alignment: .leading) { Text("Top leading"); Spacer(); HStack { Spacer(); Text("Bottom trailing") } }')], { width: 2000 });
  const [tabs, safe] = await page.locator(".mkd-frame").evaluateAll((all) => all.map((f) => {
    const k = 1920 / f.clientWidth;
    const fb = f.getBoundingClientRect();
    const rel = (e) => { const b = e.getBoundingClientRect(); return { l: (b.left - fb.left) * k, t: (b.top - fb.top) * k, r: (fb.right - b.right) * k, b: (fb.bottom - b.bottom) * k, w: b.width * k, h: b.height * k }; };
    const bar = f.querySelector(".mkd-tabs__bar");
    return { bar: bar && rel(bar), tabs: bar && [...bar.querySelectorAll(".mkd-tabs__tab")].map(rel),
      icons: bar && [...bar.querySelectorAll(".mkd-tabs__tab")].map((t) => { const i = t.querySelector(".mkd-tabs__icon svg"); return i && rel(i); }),
      names: bar && [...bar.querySelectorAll(".mkd-tabs__tab")].map((t) => { const r = document.createRange(); r.selectNodeContents(t.querySelector(".mkd-tabs__label") ?? t.lastChild); return rel(r); }),
      texts: [...f.querySelectorAll(".mkd-tabs__panel .mkd-text, .mkd-screen > .mkd-vstack .mkd-text")].map(rel) };
  }));
  expect(tabs.bar.t).toBeCloseTo(46, 0);                                // its top edge 46 points from the screen's
  expect(tabs.bar.h).toBeCloseTo(68, 0);
  expect(Math.abs(tabs.bar.l - tabs.bar.r)).toBeLessThan(1);            // centred
  expect(tabs.tabs.length).toBe(3);
  expect(new Set(tabs.tabs.map((t) => Math.round(t.t))).size).toBe(1);  // one row
  for (const [i, icon] of tabs.icons.entries()) {                       // the symbol beside the title, inside the tab
    if (i === 1) { expect(icon).toBeNull(); continue; }                 // a tab without one is text only
    const [tab, name] = [tabs.tabs[i], tabs.names[i]];
    expect(icon.h).toBeGreaterThan(24);
    expect(icon.h).toBeLessThan(40);
    expect(icon.l).toBeGreaterThan(tab.l + 10);
    expect(icon.l + icon.w).toBeLessThan(name.l);
    expect(Math.abs((icon.t + icon.h / 2) - (tab.t + tab.h / 2))).toBeLessThan(1.5);
    expect(name.r).toBeGreaterThan(tab.r + 10);
  }
  expect(tabs.texts[0].t).toBeGreaterThan(tabs.bar.t + tabs.bar.h);
  for (const t of [...tabs.texts, ...safe.texts]) {
    expect(t.l).toBeGreaterThanOrEqual(80 - 0.5);
    expect(t.r).toBeGreaterThanOrEqual(80 - 0.5);
    expect(t.t).toBeGreaterThanOrEqual(60 - 0.5);
    expect(t.b).toBeGreaterThanOrEqual(60 - 0.5);
  }
  expect(safe.texts[0].l).toBeCloseTo(80, 0);                           // exactly at the inset
  expect(safe.texts[0].t).toBeCloseTo(60, 0);
  expect(safe.texts[1].r).toBeCloseTo(80, 0);
  expect(safe.texts[1].b).toBeCloseTo(60, 0);
});

// ---------- tvOS against Apple's pictures (#191): the Home Screen's artwork, the focus's light, a Toggle's words ----------

const TV_HOME = 'HomeScreen {\n  HomeDock {\n    AppIcon("Photos", systemImage: "apple.photos").focused()\n    AppIcon("Settings", systemImage: "apple.system.settings")\n'
  + '    AppIcon("Music", systemImage: "apple.music")\n    AppIcon("Notes", systemImage: "apple.notes")\n    AppIcon("Search", systemImage: "search")\n  }\n}';

test("TC-1.4: at tv, an app's artwork is wide: its ground fills the 5:3 tile, its glyph whole in the middle (C22)", async ({ page }) => {
  await show(page, [tvFig(TV_HOME, { appearance: "both" })], { width: 2000 });
  const tiles = await page.locator('[data-el="AppIcon"] > .mkd-label__icon').evaluateAll((all) => all.map((tile) => {
    const rel = (e) => { const t = tile.getBoundingClientRect(), b = e.getBoundingClientRect(); return { l: (b.left - t.left) / t.width, r: (t.right - b.right) / t.width, t: (b.top - t.top) / t.height, b: (t.bottom - b.bottom) / t.height, w: b.width / t.width, h: b.height / t.height, ratio: t.width / t.height }; };
    const svg = tile.querySelector("svg");
    const ground = svg.querySelector(':scope > rect[width="16"]');
    return { name: tile.parentElement.textContent.trim(), clip: getComputedStyle(tile).overflowX, over: getComputedStyle(svg).overflowX, icon: rel(svg),
      ground: ground && rel(ground), glyph: [...svg.children].filter((e) => e.getAttribute("width") !== "16").map(rel), color: getComputedStyle(svg).color };
  }));
  expect(tiles.length).toBe(10);
  for (const t of tiles) {
    expect(t.icon.ratio, t.name).toBeCloseTo(5 / 3, 1);
    expect(t.clip, t.name).toBe("hidden");
    expect(Math.abs(t.icon.l - t.icon.r), t.name).toBeLessThan(0.01);     // the artwork in the middle
    expect(Math.abs(t.icon.t - t.icon.b), t.name).toBeLessThan(0.02);
    if (t.name.startsWith("Search")) {                                   // a plain symbol: large, white on the tile's own ground
      expect(t.icon.h).toBeGreaterThan(0.7);
      expect(t.icon.h).toBeLessThan(0.9);
      expect(t.color).toBe("rgb(255, 255, 255)");
      continue;
    }
    expect(t.over, t.name).toBe("visible");
    expect(t.icon.h, t.name).toBeCloseTo(1, 1);                           // the square artwork at the tile's height, not cropped
    expect(t.ground.l, t.name).toBeLessThan(0.005);                       // its ground from edge to edge
    expect(t.ground.r, t.name).toBeLessThan(0.005);
    for (const g of t.glyph) {
      expect(Math.min(g.t, g.b), t.name).toBeGreaterThan(0);
      expect(Math.min(g.l, g.r), t.name).toBeGreaterThan(0.15);
    }
  }
});

test("TC-1.4: at tv, the Home Screen's wallpaper, dock and focused name follow the appearance (C30)", async ({ page }) => {
  await show(page, [tvFig(TV_HOME, { appearance: "both" })], { width: 2000 });
  const [light, dark] = await page.locator(".mkd-frame").evaluateAll((all) => all.map((f) => {
    const name = getComputedStyle(f.querySelector('[data-state="focused"] > .mkd-label__title'));
    return { wall: getComputedStyle(f).backgroundImage, dock: getComputedStyle(f.querySelector('[data-el="HomeDock"]')).backgroundColor, name: name.color, shadow: name.textShadow, shown: name.visibility };
  }));
  const luminance = (rgb) => { const [r, g, b] = rgb.map((v) => { const c = v / 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const stops = (image) => [...image.matchAll(/rgba?\(([^)]+)\)/g)].map((m) => m[1].split(",").map(Number)).filter((c) => c.length === 3 || c[3] === 1).map((c) => luminance(c.slice(0, 3)));
  const ratio = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  expect(light.wall).not.toBe(dark.wall);
  expect(Math.min(...stops(light.wall))).toBeGreaterThan(0.45);
  expect(Math.max(...stops(dark.wall))).toBeLessThan(0.08);
  expect(light.dock).not.toBe(dark.dock);
  for (const f of [light, dark]) {                                        // the focused app's name is readable on every part of it
    expect(f.shown).toBe("visible");
    const [ink] = stops(f.name);
    for (const ground of stops(f.wall)) expect(ratio(ink, ground)).toBeGreaterThan(4.5);
  }
  expect(light.shadow).toBe("none");                                      // dark letters take no dark shadow
});

test("TC-1.4: at tv, only the focused poster and app catch the light, and posters keep their titles (C23, C30)", async ({ page }) => {
  await show(page, [tvFig(TV_CARDS, { appearance: "both" }), tvFig(TV_HOME), fig(TV_CARDS, { device: "phone" })], { width: 2000 });
  const frames = await page.locator(".mkd-frame").evaluateAll((all) => all.map((f) => ({
    device: f.dataset.device,
    items: [...f.querySelectorAll('[data-el="PosterCard"] > .mkd-card__body, [data-el="AppIcon"] > .mkd-label__icon')].map((art) => {
      const cs = getComputedStyle(art, "::after"), box = art.getBoundingClientRect();
      const title = art.parentElement.querySelector(".mkd-card__title");
      return { focused: art.parentElement.dataset.state === "focused", light: cs.content !== "none" && cs.backgroundImage.includes("gradient"), w: parseFloat(cs.width) / art.offsetWidth, h: parseFloat(cs.height) / art.offsetHeight,
        title: title && { shown: getComputedStyle(title).visibility, gap: title.getBoundingClientRect().top - box.bottom, top: title.getBoundingClientRect().top } };
    }),
  })));
  expect(frames.map((f) => f.device)).toEqual(["tv", "tv", "tv", "phone"]);
  for (const f of frames) {
    for (const i of f.items) {
      expect(i.light, f.device).toBe(f.device === "tv" && i.focused);
      if (i.light) { expect(i.w).toBeGreaterThan(0.97); expect(i.h).toBeGreaterThan(0.97); }
      if (i.title) { expect(i.title.shown).toBe("visible"); expect(i.title.gap).toBeGreaterThan(0); }   // clear of the artwork
    }
    const titles = f.items.filter((i) => i.title);
    if (f.device === "tv" && titles.length) expect(titles[1].title.top).toBeGreaterThan(titles[0].title.top + 5);   // moved down by the focused one
  }
});

test("TC-1.4: at tv, a Toggle reads On or Off, or the words the source gives (C18)", async ({ page }) => {
  const source = 'List {\n  Toggle("Subtitles", isOn: true)\n  Toggle("Autoplay", isOn: false)\n  Toggle("Untertitel", isOn: true, onText: "Ein", offText: "Aus")\n'
    + '  Toggle("Automatisch", isOn: false, onText: "Ein", offText: "Aus")\n}';
  await show(page, [tvFig(source)], { width: 2000 });
  const rows = await page.locator(".mkd-toggle").evaluateAll((all) => all.map((t) => {
    const after = getComputedStyle(t, "::after"), state = t.querySelector(".mkd-toggle__state");
    const k = 1920 / t.closest(".mkd-frame").clientWidth;
    return { css: after.display === "none" ? "none" : after.content, word: state?.textContent ?? null, size: state && parseFloat(getComputedStyle(state).fontSize) * k, color: state && getComputedStyle(state).color, afterColor: after.color,
      right: state && (t.getBoundingClientRect().right - parseFloat(getComputedStyle(t).paddingRight) - state.getBoundingClientRect().right) * k };
  }));
  expect(rows.map((r) => r.word ?? r.css)).toEqual(['"On"', '"Off"', "Ein", "Aus"]);
  for (const r of rows.slice(2)) {
    expect(["none", "normal"]).toContain(r.css);                          // one word, not two
    expect(r.size).toBeCloseTo(29, 0);
    expect(Math.abs(r.right)).toBeLessThan(1);
    expect(r.color).toBe(rows[0].afterColor);
  }
});

test("TC-2.1: tvOS chrome draws the full 1920 × 1080 screen without a window, the bezel outside it, nothing fetched (C4)", async ({ page }) => {
  for (const width of [2000, 700]) {
    const requests = await show(page, [tvFig(TV_TABS)], { width });
    const g = await page.locator(".mkd-frame").evaluate((f) => {
      const cs = getComputedStyle(f);
      const screen = f.querySelector(".mkd-screen");
      return { client: [f.clientWidth, f.clientHeight], screen: [screen.offsetWidth, screen.offsetHeight], radius: parseFloat(cs.borderTopLeftRadius),
        shadow: cs.boxShadow, border: cs.borderTopWidth, chrome: f.querySelectorAll(".mkd-chrome").length, frame: f.getBoundingClientRect(), col: f.closest(".col").getBoundingClientRect() };
    });
    if (width === 2000) expect(g.client).toEqual([1920, 1080]);
    else {
      expect(g.client[0]).toBeLessThan(1920);
      expect(Math.abs(g.client[1] / g.client[0] - 1080 / 1920)).toBeLessThan(0.01);
    }
    expect(g.screen).toEqual(g.client);                                 // the screen fills the frame: no window
    expect(g.radius).toBe(0);
    expect(g.border).toBe("0px");
    expect(g.chrome).toBe(0);                                           // no status bar or title bar
    expect(g.shadow).toMatch(/rgb\(11, 11, 12\)/);                      // the bezel, drawn outside
    expect(g.frame.left).toBeGreaterThan(g.col.left);
    expect(g.frame.right).toBeLessThan(g.col.right + 0.5);
    expect(requests.filter((u) => !u.startsWith("data:") && u !== "about:blank"), "network").toEqual([]);
  }
});

test("TC-2.2: the gallery lists the tvOS examples after the visionOS ones; they render without diagnostics or overflow in light and dark (C10)", async ({ page }) => {
  test.setTimeout(120_000);
  const ids = PATTERNS.filter((p) => p.packs?.includes("swiftui")).map((p) => p.id);
  const at = ids.indexOf("swiftui-tv-home");
  expect(ids.slice(at, at + 2)).toEqual(["swiftui-tv-home", "swiftui-tv-player-library"]);
  expect(ids.indexOf("swiftui-vision-home")).toBeLessThan(at);
  const errors = await open(page, "#pack=swiftui&tab=examples");
  const summary = await renderPack(page, "swiftui");
  expect(summary.errors).toEqual([]);
  const order = await page.evaluate(() => [...document.querySelectorAll(".pattern")].map((s) => s.dataset.pattern));
  expect(order.indexOf("swiftui-tv-home")).toBeGreaterThan(order.indexOf("swiftui-vision-home"));
  expect(order.indexOf("swiftui-tv-player-library")).toBe(order.indexOf("swiftui-tv-home") + 1);
  const devices = await page.evaluate(() => ["swiftui-tv-home", "swiftui-tv-player-library"].map((id) =>
    document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`).shadowRoot.querySelector(".mkd-frame").dataset.device));
  expect(devices).toEqual(["tv", "tv"]);
  const problems = await page.evaluate(inspectMockups, { selector: '.pattern[data-pattern^="swiftui-tv"] mockitdown-mockup' });
  expect(problems).toEqual([]);
  expect(errors).toEqual([]);
  for (const id of ["swiftui-tv-home", "swiftui-tv-player-library"]) {
    const source = readFileSync(new URL(`../../../shared/patterns/${id}.mockitdown`, import.meta.url), "utf8");
    await show(page, [tvFig(source, { appearance: "both" })], { width: 2000 });
    const out = await page.locator(".mkd-screen").evaluateAll((screens) => screens.map((s) => {
      const r = s.getBoundingClientRect();
      const bad = [...s.querySelectorAll(".mkd-text, .mkd-card, .mkd-icon, .mkd-label")].filter((e) => {
        // an app's artwork is cropped by its tile: the tile is what must stay on the screen
        const b = (e.closest('[data-el="AppIcon"] > .mkd-label__icon') ?? e).getBoundingClientRect();
        // a shelf runs on past the screen's trailing edge by design; nothing else leaves the screen
        const onShelf = e.closest('[data-el="Shelf"], .mkd-scroll[data-axis="horizontal"]');
        return b.width && (b.left < r.left - 1 || (!onShelf && b.right > r.right + 1) || b.top < r.top - 1 || b.bottom > r.bottom + 1);
      }).map((e) => e.textContent.slice(0, 20));
      const focused = [...s.querySelectorAll('[data-state="focused"]')].length;
      return { bad, scroll: s.scrollHeight - s.clientHeight, focused };
    }));
    for (const o of out) {
      expect(o.bad, id).toEqual([]);
      expect(o.scroll, id).toBeLessThanOrEqual(1);
      expect(o.focused, id).toBe(1);
    }
    const g = await page.locator(".mkd-frame").first().evaluate((f) => {
      const box = (e) => e.getBoundingClientRect();
      const cs = (e) => getComputedStyle(e);
      const shelf = f.querySelector('[data-el="TopShelf"]');
      const dock = f.querySelector('[data-el="HomeDock"]');
      const tiles = [...f.querySelectorAll('[data-el="AppIcon"]')].map((a) => ({ focused: a.dataset.state === "focused",
        ratio: box(a.querySelector(".mkd-label__icon")).width / box(a.querySelector(".mkd-label__icon")).height,
        radius: parseFloat(cs(a.querySelector(".mkd-label__icon")).borderTopLeftRadius), name: cs(a.querySelector(".mkd-label__title")).visibility }));
      const arts = [...f.querySelectorAll('[data-el="PosterCard"]:not([data-state]) > .mkd-card__body')].map((b) => ({ variant: b.parentElement.dataset.variant, ratio: box(b).width / box(b).height }));
      return { frame: box(f), shelf: shelf && box(shelf), dockBg: dock && cs(dock).backgroundColor, tiles, arts };
    });
    if (id === "swiftui-tv-home") {
      // the Top Shelf runs to the screen's edges (C20), the top row on a glass shelf (C21), 5:3 tiles named when focused (C22)
      expect(Math.abs(g.shelf.left - g.frame.left)).toBeLessThan(1);
      expect(Math.abs(g.shelf.right - g.frame.right)).toBeLessThan(1);
      expect(Math.abs(g.shelf.top - g.frame.top)).toBeLessThan(1);
      expect(g.dockBg).not.toBe("rgba(0, 0, 0, 0)");
      expect(g.tiles.length).toBe(10);
      for (const t of g.tiles) {
        if (!t.focused) expect(t.ratio).toBeCloseTo(5 / 3, 1);
        expect(t.radius).toBeGreaterThan(5);
        expect(t.name).toBe(t.focused ? "visible" : "hidden");
      }
    } else {
      // posters 2:3, landscape cards 16:9 (C23)
      expect(g.arts.filter((a) => a.variant === "landscape").length).toBe(4);
      for (const a of g.arts) expect(a.ratio).toBeCloseTo(a.variant === "landscape" ? 16 / 9 : 2 / 3, 1);
    }
  }
});
