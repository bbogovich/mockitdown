// R-DEV-011 TC-1.4 and TC-2 for the watch form in a browser: the shared SwiftUI elements in watchOS's forms in
// light and dark, the watchOS chrome around the 208 × 248 content box, and the gallery's watch examples. Each
// test renders with the package's Node entry onto a blank page holding only the stylesheet (no script) and
// measures in Chromium; the gallery test opens pages/packs.html.
import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { loadSharedAssets, render, stylesheet } from "../../dist/node.js";
import { inspectMockups } from "./geometry.mjs";
import { open, PATTERNS, renderPack } from "./gallery-helpers.mjs";

loadSharedAssets();

const LIST = 'NavigationStack {\n  List {\n    Toggle("Wi-Fi", isOn: true)\n'
  + '    Picker("Size", selection: "M") { Text("S"); Text("M"); Text("L") }\n'
  + '    Text("Plain row")\n    Text("Another row")\n  }\n  .navigationTitle("Timer")\n}';
const CONTROLS = 'VStack(spacing: 8) {\n  Button("Start") {}\n  Toggle("Silent", isOn: false)\n  Text("Body text")\n}';
const PAGES = 'TabView {\n  Tab("Now", systemImage: "heart") { Text("72 BPM") }\n'
  + '  Tab("Today", systemImage: "chart.bar") { Text("Today") }\n  Tab("Week", systemImage: "calendar") { Text("Week") }\n}\n'
  + '.tabViewStyle(.verticalPage)';

/** A blank page holding the figures in a column `width` px wide; the requests it makes are collected. */
async function show(page, figures, { width = 700 } = {}) {
  const requests = [];
  page.on("request", (r) => requests.push(r.url()));
  const css = stylesheet(["base", "swiftui"]);
  await page.setContent(`<!doctype html><html><head><style>${css}</style><style>body{margin:0}.col{width:${width}px}</style>`
    + `</head><body>${figures.map((f) => `<div class="col">${f}</div>`).join("")}</body></html>`);
  expect(await page.locator("script").count()).toBe(0);
  return requests;
}

function fig(source, options) {
  const r = render(source, { pack: "swiftui", device: "watch", ...options });
  expect(r.diagnostics.map(String)).toEqual([]);
  return r.html;
}

