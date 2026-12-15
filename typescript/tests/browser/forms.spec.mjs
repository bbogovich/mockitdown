// R-DEV-011 TC-1.4 and TC-2 for the watch form in a browser: the shared SwiftUI elements in watchOS's forms in
// light and dark, the watchOS chrome around the 208 × 248 content box, and the gallery's watch examples. Each
// test renders with the package's Node entry onto a blank page holding only the stylesheet (no script) and
// measures in Chromium; the gallery test opens pages/packs.html.
import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { loadSharedAssets, render, stylesheet } from "../../dist/node.js";
import { inspectMockups } from "./geometry.mjs";
import { open, PATTERNS, renderPack } from "./gallery-helpers.mjs";
import { wideLetters, wideLettersLoaded } from "./wide-fonts.mjs";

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

// #184: closer to Apple's watchOS 26 pictures (the Human Interface Guidelines' buttons, toolbars, split views,
// tab views, color and complications pages), each point measured.

const item = (placement, title, symbol) => `ToolbarItem(placement: .${placement}) { Button("${title}", systemImage: "${symbol}") {} }`;
const TOOLBAR = (...items) => `NavigationStack {\n  Text("Body").navigationTitle("Title").toolbar {\n    ${items.join("\n    ")}\n  }\n}`;

/** Boxes of the parts of the first watch frame, relative to its display, with computed styles. */
async function watchParts(page, selectors) {
  return page.locator(".mkd-frame").first().evaluate((f, sels) => {
    const o = f.getBoundingClientRect();
    const one = (e) => {
      const r = e.getBoundingClientRect();
      const cs = getComputedStyle(e);
      return { left: r.left - o.left, top: r.top - o.top, right: r.right - o.left, bottom: r.bottom - o.top, w: r.width, h: r.height,
        cx: (r.left + r.right) / 2 - o.left, cy: (r.top + r.bottom) / 2 - o.top, bg: cs.backgroundColor, image: cs.backgroundImage, color: cs.color,
        radius: parseFloat(cs.borderTopLeftRadius), display: cs.display, text: e.textContent, overflows: e.scrollWidth > e.clientWidth + 1 };
    };
    return Object.fromEntries(Object.entries(sels).map(([k, s]) => [k, [...f.querySelectorAll(s)].filter((e) => e.getClientRects().length).map(one)]));
  }, selectors);
}

test("TC-1.4: at watch, a prominent Button is filled with the tint, green by default, under dark text (C24)", async ({ page }) => {
  const src = 'VStack {\n  Button("Primary") {}.buttonStyle(.borderedProminent)\n  Button("Blue") {}.buttonStyle(.glassProminent).tint(.blue)\n'
    + '  Button("Secondary") {}\n  Button("Delete", role: .destructive) {}.buttonStyle(.borderedProminent)\n}';
  for (const appearance of ["light", "dark"]) {
    await show(page, [fig(src, { appearance }), fig('List {\n  Button("Action") {}.buttonStyle(.borderedProminent)\n  Text("Item")\n}', { appearance })]);
    const { buttons } = await watchParts(page, { buttons: ".mkd-button" });
    const ink = { "oklch(0 0 0)": "rgb(0, 0, 0)", "oklch(1 0 0)": "rgb(255, 255, 255)" };   // chosen from the tint's lightness
    expect(buttons.map((b) => [b.bg, ink[b.color] ?? b.color])).toEqual([["rgb(48, 209, 88)", "rgb(0, 0, 0)"], ["rgb(10, 132, 255)", "rgb(255, 255, 255)"],
      ["rgb(34, 34, 35)", "rgb(255, 255, 255)"], ["rgb(255, 69, 58)", "rgb(255, 255, 255)"]]);
    for (const b of buttons) expect(b.h).toBeGreaterThanOrEqual(50);
    // in a list the capsule stands by itself, without a platter behind it
    const row = await page.locator(".mkd-frame").nth(1).evaluate((f) => {
      const b = f.querySelector(".mkd-button");
      return [getComputedStyle(b).backgroundColor, getComputedStyle(b.closest(".mkd-listitem")).backgroundColor, b.getBoundingClientRect().height];
    });
    expect(row.slice(0, 2)).toEqual(["rgb(48, 209, 88)", "rgba(0, 0, 0, 0)"]);
    expect(row[2]).toBeGreaterThanOrEqual(50);
  }
});

