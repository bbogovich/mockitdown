// The rest of the macOS entry of swiftui as a Mac draws it (R-PACK-048.TC-1 step 10, issue #215) in a browser, in normal
// and in wide letters: the month and the clock, labels beside their controls, the surfaces, and the sizes of the small
// parts. Computed styles and geometry; the expected values were measured on renderings of real macOS controls.
import { expect, test } from "@playwright/test";
import { open } from "./gallery-helpers.mjs";
import { wideLetters, wideLettersLoaded } from "./wide-fonts.mjs";

const MAC = [{ pack: "swiftui", device: "desktop" }, { pack: "swiftui", device: "wide" },
  { pack: "swiftui", platform: "macos", device: "fit" }, { pack: "catalyst", device: "desktop" }];
const OTHER = [{ pack: "swiftui", device: "phone" }, { pack: "swiftui", device: "tablet" }, { pack: "swiftui", platform: "visionos", device: "fit" }];

/** Draws code in the page and reads every named element: its box, and what the tests ask of its style. */
function measure(page, code, attrs, parts) {
  return page.evaluate(async ([code, attrs, parts]) => {
    const m = document.createElement("mockitdown-mockup");
    for (const [k, v] of Object.entries(attrs)) m.setAttribute(k, v);
    m.code = code;
    m.style.cssText = "display:block;width:1500px";
    document.body.replaceChildren(m);
    await m.rendered;
    const frame = m.shadowRoot.querySelector(".mkd-frame"), out = { diagnostics: m.diagnostics.map(String) };
    // a screen wider than its place is drawn scaled: the sizes are read in points
    const screen = frame.querySelector(".mkd-screen"), scale = screen.getBoundingClientRect().width / screen.offsetWidth || 1;
    for (const [name, selector] of Object.entries(parts)) {
      const all = [...frame.querySelectorAll(selector)].map((e) => {
        const b = e.getBoundingClientRect(), s = getComputedStyle(e);
        return { left: b.left / scale, right: b.right / scale, top: b.top / scale, bottom: b.bottom / scale, width: b.width / scale, height: b.height / scale,
          background: s.backgroundColor, color: s.color, font: s.fontSize, radius: s.borderTopLeftRadius, shown: s.display !== "none",
          after: getComputedStyle(e, "::after").content, cut: e.scrollWidth > e.clientWidth + 1 };
      });
      out[name] = all;
    }
    return out;
  }, [code, attrs, parts]);
}

const middle = (b) => (b.top + b.bottom) / 2;

/** One test in normal letters and one in wide ones. */
function both(title, body) {
  for (const wide of [false, true]) test(`TC-1: ${title}${wide ? ", in a Linux reader's wider letters" : ""}`, async ({ page }) => {
    await page.setViewportSize({ width: 1700, height: 1200 });
    if (wide) await wideLetters(page, "-apple-system");
    const errors = await open(page, "#pack=swiftui");
    if (wide) test.skip(!await wideLettersLoaded(page), "neither DejaVu Sans nor Verdana is installed");
    const read = async (code, attrs, parts) => {
      const r = await measure(page, code, attrs, parts);
      expect(r.diagnostics, code).toEqual([]);
      for (const name of Object.keys(parts)) expect(r[name].length, `${name} in ${JSON.stringify(attrs)}: ${code}`).toBeGreaterThan(0);
      return r;
    };
    await body(read);
    expect(errors).toEqual([]);
  });
}