test("TC-1.4: at watch, rows are separate platters, a Button a full-width capsule, a Toggle a platter, a Picker a wheel, on black (C5)", async ({ page }) => {
  await show(page, [fig(LIST, { appearance: "both" }), fig(CONTROLS, { appearance: "both" })]);
  const frames = await page.locator(".mkd-frame").evaluateAll((all) => all.map((f) => {
    const box = (e) => e.getBoundingClientRect();
    const cs = (e) => getComputedStyle(e);
    const screen = f.querySelector(".mkd-screen");
    const rows = [...f.querySelectorAll(".mkd-list > .mkd-listitem")].filter((r) => !r.querySelector(".mkd-wheel"));
    const button = f.querySelector('.mkd-button[data-el="Button"]');
    const toggle = f.querySelector('.mkd-vstack > .mkd-toggle');
    const wheel = f.querySelector(".mkd-wheel");
    const body = f.querySelector('.mkd-vstack > .mkd-text, .mkd-list .mkd-text');
    return {
      appearance: f.dataset.appearance, bg: cs(f).backgroundColor, screenBg: cs(screen).backgroundColor,
      rows: rows.map((r) => ({ top: box(r).top, bottom: box(r).bottom, bg: cs(r).backgroundColor, radius: parseFloat(cs(r).borderTopLeftRadius), w: box(r).width })),
      screenW: box(screen).width,
      button: button && { w: box(button).width, h: box(button).height, radius: parseFloat(cs(button).borderTopLeftRadius), bg: cs(button).backgroundColor, parentW: box(button.parentElement).width },
      toggle: toggle && { bg: cs(toggle).backgroundColor, radius: parseFloat(cs(toggle).borderTopLeftRadius),
        trackRight: box(toggle.querySelector(".mkd-toggle__track")).right, right: box(toggle).right },
      wheel: wheel && { label: wheel.querySelector(".mkd-wheel__label")?.textContent, band: cs(wheel.querySelector(".mkd-wheel__band")).borderTopColor,
        selected: wheel.querySelector('[aria-selected="true"]').textContent, items: wheel.querySelectorAll(".mkd-wheel__item").length },
      font: body && parseFloat(cs(body).fontSize),
    };
  }));
  expect(frames.map((f) => f.appearance)).toEqual(["light", "dark", "light", "dark"]);
  for (const f of frames) {
    const at = f.appearance;
    expect(f.bg, at).toBe("rgb(0, 0, 0)");
    expect(f.screenBg, at).toBe("rgb(0, 0, 0)");
    expect(f.font, at).toBe(17);                                        // watchOS Body at the 46 mm default size
  }
  for (const f of frames.slice(0, 2)) {
    expect(f.rows.length).toBeGreaterThanOrEqual(3);
    for (let i = 0; i < f.rows.length; i++) {
      expect(f.rows[i].bg, f.appearance).toBe("rgb(34, 34, 35)");
      expect(f.rows[i].radius).toBeGreaterThanOrEqual(20);
      expect(f.rows[i].w).toBeGreaterThan(f.screenW - 12);
      if (i) expect(f.rows[i].top - f.rows[i - 1].bottom, "rows apart").toBeGreaterThan(3);
    }
    expect(f.wheel).toEqual({ label: "Size", band: "rgb(48, 209, 88)", selected: "M", items: 3 });
  }
  for (const f of frames.slice(2)) {
    expect(Math.abs(f.button.w - f.button.parentW), "full width").toBeLessThan(1);
    expect(f.button.radius).toBeGreaterThanOrEqual(f.button.h / 2);    // a capsule
    expect(f.button.bg).toBe("rgb(34, 34, 35)");
    expect(f.toggle.bg).toBe("rgb(34, 34, 35)");
    expect(f.toggle.radius).toBeGreaterThanOrEqual(20);
    expect(f.toggle.right - f.toggle.trackRight).toBeLessThan(20);     // the switch trailing
  }
});

test("TC-1.4: a TabView at watch is vertical pages with the indicator beside the Digital Crown (C5)", async ({ page }) => {
  await show(page, [fig(PAGES)]);
  const g = await page.locator(".mkd-frame").evaluate((f) => {
    const box = (e) => e.getBoundingClientRect();
    const bar = f.querySelector(".mkd-tabs__bar");
    const dots = [...bar.querySelectorAll(".mkd-tabs__tab")].map(box);
    return { frame: box(f), bar: box(bar), crown: box(f.querySelector(".mkd-chrome__crown")), dots: dots.map((d) => [d.left, d.top]),
      label: getComputedStyle(bar.querySelector(".mkd-tabs__label")).display };
  });
  expect(g.dots.length).toBe(3);
  expect(new Set(g.dots.map(([l]) => Math.round(l))).size).toBe(1);   // one column
  expect(g.dots[1][1]).toBeGreaterThan(g.dots[0][1]);
  expect(g.frame.right - g.bar.right).toBeLessThan(10);               // at the trailing edge
  expect(g.bar.bottom).toBeGreaterThan(g.crown.top);                   // beside the crown
  expect(g.bar.top).toBeLessThan(g.crown.bottom);
  expect(g.label).toBe("none");
});