test("TC-1.4: at watch, the back button and the toolbar's items are glass circles in the display's corners, the time and title making room (C25)", async ({ page }) => {
  const parts = { back: ".mkd-navbar__back", leading: ".mkd-navbar__leading .mkd-button", trailing: ".mkd-navbar__trailing .mkd-button",
    bottom: ".mkd-bottombar .mkd-button", time: ".mkd-chrome__time", title: ".mkd-chrome__title", row: ".mkd-listitem", label: ".mkd-navbar .mkd-button__label" };
  await show(page, [fig('NavigationStack(back: true) {\n  List { Text("Item") }.navigationTitle("Title")\n}')]);
  let g = await watchParts(page, parts);
  expect(g.back.length).toBe(1);
  expect([g.back[0].w, g.back[0].h]).toEqual([35, 35]);                  // 61 of the picture's 364 pixels
  expect(g.back[0].radius).toBeGreaterThanOrEqual(17.5);
  expect([g.back[0].left, g.back[0].top]).toEqual([15, 18]);
  expect(g.time[0].left).toBeGreaterThan(g.back[0].right);               // time and title trailing, beside it
  expect(Math.abs(g.time[0].right - 193)).toBeLessThan(1);
  expect(g.row[0].top).toBeGreaterThan(g.back[0].bottom);                // the content starts under it

  await show(page, [fig(TOOLBAR(item("topBarLeading", "Info", "info"), item("topBarTrailing", "Add", "plus"),
    item("bottomBar", "Back", "backward.fill"), item("bottomBar", "Play", "play.fill"), item("bottomBar", "Forward", "forward.fill")))]);
  g = await watchParts(page, parts);
  expect([g.leading[0].left, g.leading[0].top, g.leading[0].w, g.leading[0].h]).toEqual([15, 18, 35, 35]);
  expect([208 - g.trailing[0].right, g.trailing[0].top, g.trailing[0].w, g.trailing[0].h]).toEqual([15, 18, 35, 35]);
  expect(g.label).toEqual([]);                                           // the symbol alone
  expect(Math.abs(g.time[0].cx - 104)).toBeLessThan(1);                  // centred between the two
  expect(Math.abs(g.title[0].cx - 104)).toBeLessThan(1);
  expect(g.bottom.map((b) => [b.w, b.h])).toEqual([[35, 35], [46, 46], [35, 35]]);
  expect(g.bottom[0].left).toBe(15);
  expect(Math.abs(g.bottom[1].cx - 104)).toBeLessThan(1);
  expect(208 - g.bottom[2].right).toBe(15);
  for (const b of g.bottom) expect(b.bottom).toBeLessThanOrEqual(248 - 10);
});

test("TC-1.4: at watch, .containerBackground(_:for:) tints the display behind the content, black without it (C26)", async ({ page }) => {
  const src = (bg) => `NavigationStack {\n  List { Text("Item") }.navigationTitle("Title")${bg}\n}`;
  await show(page, [fig(src(".containerBackground(.blue.gradient, for: .navigation)")), fig(src(""))]);
  const at = await page.locator(".mkd-frame").evaluateAll((all) => all.map((f) => {
    const s = f.querySelector(".mkd-screen");
    const clear = [...f.querySelectorAll(".mkd-navstack, .mkd-navstack__content, .mkd-list")].map((e) => getComputedStyle(e).backgroundColor);
    return { image: getComputedStyle(s).backgroundImage, color: getComputedStyle(s).backgroundColor, clear };
  }));
  expect(at[0].image).toContain("linear-gradient");
  expect(new Set(at[0].clear)).toEqual(new Set(["rgba(0, 0, 0, 0)"]));   // nothing black over it
  expect([at[1].image, at[1].color]).toEqual(["none", "rgb(0, 0, 0)"]);
});

