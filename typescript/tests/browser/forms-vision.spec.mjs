// R-DEV-011 C3, C6, C8, C10 for the vision form in a browser (#169): the shared SwiftUI elements in visionOS's glass
// forms. Each test renders with the package's Node entry onto a blank page holding only the stylesheet (no script) and
// measures in Chromium; the gallery test opens pages/packs.html.
import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { inspectMockups } from "./geometry.mjs";
import { fig, show } from "./forms-helpers.mjs";
import { open, PATTERNS, renderPack } from "./gallery-helpers.mjs";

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
