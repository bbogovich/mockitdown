// R-PACK-030 TC-2 (C3): the User guide's Installation page, followed literally for the web components.
// Its HTML page (the ```html block holding a <mockitdown-mockup>) is served, as written, beside the
// built dist/ — a folder of index.html and dist/, as a reader's static server would serve it — and its
// mockup renders with no diagnostic.
import { readFileSync } from "node:fs";
import { extname } from "node:path";
import { expect, test } from "@playwright/test";

const INSTALL = new URL("../../../python/examples/site/docs/installation.md", import.meta.url);
const DIST = new URL("../../dist/", import.meta.url);
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".css": "text/css" };

/** The body of the first ```html block of the Installation page that holds a mockup element. */
function htmlPage() {
  const text = readFileSync(INSTALL, "utf8");
  const found = [...text.matchAll(/^```html\n([\s\S]*?)^```$/gm)].map((m) => m[1]).find((b) => b.includes("<mockitdown-mockup"));
  if (!found) throw new Error("installation.md has no ```html block with a <mockitdown-mockup>");
  return found;
}

test("TC-2: the Installation page's HTML page, served beside dist/, renders its mockup with no diagnostic (C3)", async ({ page }) => {
  const html = htmlPage();
  expect(html).toContain('src="dist/mockitdown.js"');
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  // The reader's folder: index.html and dist/, under /my-site/ of the test server.
  await page.route("**/my-site/**", (route) => {
    const path = new URL(route.request().url()).pathname.replace(/^\/my-site\//, "");
    if (path === "" || path === "index.html") return route.fulfill({ status: 200, contentType: "text/html", body: html });
    if (!path.startsWith("dist/")) return route.fulfill({ status: 404, body: "not found" });
    try {
      const body = readFileSync(new URL(path.slice("dist/".length), DIST));
      return route.fulfill({ status: 200, contentType: TYPES[extname(path)] ?? "application/octet-stream", body });
    } catch {
      return route.fulfill({ status: 404, body: "not found" });
    }
  });
  await page.goto("/my-site/");
  await page.waitForFunction(() => customElements.get("mockitdown-mockup") !== undefined);
  const got = await page.evaluate(async () => {
    const mockups = [...document.querySelectorAll("mockitdown-mockup")];
    await Promise.all(mockups.map((m) => m.rendered));
    return mockups.map((m) => ({
      diagnostics: m.diagnostics.map((d) => `${d.severity} [${d.code}] ${d.message}`),
      figure: !!m.shadowRoot.querySelector(".mkd-figure"),
      error: !!m.shadowRoot.querySelector(".mkd-error"),
    }));
  });
  expect(got.length).toBe(1);
  expect(got[0]).toEqual({ diagnostics: [], figure: true, error: false });
  expect(errors).toEqual([]);
});