test("TC-1.4: at watch, the page indicator's selected dot is a track with its thumb when the page scrolls, a dot when it does not (C27)", async ({ page }) => {
  const tabs = (first) => `TabView {\n  Tab("A", systemImage: "heart") { ${first} }\n  Tab("B", systemImage: "heart") { Text("B") }\n}\n.tabViewStyle(.verticalPage)`;
  const read = () => page.locator(".mkd-frame").evaluateAll((all) => all.map((f) => [...f.querySelectorAll(".mkd-tabs__tab")].map((t) => {
    const r = t.getBoundingClientRect();
    const thumb = getComputedStyle(t, "::before");
    return { w: Math.round(r.width), h: Math.round(r.height), bg: getComputedStyle(t).backgroundColor,
      thumb: thumb.content === "none" ? null : [parseFloat(thumb.height), thumb.backgroundColor], gap: f.getBoundingClientRect().right - r.right };
  })));
  await show(page, [fig(tabs('List { Text("Item") }')), fig(tabs('Text("A")'))]);
  const [scrolls, still] = await read();
  expect([scrolls[0].w, scrolls[0].h]).toEqual([6, 21]);
  expect(scrolls[0].thumb).toEqual([8, "rgb(255, 255, 255)"]);
  expect(scrolls[0].bg).toBe(scrolls[1].bg);                             // the track in the other dots' grey
  expect([still[0].w, still[0].h, still[0].bg, still[0].thumb]).toEqual([6, 6, "rgb(255, 255, 255)", null]);
  for (const t of [...scrolls, ...still]) expect(t.gap).toBeLessThan(4);
});

test("TC-1.4: at watch, a NavigationSplitView is its sidebar alone in a navigation stack, its title under the time (C28)", async ({ page }) => {
  const src = 'NavigationSplitView {\n  List {\n    Section("Boats") { Label("Heron", systemImage: "map") }\n    Label("Curlew", systemImage: "map")\n  }\n'
    + '  .navigationTitle("Fleet")\n  .toolbar { ToolbarItem { Button("Add", systemImage: "plus") {} } }\n} detail: {\n  Text("Detail").navigationTitle("Heron")\n}';
  await show(page, [fig(src)]);
  const g = await watchParts(page, { cols: ".mkd-split__col", rows: ".mkd-listitem", title: ".mkd-chrome__title", own: ".mkd-split__title", add: ".mkd-split__toolbar .mkd-button" });
  expect(g.cols.length).toBe(1);
  expect(Math.abs(g.cols[0].w - 208)).toBeLessThan(1);
  expect(g.title[0].text).toBe("Fleet");
  expect(g.own).toEqual([]);
  expect([208 - g.add[0].right, g.add[0].top, g.add[0].w]).toEqual([15, 18, 35]);
  expect(g.rows.length).toBe(2);
  for (const r of g.rows) {
    expect(r.bg).toBe("rgb(34, 34, 35)");
    expect(r.radius).toBeGreaterThanOrEqual(20);
    expect(r.w).toBeGreaterThan(190);
  }
});

const FACE = (variant = "") => `WatchFace("10:09") {
  Complication("AQI") { Gauge(value: 0.25, label: "AQI", currentValueLabel: "42").gaugeStyle(.accessoryCircular).tint(Gradient(colors: [.green, .yellow, .red])) }
  Complication("Battery") { Gauge(value: 0.8, label: "Battery", currentValueLabel: "80").gaugeStyle(.accessoryCircularCapacity).tint(.green) }
  Complication("UV") { Text("3") }
  Complication("Timer") { Gauge(value: 0.5, label: "", currentValueLabel: "14:59").gaugeStyle(.accessoryLinearCapacity) }.variant(.corner)
}${variant}`;

