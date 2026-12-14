// IT-85 (browser part): the Add button of the outline's Mockups tab (R-TOOL-002.C8, C16) and the
// template picker (R-TOOL-015 TC-1: C2-C7, V1; R-TOOL-003.C22; R-WEB-008.C12), on
// pages/designer-demo.html, pages/designer.html and pages/editor.html in Chromium.
//
// Expected values written by hand before the code: the demo's active mockup is Dashboard in mui, which
// has no examples of its own, so the list is Blank and the twelve shared patterns in index order; a new
// mockup is "Mockup 1" (R-TOOL-012.C8) and, the document's default pack being base, names its pack.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { expect, test } from "@playwright/test";

const SHARED = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "shared", "patterns");
const pattern = (file) => readFileSync(join(SHARED, file), "utf8");
const SHARED_IDS = ["sign-in", "list-detail", "settings", "dashboard", "data-table", "wizard", "mail-client", "admin-console",
  "kanban-board", "chat", "product-page", "calendar"];

const D = "#designer";
const PICKER = `${D} [part="template-picker"]`;
const OPTION = `${PICKER} [part="template"]`;
const ERROR = `${PICKER} [part="template-error"]`;
const PREVIEW = `${PICKER} [part="template-preview"]`;
const ADD = `${D} mockitdown-outline [part="add-mockup"]`;

async function open(page, path = "/pages/designer-demo.html", ready = () => window.designerDemo === "ready") {
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto(path);
  await page.waitForFunction(ready);
  return errors;
}

const mockupsTab = (page) => page.locator(`${D} mockitdown-outline [role="tab"]`, { hasText: "Mockups" }).click();
/** The `data-template` of the focused option, or the part of whatever else has the focus in the designer. */
const focused = (page) => page.evaluate(() => {
  let a = document.activeElement;
  while (a?.shadowRoot?.activeElement) a = a.shadowRoot.activeElement;
  return a?.dataset?.template ?? a?.getAttribute?.("part") ?? a?.localName ?? null;
});
const names = (page) => page.evaluate(() => document.querySelector("#designer").session.document.mockups.map((m) => m.name));
const run = (page, ...args) => page.evaluate((a) => document.querySelector("#designer").run(...a), args);
const previewed = (page) => page.locator(PREVIEW).evaluate(async (m) => { await m.rendered; return m.code; });

test("TC-1 step 2: Add opens the picker on Blank; Down previews Sign-in form; Enter adds it active, one undo removes it (C3-C6, C12, V1)", async ({ page }) => {
  const errors = await open(page);
  const before = await names(page);
  await mockupsTab(page);
  await expect(page.locator(ADD)).toHaveText(/^\+\s*Add$/);
  await expect(page.locator(ADD)).toHaveAttribute("aria-label", "Add mockup");
  await expect(page.locator(PICKER)).toBeHidden();
  await page.locator(ADD).click();

  const picker = page.getByRole("dialog", { name: "New mockup" });
  await expect(picker).toBeVisible();
  await expect(picker).toHaveAttribute("aria-modal", "true");
  await expect(page.locator(`${PICKER} [part="template-list"]`)).toHaveAttribute("role", "listbox");
  expect(await focused(page)).toBe("blank");
  await expect(page.locator(OPTION)).toHaveCount(13);
  expect(await page.locator(OPTION).evaluateAll((o) => o.map((e) => e.dataset.template))).toEqual(["blank", ...SHARED_IDS]);
  expect(await focused(page)).toBe("blank"); // the list arriving does not move the focus
  await expect(page.locator(OPTION).nth(0)).toHaveText("Blank");
  await expect(page.locator(OPTION).nth(1)).toHaveText("Sign-in form");
  await expect(page.locator(ERROR)).toBeHidden();

  await page.keyboard.press("ArrowDown");
  expect(await focused(page)).toBe("sign-in");
  await expect(page.locator(OPTION).nth(1)).toHaveAttribute("aria-selected", "true");
  await expect(page.locator(OPTION).nth(0)).toHaveAttribute("aria-selected", "false");
  await expect.poll(() => previewed(page)).toBe(pattern("sign-in.mockitdown").trimEnd());
  await expect(page.locator(PREVIEW)).toHaveAttribute("pack", "mui");
  // The preview is read-only, and fits its pane.
  const fit = await page.locator(PREVIEW).evaluate((m) => {
    const pane = m.closest(".mkd-templates__preview").getBoundingClientRect();
    const r = m.getBoundingClientRect();
    return { inert: !!m.closest("[inert]"), w: r.width, inside: r.left >= pane.left - 1 && r.right <= pane.right + 1 && r.top >= pane.top - 1 && r.bottom <= pane.bottom + 1 };
  });
  expect(fit).toMatchObject({ inert: true, inside: true });
  expect(fit.w).toBeGreaterThan(40);

  await page.keyboard.press("Enter");
  await expect(picker).toBeHidden();
  expect(await page.evaluate(() => {
    const s = document.querySelector("#designer").session;
    const m = s.mockup(s.active);
    return { active: s.active, code: m.code, options: m.options };
  })).toEqual({ active: "Mockup 1", code: pattern("sign-in.mockitdown"), options: { pack: "mui" } });
  expect(await focused(page)).toBe("add-mockup");
  await expect(page.locator(`${D} mockitdown-canvas [part="frame"][data-active]`)).toHaveAttribute("data-mockup", "Mockup 1");
  await expect(page.locator(`${D} mockitdown-outline [part="mockup"][aria-current]`)).toHaveText(/^Mockup 1/);
  await page.keyboard.press("ControlOrMeta+z");
  expect(await names(page)).toEqual(before);
  expect(errors).toEqual([]);
});