both("a graphical date picker of a Mac is its label, the month in its box and the clock", async (read) => {
  const code = 'DatePicker("Starts", selection: "2026-11-23T15:30").datePickerStyle(.graphical)';
  const parts = { label: ".mkd-calendar__label", month: ".mkd-calendar__month", clock: ".mkd-calendar__clock", title: ".mkd-calendar__title", nav: ".mkd-calendar__nav", days: ".mkd-calendar__day", hours: ".mkd-calendar__hour" };
  for (const attrs of MAC) for (const appearance of ["light", "dark"]) {
    const at = `${JSON.stringify(attrs)} ${appearance}`;
    const { label: [label], month: [month], clock: [clock], title: [title], nav: [nav], days, hours } = await read(code, { ...attrs, appearance }, parts);
    expect([Math.round(month.width), Math.round(month.height), Math.round(clock.width), Math.round(clock.height)], at).toEqual([140, 148, 120, 120]);
    expect(month.left - label.right, at).toBeCloseTo(8, 0);
    expect(clock.left - month.right, at).toBeCloseTo(18, 0);
    for (const b of [label, clock]) expect(Math.abs(middle(b) - middle(month)), at).toBeLessThanOrEqual(1);
    expect(title.right, at).toBeLessThanOrEqual(nav.left);
    for (const d of days) expect(d.left >= month.left && d.right <= month.right && d.bottom <= month.bottom && !d.cut, at).toBe(true);
    for (const h of hours) expect(h.left >= clock.left && h.right <= clock.right && h.top >= clock.top && h.bottom <= clock.bottom, at).toBe(true);
    // one o'clock is right of the middle and twelve at the top; the numerals stay black on a white face in dark too
    expect(hours[0].left, at).toBeGreaterThan(hours[11].left);
    expect(hours[11].top, at).toBe(Math.min(...hours.map((h) => h.top)));
    expect(clock.color, at).toBe("rgb(0, 0, 0)");
  }
  // in a form of two columns the month starts where the fields do
  const form = `Form { TextField("Name of the survey", text: "Pier"); ${code} }.formStyle(.columns)`;
  for (const attrs of MAC) {
    const r = await read(form, attrs, { ...parts, field: ".mkd-textfield .mkd-field__control" }), at = JSON.stringify(attrs);
    expect(Math.abs(r.month[0].left - r.field[0].left), at).toBeLessThanOrEqual(1);
    expect(r.label[0].right, at).toBeLessThanOrEqual(r.month[0].left);
    expect(r.clock[0].left - r.month[0].right, at).toBeCloseTo(18, 0);
  }
});

both("labels stand beside their controls, without a colon", async (read) => {
  const options = '{ Text("Light"); Text("Dark"); Text("Automatic") }';
  const code = `VStack(alignment: .leading) { LabeledContent("Version", value: "2.1"); Picker("Look", selection: "Light") ${options}.pickerStyle(.segmented); Slider(value: 0.6) { Text("Volume") } }`;
  const parts = { version: ".mkd-labeled__label", value: ".mkd-labeled__value", look: ".mkd-segmented__label", segments: ".mkd-segmented__items", items: ".mkd-segmented__item",
    volume: ".mkd-slider__label", track: ".mkd-slider__control", line: ".mkd-slider__track", thumb: ".mkd-slider__thumb" };
  for (const attrs of MAC) {
    const r = await read(code, attrs, parts), at = JSON.stringify(attrs);
    for (const [label, control] of [["version", "value"], ["look", "segments"], ["volume", "track"]]) {
      expect(r[control][0].left - r[label][0].right, `${at} ${label}`).toBeCloseTo(8, 0);
      expect(Math.abs(middle(r[control][0]) - middle(r[label][0])), `${at} ${label}`).toBeLessThanOrEqual(2);
      expect(["none", "normal", '""'], `${at} ${label}`).toContain(r[label][0].after);
    }
    for (const item of r.items) expect(item.cut, at).toBe(false);
    expect([Math.round(r.line[0].height), Math.round(r.thumb[0].width), Math.round(r.thumb[0].height)], at).toEqual([6, 20, 16]);
  }
  for (const style of [".columns", ".grouped"]) for (const attrs of MAC) {
    const r = await read(`Form { LabeledContent("Version", value: "2.1"); Picker("Look", selection: "Light") ${options}.pickerStyle(.segmented) }.formStyle(${style})`, attrs,
      { version: ".mkd-labeled__label", look: ".mkd-segmented__label", items: ".mkd-segmented__item" });
    for (const label of [r.version[0], r.look[0]]) expect(["none", "normal", '""'], `${JSON.stringify(attrs)} ${style}`).toContain(label.after);
    for (const item of r.items) expect(item.cut, style).toBe(false);
  }
  // a switch follows its label; Mac Catalyst's Mac idiom draws every toggle as a check box (R-PACK-041.C3)
  for (const attrs of MAC.slice(0, 3)) {
    const r = await read('Toggle("Wi-Fi", isOn: true).toggleStyle(.switch)', attrs, { label: ".mkd-toggle__label", track: ".mkd-toggle__track" });
    expect(r.track[0].left - r.label[0].right, JSON.stringify(attrs)).toBeCloseTo(8, 0);
  }
  for (const attrs of OTHER) {
    const r = await read(code, attrs, parts), at = JSON.stringify(attrs);
    expect(r.look[0].bottom, at).toBeLessThanOrEqual(r.segments[0].top + 1);
    expect(r.volume[0].bottom, at).toBeLessThanOrEqual(r.track[0].top + 1);
  }
});

