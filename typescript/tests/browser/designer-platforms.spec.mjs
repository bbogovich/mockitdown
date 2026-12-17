// R-PACK-047 TC-2 step 3 (C9, C11; browser part): choosing a platform in the designer of
// pages/designer.html, and what its gallery of elements, toolbar and template picker then show.
// Expected values written by hand from swiftui's pack.json: UtilityWindow is a Mac's alone, ActionSheet
// is on every platform but the Mac, macOS's default device is desktop and watchOS's is watch.
import { expect, test } from "@playwright/test";
import { INDEX } from "./gallery-helpers.mjs";
import { entriesOf } from "../../pages/platforms.js";

const D = "#designer";
const PACK = `${D} mockitdown-inspector [part="field"][data-key="option:pack"] select`;
const DEVICE = `${D} mockitdown-inspector [part="field"][data-key="option:device"] select`;
const CHIP = `${D} .mkd-designer__pack`;
const UNDO = `${D} [part="undo"]`;
const card = (name) => `${D} mockitdown-gallery .mkd-gallery__card[data-element="${name}"]`;

const design = (options, code = 'VStack {\n  Text("Hi")\n}\n') => JSON.stringify({
  format: "mockitdown-design", version: 1, name: "Platforms", defaults: { pack: "base" },
  mockups: [{ name: "M", x: 0, y: 0, ...(options ? { options } : {}), code }], view: { zoom: 1, x: 0, y: 0, active: "M" },
});

async function open(page, options, code) {
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto("/pages/designer.html");
  await page.waitForFunction(() => window.mockitdownDemo === "rendered");
  await page.evaluate(async (text) => {
    const d = document.querySelector("#designer");
    await d.open(text);
    await d.rendered;
  }, design(options, code));
  return errors;
}
/** The Mockup tab is what the inspector shows with nothing selected. */
const mockupTab = (page) => expect(page.locator(`${D} mockitdown-inspector [part="tab"]`)).toHaveText("Mockup");
const own = (page) => page.evaluate(() => { const s = document.querySelector("#designer").session; return s.mockup("M").options ?? null; });
/** Every element the gallery lists, as a card or under Hidden here, once it has drawn. */
const listed = (page) => page.evaluate(async () => {
  const g = document.querySelector("#designer").shadowRoot.querySelector("mockitdown-gallery");
  await g.rendered;
  return { platform: g.state.platform, names: [...g.state.cards.map((c) => c.name), ...g.state.hidden.flatMap((h) => h.elements)] };
});

test("TC-2 step 3: the pack field has one choice per platform in its group; macOS sets pack and device, the gallery follows, one undo restores all (C9, C11)", async ({ page }) => {
  const errors = await open(page, { appearance: "light" });
  await mockupTab(page);
  const pack = page.locator(PACK);
  await expect(pack.locator('optgroup[label="Desktop"] option[value="swiftui/macos"]')).toHaveText("SwiftUI for macOS");
  await expect(pack.locator('optgroup[label="Mobile"] option').first()).toHaveText("SwiftUI for iOS and iPadOS");
  await expect(pack.locator('optgroup[label="Watch, TV and headset"] option')).toHaveText(["SwiftUI for watchOS", "SwiftUI for visionOS", "SwiftUI for tvOS"]);
  await expect(pack.locator('option[value="swiftui"], option[value="lcars"]')).toHaveCount(0);
  await expect(pack).toHaveValue("base");

  await pack.selectOption("swiftui/macos");
  await expect.poll(() => own(page)).toEqual({ appearance: "light", pack: "swiftui", device: "desktop" });
  await expect(page.locator(CHIP)).toHaveText("SwiftUI for macOS");
  await expect(page.locator(DEVICE)).toHaveValue("desktop");
  await expect.poll(async () => (await listed(page)).platform).toBe("macos");
  let names = (await listed(page)).names;
  expect(names).toContain("UtilityWindow");
  expect(names).not.toContain("ActionSheet");
  const preview = page.locator(`${card("Button")} mockitdown-mockup`);
  await page.locator(card("Button")).scrollIntoViewIfNeeded();
  await expect(preview).toHaveAttribute("platform", "macos");
  await expect(preview).toHaveAttribute("device", "fit");

  // Undo restores the pack and the device together.
  await page.click(UNDO);
  expect(await own(page)).toEqual({ appearance: "light" });
  await expect(pack).toHaveValue("base");
  await expect(page.locator(CHIP)).toHaveText("base");

  await pack.selectOption("swiftui/watchos");
  await expect.poll(() => own(page)).toEqual({ appearance: "light", pack: "swiftui", device: "watch" });
  await expect.poll(async () => (await listed(page)).platform).toBe("watchos");
  names = (await listed(page)).names;
  expect(names).toContain("ActionSheet");
  expect(names).not.toContain("UtilityWindow");
  expect(errors).toEqual([]);
});

test("C9: the choice has its label and works from the keyboard", async ({ page }) => {
  await open(page, { pack: "swiftui", device: "vision" });
  await mockupTab(page);
  const pack = page.getByRole("combobox", { name: /^pack/i });
  await expect(pack).toHaveValue("swiftui/visionos");
  await expect(pack.locator("optgroup").first()).toBeAttached();
  await pack.focus();
  await pack.pressSequentially("SwiftUI for m");
  await page.keyboard.press("Enter");
  await expect.poll(() => own(page)).toEqual({ pack: "swiftui", device: "desktop" });
});

