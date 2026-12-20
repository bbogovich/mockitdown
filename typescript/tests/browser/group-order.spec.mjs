// R-PACK-012 TC-3 step 6 (C9, C10, C11): the gallery's side panel and the designer's pack choice show the groups of
// shared/reference/index.json in the same order, with the same entries; steps 1 to 5 (the menus of the example site
// and the index itself) are python/tests/test_group_order.py.
import { expect, test } from "@playwright/test";
import { INDEX, REFERENCES, open } from "./gallery-helpers.mjs";
import { entriesOf } from "../../pages/platforms.js";

const TITLES = ["Core", "Wireframe", "Desktop", "Web", "Mobile", "Watch, TV and headset", "Retro", "Retro Mobile"];
const label = (e) => e.name ?? REFERENCES[e.pack].name;
const value = (e) => (e.platform ? `${e.pack}/${e.platform}` : e.pack);
const byTitle = (title) => entriesOf(INDEX.groups.find((g) => g.title === title));

test("the index has the groups in order, Web by name and Retro Mobile after Retro", () => {
  expect(INDEX.groups.map((g) => g.title)).toEqual(TITLES);
  const web = byTitle("Web").map(label);
  expect(web).toEqual([...web].sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase(), "en")));
  expect(byTitle("Desktop").map(value)).toEqual(["fluent", "swiftui/macos", "appkit-classic", "catalyst", "gtk", "kde-plasma", "qt", "avalonia"]);
  expect(byTitle("Retro Mobile").map(value)).toEqual(["psion", "magic-cap", "newton", "palm", "wince", "blackberry"]);
  expect(byTitle("Retro Mobile").map((e) => e.name)).toEqual(["Psion Series 3a (1993)", "Magic Cap 1.0 (1994)", "Apple Newton (Newton OS 2.1, 1997)", "Palm OS 3.5 (2000)",
    "Windows CE (Pocket PC 2002, 2001)", "BlackBerry OS 5 (2009)"]);
  expect(byTitle("Mobile").map((e) => e.pack)).not.toContain("newton");
});

test("TC-3.6: the gallery's side panel lists the groups and entries of the index, in its order", async ({ page }) => {
  const errors = await open(page);
  await expect(page.locator("#packs .group > h2")).toHaveText(TITLES);
  for (const g of INDEX.groups) {
    const links = page.locator("#packs .group").filter({ has: page.getByRole("heading", { name: g.title, exact: true }) }).locator("a[data-pack]");
    await expect(links, g.title).toHaveCount(entriesOf(g).length);
    // The names arrive with each pack's reference file.
    await expect(links.locator("span:first-child"), g.title).toHaveText(entriesOf(g).map(label));
  }
  expect(errors).toEqual([]);
});

test("TC-3.6: the designer's pack choice offers the groups and entries of the index, in its order", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto("/pages/designer.html");
  await page.waitForFunction(() => window.mockitdownDemo === "rendered");
  const pack = page.locator('#designer mockitdown-inspector [part="field"][data-key="option:pack"] select');
  await expect(pack.locator("optgroup")).toHaveCount(TITLES.length);
  expect(await pack.locator("optgroup").evaluateAll((gs) => gs.map((g) => g.label))).toEqual(TITLES);
  for (const g of INDEX.groups) {
    const options = pack.locator(`optgroup[label="${g.title}"] option`);
    expect(await options.evaluateAll((os) => os.map((o) => o.value)), g.title).toEqual(entriesOf(g).map(value));
    await expect(options, g.title).toHaveText(entriesOf(g).map(label));
  }
  expect(errors).toEqual([]);
});
