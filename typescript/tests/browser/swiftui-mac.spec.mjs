// What a Mac app needs in swiftui (R-PACK-048.TC-1 steps 2 to 4) in a browser: the settings and the document example,
// and the parts drawn as macOS 26 draws them at the Mac forms. Computed styles and geometry; expected values by hand.
import { expect, test } from "@playwright/test";
import { open, renderPack } from "./gallery-helpers.mjs";
import { wideLetters, wideLettersLoaded } from "./wide-fonts.mjs";

const WIDE = ", in a Linux reader's wider letters";
const EXAMPLES = ["swiftui-mac-settings", "swiftui-mac-documents"];

/** The windows of an example, and every text in them that is cut off without an ellipsis or leaves its window. */
function readWindows(ids) {
  const box = (e) => (({ left, right, top, bottom }) => ({ left, right, top, bottom }))(e.getBoundingClientRect());
  return Object.fromEntries(ids.map((id) => {
    const r = document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`).shadowRoot;
    const frame = r.querySelector(".mkd-frame");
    const windows = [...frame.querySelectorAll('[data-el="Window"], [data-el="Settings"], [data-el="UtilityWindow"]')];
    const cut = [];
    for (const w of windows) {
      const b = box(w);
      const walk = document.createTreeWalker(w, NodeFilter.SHOW_TEXT);
      for (let n = walk.nextNode(); n; n = walk.nextNode()) {
        if (!n.data.trim() || !n.parentElement.getClientRects().length) continue;
        const range = document.createRange();
        range.selectNodeContents(n);
        const t = range.getBoundingClientRect();
        let clip = n.parentElement;
        while (clip !== w && getComputedStyle(clip).overflowX === "visible") clip = clip.parentElement;
        const ellipsis = getComputedStyle(clip).textOverflow === "ellipsis" || getComputedStyle(n.parentElement).textOverflow === "ellipsis";
        if (t.right > box(clip).right + 1 && !ellipsis) cut.push(`${w.dataset.el}: ${n.data.trim()}`);
        if (t.left < b.left || t.bottom > b.bottom + 1) cut.push(`${w.dataset.el} (outside): ${n.data.trim()}`);
      }
    }
    return [id, { screen: box(frame.querySelector(".mkd-screen")), bar: box(frame.querySelector('[data-el="MenuBar"]')),
      names: windows.map((w) => w.dataset.el), boxes: windows.map(box), cut }];
  }));
}

for (const wide of [false, true]) test(`TC-1: the settings and the document example hold their windows and their text${wide ? WIDE : ""}`, async ({ page }) => {
  await page.setViewportSize({ width: 1700, height: 1100 });
  if (wide) await wideLetters(page, "-apple-system");
  const errors = await open(page, "#pack=swiftui&platform=macos&tab=examples");
  if (wide) test.skip(!await wideLettersLoaded(page), "neither DejaVu Sans nor Verdana is installed");
  const summary = await renderPack(page, "swiftui", "macos");
  expect([summary.errors, summary.empty]).toEqual([[], []]);
  expect(summary.patterns).toEqual(expect.arrayContaining(EXAMPLES));
  await page.evaluate(() => window.packGallery.tab("examples"));
  const s = await page.evaluate(readWindows, EXAMPLES);
  expect(s["swiftui-mac-settings"].names).toEqual(["Window", "Settings"]);
  expect(s["swiftui-mac-documents"].names).toEqual(["Window", "UtilityWindow"]);
  for (const id of EXAMPLES) {
    const { screen, bar, boxes, cut } = s[id];
    for (const b of boxes) {
      expect(b.left, id).toBeGreaterThanOrEqual(screen.left);
      expect(b.right, id).toBeLessThanOrEqual(screen.right);
      expect(b.top, id).toBeGreaterThanOrEqual(bar.bottom);
      expect(b.bottom, id).toBeLessThanOrEqual(screen.bottom);
    }
    expect(cut, id).toEqual([]);
  }
  expect(errors).toEqual([]);
});

/** Draw `code` alone and read it with `read(frame)`. */
function draw(page, code, attrs, read) {
  return page.evaluate(async ([code, attrs, read]) => {
    const m = document.createElement("mockitdown-mockup");
    for (const [k, v] of Object.entries(attrs)) m.setAttribute(k, v);
    m.code = code;
    m.style.cssText = "display:block;width:1500px";
    document.body.replaceChildren(m);
    await m.rendered;
    return { diagnostics: m.diagnostics.map(String), ...new Function("frame", `return (${read})(frame)`)(m.shadowRoot.querySelector(".mkd-frame")) };
  }, [code, attrs, String(read)]);
}

// The Mac look stands at the Mac forms with and without `platform`, at a device size and at fit; catalyst's Mac idiom has it too.
const PLACES = [{ pack: "swiftui", device: "desktop" }, { pack: "swiftui", device: "wide" },
  { pack: "swiftui", platform: "macos", device: "fit" }, { pack: "catalyst", device: "desktop" }];

for (const wide of [false, true]) test(`TC-1: a sheet, tabs, a check box and a push button as macOS draws them${wide ? WIDE : ""}`, async ({ page }) => {
  await page.setViewportSize({ width: 1700, height: 1200 });
  if (wide) await wideLetters(page, "-apple-system");
  const errors = await open(page, "#pack=swiftui");
  if (wide) test.skip(!await wideLettersLoaded(page), "neither DejaVu Sans nor Verdana is installed");
  for (const attrs of PLACES) {
    const at = Object.values(attrs).join(" ");
    const sheet = await draw(page, 'Text("Behind").sheet(isPresented: true) { VStack { Text("New folder"); Button("Create") } }', attrs, (frame) => {
      const box = (e) => e.getBoundingClientRect();
      const s = box(frame.querySelector(".mkd-presented")), o = box(frame.querySelector(".mkd-screen"));
      const grabber = frame.querySelector(".mkd-presented__grabber");
      return { gaps: [s.top - o.top, o.right - s.right, o.bottom - s.bottom, s.left - o.left], grabber: Boolean(grabber?.getClientRects().length) };
    });
    expect(sheet.diagnostics, at).toEqual([]);
    expect(Math.min(...sheet.gaps), `${at} ${sheet.gaps}`).toBeGreaterThanOrEqual(15);
    expect(Math.abs(sheet.gaps[1] - sheet.gaps[3]), at).toBeLessThanOrEqual(1);
    expect(sheet.grabber, at).toBe(false);
    const tabs = await draw(page, 'TabView { Tab("Harbour tides", systemImage: "clock") { Text("a") }; Tab("Stations", systemImage: "map") { Text("b") } }', attrs, (frame) => {
      const box = (e) => e.getBoundingClientRect();
      const bar = frame.querySelector(".mkd-tabs__bar"), b = box(bar), o = box(frame), p = box(frame.querySelector(".mkd-tabs__panel").firstElementChild);
      return { height: b.height, top: b.top - o.top, middle: (b.left + b.right - o.left - o.right) / 2, above: p.top - b.bottom,
        fits: [...bar.querySelectorAll(".mkd-tabs__tab")].every((t) => t.scrollWidth <= t.clientWidth + 1) };
    });
    expect(tabs.diagnostics, at).toEqual([]);
    expect(tabs.height, at).toBeCloseTo(28, 0);
    expect(tabs.top, at).toBeLessThanOrEqual(30); // at fit the figure has 16 points of its own
    expect(Math.abs(tabs.middle), at).toBeLessThanOrEqual(1);
    expect(tabs.above, at).toBeGreaterThanOrEqual(0);
    expect(tabs.fits, at).toBe(true);
    const controls = await draw(page, 'VStack { Toggle("Wi-Fi", isOn: true); Button("Continue") }', attrs, (frame) => {
      const track = frame.querySelector(".mkd-toggle__track").getBoundingClientRect(), b = frame.querySelector(".mkd-button");
      return { track: [track.width, track.height], button: b.getBoundingClientRect().height, ground: getComputedStyle(b).backgroundColor };
    });
    expect(controls.track[0], at).toBeCloseTo(controls.track[1], 0);
    expect(controls.track[0], at).toBeLessThanOrEqual(16);
    expect(controls.button, at).toBeCloseTo(24, 0);
    expect(controls.ground, at).not.toBe("rgba(0, 0, 0, 0)");
  }
  // iOS keeps its own
  const ios = await draw(page, 'Toggle("Wi-Fi", isOn: true)', { pack: "swiftui", device: "phone" }, (frame) => ({ width: frame.querySelector(".mkd-toggle__track").getBoundingClientRect().width }));
  expect(ios.width).toBeGreaterThan(40);
  expect(errors).toEqual([]);
});

test("TC-1: the links, menus and navigation links of a Mac form stand with its controls", async ({ page }) => {
  await page.setViewportSize({ width: 1700, height: 1200 });
  const errors = await open(page, "#pack=swiftui");
  const code = (style) => `Form { TextField("Name", text: "Ada"); Link("Manual", destination: "x"); Menu("Export") { Button("PDF") }; NavigationLink("Advanced") { Text("x") }; Button("Wide").frame(maxWidth: .infinity) }.formStyle(${style})`;
  for (const pack of ["swiftui", "catalyst"]) for (const style of [".columns", ".grouped"]) {
    const at = `${pack} ${style}`;
    const r = await draw(page, code(style), { pack, device: "desktop" }, (frame) => {
      const box = (e) => e.getBoundingClientRect();
      const b = frame.querySelector(".mkd-form .mkd-button:not(.mkd-menu *)"), range = document.createRange();
      range.selectNodeContents(b);
      const t = box(range), w = box(b);
      return { field: box(frame.querySelector(".mkd-textfield .mkd-field__control")).left, form: box(frame.querySelector(".mkd-form")).width,
        items: Object.fromEntries(["Link", "Menu", "NavigationLink"].map((n) => { const x = box(frame.querySelector(`.mkd-form [data-el="${n}"]`)); return [n, [x.left, x.width]]; })),
        off: (t.left + t.right - w.left - w.right) / 2 };
    });
    expect(r.diagnostics, at).toEqual([]);
    expect(Math.abs(r.off), at).toBeLessThanOrEqual(1);
    for (const [name, [left, width]] of Object.entries(r.items)) {
      if (style === ".columns") expect(Math.abs(left - r.field), `${at} ${name}`).toBeLessThanOrEqual(1);
      if (style === ".columns" || name !== "NavigationLink") expect(width, `${at} ${name}`).toBeLessThan(r.form / 2);
    }
  }
  // an explicit columns form stays on a phone's screen
  const phone = await draw(page, code(".columns"), { pack: "swiftui", device: "phone" }, (frame) => {
    const f = frame.querySelector(".mkd-form").getBoundingClientRect(), s = frame.querySelector(".mkd-screen").getBoundingClientRect();
    return { in: f.left >= s.left - 1 && f.right <= s.right + 1 };
  });
  expect(phone.in).toBe(true);
  expect(errors).toEqual([]);
});

const OPTIONS = '{ Text("Light"); Text("Dark"); Text("Auto") }';
const CONTROLS = `TextField("Name", text: "Ana"); Picker("Theme", selection: "Light") ${OPTIONS}.pickerStyle(.radioGroup); Picker("Look", selection: "Light") ${OPTIONS}.pickerStyle(.inline); Picker("Size", selection: "Light") ${OPTIONS}.pickerStyle(.segmented); Toggle("Notify", isOn: true); Toggle("Sounds", isOn: true).toggleStyle(.switch); Stepper("Copies", value: 3); DatePicker("Starts", selection: "2026-11-23"); ColorPicker("Colour"); LabeledContent("Version", value: "1.2"); Button("Reset")`;

for (const wide of [false, true]) test(`TC-1: the controls of a Mac's columns form in their two columns${wide ? WIDE : ""}`, async ({ page }) => {
  await page.setViewportSize({ width: 1700, height: 1200 });
  if (wide) await wideLetters(page, "-apple-system");
  const errors = await open(page, "#pack=swiftui");
  if (wide) test.skip(!await wideLettersLoaded(page), "neither DejaVu Sans nor Verdana is installed");
  for (const attrs of PLACES) for (const appearance of ["light", "dark"]) {
    const at = `${Object.values(attrs).join(" ")} ${appearance}`;
    const r = await draw(page, `Form { ${CONTROLS} }.formStyle(.columns)`, { ...attrs, appearance }, (frame) => {
      const box = (e) => e.getBoundingClientRect(), form = frame.querySelector(".mkd-form");
      const all = (s) => [...form.querySelectorAll(s)];
      const radios = all('[data-el="Picker"] .mkd-radiogroup__items, .mkd-radiogroup__items');
      const track = form.querySelector('.mkd-toggle[data-variant="switch"] .mkd-toggle__track');
      const field = form.querySelector(".mkd-datepicker .mkd-field__input"), stepper = form.querySelector(".mkd-datepicker__stepper");
      return {
        lefts: [".mkd-textfield .mkd-field__control", ".mkd-segmented__items", ".mkd-datepicker .mkd-field__input", ".mkd-labeled__value", ".mkd-button"]
          .map((s) => box(form.querySelector(s)).left).concat(radios.map((x) => box(x).left)),
        rights: all(".mkd-radiogroup__label, .mkd-segmented__label, .mkd-labeled__label, .mkd-datepicker .mkd-field__label, .mkd-stepper__label").map((x) => box(x).right),
        dots: all(".mkd-radio__dot").map((x) => box(x).width), marks: all(".mkd-radio").map((x) => getComputedStyle(x, "::after").content),
        rows: radios.map((x) => [...x.children].map((y) => box(y).top)),
        sw: [box(track).width, box(track).left, box(track.parentElement.querySelector(".mkd-toggle__label")).right],
        date: [box(stepper).left - box(field).right, box(stepper).height],
        stepper: all(".mkd-stepper__button").map((x) => box(x).top), up: form.querySelector(".mkd-stepper__button:last-child").dataset.step,
      };
    });
    expect(r.diagnostics, at).toEqual([]);
    for (const left of r.lefts) expect(Math.abs(left - r.lefts[0]), `${at} ${r.lefts}`).toBeLessThanOrEqual(1);
    for (const right of r.rights) expect(right, `${at} ${r.rights}`).toBeLessThanOrEqual(r.lefts[0]);
    expect(Math.max(...r.rights) - Math.min(...r.rights), at).toBeLessThanOrEqual(1);
    expect(r.dots, at).toEqual(Array(6).fill(16));
    expect(new Set(r.marks), at).toEqual(new Set(["none"]));
    for (const tops of r.rows) for (let i = 1; i < tops.length; i++) expect(tops[i] - tops[i - 1], at).toBeGreaterThan(15);
    // the switch is one at the Mac forms; Mac Catalyst's Mac idiom draws every toggle as a check box (R-PACK-041.C3)
    expect(r.sw[0], at).toBeCloseTo(attrs.pack === "catalyst" ? 16 : 38, 0);
    if (attrs.pack !== "catalyst") {
      expect(Math.abs(r.sw[1] - r.lefts[0]), at).toBeLessThanOrEqual(1);
      expect(r.sw[2], at).toBeLessThanOrEqual(r.sw[1]);
    }
    expect(r.date[0], at).toBeGreaterThanOrEqual(5);
    expect(r.up, at).toBe("up");
    expect(r.stepper[1], at).toBeLessThan(r.stepper[0]);
  }
  expect(errors).toEqual([]);
});

const ALERTS = {
  save: 'Alert("Save changes?", message: "Your changes are lost otherwise.", actions: { Button("Cancel", role: .cancel); Button("Save") })',
  remove: 'ConfirmationDialog("Discard your changes?", message: "Your edits have not been saved.", actions: { Button("Discard", role: .destructive); Button("Cancel", role: .cancel) })',
  three: 'ConfirmationDialog("Discard?", message: "Not saved.", actions: { Button("Discard", role: .destructive); Button("Keep Editing"); Button("Cancel", role: .cancel) })',
};

for (const wide of [false, true]) test(`TC-1: an alert and a confirmation dialog as macOS draws them${wide ? WIDE : ""}`, async ({ page }) => {
  await page.setViewportSize({ width: 1700, height: 1200 });
  if (wide) await wideLetters(page, "-apple-system");
  const errors = await open(page, "#pack=swiftui");
  if (wide) test.skip(!await wideLettersLoaded(page), "neither DejaVu Sans nor Verdana is installed");
  const read = (frame) => {
    const box = (e) => e.getBoundingClientRect(), d = frame.querySelector(".mkd-dialog"), o = box(d), probe = document.createElement("i");
    probe.style.color = "var(--mkd-accent)"; d.append(probe);
    const accent = getComputedStyle(probe).color; probe.remove();
    const buttons = [...d.querySelectorAll(".mkd-dialog__actions > *")], title = d.querySelector(".mkd-dialog__title");
    return { width: o.width, align: getComputedStyle(title).textAlign, size: getComputedStyle(title).fontSize, icon: getComputedStyle(d, "::before").width,
      buttons: buttons.map((b) => { const x = box(b); return { text: b.textContent.trim(), left: x.left, top: x.top, height: x.height, accent: getComputedStyle(b).backgroundColor === accent, in: x.left >= o.left && x.right <= o.right && b.scrollWidth <= b.clientWidth + 1 }; }) };
  };
  for (const attrs of PLACES) {
    const at = Object.values(attrs).join(" "), r = {};
    for (const [id, code] of Object.entries(ALERTS)) {
      r[id] = await draw(page, code, attrs, read);
      expect(r[id].diagnostics, at).toEqual([]);
      expect([r[id].width, r[id].size, r[id].icon], `${at} ${id}`).toEqual([260, "13px", "64px"]);
      expect(["start", "left"], at).toContain(r[id].align);
      for (const b of r[id].buttons) expect([Math.round(b.height), b.in], `${at} ${b.text}`).toEqual([28, true]);
    }
    const by = (id, text) => r[id].buttons.find((b) => b.text === text);
    expect(by("save", "Save").accent, at).toBe(true);
    expect(by("save", "Cancel").accent, at).toBe(false);
    expect(by("remove", "Discard").accent, at).toBe(false);
    expect(by("three", "Keep Editing").accent, at).toBe(true);
    for (const [id, action] of [["save", "Save"], ["remove", "Discard"]]) {
      const c = by(id, "Cancel"), a = by(id, action);
      expect(c.left < a.left || c.top > a.top, `${at} ${id}`).toBe(true); // beside the action, or below it where the titles need the width
    }
    expect(by("three", "Cancel").top, at).toBeGreaterThan(by("three", "Keep Editing").top);
  }
  // a text field among the actions: bordered, above the buttons, which stay side by side and keep their default
  for (const attrs of PLACES) {
    const code = 'Alert("Rename", actions: { TextField("Name", text: "Trip"); Button("Cancel", role: .cancel); Button("OK") })';
    const r = await draw(page, code, attrs, (frame) => {
      const box = (e) => e.getBoundingClientRect(), [field, cancel, ok] = frame.querySelector(".mkd-dialog__actions").children;
      return { field: box(field).bottom, width: box(field).width, tops: [box(cancel).top, box(ok).top], lefts: [box(cancel).left, box(ok).left],
        fills: [field, cancel, ok].map((x) => getComputedStyle(x).backgroundColor) };
    });
    const at = Object.values(attrs).join(" ");
    expect(r.diagnostics, at).toEqual([]);
    expect(r.width, at).toBeGreaterThan(200);
    expect(r.tops[0], at).toBe(r.tops[1]);
    expect(r.field, at).toBeLessThan(r.tops[0]);
    expect(r.lefts[0], at).toBeLessThan(r.lefts[1]);
    expect(r.fills[2], at).not.toBe(r.fills[1]);
    expect(r.fills[0], at).not.toBe(r.fills[2]);
  }
  // a phone, a tablet and Catalyst's iPad idiom keep the iOS alert
  for (const attrs of [{ pack: "swiftui", device: "tablet" }, { pack: "swiftui", device: "phone" }, { pack: "catalyst", device: "tablet" }]) {
    const r = await draw(page, ALERTS.save + (attrs.pack === "catalyst" ? ".userInterfaceIdiom(.pad)" : ""), attrs, read);
    expect([r.width > 260 * (attrs.pack === "catalyst" ? 0.77 : 1), r.size, r.align], Object.values(attrs).join(" ")).toEqual([true, "17px", "center"]);
  }
  expect(errors).toEqual([]);
});

test("TC-1: on a phone a button of a columns form stands with the controls, a picker's options stay rows with a check mark", async ({ page }) => {
  await page.setViewportSize({ width: 1700, height: 1200 });
  const errors = await open(page, "#pack=swiftui");
  for (const attrs of [{ device: "phone" }, { platform: "ios", device: "fit" }, { device: "tablet" }]) {
    const r = await draw(page, `Form { ${CONTROLS} }.formStyle(.columns)`, { pack: "swiftui", ...attrs }, (frame) => {
      const left = (s) => frame.querySelector(s).getBoundingClientRect().left;
      return { button: left('.mkd-form [data-el="Button"]'), field: left(".mkd-textfield .mkd-field__control"),
        dots: [...frame.querySelectorAll(".mkd-radio__dot")].map((x) => getComputedStyle(x).display) };
    });
    expect(r.diagnostics).toEqual([]);
    expect(Math.abs(r.button - r.field), JSON.stringify(attrs)).toBeLessThanOrEqual(1);
    expect(new Set(r.dots)).toEqual(new Set(["none"]));
  }
  expect(errors).toEqual([]);
});
