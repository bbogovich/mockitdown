// R-PACK-047.TC-2 steps 1 and 2 (C7, C8): the gallery's entries per platform of a pack, in a browser. Which elements
// and examples an entry has is checked against the Reference pages in tests/unit/gallery-platforms.test.ts; every
// entry is rendered by gallery-packs.spec.mjs (R-WEB-004 TC-1 and TC-4).
import { expect, test } from "@playwright/test";
import { open, PATTERNS, renderPack, shownFor } from "./gallery-helpers.mjs";

const SHARED = PATTERNS.filter((p) => !p.packs).map((p) => p.id);
const link = (page, platform) => page.locator(`#packs a[data-pack="swiftui"][data-platform="${platform}"]`);
const group = (page, title) => page.locator("#packs .group").filter({ has: page.getByRole("heading", { name: title, exact: true }) });

test("TC-2.1: Desktop lists SwiftUI for macOS, with Mac elements, Mac variants and Mac examples first (C7)", async ({ page }) => {
  test.setTimeout(120_000);
  const errors = await open(page);
  await group(page, "Desktop").getByRole("link", { name: "SwiftUI for macOS", exact: true }).click();
  await expect(page.locator("#pack-title")).toHaveText("SwiftUI for macOS");
  await expect(page).toHaveTitle("SwiftUI for macOS · Pack gallery");
  await expect(page).toHaveURL(/#pack=swiftui&platform=macos&tab=elements$/);
  const summary = await page.evaluate(() => window.packGallery.renderAll());
  expect([summary.pack, summary.platform]).toEqual(["swiftui", "macos"]);
  expect([summary.empty, summary.errors]).toEqual([[], []]);
  expect(summary.elements).toEqual(shownFor({ pack: "swiftui", platform: "macos" }).elements.map((e) => e.name));
  expect(summary.elements).toEqual(expect.arrayContaining(["Dock", "MenuBarExtra", "HelpLink"]));
  for (const gone of ["HomeScreen", "AppIcon", "EditButton", "WatchFace"]) expect(summary.elements).not.toContain(gone);
  expect(await page.locator("#tab-elements .subhead").allTextContents()).toEqual(["Only in SwiftUI for macOS", "SwiftUI elements", "Core vocabulary"]);
  // the facts are the platform's
  const facts = page.locator(".pack-head .facts");
  for (const fact of ["id swiftui", "platform macos", "version macOS 26 SDK", "device desktop", "chrome macos", "group Desktop"]) await expect(facts).toContainText(fact);
  expect(await facts.locator(".forms code").allTextContents()).toEqual(["desktop", "wide"]);
  // each card draws the platform's form, and names and draws only its variants
  const drawn = await page.$$eval("#tab-elements mockitdown-mockup", (els) => [...new Set(els.map((m) => {
    const f = m.shadowRoot.querySelector(".mkd-frame");
    return [m.getAttribute("platform"), m.getAttribute("device"), f.dataset.platform, f.dataset.device].join(" ");
  }))]);
  expect(drawn).toEqual(["macos fit macos desktop"]);
  const picker = page.locator('.element[data-name="Picker"]');
  await expect(picker.locator(".variants")).toContainText(".radioGroup");
  await expect(picker.locator(".variants")).not.toContainText(".wheel");
  // examples: the Mac's own first, then the shared ones, on the desktop
  const mac = summary.patterns.slice(0, summary.patterns.length - SHARED.length);
  expect(mac).toContain("swiftui-mac");
  expect(mac.every((id) => id.startsWith("swiftui-mac"))).toBe(true);
  expect(summary.patterns.slice(mac.length)).toEqual(SHARED);
  const devices = await page.$$eval("#tab-examples mockitdown-mockup", (els) => els.map((m) => m.shadowRoot.querySelector(".mkd-frame").dataset.device));
  expect(new Set(devices)).toEqual(new Set(["desktop"]));
  expect(errors).toEqual([]);
});

test("TC-2.1: each platform stands in its group, and exactly one entry is marked (C7)", async ({ page }) => {
  await open(page);
  const entries = { macos: "Desktop", ios: "Mobile", watchos: "Watch, TV and headset", visionos: "Watch, TV and headset", tvos: "Watch, TV and headset" };
  for (const [platform, title] of Object.entries(entries)) {
    await expect(group(page, title).locator(`a[data-platform="${platform}"]`)).toHaveCount(1);
    await link(page, platform).click();
    await expect(page.locator("#pack-title")).toHaveText(await link(page, platform).locator("span").first().textContent());
    await expect(page.locator("#packs [aria-current]")).toHaveCount(1);
    await expect(link(page, platform)).toHaveAttribute("aria-current", "page");
  }
  // where the shared examples are not offered (R-PACK-048.C6), only the platform's own stand
  expect(await page.$$eval(".pattern", (els) => els.map((e) => e.dataset.pattern))).toEqual(["swiftui-tv-home", "swiftui-tv-player-library"]);
});

test("TC-2.1: iOS and iPadOS draws the desktop layouts on an iPad and the other shared examples on the iPhone, uncut (C7, #211)", async ({ page }) => {
  test.setTimeout(120_000);
  await open(page, "#pack=swiftui&platform=ios&tab=examples");
  const summary = await renderPack(page, "swiftui", "ios");
  expect([summary.empty, summary.errors]).toEqual([[], []]);
  expect(summary.patterns).toEqual(shownFor({ pack: "swiftui", platform: "ios" }).patterns.map((p) => p.id));
  expect(summary.patterns.slice(-SHARED.length)).toEqual(SHARED);
  const devices = await page.$$eval(".pattern", (els) => Object.fromEntries(els.map((s) =>
    [s.dataset.pattern, s.querySelector("mockitdown-mockup").shadowRoot.querySelector(".mkd-frame").dataset.device])));
  const layouts = PATTERNS.filter((p) => !p.packs && p.device === "desktop").map((p) => p.id);
  expect(layouts).toHaveLength(6);
  for (const id of SHARED) expect(devices[id], id).toBe(layouts.includes(id) ? "tablet" : "phone");
  // no part of a layout runs out of a box that cuts or scrolls it sideways
  const cut = await page.$$eval(".pattern", (els, ids) => els.filter((s) => ids.includes(s.dataset.pattern)).flatMap((s) =>
    [...s.querySelector("mockitdown-mockup").shadowRoot.querySelectorAll(".mkd-frame *")]
      .filter((el) => el.clientWidth > 0 && /auto|scroll/.test(getComputedStyle(el).overflowX) && el.scrollWidth > el.clientWidth + 1)
      .map((el) => `${s.dataset.pattern}: ${el.className} ${el.scrollWidth} > ${el.clientWidth}`)), layouts);
  expect(cut).toEqual([]);
  // the source names the device it is drawn with
  for (const [id, tag] of [["kanban-board", '<mockitdown-mockup pack="swiftui" platform="ios" device="tablet">'], ["sign-in", '<mockitdown-mockup pack="swiftui" platform="ios">']]) {
    const example = page.locator(`.pattern[data-pattern="${id}"]`);
    await example.getByRole("button", { name: "Show source" }).click();
    expect((await example.locator("pre").textContent()).split("\n")[0], id).toBe(tag);
  }
  expect([devices["swiftui-ipad"], devices["swiftui-iphone-list"]]).toEqual(["tablet", "phone"]);
});

test("TC-2.2: the address names the platform; without one it knows the default opens (C8)", async ({ page }) => {
  const errors = await open(page, "#pack=swiftui");
  await expect(page.locator("#pack-title")).toHaveText("SwiftUI for iOS and iPadOS");
  await expect(page).toHaveURL(/#pack=swiftui&platform=ios&tab=elements$/);
  expect(await page.evaluate(() => [window.packGallery.pack, window.packGallery.platform])).toEqual(["swiftui", "ios"]);
  await link(page, "macos").click();
  await expect(page.locator("#pack-title")).toHaveText("SwiftUI for macOS");
  await page.locator("#tabbtn-examples").click();
  await expect(page).toHaveURL(/#pack=swiftui&platform=macos&tab=examples$/);
  await expect(link(page, "tvos")).toHaveAttribute("href", "#pack=swiftui&platform=tvos&tab=examples");
  await page.reload();
  await page.waitForFunction(() => window.packGallery?.state === "ready");
  await expect(page.locator("#pack-title")).toHaveText("SwiftUI for macOS");
  await expect(page.locator("#tab-examples")).toBeVisible();
  await page.goBack(); // the platform was a history entry, the tab was not
  await expect(page.locator("#pack-title")).toHaveText("SwiftUI for iOS and iPadOS");
  // window.packGallery
  expect(await page.evaluate(async () => {
    await window.packGallery.select("swiftui", "watchos");
    const at = [window.packGallery.pack, window.packGallery.platform, location.hash];
    await window.packGallery.select("fluent", "macos");
    return [...at, window.packGallery.platform, location.hash];
  })).toEqual(["swiftui", "watchos", "#pack=swiftui&platform=watchos&tab=elements", null, "#pack=fluent&tab=elements"]);
  await open(page, "#pack=swiftui&platform=beos");
  await expect(page).toHaveURL(/#pack=swiftui&platform=ios&tab=elements$/);
  expect(errors).toEqual([]);
});

test("TC-2.1: in a narrow window the menu lists the platforms, whole, and closes on one (C7, R-WEB-004.C7)", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await open(page, "#pack=fluent");
  await page.locator("#menu").click();
  const cut = await page.$$eval("#packs a", (els) => els.filter((a) => a.scrollWidth > a.clientWidth + 1).map((a) => a.textContent));
  expect(cut).toEqual([]);
  await link(page, "macos").click();
  await expect(page.locator("#packs")).toBeHidden();
  await expect(page.locator("#pack-title")).toHaveText("SwiftUI for macOS");
});

// A fit figure has no window for an ornament to stand outside of: the tab bar and the Ornament stay in the
// figure, whole (TC-4's width check sees only what runs out at the trailing side).
test("the visionOS entry shows the tab bar and the Ornament whole in their fit samples (C7)", async ({ page }) => {
  const errors = await open(page, "#pack=swiftui&platform=visionos");
  await renderPack(page, "swiftui", "visionos");
  for (const [element, selector] of [["TabView", ".mkd-tabs__bar"], ["Ornament", '[data-el="Ornament"]']]) {
    const at = await page.locator(`.element[data-name="${element}"] mockitdown-mockup`).first().evaluate((m, sel) => {
      const of = (el) => { const r = el.getBoundingClientRect(); return { left: r.left, right: r.right, top: r.top, bottom: r.bottom }; };
      return { frame: of(m.shadowRoot.querySelector(".mkd-frame")), part: of(m.shadowRoot.querySelector(sel)) };
    }, selector);
    expect(at.part.right - at.part.left, element).toBeGreaterThan(40);
    expect(at.part.left, element).toBeGreaterThanOrEqual(at.frame.left);
    expect(at.part.right, element).toBeLessThanOrEqual(at.frame.right);
    expect(at.part.top, element).toBeGreaterThanOrEqual(at.frame.top);
    expect(at.part.bottom, element).toBeLessThanOrEqual(at.frame.bottom);
  }
  expect(errors).toEqual([]);
});

test("a .columns form on the tvOS entry keeps its labels beside its controls, inside the figure (C7)", async ({ page }) => {
  const errors = await open(page, "#pack=swiftui&platform=tvos");
  await renderPack(page, "swiftui", "tvos");
  const form = await page.locator('.element[data-name="Form"] mockitdown-mockup').nth(1).evaluate((m) => {
    const f = m.shadowRoot.querySelector('.mkd-form[data-variant="columns"]');
    const x = (el) => el.getBoundingClientRect();
    const row = f.querySelector(".mkd-select");
    return { label: x(row.querySelector(".mkd-field__label")).right, control: x(row.querySelector(".mkd-field__control")).left,
      end: x(f.querySelector(".mkd-textfield .mkd-field__control")).right, frame: x(m.shadowRoot.querySelector(".mkd-frame")).right };
  });
  expect(form.label).toBeLessThanOrEqual(form.control);
  expect(form.end).toBeLessThanOrEqual(form.frame);
  expect(errors).toEqual([]);
});