test("TC-1 step 3: the Commands menu and run open the same picker; Esc, Cancel and a click outside add nothing; run with code adds at once (C4, C5, R-TOOL-003.C22)", async ({ page }) => {
  const errors = await open(page);
  const before = await names(page);
  const picker = page.locator(PICKER);
  await page.locator(`${D} [part="commands"]`).click();
  await page.locator(`${D} [part="command-menu"] [data-command="newMockup"]`).click();
  await expect(picker).toBeVisible();
  await expect(page.locator(`${D} [part="command-menu"]`)).toBeHidden();
  expect(await focused(page)).toBe("blank");
  await page.keyboard.press("Escape");
  await expect(picker).toBeHidden();
  expect(await focused(page)).toBe("commands");

  await page.locator(`${D} mockitdown-canvas`).focus();
  expect(await run(page, "newMockup")).toEqual({ picker: true });
  await expect(picker).toBeVisible();
  // Nothing reaches the designer from the picker: no undo, no delete.
  await page.keyboard.press("ControlOrMeta+z");
  await page.keyboard.press("Delete");
  await page.locator(`${PICKER} [part="template-cancel"]`).click();
  await expect(picker).toBeHidden();
  expect(await focused(page)).toBe("canvas");

  await run(page, "newMockup");
  const box = await page.locator(D).boundingBox();
  await page.mouse.click(box.x + 4, box.y + box.height / 2);
  await expect(picker).toBeHidden();
  await run(page, "newMockup");
  await page.locator(".brand-sub").click(); // outside the designer
  await expect(picker).toBeHidden();
  expect(await names(page)).toEqual(before);

  // Preview mode has no picker, and entering it closes an open one.
  await run(page, "newMockup");
  await page.evaluate(() => { document.querySelector("#designer").mode = "preview"; });
  await expect(picker).toBeHidden();
  expect(await run(page, "newMockup")).toHaveProperty("error");
  await expect(picker).toBeHidden();
  await page.evaluate(() => { document.querySelector("#designer").mode = "design"; });

  expect(await run(page, "newMockup", { code: 'Text("x")' })).toEqual({ mockup: "Mockup 1" });
  await expect(picker).toBeHidden();
  expect(await page.evaluate(() => document.querySelector("#designer").session.code("Mockup 1"))).toBe('Text("x")');
  expect(await page.evaluate(() => document.querySelector("#designer").session.run("newMockup"))).toEqual({ mockup: "Mockup 2" });
  await expect(picker).toBeHidden();
  expect(errors).toEqual([]);
});

