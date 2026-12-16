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
