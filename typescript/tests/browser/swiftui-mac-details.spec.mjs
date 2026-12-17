// Small faults of swiftui and catalyst in a browser (issue #216): the dots of a page TabView, a ControlGroup, an Accordion,
// the selected row of a List, the rows of a grouped Form and a Button in a GroupBox on a Mac, catalyst's colour well and
// spinner, the points of a scatter chart, and the badge of a text button in riscos. Each in the pack's letters and in wider ones.
import { expect } from "@playwright/test";
import { both } from "./details-helpers.mjs";

const MAC = [{ pack: "swiftui", device: "desktop" }, { pack: "swiftui", platform: "macos", device: "fit" }];
const near = (a, b, d = 1.5) => Math.abs(a - b) <= d;

both("the dots of a page TabView are small, centred and at the bottom of the pages, on a tablet and in a fit frame of fixed height", async (read) => {
  const pages = 'TabView {\n  Text("Page one").tag(1)\n  Text("Page two").tag(2)\n  Text("Page three").tag(3)\n}\n.tabViewStyle(.page)';
  for (const [code, attrs] of [[pages, { pack: "swiftui", device: "tablet" }], [pages, { pack: "swiftui", device: "phone" }],
    [`${pages}\n.frame(width: 200, height: 100)`, { pack: "swiftui", device: "fit" }]]) {
    const r = await read(code, attrs, { tabs: ".mkd-tabs", bar: ".mkd-tabs__bar", dot: ".mkd-tabs__tab" });
    const name = `${JSON.stringify(attrs)}: ${code}`, [tabs] = r.tabs, [bar] = r.bar;
    expect(r.dot.length, name).toBe(3);
    for (const dot of r.dot) {
      expect(dot.width, name).toBeCloseTo(8, 0);
      expect(dot.height, name).toBeCloseTo(8, 0);
      expect(dot.top, name).toBeGreaterThanOrEqual(tabs.top);
      expect(dot.bottom, name).toBeLessThanOrEqual(tabs.bottom);
    }
    expect(near((bar.left + bar.right) / 2, (tabs.left + tabs.right) / 2), name).toBe(true);
    expect(tabs.bottom - bar.bottom, name).toBeLessThan(16);
    expect(bar.width, name).toBeLessThan(tabs.width / 2);
  }
});

both("a ControlGroup in a Mac window is one grey box 24 points tall, its icon buttons without their titles", async (read) => {
  const code = 'VStack(alignment: .leading, spacing: 12) {\n  ControlGroup {\n    Button("Back", systemImage: "chevron.left") {}\n    Button("Forward", systemImage: "chevron.right") {}\n  }\n  ControlGroup {\n    Button("Bold") {}\n    Button("Italic") {}\n  }\n}\n.padding()';
  for (const attrs of MAC) {
    const r = await read(code, attrs, { group: '.mkd-toolbar[data-el="ControlGroup"]', button: '.mkd-toolbar[data-el="ControlGroup"] > .mkd-button', label: '.mkd-toolbar[data-el="ControlGroup"] > .mkd-button > .mkd-button__label' });
    const name = JSON.stringify(attrs);
    expect(r.group.length, name).toBe(2);
    for (const g of r.group) {
      expect(g.height, name).toBeCloseTo(24, 0);
      expect(g.background, name).not.toBe("rgba(0, 0, 0, 0)");
    }
    for (const b of r.button) expect(b.height, name).toBeCloseTo(24, 0);
    expect(r.label.slice(0, 2).map((l) => l.shown), name).toEqual([false, false]);
    expect(r.label.slice(2).map((l) => l.shown), name).toEqual([true, true]);
    expect(r.label.slice(2).some((l) => l.cut), name).toBe(false);
  }
});

both("an Accordion on a Mac is drawn as a DisclosureGroup, its chevron before its title", async (read) => {
  for (const attrs of MAC) for (const el of ["DisclosureGroup", "Accordion"]) {
    const r = await read(`${el}("More") { Text("Hidden") }`, attrs, { chevron: ".mkd-accordion__chevron", title: ".mkd-accordion__title" });
    const name = `${el} ${JSON.stringify(attrs)}`;
    expect(r.chevron[0].right, name).toBeLessThanOrEqual(r.title[0].left);
    expect(r.chevron[0].width, name).toBeLessThan(16);
  }
});

both("the selected row of a List on a Mac is an accent rounded rectangle with white text, with and without a Section", async (read) => {
  const rows = '  Label("Inbox", systemImage: "tray")\n  Label("Drafts", systemImage: "doc")';
  for (const code of [`List(selection: "Inbox") {\n  Section("Favourites") {\n${rows}\n  }\n}.frame(width: 240, height: 110)`, `List(selection: "Inbox") {\n${rows}\n}.frame(width: 240, height: 90)`]) {
    for (const attrs of MAC) {
      const r = await read(code, attrs, { selected: '.mkd-listitem[data-selected="true"]', other: '.mkd-listitem:not([data-selected="true"])', title: '.mkd-listitem[data-selected="true"] .mkd-label__title', icon: '.mkd-listitem[data-selected="true"] .mkd-label__icon' });
      const name = `${JSON.stringify(attrs)}: ${code}`, [row] = r.selected, [other] = r.other;
      expect(row.background, name).not.toBe("rgba(0, 0, 0, 0)");
      expect(row.radius, name).toBe("5px");
      expect(r.title[0].color, name).toBe("rgb(255, 255, 255)");
      expect(r.icon[0].color, name).toBe("rgb(255, 255, 255)");
      expect(r.title[0].cut, name).toBe(false);
      expect(other.background, name).toBe("rgba(0, 0, 0, 0)");
    }
  }
});