test("TC-2.1: watchOS chrome draws the time and the title under it inside the 208 × 248 box, the case and crown outside it, nothing fetched (C2)", async ({ page }) => {
  for (const width of [700, 240]) {
    const requests = await show(page, [fig(LIST)], { width });
    const g = await page.locator(".mkd-frame").evaluate((f) => {
      const box = (e) => e.getBoundingClientRect();
      const cs = getComputedStyle(f);
      return { client: [f.clientWidth, f.clientHeight], screen: [f.querySelector(".mkd-screen").offsetWidth, f.querySelector(".mkd-screen").offsetHeight],
        frame: box(f), col: box(f.closest(".col")), radius: parseFloat(cs.borderTopLeftRadius), shadow: cs.boxShadow,
        title: box(f.querySelector(".mkd-chrome__title")), titleText: f.querySelector(".mkd-chrome__title").textContent,
        time: box(f.querySelector(".mkd-chrome__time")), timeText: f.querySelector(".mkd-chrome__time").textContent,
        crown: box(f.querySelector(".mkd-chrome__crown")), button: box(f.querySelector(".mkd-chrome__button")) };
    });
    if (width === 700) {
      expect(g.client).toEqual([208, 248]);                             // the content box has the form's size
      expect(g.screen).toEqual([208, 248]);
    } else {
      expect(g.client[0]).toBeLessThan(208);                            // a narrow column shrinks it as one picture
      expect(Math.abs(g.client[1] / g.client[0] - 248 / 208)).toBeLessThan(0.02);
      expect(g.screen).toEqual(g.client);
    }
    expect(g.radius).toBeGreaterThan(30);
    expect(g.shadow).not.toBe("none");                                  // the case, drawn outside
    expect(g.titleText).toBe("Timer");
    expect(g.timeText).toBe("10:09");
    expect(g.title.top).toBeGreaterThanOrEqual(g.time.bottom - 1);      // under the time, trailing as watchOS 26
    expect(Math.abs(g.title.right - g.time.right)).toBeLessThan(1);
    expect(g.time.right).toBeLessThan(g.frame.right);
    expect(g.time.top).toBeGreaterThanOrEqual(g.frame.top);
    expect(g.frame.right - g.time.right).toBeLessThan(g.frame.width / 4);   // the top trailing corner
    expect(g.crown.left).toBeGreaterThanOrEqual(g.frame.right);           // outside the watch size
    expect(g.button.left).toBeGreaterThanOrEqual(g.frame.right);
    expect(g.crown.right).toBeLessThanOrEqual(g.col.right + 0.5);         // not cut by the column
    expect(requests.filter((u) => !u.startsWith("data:") && u !== "about:blank"), "network").toEqual([]);
  }
});

