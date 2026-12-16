// R-PACK-047 TC-1 step 2 in a browser (C4, V1): a `fit` figure of a platform is drawn with that platform's controls,
// without its frame, size or chrome. The figures are rendered with the package's Node entry onto a blank page, and once
// through the mockup element on pages/mockup.html.
import { expect, test } from "@playwright/test";
import { fig, show } from "./forms-helpers.mjs";

const CONTROLS = 'VStack(alignment: .leading, spacing: 12) {\n  Button("Save") {}.buttonStyle(.borderedProminent)\n'
  + '  Button("Cancel") {}.buttonStyle(.bordered)\n  Toggle("Wi-Fi", isOn: true)\n'
  + '  Picker("Sort", selection: "Date") { Text("Date"); Text("Name") }.pickerStyle(.segmented)\n}';

/** The look of every control of a figure: the styles that tell the systems apart, part by part. */
function looks(frames) {
  const STYLES = ["backgroundColor", "color", "fontSize", "fontWeight", "lineHeight", "height", "paddingLeft", "paddingTop",
    "borderTopLeftRadius", "borderTopWidth", "boxShadow"];
  return frames.map((f) => Object.fromEntries(["Button", "Toggle", "Picker"].map((name) => [name,
    [...f.querySelectorAll(`[data-el="${name}"]`)].flatMap((e) => [e, ...e.querySelectorAll("*")]).map((e) => {
      const s = getComputedStyle(e);
      return [e.className, ...STYLES.map((k) => s[k])].join(" | ");
    })])));
}

test("TC-1: at fit, platform macos gives the button, toggle and picker of the desktop form, ios and no platform those of iOS (V1)", async ({ page }) => {
  await show(page, [
    fig(CONTROLS, { device: "fit" }), fig(CONTROLS, { device: "fit", platform: "ios" }),
    fig(CONTROLS, { device: "fit", platform: "macos" }), fig(CONTROLS, { device: "desktop" }), fig(CONTROLS, { device: "phone" }),
  ], { width: 1300 });
  const [plain, ios, macos, desktop, phone] = await page.locator(".mkd-frame").evaluateAll(looks);
  for (const name of ["Button", "Toggle", "Picker"]) {
    expect(plain[name].length, name).toBeGreaterThan(0);
    expect(ios[name], name).toEqual(plain[name]);
    expect(ios[name], name).toEqual(phone[name]);
    expect(macos[name], name).toEqual(desktop[name]);
    expect(macos[name], name).not.toEqual(ios[name]);
  }
});

test("TC-1: a fit figure of any platform has no chrome, and is as high as what it shows (C4)", async ({ page }) => {
  const ids = ["ios", "macos", "watchos", "visionos", "tvos"];
  await show(page, ids.map((platform) => fig('Text("One line")', { device: "fit", platform })), { width: 500 });
  const found = await page.locator(".mkd-frame").evaluateAll((all) => all.map((f) => ({
    platform: f.dataset.platform, chrome: f.querySelectorAll('[class*="mkd-chrome"]').length,
    width: f.getBoundingClientRect().width, height: f.getBoundingClientRect().height,
  })));
  expect(found.map((f) => f.platform)).toEqual(ids);
  for (const f of found) {
    expect(f.chrome, f.platform).toBe(0);
    expect(f.width, f.platform).toBeLessThanOrEqual(500);
    expect(f.height, f.platform).toBeLessThan(200);
  }
});

test("TC-1: a macOS window's parts at fit keep no room for a title bar's buttons (C4)", async ({ page }) => {
  const tabs = 'TabView {\n  Tab("Library", systemImage: "music.note") { Text("Songs") }\n  Tab("Search", systemImage: "magnifyingglass") { Text("Find") }\n}.tabViewStyle(.sidebarAdaptable)';
  await show(page, [fig(tabs, { device: "fit", platform: "macos" })], { width: 700 });
  const [bar, first] = await page.locator(".mkd-tabs__bar").evaluate((b) => [b, b.querySelector(".mkd-tabs__tab")].map((e) => e.getBoundingClientRect().top));
  expect(first - bar).toBeLessThan(20);
});

test("TC-1: the mockup element takes the platform attribute and draws again when it changes (C4)", async ({ page }) => {
  await page.goto("/pages/mockup.html");
  const read = () => page.evaluate(() => {
    const frame = document.querySelector("#platform-under-test").shadowRoot.querySelector(".mkd-frame");
    return [frame?.dataset.device, frame?.dataset.platform];
  });
  await page.evaluate(() => {
    const m = document.createElement("mockitdown-mockup");
    m.id = "platform-under-test";
    for (const [k, v] of [["pack", "swiftui"], ["device", "fit"], ["platform", "macos"]]) m.setAttribute(k, v);
    m.code = 'Button("Save")';
    document.body.append(m);
  });
  await expect.poll(read).toEqual(["desktop", "macos"]);
  await page.evaluate(() => document.querySelector("#platform-under-test").setAttribute("platform", "tvos"));
  await expect.poll(read).toEqual(["tv", "tvos"]);
});