test("TC-1: the picker's keys — wrapping, Home, End, typed titles, Tab kept inside — and Create and a double-click (C5, C6)", async ({ page }) => {
  const errors = await open(page);
  await run(page, "newMockup");
  await expect(page.locator(OPTION)).toHaveCount(13);
  const press = async (key) => { await page.keyboard.press(key); return focused(page); };
  expect(await press("ArrowUp")).toBe("calendar");
  expect(await press("ArrowDown")).toBe("blank");
  expect(await press("End")).toBe("calendar");
  expect(await press("Home")).toBe("blank");
  await page.keyboard.type("kan");
  expect(await focused(page)).toBe("kanban-board");
  // Tab goes to Cancel, Create and back to the focused template.
  expect(await press("Tab")).toBe("template-cancel");
  expect(await press("Tab")).toBe("template-create");
  expect(await press("Tab")).toBe("kanban-board");
  expect(await press("Shift+Tab")).toBe("template-create");
  await page.keyboard.press("Enter");
  await expect(page.locator(PICKER)).toBeHidden();
  const added = (name) => page.evaluate((n) => { const m = document.querySelector("#designer").session.mockup(n); return m && { code: m.code, options: m.options }; }, name);
  expect(await added("Mockup 1")).toEqual({ code: pattern("kanban-board.mockitdown"), options: { pack: "mui", device: "desktop" } });

  await run(page, "newMockup");
  await page.locator(`${PICKER} [data-template="settings"]`).click();
  expect(await focused(page)).toBe("settings");
  expect(await names(page)).toHaveLength(5);
  await page.locator(`${PICKER} [data-template="settings"]`).dblclick();
  await expect(page.locator(PICKER)).toBeHidden();
  expect(await added("Mockup 2")).toEqual({ code: pattern("settings.mockitdown"), options: { pack: "mui" } });
  expect(errors).toEqual([]);
});

test("C1, C3, C6: a pack's own examples first, with the options the gallery draws them with; the index is fetched once (C2)", async ({ page }) => {
  let fetched = 0;
  page.on("request", (r) => { if (r.url().endsWith("/patterns/index.json")) fetched++; });
  const errors = await open(page);
  expect(fetched).toBe(0);
  await page.evaluate(() => document.querySelector("#designer").session.setActive("Trails"));
  await run(page, "newMockup");
  const index = JSON.parse(pattern("index.json")).patterns;
  const own = index.filter((e) => e.packs?.includes("swiftui")).map((e) => e.id);
  expect(own.length).toBeGreaterThan(3);
  await expect(page.locator(OPTION)).toHaveCount(1 + own.length + SHARED_IDS.length);
  expect(await page.locator(OPTION).evaluateAll((o) => o.map((e) => e.dataset.template))).toEqual(["blank", ...own, ...SHARED_IDS]);
  // Every title is offered whole, whatever its length, in a list that scrolls on its own inside the designer.
  const inside = await page.locator(PICKER).evaluate((p) => {
    const d = p.getRootNode().host.getBoundingClientRect();
    const r = p.getBoundingClientRect();
    const list = p.querySelector('[part="template-list"]');
    return r.top >= d.top && r.bottom <= d.bottom && r.left >= d.left && r.right <= d.right && list.scrollHeight > list.clientHeight && list.scrollWidth <= list.clientWidth;
  });
  expect(inside).toBe(true);
  await page.locator(`${PICKER} [data-template="swiftui-mac"]`).dblclick();
  await expect(page.locator(PICKER)).toBeHidden();
  expect(await page.evaluate(() => document.querySelector("#designer").session.mockup("Mockup 1").options))
    .toEqual({ pack: "swiftui", device: "desktop", menubar: "Transaction", app: "Ledger" });
  await run(page, "newMockup");
  await expect(page.locator(OPTION)).toHaveCount(1 + own.length + SHARED_IDS.length);
  expect(fetched).toBe(1);
  expect(errors).toEqual([]);
});

test("TC-1 step 4: a missing index leaves Blank and the reason; a missing template file keeps the picker open (C2, C6)", async ({ page }) => {
  const errors = await open(page);
  const before = await names(page);
  await page.evaluate(() => document.querySelector("#designer").setAttribute("templates-href", "missing/index.json"));
  await run(page, "newMockup");
  await expect(page.locator(ERROR)).toBeVisible();
  await expect(page.locator(ERROR)).toContainText("404");
  await expect(page.locator(OPTION)).toHaveCount(1);
  expect(await focused(page)).toBe("blank");
  await page.keyboard.press("Enter");
  await expect(page.locator(PICKER)).toBeHidden();
  expect(await names(page)).toEqual([...before, "Mockup 1"]);
  expect((await page.evaluate(() => document.querySelector("#designer").session.code("Mockup 1"))).replace(/\s+/g, "")).toBe("VStack{}");

  // A good index whose file is missing.
  await page.route("**/patterns/sign-in.mockitdown", (r) => r.fulfill({ status: 404, body: "" }));
  await page.evaluate(() => document.querySelector("#designer").setAttribute("templates-href", "../shared/patterns/index.json"));
  await run(page, "newMockup");
  await expect(page.locator(OPTION)).toHaveCount(13);
  await expect(page.locator(ERROR)).toBeHidden();
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(page.locator(ERROR)).toContainText("sign-in.mockitdown");
  await expect(page.locator(PICKER)).toBeVisible();
  expect(await names(page)).toHaveLength(before.length + 1);
  await page.keyboard.press("ArrowDown");
  await expect(page.locator(ERROR)).toBeHidden();
  expect(errors).toEqual([]);
});