test("TC-1.4: at watch, complications draw gauges: an open arc with its marker, a closed ring, a bar, a corner's arc (C29)", async ({ page }) => {
  const bar = 'WatchFace("10:09") {\n  Complication("Water") {\n    Text("32 oz")\n    Gauge(value: 0.7, label: "").gaugeStyle(.accessoryLinearCapacity)\n  }\n  .variant(.rectangular)\n}';
  await show(page, [fig(FACE(".variant(.infograph)")), fig(bar)]);
  const g = await page.locator(".mkd-frame").evaluateAll(([f, r]) => {
    const q = (s) => f.querySelector(s);
    const [open, closed] = f.querySelectorAll('.mkd-card[data-variant="circular"], .mkd-card[data-el="Complication"]:not([data-variant="corner"])');
    const arc = getComputedStyle(open.querySelector(".mkd-progress__ring"), "::before");
    const marker = getComputedStyle(open.querySelector(".mkd-progress__ring"), "::after");
    const corner = getComputedStyle(q('[data-variant="corner"] .mkd-progress__track'));
    const track = r.querySelector(".mkd-progress__track");
    return { gauge: open.querySelector(".mkd-progress").style.getPropertyValue("--mkd-gauge"), arc: arc.backgroundImage, marker: [marker.width, marker.transform],
      disc: getComputedStyle(open).backgroundColor, ring: [...closed.querySelectorAll("circle")].map((c) => getComputedStyle(c).stroke), ringW: closed.querySelector(".mkd-progress__ring").getBoundingClientRect().width,
      corner: [corner.backgroundImage.slice(0, 14), corner.maskImage !== "none"], bar: [track.getBoundingClientRect().width, track.firstChild.getBoundingClientRect().width] };
  });
  expect(g.gauge).toBe("0.2500");
  expect(g.arc).toContain("conic-gradient");
  expect(g.arc).toContain("rgb(255, 214, 10)");                          // the middle colour of the Gradient
  expect(g.marker[0]).not.toBe("auto");
  expect(g.marker[1]).not.toBe("none");
  expect(g.disc).toBe("rgba(0, 0, 0, 0)");                               // no disc behind a gauge
  expect(g.ring[0]).not.toBe(g.ring[1]);
  expect(g.ring[1]).toBe("rgb(48, 209, 88)");
  expect(g.ringW).toBeGreaterThan(40);
  expect(g.corner).toEqual(["conic-gradient", true]);
  expect(g.bar[0]).toBeGreaterThan(140);
  expect(Math.abs(g.bar[1] / g.bar[0] - 0.7)).toBeLessThan(0.02);
});

test("TC-1.4: at watch, WatchFace has two layouts, the large time and the infograph dial with hands at its time (C29)", async ({ page }) => {
  await show(page, [fig(FACE(".variant(.infograph)")), fig(FACE())]);
  const faces = await page.locator('.mkd-card[data-el="WatchFace"]').evaluateAll((all) => all.map((f) => {
    const o = f.getBoundingClientRect();
    const hand = (p) => { const cs = getComputedStyle(f, p); const m = new DOMMatrix(cs.transform === "none" ? "" : cs.transform); return cs.content === "none" ? null : Math.round(Math.atan2(m.b, m.a) * 1800 / Math.PI) / 10; };
    const parts = [...f.querySelectorAll('.mkd-card[data-el="Complication"]:not([data-variant="corner"])')].map((c) => c.getBoundingClientRect());
    return { hour: hand("::before"), minute: hand("::after"), title: parseFloat(getComputedStyle(f.querySelector(".mkd-card__title")).opacity),
      parts: parts.map((r) => [Math.round(r.left - o.left), Math.round(r.top - o.top), Math.round(r.right - o.left), Math.round(r.bottom - o.top)]) };
  }));
  expect(faces[0].hour).toBeCloseTo(-55.5, 1);                           // 10:09: 304.5 degrees
  expect(faces[0].minute).toBeCloseTo(54, 1);
  expect(faces[0].title).toBe(0);
  expect([faces[1].hour, faces[1].minute, faces[1].title]).toEqual([null, null, 1]);
  for (const { parts } of faces) {
    for (const [l, t, r, b] of parts) { expect(Math.min(l, t)).toBeGreaterThanOrEqual(0); expect(r).toBeLessThanOrEqual(208); expect(b).toBeLessThanOrEqual(248); }
    for (let i = 0; i < parts.length; i++) for (let j = i + 1; j < parts.length; j++) {
      const [a, b] = [parts[i], parts[j]];
      expect(Math.min(a[2], b[2]) - Math.max(a[0], b[0]) > 1 && Math.min(a[3], b[3]) - Math.max(a[1], b[1]) > 1, "complications apart").toBe(false);
    }
  }
});

