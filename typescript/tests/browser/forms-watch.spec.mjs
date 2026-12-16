// R-DEV-011 TC-1.4 and TC-2 for the watch form in a browser: the shared SwiftUI elements in watchOS's forms in
// light and dark, the watchOS chrome around the 208 × 248 content box, and the gallery's watch examples. Each
// test renders with the package's Node entry onto a blank page holding only the stylesheet (no script) and
// measures in Chromium; the gallery test opens pages/packs.html.
import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { inspectMockups } from "./geometry.mjs";
import { fig, show } from "./forms-helpers.mjs";
import { open, PATTERNS, renderPack } from "./gallery-helpers.mjs";
import { wideLetters, wideLettersLoaded } from "./wide-fonts.mjs";

const LIST = 'NavigationStack {\n  List {\n    Toggle("Wi-Fi", isOn: true)\n'
  + '    Picker("Size", selection: "M") { Text("S"); Text("M"); Text("L") }\n'
  + '    Text("Plain row")\n    Text("Another row")\n  }\n  .navigationTitle("Timer")\n}';
const CONTROLS = 'VStack(spacing: 8) {\n  Button("Start") {}\n  Toggle("Silent", isOn: false)\n  Text("Body text")\n}';
const PAGES = 'TabView {\n  Tab("Now", systemImage: "heart") { Text("72 BPM") }\n'
  + '  Tab("Today", systemImage: "chart.bar") { Text("Today") }\n  Tab("Week", systemImage: "calendar") { Text("Week") }\n}\n'
  + '.tabViewStyle(.verticalPage)';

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