test("TC-2.2: the gallery lists the watch examples after the present ones; they render without diagnostics or overflow in light and dark (C10)", async ({ page }) => {
  test.setTimeout(120_000);
  const ids = PATTERNS.filter((p) => p.packs?.includes("swiftui")).map((p) => p.id);
  const first = ids.indexOf("swiftui-watch-face");
  expect(ids.slice(first, first + 2)).toEqual(["swiftui-watch-face", "swiftui-watch-workout"]);
  const errors = await open(page, "#pack=swiftui&tab=examples");
  const summary = await renderPack(page, "swiftui");
  expect(summary.errors).toEqual([]);
  const order = await page.evaluate(() => [...document.querySelectorAll(".pattern")].map((s) => s.dataset.pattern));
  const at = order.indexOf("swiftui-watch-face");
  expect(order.slice(at, at + 2)).toEqual(["swiftui-watch-face", "swiftui-watch-workout"]);
  expect(order.indexOf("swiftui-ipad-desktop")).toBeLessThan(at);
  const devices = await page.evaluate(() => ["swiftui-watch-face", "swiftui-watch-workout"].map((id) =>
    document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`).shadowRoot.querySelector(".mkd-frame").dataset.device));
  expect(devices).toEqual(["watch", "watch"]);
  const problems = await page.evaluate(inspectMockups, { selector: '.pattern[data-pattern^="swiftui-watch"] mockitdown-mockup' });
  expect(problems).toEqual([]);
  expect(errors).toEqual([]);
  // light and dark on a blank page: every view inside the screen, nothing scrolled out of it
  for (const id of ids.slice(first, first + 2)) {
    const source = readFileSync(new URL(`../../../shared/patterns/${id}.mockitdown`, import.meta.url), "utf8");
    await show(page, [fig(source, { appearance: "both" })]);
    const out = await page.locator(".mkd-screen").evaluateAll((screens) => screens.map((s) => {
      const r = s.getBoundingClientRect();
      const bad = [...s.querySelectorAll(".mkd-text, .mkd-card, .mkd-icon")].filter((e) => {
        const b = e.getBoundingClientRect();
        return b.width && (b.left < r.left - 1 || b.right > r.right + 1 || b.top < r.top - 1 || b.bottom > r.bottom + 1);
      }).map((e) => e.textContent.slice(0, 20));
      return { bad, scroll: s.scrollHeight - s.clientHeight };
    }));
    for (const o of out) {
      expect(o.bad, id).toEqual([]);
      expect(o.scroll, id).toBeLessThanOrEqual(1);
    }
  }
});

// ---------- visionOS (#169): R-DEV-011 C3, C6, C8, C10 for the vision form ----------

const VISION = 'TabView {\n  Tab("Library", systemImage: "photo") {\n    NavigationStack {\n      List {\n'
  + '        Toggle("Wi-Fi", isOn: true)\n        Text("Plain row")\n      }\n      .navigationTitle("Photos")\n'
  + '      .toolbar {\n        ToolbarItem(placement: .bottomOrnament) { Button("Years") {} }\n      }\n    }\n  }\n'
  + '  Tab("Albums", systemImage: "rectangle.stack") { Text("Albums") }\n  Tab("Search", systemImage: "magnifyingglass") { Text("Search") }\n}';
const VISION_CONTROLS = 'VStack(spacing: 16) {\n  Button("Explore") {}\n  TextField("Search", text: "")\n  Text("Body text")\n}';
const VISION_SPLIT = 'NavigationSplitView {\n  List {\n    Label("Artists", systemImage: "music.mic")\n'
  + '    Label("Albums", systemImage: "square.stack")\n  }\n  .navigationTitle("Library")\n} detail: {\n  Text("Albums")\n}';
const visionFig = (source, options) => fig(source, { device: "vision", ...options });
test.beforeEach(async ({ page }, info) => { if (/vision/.test(info.title)) await page.setViewportSize({ width: 1700, height: 1100 }); });
const alpha = (c) => { const m = /rgba?\(([^)]*)\)/.exec(c); const p = m ? m[1].split(/[ ,/]+/).filter(Boolean) : []; return p.length > 3 ? parseFloat(p[3]) : 1; };

test("TC-1.4: at vision, the window is glass with white text in light and dark, controls raised or recessed glass (C6)", async ({ page }) => {
  await show(page, [visionFig(VISION, { appearance: "both" }), visionFig(VISION_CONTROLS, { appearance: "both" })], { width: 1600 });
  const frames = await page.locator(".mkd-frame").evaluateAll((all) => all.map((f) => {
    const cs = (e, p) => getComputedStyle(e, p);
    const row = f.querySelector(".mkd-list > .mkd-listitem");
    const button = f.querySelector('.mkd-vstack > .mkd-button[data-el="Button"]');
    const field = f.querySelector(".mkd-vstack > .mkd-textfield > .mkd-field__control");
    const text = f.querySelector(".mkd-vstack > .mkd-text, .mkd-list .mkd-text");
    return {
      appearance: f.dataset.appearance, bg: cs(f).backgroundColor, glass: cs(f, "::after").backgroundColor,
      blur: cs(f, "::after").backdropFilter, color: text && cs(text).color, font: text && parseFloat(cs(text).fontSize) * 1280 / f.clientWidth,
      row: row && cs(row).backgroundColor,
      button: button && { bg: cs(button).backgroundColor, radius: parseFloat(cs(button).borderTopLeftRadius), h: button.getBoundingClientRect().height, color: cs(button).color },
      field: field && { bg: cs(field).backgroundColor, shadow: cs(field).boxShadow },
    };
  }));
  expect(frames.map((f) => f.appearance)).toEqual(["light", "dark", "light", "dark"]);
  for (const f of frames) {
    expect(f.bg, f.appearance).toBe("rgba(0, 0, 0, 0)");               // the frame itself is clear: the glass is its ::after
    expect(alpha(f.glass)).toBeGreaterThan(0.2);
    expect(alpha(f.glass)).toBeLessThan(0.8);                            // translucent over the room
    expect(f.blur).toMatch(/blur/);
    expect(f.color, f.appearance).toBe("rgb(255, 255, 255)");          // white in both appearances
    expect(f.font).toBeCloseTo(17, 1);                                    // visionOS Body, in points
  }
  for (const f of frames.slice(0, 2)) expect(f.row).toMatch(/^rgba\(0, 0, 0, 0\.1/);   // a list's rows recessed
  for (const f of frames.slice(2)) {
    expect(f.button.bg).toMatch(/^rgba\(255, 255, 255, 0\.1/);          // raised glass
    expect(f.button.radius).toBeGreaterThanOrEqual(f.button.h / 2);
    expect(f.button.color).toBe("rgb(255, 255, 255)");
    expect(f.field.bg).toMatch(/^rgba\(0, 0, 0, 0\.1/);                 // recessed glass
    expect(f.field.shadow).toMatch(/inset/);
  }
});

test("TC-1.4: at vision, a root TabView is the vertical tab bar ornament outside the leading edge and the bottom toolbar overlaps the bottom edge, unclipped (C6)", async ({ page }) => {
  await show(page, [visionFig(VISION)], { width: 1600 });
  const g = await page.locator(".mkd-frame").evaluate((f) => {
    const box = (e) => e.getBoundingClientRect();
    const bar = f.querySelector(".mkd-tabs__bar");
    const tabs = [...bar.querySelectorAll(".mkd-tabs__tab")].map(box);
    const bottom = f.querySelector(".mkd-bottombar");
    const b = box(bottom);
    const hit = document.elementFromPoint(b.left + b.width / 2, b.bottom - 6);
    const tabHit = document.elementFromPoint(box(bar).left + box(bar).width / 2, tabs[0].top + tabs[0].height / 2);
    return { frame: box(f), bar: box(bar), tabs: tabs.map((t) => [t.left, t.top]), label: getComputedStyle(bar.querySelector(".mkd-tabs__label")).display,
      bottom: b, hit: bottom.contains(hit), tabHit: bar.contains(tabHit), windowbar: box(f.querySelector(".mkd-chrome--windowbar")) };
  });
  expect(g.bar.right).toBeLessThan(g.frame.left - 10);                   // outside the window's leading edge
  expect(Math.abs((g.bar.top + g.bar.bottom) / 2 - (g.frame.top + g.frame.bottom) / 2)).toBeLessThan(2);
  expect(g.tabs.length).toBe(3);
  expect(new Set(g.tabs.map(([l]) => Math.round(l))).size).toBe(1);      // one column
  expect(g.label).toBe("none");                                           // symbols only
  expect(g.tabHit).toBe(true);                                            // drawn, not clipped
  expect(g.bottom.top).toBeLessThan(g.frame.bottom);                      // overlaps the bottom edge
  expect(g.bottom.bottom).toBeGreaterThan(g.frame.bottom + 10);
  expect(Math.abs((g.bottom.left + g.bottom.right) / 2 - (g.frame.left + g.frame.right) / 2)).toBeLessThan(2);
  expect(g.hit).toBe(true);                                               // its part below the window is not clipped
  expect(g.windowbar.top).toBeGreaterThan(g.bottom.bottom);               // the window bar below the ornament
});

test("TC-1.4: at vision, a NavigationSplitView's sidebar is darker glass than its detail (C6)", async ({ page }) => {
  await show(page, [visionFig(VISION_SPLIT, { appearance: "both" })], { width: 1600 });
  const cols = await page.locator(".mkd-frame").evaluateAll((all) => all.map((f) => ({
    sidebar: getComputedStyle(f.querySelector('.mkd-split__col[data-col="sidebar"]')).backgroundColor,
    detail: getComputedStyle(f.querySelector('.mkd-split__col[data-col="detail"]')).backgroundColor,
  })));
  for (const c of cols) {
    expect(alpha(c.sidebar)).toBeGreaterThan(0.2);
    expect(c.detail).toBe("rgba(0, 0, 0, 0)");
  }
});

test("TC-2.1: visionOS chrome draws the glass window of 1280 × 720 over a drawn room, the close button and the window bar below it, nothing fetched (C3)", async ({ page }) => {
  for (const width of [1600, 600]) {
    const requests = await show(page, [visionFig(VISION_CONTROLS)], { width });
    const g = await page.locator(".mkd-frame").evaluate((f) => {
      const box = (e) => e.getBoundingClientRect();
      const room = f.querySelector(".mkd-chrome--room");
      return { client: [f.clientWidth, f.clientHeight], frame: box(f), col: box(f.closest(".col")), room: box(room),
        roomBg: getComputedStyle(room).backgroundImage, radius: parseFloat(getComputedStyle(f).borderTopLeftRadius),
        close: box(f.querySelector(".mkd-chrome__close")), grabber: box(f.querySelector(".mkd-chrome__grabber")) };
    });
    if (width === 1600) expect(g.client).toEqual([1280, 720]);           // the window has the vision size
    else {
      expect(g.client[0]).toBeLessThan(1280);                             // a narrow column shrinks it as one picture
      expect(Math.abs(g.client[1] / g.client[0] - 720 / 1280)).toBeLessThan(0.01);
    }
    const s = g.frame.width / 1280;
    expect(g.radius).toBeGreaterThan(30 * s);                             // large rounded corners
    expect(g.roomBg).toMatch(/^url\("data:image\/svg\+xml/);              // drawn, never fetched
    expect(g.room.left).toBeLessThan(g.frame.left - 100 * s);             // the room around the window
    expect(g.room.right).toBeGreaterThan(g.frame.right + 100 * s);
    expect(g.room.top).toBeLessThan(g.frame.top - 50 * s);
    expect(g.room.bottom).toBeGreaterThan(g.grabber.bottom);
    for (const side of ["left", "top"]) expect(g.room[side]).toBeGreaterThanOrEqual(g.col[side] - 0.5);   // not cut by the column
    expect(g.room.right).toBeLessThanOrEqual(g.col.right + 0.5);
    expect(g.grabber.top).toBeGreaterThan(g.frame.bottom);                // below the window
    expect(Math.abs((g.grabber.left + g.grabber.right) / 2 - (g.frame.left + g.frame.right) / 2)).toBeLessThan(1);
    expect(g.close.right).toBeLessThan(g.grabber.left);                   // the close button leading the bar
    expect(Math.abs((g.close.top + g.close.bottom) / 2 - (g.grabber.top + g.grabber.bottom) / 2)).toBeLessThan(1);
    expect(requests.filter((u) => !u.startsWith("data:") && u !== "about:blank"), "network").toEqual([]);
  }
});

test("TC-2.2: the gallery lists the visionOS examples after the watch's; they render without diagnostics or overflow in light and dark (C10)", async ({ page }) => {
  test.setTimeout(120_000);
  const ids = PATTERNS.filter((p) => p.packs?.includes("swiftui")).map((p) => p.id);
  const at = ids.indexOf("swiftui-vision-browser");
  expect(ids.slice(at, at + 2)).toEqual(["swiftui-vision-browser", "swiftui-vision-home"]);
  expect(ids.indexOf("swiftui-watch-workout")).toBeLessThan(at);
  const errors = await open(page, "#pack=swiftui&tab=examples");
  const summary = await renderPack(page, "swiftui");
  expect(summary.errors).toEqual([]);
  const order = await page.evaluate(() => [...document.querySelectorAll(".pattern")].map((s) => s.dataset.pattern));
  expect(order.indexOf("swiftui-vision-browser")).toBeGreaterThan(order.indexOf("swiftui-watch-workout"));
  expect(order.indexOf("swiftui-vision-home")).toBe(order.indexOf("swiftui-vision-browser") + 1);
  const devices = await page.evaluate(() => ["swiftui-vision-browser", "swiftui-vision-home"].map((id) =>
    document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`).shadowRoot.querySelector(".mkd-frame").dataset.device));
  expect(devices).toEqual(["vision", "vision"]);
  const problems = await page.evaluate(inspectMockups, { selector: '.pattern[data-pattern^="swiftui-vision"] mockitdown-mockup' });
  expect(problems).toEqual([]);
  expect(errors).toEqual([]);
  for (const id of ["swiftui-vision-browser", "swiftui-vision-home"]) {
    const source = readFileSync(new URL(`../../../shared/patterns/${id}.mockitdown`, import.meta.url), "utf8");
    await show(page, [visionFig(source, { appearance: "both" })], { width: 1600 });
    const out = await page.locator(".mkd-screen").evaluateAll((screens) => screens.map((s) => {
      const r = s.getBoundingClientRect();
      const bad = [...s.querySelectorAll(".mkd-text, .mkd-card, .mkd-icon, .mkd-label")].filter((e) => {
        if (e.closest(".mkd-tabs__bar, .mkd-bottombar, [data-el='Ornament']")) return false;   // ornaments lie outside by design
        const b = e.getBoundingClientRect();
        return b.width && (b.left < r.left - 1 || b.right > r.right + 1 || b.top < r.top - 1 || b.bottom > r.bottom + 1);
      }).map((e) => e.textContent.slice(0, 20));
      return { bad, scroll: s.scrollHeight - s.clientHeight };
    }));
    for (const o of out) {
      expect(o.bad, id).toEqual([]);
      expect(o.scroll, id).toBeLessThanOrEqual(1);
    }
    if (id === "swiftui-vision-home") {
      // the Home View: no glass window and no window bar; round icons in staggered rows (C16)
      const home = await page.locator(".mkd-frame").first().evaluate((f) => {
        const icons = [...f.querySelectorAll('[data-el="AppIcon"] > .mkd-label__icon')].map((i) => i.getBoundingClientRect());
        const rows = [...new Set(icons.map((r) => Math.round(r.top)))];
        const firstLeft = rows.map((t) => Math.min(...icons.filter((r) => Math.round(r.top) === t).map((r) => r.left)));
        return { glass: getComputedStyle(f, "::after").display, bar: getComputedStyle(f.querySelector(".mkd-chrome--windowbar")).display,
          radius: getComputedStyle(f.querySelector('[data-el="AppIcon"] > .mkd-label__icon')).borderTopLeftRadius, rows: rows.length, firstLeft };
      });
      expect(home.glass).toBe("none");
      expect(home.bar).toBe("none");
      expect(home.radius).toBe("50%");
      expect(home.rows).toBeGreaterThanOrEqual(3);
      expect(home.firstLeft[1]).toBeGreaterThan(home.firstLeft[0] + 10);   // the second row is staggered
    }
  }
});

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
  + '  Tab("Films", systemImage: "video") { Text("Films") }\n  Tab("Search", systemImage: "magnifyingglass") { Text("Search") }\n}';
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
      icon: bar && getComputedStyle(bar.querySelector(".mkd-tabs__icon")).display,
      texts: [...f.querySelectorAll(".mkd-tabs__panel .mkd-text, .mkd-screen > .mkd-vstack .mkd-text")].map(rel) };
  }));
  expect(tabs.bar.t).toBeCloseTo(46, 0);                                // its top edge 46 points from the screen's
  expect(tabs.bar.h).toBeCloseTo(68, 0);
  expect(Math.abs(tabs.bar.l - tabs.bar.r)).toBeLessThan(1);            // centred
  expect(tabs.tabs.length).toBe(3);
  expect(new Set(tabs.tabs.map((t) => Math.round(t.t))).size).toBe(1);  // one row
  expect(tabs.icon).toBe("none");                                       // text only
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