test("C11, C3: a swiftui mockup at desktop is macOS and saves as it was; an element the Mac lacks keeps working", async ({ page }) => {
  const code = 'ActionSheet("Delete?") {\n  Button("Delete")\n}\n';
  const errors = await open(page, { pack: "swiftui", device: "desktop" }, code);
  const save = () => page.evaluate(() => document.querySelector("#designer").toJSON());
  const before = await save();
  await mockupTab(page);
  await expect(page.locator(PACK)).toHaveValue("swiftui/macos");
  await expect.poll(async () => (await listed(page)).platform).toBe("macos");
  expect((await listed(page)).names).not.toContain("ActionSheet");
  await expect(page.locator(UNDO)).toBeDisabled();
  expect(await save()).toEqual(before);
  expect(await own(page)).toEqual({ pack: "swiftui", device: "desktop" });
  await expect(page.locator(`${D} mockitdown-editor .mkd-editor__view [data-el="ActionSheet"]`)).toHaveCount(1);
  expect(await page.evaluate(() => document.querySelector("#designer").session.diagnostics("M"))).toEqual([]);

  // Another device of another platform changes what is offered, and the element's device-form says so.
  await page.locator(DEVICE).selectOption("phone");
  await expect(page.locator(PACK)).toHaveValue("swiftui/ios");
  await expect.poll(async () => (await listed(page)).names.includes("ActionSheet")).toBe(true);
  expect(errors).toEqual([]);
});

test("C9: a host may still add an element the platform does not offer (C3)", async ({ page }) => {
  await open(page, { pack: "swiftui", device: "desktop" });
  await expect.poll(async () => (await listed(page)).platform).toBe("macos");
  await page.evaluate(() => document.querySelector("#designer").shadowRoot.querySelector("mockitdown-gallery").add("ActionSheet"));
  expect(await page.evaluate(() => document.querySelector("#designer").session.code("M"))).toContain("ActionSheet(");
});

test("R-TOOL-015.C6: Blank in the picker joins the active mockup's platform", async ({ page }) => {
  await open(page, { pack: "swiftui", device: "watch" });
  await page.evaluate(() => document.querySelector("#designer").run("newMockup"));
  await expect(page.getByRole("dialog", { name: "New mockup" })).toBeVisible();
  await page.keyboard.press("Enter");
  await expect.poll(() => page.evaluate(() => { const s = document.querySelector("#designer").session; return [s.active, s.mockup(s.active).options]; }))
    .toEqual(["Mockup 1", { pack: "swiftui", device: "watch" }]);
});

test("R-TOOL-015.C6: a shared desktop layout added beside an iPhone is previewed and added on an iPad", async ({ page }) => {
  const errors = await open(page, { pack: "swiftui", device: "phone" });
  await page.evaluate(() => {
    const d = document.querySelector("#designer");
    d.setAttribute("templates-href", "../shared/patterns/index.json");
    d.run("newMockup");
  });
  await page.getByRole("option", { name: /^Chat/ }).click();
  await expect(page.locator(`${D} [part="template-preview"]`)).toHaveAttribute("device", "tablet");
  await page.locator(`${D} [part="template-create"]`).click();
  await expect.poll(() => page.evaluate(() => { const s = document.querySelector("#designer").session; return [s.active, s.mockup(s.active).options]; }))
    .toEqual(["Mockup 1", { pack: "swiftui", device: "tablet" }]);
  await expect(page.locator(CHIP)).toHaveText("SwiftUI for iOS and iPadOS");
  expect(errors).toEqual([]);
});

test("C9: without the pack index the field lists every choice ungrouped", async ({ page }) => {
  await page.route("**/reference/index.json", (r) => r.fulfill({ status: 404, body: "" }));
  const errors = await open(page, { pack: "swiftui", device: "tv" });
  await mockupTab(page);
  await page.evaluate(() => document.querySelector("#designer").shadowRoot.querySelector("mockitdown-inspector").rendered);
  await expect(page.locator(PACK)).toHaveValue("swiftui/tvos");
  await expect(page.locator(`${PACK} optgroup`)).toHaveCount(0);
  await page.locator(PACK).selectOption("swiftui/macos");
  await expect.poll(() => own(page)).toEqual({ pack: "swiftui", device: "desktop" });
  expect(errors).toEqual([]);
});

test("C9 (#234): the pack index arriving before the packs, the field still offers every choice in its groups", async ({ page }) => {
  // The packs are held until the index has been served, so the inspector reads the index first. Before #234 it drew
  // the Mockup tab once, when the index came, with no pack loaded, and showed only the mockup's own pack.
  let served;
  const indexServed = new Promise((resolve) => (served = resolve));
  await page.route("**/reference/index.json", async (r) => { await r.continue(); served(); });
  await page.route("**/packs/*/pack.json", async (r) => { await indexServed; await r.continue(); });
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto("/pages/designer.html");
  await page.waitForFunction(() => window.mockitdownDemo === "rendered");
  await mockupTab(page);
  const pack = page.locator(PACK);
  await expect(pack.locator("optgroup")).toHaveCount(INDEX.groups.length);
  await expect(pack.locator('optgroup[label="Desktop"] option[value="swiftui/macos"]')).toHaveText("SwiftUI for macOS");
  await expect(pack.locator("option")).toHaveCount(1 + INDEX.groups.flatMap(entriesOf).length);
  expect(errors).toEqual([]);
});

test("R-TOOL-003.C10: the pack chip stays one line in a narrow toolbar, its tooltip has the whole name", async ({ page }) => {
  await page.setViewportSize({ width: 760, height: 900 });
  await open(page, { pack: "swiftui", device: "phone" });
  const chip = page.locator(CHIP);
  await expect(chip).toHaveText("SwiftUI for iOS and iPadOS");
  await expect(chip).toHaveAttribute("title", "Pack: SwiftUI for iOS and iPadOS");
  expect((await chip.boundingBox()).height).toBeLessThan(20);
});