test("C2: a host's `templates` are offered instead of the index, which is not fetched", async ({ page }) => {
  let fetched = 0;
  page.on("request", (r) => { if (r.url().endsWith("/patterns/index.json")) fetched++; });
  const errors = await open(page);
  await page.evaluate(() => {
    document.querySelector("#designer").templates = [{ id: "hello", title: "Hello", code: 'Text("Hello")', options: { device: "phone" } }];
  });
  await run(page, "newMockup");
  expect(await page.locator(OPTION).allTextContents()).toEqual(["Blank", "Hello"]);
  await page.keyboard.press("End");
  await page.keyboard.press("Enter");
  await expect(page.locator(PICKER)).toBeHidden();
  expect(await page.evaluate(() => { const m = document.querySelector("#designer").session.mockup("Mockup 1"); return [m.code, m.options]; }))
    .toEqual(['Text("Hello")', { pack: "mui", device: "phone" }]);
  expect(fetched).toBe(0);
  expect(errors).toEqual([]);
});

test("R-TOOL-002.C16: the Add button stays in view above a long list in a low pane", async ({ page }) => {
  const errors = await open(page);
  await page.evaluate(() => {
    const d = document.querySelector("#designer");
    for (let i = 0; i < 20; i++) d.session.newMockup();
    d.layout = { left: { split: 0 } };
  });
  await mockupsTab(page);
  const geometry = () => page.evaluate(() => {
    const o = document.querySelector("#designer").shadowRoot.querySelector("mockitdown-outline");
    const pane = o.getBoundingClientRect();
    const add = o.shadowRoot.querySelector('[part="add-mockup"]').getBoundingClientRect();
    const list = o.shadowRoot.querySelector(".mkd-outline__mockups");
    return { visible: add.top >= pane.top && add.bottom <= pane.bottom, scrolls: list.scrollHeight > list.clientHeight, height: list.clientHeight };
  });
  expect(await geometry()).toMatchObject({ visible: true, scrolls: true });
  expect((await geometry()).height).toBeGreaterThan(10);
  await page.locator(`${D} mockitdown-outline .mkd-outline__mockups`).evaluate((l) => { l.scrollTop = l.scrollHeight; });
  expect(await geometry()).toMatchObject({ visible: true });
  expect(errors).toEqual([]);
});

test("TC-1 step 5: a standalone outline's Add adds a blank mockup, unless a listener cancels the event (R-TOOL-002.C16)", async ({ page }) => {
  const errors = await open(page, "/pages/editor.html", () => customElements.get("mockitdown-outline") !== undefined);
  const result = await page.evaluate(async () => {
    const { newDesign, DesignSession } = await import("/dist/design.js");
    const outline = document.createElement("mockitdown-outline");
    outline.session = new DesignSession(newDesign("alone"));
    document.body.append(outline);
    const add = outline.shadowRoot.querySelector('[part="add-mockup"]');
    const seen = [];
    let cancel = false;
    document.addEventListener("mockitdown-new-mockup", (e) => {
      seen.push([e.bubbles, e.composed, e.cancelable, e.target === outline]);
      if (cancel) e.preventDefault();
    });
    add.click();
    const first = outline.session.document.mockups.map((m) => [m.name, m.code.replace(/\s+/g, "")]);
    cancel = true;
    add.click();
    return { seen, first, after: outline.session.document.mockups.length };
  });
  expect(result).toEqual({ seen: [[true, true, true, true], [true, true, true, true]], first: [["Mockup 1", "VStack{}"]], after: 1 });
  expect(errors).toEqual([]);
});
