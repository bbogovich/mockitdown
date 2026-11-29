// R-IMP-008 TC-2: the `mockitdown-library` element (C8) on pages/mockup.html, which loads dist/mockitdown.js;
// the tests mount their own elements in #fixture. Sources as python/tests/test_page_libraries.py.
import { expect, test } from "@playwright/test";

const PILL = 'struct Pill: View {\n  var text: String\n  var body: some View { Text(text).padding(4) }\n}';
const PILL_2 = 'struct Pill: View {\n  var text: String\n  var body: some View { Badge(text) }\n}';
const USE = 'import "#cards"\nPill(text: "On")';
const MISSING = "no library block '#cards' earlier on this page";

async function open(page) {
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto("/pages/mockup.html");
  await page.waitForFunction(() => window.mockitdownDemo === "rendered");
  return errors;
}

const lib = (name, src, attrs = "") => `<mockitdown-library name="${name}"${attrs}><script type="text/mockitdown">${src}</script></mockitdown-library>`;
const mockup = (src) => `<mockitdown-mockup device="fit"><script type="text/mockitdown">${src}</script></mockitdown-mockup>`;

/** Mount the markup in #fixture, wait for every element's render and report what each shows. */
function mount(page, html) {
  return page.evaluate(async (markup) => {
    const fixture = document.getElementById("fixture");
    fixture.innerHTML = markup;
    const els = [...fixture.querySelectorAll("mockitdown-library, mockitdown-mockup")];
    await Promise.all(els.map((el) => el.rendered));
    return els.map((el) => ({
      tag: el.localName,
      html: el.shadowRoot.innerHTML.replace(/<style>[^]*?<\/style>/g, ""),
      figure: el.shadowRoot.querySelector(".mkd-figure")?.textContent ?? null,
      listing: el.shadowRoot.querySelector("pre.mkd-library")?.textContent ?? null,
      diagnostics: el.diagnostics.map((d) => `${d.severity} [${d.code}] ${d.message}`),
    }));
  }, html);
}

test("the package entry defines mockitdown-library (C8)", async ({ page }) => {
  const errors = await open(page);
  const defined = await page.evaluate(async () => {
    const mod = await import("../dist/mockitdown.js");
    return customElements.get("mockitdown-library") === mod.LibraryElement && mod.ELEMENT_TAGS.includes("mockitdown-library");
  });
  expect(defined).toBe(true);
  expect(errors).toEqual([]);
});

test("TC-2: a library element and a mockup after it; nothing shown, or a listing with source (C8, C9)", async ({ page }) => {
  const errors = await open(page);
  let [l, m] = await mount(page, lib("cards", PILL) + mockup(USE));
  expect(l.html).toBe("");
  expect(l.diagnostics).toEqual([]);
  expect(m.diagnostics).toEqual([]);
  expect(m.figure).toContain("On");
  [l, m] = await mount(page, lib("cards", PILL, " source") + mockup(USE));
  expect(l.figure).toBeNull();
  expect(l.listing).toBe(PILL);
  expect(m.figure).toContain("On");
  expect(errors).toEqual([]);
});

test("TC-2: a mockup before the library element reports C4", async ({ page }) => {
  await open(page);
  const [m, l] = await mount(page, mockup(USE) + lib("cards", PILL));
  expect(l.tag).toBe("mockitdown-library");
  expect(m.diagnostics[0]).toBe(`error [import] ${MISSING}`);
});

test("C8 with C5: a later library element of the same name replaces it for the mockups after it", async ({ page }) => {
  await open(page);
  const [, m1, l2, m2] = await mount(page, lib("cards", PILL) + mockup(USE) + lib("cards", PILL_2) + mockup(USE));
  expect(m1.html).not.toContain("mkd-badge");
  expect(m2.html).toContain("mkd-badge");
  expect(l2.diagnostics).toEqual(["warning [import] library block '#cards' redefined"]);
});

test("C8: changing a library element re-renders the mockups after it", async ({ page }) => {
  await open(page);
  await mount(page, lib("cards", PILL) + mockup(USE));
  const html = await page.evaluate(async (src) => {
    const [l, m] = document.querySelectorAll("#fixture mockitdown-library, #fixture mockitdown-mockup");
    l.code = src;
    await l.rendered;
    await new Promise((r) => setTimeout(r, 50));
    await m.rendered;
    return m.shadowRoot.innerHTML;
  }, PILL_2);
  expect(html).toContain("mkd-badge");
});

test("C7: a library element's own diagnostics", async ({ page }) => {
  await open(page);
  const [l, m] = await mount(page, lib("cards", "struct Pill: View {") + mockup(USE));
  expect(l.diagnostics[0].startsWith("error [syntax] ")).toBe(true);
  expect(m.diagnostics[0].startsWith("error [syntax] ")).toBe(true);
});