both("a Mac's surfaces: the window behind a grouped form, and the label of a group box above its box", async (read) => {
  const code = 'VStack { Form { Section("Sound") { LabeledContent("Output", value: "Speaker") } }.formStyle(.grouped); GroupBox("Tides") { Text("High water") } }';
  const parts = { form: ".mkd-form", title: '[data-el="GroupBox"] .mkd-card__title', body: '[data-el="GroupBox"] .mkd-card__body', box: '[data-el="GroupBox"]' };
  const clear = "rgba(0, 0, 0, 0)";
  for (const attrs of MAC) for (const [appearance, window] of [["light", "rgb(255, 255, 255)"], ["dark", "rgb(30, 30, 30)"]]) {
    const r = await read(code, { ...attrs, appearance }, parts), at = `${JSON.stringify(attrs)} ${appearance}`;
    expect([clear, window], `${at} form`).toContain(r.form[0].background);
    expect(r.title[0].bottom, at).toBeLessThanOrEqual(r.body[0].top);
    expect(r.title[0].font, at).toBe("11px");
    expect(r.body[0].background, at).not.toBe(clear);
    expect(r.box[0].background, at).toBe(clear);
  }
  for (const attrs of OTHER.slice(0, 2)) expect((await read(code, attrs, parts)).box[0].background, JSON.stringify(attrs)).not.toBe(clear);
});

both("the sizes of a Mac's gauges, progress bars, tags, tabs and the button of Sign in with Apple", async (read) => {
  const sizes = [
    ['Gauge(value: 0.7) { Text("Battery") }', ".mkd-progress__track", 16],
    ['Gauge(value: 0.7) { Text("Battery") }.gaugeStyle(.accessoryLinear)', ".mkd-progress__track", 8],
    ['ProgressView("Copying", value: 0.4)', ".mkd-progress__track", 8],
    ['Tag("Draft")', ".mkd-chip", 20],
    ['Chip("Harbour")', ".mkd-chip", 20],
    ["SignInWithAppleButton()", ".mkd-button", 30],
    ['Tabs { Tab("Day") { Text("A") }; Tab("Week") { Text("B") } }', ".mkd-tabs__tab", 24],
    ['Calendar(selection: "2026-11-23")', ".mkd-calendar__day", 24],
  ];
  for (const attrs of MAC) for (const [code, part, height] of sizes) {
    const r = await read(code, attrs, { part });
    for (const p of r.part) expect([Math.round(p.height), p.cut], `${JSON.stringify(attrs)} ${code}`).toEqual([height, false]);
  }
  for (const appearance of ["light", "dark"]) {
    const { button: [b] } = await read("SignInWithAppleButton()", { ...MAC[0], appearance }, { button: ".mkd-button" });
    expect([b.background, b.color, b.radius], appearance).toEqual(["rgb(0, 0, 0)", "rgb(255, 255, 255)", "6px"]);
  }
  for (const attrs of OTHER) for (const [code, part, height] of sizes) {
    if (code.startsWith("Gauge") || code.startsWith("Progress")) continue; // they have their own thickness on each platform
    const r = await read(code, attrs, { part });
    expect(Math.round(r.part[0].height), `${JSON.stringify(attrs)} ${code}`).toBeGreaterThan(height);
  }
});

both("a link has its chevron in a grouped form only", async (read) => {
  const part = { chevron: '[data-el="NavigationLink"] .mkd-listitem__chevron' };
  for (const attrs of MAC) {
    expect((await read('List { NavigationLink("Harbour") }', attrs, part)).chevron[0].shown, JSON.stringify(attrs)).toBe(false);
    expect((await read('Form { NavigationLink("Harbour") }.formStyle(.grouped)', attrs, part)).chevron[0].shown, JSON.stringify(attrs)).toBe(true);
  }
  expect((await read('List { NavigationLink("Harbour") }', OTHER[0], part)).chevron[0].shown).toBe(true);
});