both("the rows of a grouped Form on a Mac are as tall as each other, a NavigationLink too, with the same separator inset", async (read) => {
  const code = 'Form {\n  Section("Pool") {\n    Toggle("Auto Pause", isOn: true)\n    NavigationLink("Length")\n    Toggle("Lap Alerts", isOn: false)\n  }\n}\n.formStyle(.grouped)\n.frame(width: 300)';
  for (const attrs of MAC) {
    const r = await read(code, attrs, { row: ".mkd-section__body > :is(.mkd-listitem, .mkd-form__row)", link: ".mkd-section__body > .mkd-listitem" });
    const name = JSON.stringify(attrs), heights = r.row.map((x) => x.height);
    expect(heights.length, name).toBe(3);
    for (const h of heights) expect(near(h, heights[0]), `${name}: ${heights}`).toBe(true);
    expect(heights[0], name).toBeGreaterThanOrEqual(37);
    expect(r.link[0].afterLeft, name).toBe("10px");
    expect(r.link[0].afterRight, name).toBe("10px");
  }
});

both("a Button in a GroupBox on a Mac keeps its own width and stands in the middle", async (read) => {
  const code = 'GroupBox("Tides") {\n  LabeledContent("High water", value: "06:12")\n  Button("Refresh") {}\n}\n.frame(width: 320)';
  for (const attrs of MAC) {
    const r = await read(code, attrs, { body: ".mkd-card__body", button: ".mkd-card__body > .mkd-button" });
    const name = JSON.stringify(attrs), [body] = r.body, [button] = r.button;
    expect(button.width, name).toBeLessThan(body.width / 2);
    expect(near((button.left + button.right) / 2, (body.left + body.right) / 2), name).toBe(true);
    expect(button.cut, name).toBe(false);
  }
});

both("catalyst's UIColorWell is a 48 by 24 capsule and its spinner 16 points in the Mac idiom, the same on screen in the iPad idiom", async (read) => {
  for (const [idiom, code, spinner] of [["mac", "VStack(spacing: 20) {\n  UIColorWell(.red)\n  UIActivityIndicatorView()\n}", 16],
    ["pad", "VStack(spacing: 20) {\n  UIColorWell(.red)\n  UIActivityIndicatorView()\n}\n.userInterfaceIdiom(.pad)", 20]]) {
    const r = await read(code, { pack: "catalyst", device: "desktop" }, { well: '.mkd-color[data-el="UIColorWell"]', track: ".mkd-progress__track" });
    const [well] = r.well, [track] = r.track, zoom = idiom === "pad" ? 0.77 : 1;
    expect(well.width * zoom, idiom).toBeCloseTo(48, 0);
    expect(well.height * zoom, idiom).toBeCloseTo(24, 0);
    expect(well.radius, idiom).toBe("999px");
    expect(well.shadow, idiom).toContain("inset");
    expect(track.width * zoom, idiom).toBeCloseTo(spinner, 0);
    expect(track.height * zoom, idiom).toBeCloseTo(spinner, 0);
  }
});

both("a scatter chart's PointMarks stand at their x values, as opaque dots of 8 points", async (read) => {
  const code = 'Chart {\n  PointMark(x: .value("Wind", 12), y: .value("Waves", 1.4))\n  PointMark(x: .value("Wind", 3), y: .value("Waves", 0.4))\n  PointMark(x: .value("Wind", 25), y: .value("Waves", 2.9))\n  PointMark(x: .value("Wind", 14), y: .value("Waves", 1.1))\n}\n.frame(height: 160)';
  const r = await read(code, { pack: "swiftui", device: "phone" }, { dot: ".mkd-chart__dot" });
  expect(r.dot.length).toBe(4);
  for (const d of r.dot) expect(d.r).toBe("4px");
  const x = r.dot.map((d) => (d.left + d.right) / 2);
  expect(x[1]).toBeLessThan(x[0]);
  expect(x[0]).toBeLessThan(x[3]);
  expect(x[3]).toBeLessThan(x[2]);
});

both("in riscos the badge of a text button stands inside the button, after its word", async (read) => {
  const code = 'HStack(spacing: 16) {\n  Button("Alerts") {}.badge(3)\n  Button("Inbox messages") {}.badge(12)\n}\n.padding()';
  const r = await read(code, { pack: "riscos", device: "desktop" }, { button: ".mkd-button", label: ".mkd-button > .mkd-button__label", badge: ".mkd-button > .mkd-button__badge" });
  expect(r.badge.length).toBe(2);
  r.badge.forEach((badge, i) => {
    const button = r.button[i], label = r.label[i];
    expect(badge.left, `button ${i}`).toBeGreaterThanOrEqual(label.right);
    expect(badge.right, `button ${i}`).toBeLessThanOrEqual(button.right);
    expect(badge.top, `button ${i}`).toBeGreaterThanOrEqual(button.top);
    expect(badge.bottom, `button ${i}`).toBeLessThanOrEqual(button.bottom);
    expect(label.cut, `button ${i}`).toBe(false);
  });
});