// The titles are cut from one long title by the width its letters have on this machine, so each case is the one it says in
// any font (#192); the second run draws them in a Linux reader's letters (R-WEB-005.C7).
for (const wide of [false, true]) {
  test(`TC-1.4: at watch, a long title takes the row under the time and ends in an ellipsis beside the back button only when it must${wide ? ", in a Linux reader's wider letters" : ""} (C2)`, async ({ page }) => {
    const LONG = "Evening ferry times from the old harbour to the outer islands";
    const read = async (title, back) => {
      await show(page, [fig(`NavigationStack${back ? "(back: true)" : ""} {\n  List { Text("Item") }.navigationTitle("${title}")\n}`)]);
      const g = await watchParts(page, { title: ".mkd-chrome__title", back: ".mkd-navbar__back", time: ".mkd-chrome__time" });
      const text = await page.locator(".mkd-chrome__title").evaluate((e) => {
        const range = document.createRange();
        const width = (n) => { range.setStart(e.firstChild, 0); range.setEnd(e.firstChild, n); return range.getBoundingClientRect().width; };
        const cs = getComputedStyle(e);
        return { widths: [...e.textContent].map((_, i) => width(i + 1)), cut: [cs.overflowX, cs.textOverflow, cs.whiteSpace] };
      });
      return { title: g.title[0], back: g.back[0], time: g.time[0], ...text };
    };
    if (wide) await wideLetters(page, "SF Compact Rounded");              // the family the watch's status row names first
    await page.goto("about:blank");                                       // setContent alone opens no page, which the letters need
    if (wide) test.skip(!await wideLettersLoaded(page), "neither DejaVu Sans nor Verdana is installed");

    const alone = await read(LONG, false);
    const beside = await read(LONG, true);
    for (const g of [alone, beside]) {
      expect(g.title.overflows).toBe(true);                              // too long for either row: an ellipsis
      expect(g.cut).toEqual(["hidden", "ellipsis", "nowrap"]);
      expect(g.title.top).toBeGreaterThanOrEqual(g.time.bottom - 1);
      expect(Math.abs(g.title.right - g.time.right)).toBeLessThan(1);
    }
    expect(alone.title.w).toBeGreaterThan(170);                          // the whole row is the title's
    expect(beside.title.left).toBeGreaterThanOrEqual(beside.back.right + 4);
    expect(beside.title.w).toBeGreaterThan(130);                         // and all of it beside the button

    /** The longest start of the title whose letters take at most `room` points. */
    const within = (room) => LONG.slice(0, alone.widths.filter((w) => w <= room).length).trim();
    const fitsAlone = within(alone.title.w - 2);
    const fitsBeside = within(beside.title.w - 2);
    expect(fitsAlone.length).toBeGreaterThan(fitsBeside.length);
    expect((await read(fitsAlone, false)).title.overflows, fitsAlone).toBe(false);
    expect((await read(fitsAlone, true)).title.overflows, fitsAlone).toBe(true);
    expect((await read(fitsBeside, true)).title.overflows, fitsBeside).toBe(false);
  });
}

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
