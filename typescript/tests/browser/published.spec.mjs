// IT-26 (R-WEB-004 TC-9, R-PACK-012 TC-1 step 5, R-WEB-008 TC-3 step 3): the published site, as the
// Pages workflow assembles it, served by a plain static file server. GALLERY_URL names the served
// `/gallery/`; the documentation site is at its parent, the example site at `demos/` and the designer
// demo at `designer/` beside it.
// Run by .github/workflows/pages.yml through playwright.published.config.mjs; nothing is deployed
// when it fails.
import { expect, test } from "@playwright/test";

const GALLERY = new URL(process.env.GALLERY_URL ?? "http://127.0.0.1:8174/gallery/");
const SITE = new URL("../", GALLERY);
const DESIGNER = new URL("designer/", SITE);
const TABS = ["User guide", "Designer", "Gallery", "History", "Definition", "Specification", "Implementation", "Reference"];

/** Record every request of `page`: those outside `root` (/gallery/ by default, C30) and those that fail. */
function watch(page, root = GALLERY) {
  const seen = { outside: [], failed: [], errors: [] };
  page.on("request", (r) => {
    const url = r.url();
    if (!url.startsWith("data:") && !url.startsWith("blob:") && !url.startsWith(root.href)) seen.outside.push(url);
  });
  page.on("requestfailed", (r) => seen.failed.push(`${r.failure()?.errorText ?? "failed"} ${r.url()}`));
  page.on("response", (r) => { if (r.status() >= 400) seen.failed.push(`${r.status()} ${r.url()}`); });
  page.on("pageerror", (e) => seen.errors.push(String(e)));
  return seen;
}

test("TC-9 steps 1-3: /gallery/ opens the home page, its gallery link the gallery; base and swiftui for iOS and macOS render; every request is under /gallery/", async ({ page }) => {
  test.setTimeout(240_000);
  const seen = watch(page);
  await page.goto(GALLERY.href);
  await page.waitForURL(new URL("pages/index.html", GALLERY).href);
  await page.locator('main a[href="packs.html"]').first().click();
  await page.waitForURL(new URL("pages/packs.html", GALLERY).href + "**");
  await page.waitForFunction(() => window.packGallery?.state === "ready");
  for (const [pack, platform] of [["base", null], ["swiftui", "ios"], ["swiftui", "macos"]]) {
    const summary = await page.evaluate(async ([id, on]) => {
      await window.packGallery.select(id, on);
      return window.packGallery.renderAll();
    }, [pack, platform]);
    expect([summary.pack, summary.platform]).toEqual([pack, platform]);
    expect(summary.mockups, `${pack}: mockups`).toBeGreaterThan(0);
    expect(summary.patterns.length, `${pack}: patterns`).toBeGreaterThan(0);
    expect(summary.empty, `${pack}: mockups without rendered content`).toEqual([]);
    expect(summary.errors, `${pack}: error diagnostics`).toEqual([]);
  }
  expect(seen.failed, "failed requests").toEqual([]);
  expect(seen.outside, "requests outside /gallery/").toEqual([]);
  expect(seen.errors, "page errors").toEqual([]);
});

test("TC-9 step 4: the assembled gallery holds the pages, the package and the shared files (C28)", async ({ request }) => {
  for (const path of ["pages/index.html", "pages/index.js", "pages/index.css", "pages/packs.html", "dist/mockitdown.js", "dist/shared/manifest.json",
    "shared/reference/index.json", "shared/patterns/index.json"]) {
    const r = await request.get(new URL(path, GALLERY).href);
    expect(r.status(), path).toBe(200);
  }
});

test("TC-9 step 5: both sites show the eight header tabs, Designer second linking to /designer/, Gallery to /gallery/ and History to /demos/history/ (R-PACK-012.C6, R-PACK-049.C1)", async ({ page }) => {
  // The documentation site is mounted at / (its first page is /definition/); the example site at /demos/.
  for (const path of ["definition/", "demos/"]) {
    await page.goto(new URL(path, SITE).href);
    const tabs = page.locator(".md-tabs__link");
    await expect(tabs, path).toHaveText(TABS);
    const designer = await tabs.nth(1).getAttribute("href");
    expect(new URL(designer, page.url()).pathname, `${path}: Designer tab`).toMatch(/\/designer\/$/);
    const gallery = await tabs.nth(2).getAttribute("href");
    expect(new URL(gallery, page.url()).pathname, `${path}: Gallery tab`).toMatch(/\/gallery\/$/);
    const history = await tabs.nth(3).getAttribute("href");
    expect(new URL(history, page.url()).pathname, `${path}: History tab`).toMatch(/\/demos\/history\/$/);
  }
});

test("R-WEB-008 TC-3 step 3: /designer/ opens the demo on the sample, no failed request or error diagnostic, and the help page loads (C9, C10)", async ({ page }) => {
  test.setTimeout(120_000);
  const seen = watch(page, DESIGNER);
  await page.goto(DESIGNER.href);
  await page.waitForURL(new URL("pages/designer-demo.html", DESIGNER).href);
  await page.waitForFunction(() => window.designerDemo === "ready");
  const state = await page.evaluate(async () => {
    const d = document.querySelector("#designer");
    await d.rendered;
    const s = d.session;
    return {
      mockups: s.document.mockups.map((m) => m.name),
      active: s.active,
      errors: s.diagnostics(s.active).filter((x) => x.severity === "error").map((x) => x.message),
    };
  });
  expect(state.mockups).toEqual(["Sign in", "Trails", "Dashboard", "Team settings"]);
  expect(state.errors, `${state.active}: error diagnostics`).toEqual([]);

  // The designer's Help link opens the help page beside it (R-WEB-008.C5).
  await page.click('#designer [part="help"]');
  await page.waitForURL(new URL("pages/designer-help.html", DESIGNER).href);
  await expect(page.locator("section#commands table tr[data-command]").first()).toBeAttached();
  await page.waitForLoadState("load");
  expect(await page.evaluate(() => [...document.images].filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.src)),
    "help images not loaded").toEqual([]);
  expect(seen.failed, "failed requests").toEqual([]);
  expect(seen.outside, "requests outside /designer/").toEqual([]);
  expect(seen.errors, "page errors").toEqual([]);
});
