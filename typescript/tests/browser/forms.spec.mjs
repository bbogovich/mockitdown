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
  expect(ids.slice(-2)).toEqual(["swiftui-watch-face", "swiftui-watch-workout"]);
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
  for (const id of ids.slice(-2)) {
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
