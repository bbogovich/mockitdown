// IT-79: the designer demo page (R-WEB-008) in a browser: pages/designer-demo.html opens a full-window
// mockitdown-designer on pages/designer-demo.mkdesign below a top bar with Open, Save and Reset, and
// keeps the visitor's work in localStorage under "mockitdown.designer-demo"; and the help page
// pages/designer-help.html (TC-2), whose command table is compared with the session's `commands`.
//
// Expected values written by hand from the sample before the page existed: the four mockups, their two
// sections and three packs, StatTile declared once and called three times in "Dashboard", the ForEach of
// "Trails", the form of "Sign in", and the Dashboard code after deleting its Export button (the line
// `    Button("Export") {}` removed, nothing else).
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { expect, test } from "@playwright/test";

const HERE = dirname(fileURLToPath(import.meta.url));
const SAMPLE = readFileSync(join(HERE, "..", "..", "pages", "designer-demo.mkdesign"), "utf8");
const KEY = "mockitdown.designer-demo";
const D = "#designer";
const EXPORT = `${D} mockitdown-editor .mkd-editor__view [data-el="Button"] >> text=Export`;
const EXPORT_LINE = '    Button("Export") {}\n';

async function open(page, path = "/pages/designer-demo.html") {
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  await page.goto(path);
  await page.waitForFunction(() => window.designerDemo === "ready");
  return errors;
}

async function reload(page) {
  await page.reload();
  await page.waitForFunction(() => window.designerDemo === "ready");
}

/** The designer's written document. */
const written = (page) => page.evaluate(async () => (await import("/dist/design.js")).writeDesign(document.querySelector("#designer").toJSON()));
const stored = (page) => page.evaluate((k) => localStorage.getItem(k), KEY);
const code = (page, name) => page.evaluate((n) => document.querySelector("#designer").session.code(n), name);

/** Reveal the Dashboard on the canvas, select its Export button with a click and delete it. */
async function deleteExport(page) {
  await page.evaluate(() => document.querySelector("#designer").canvas.reveal("Dashboard"));
  await page.click(EXPORT);
  expect(await page.evaluate(() => {
    const s = document.querySelector("#designer").session;
    return s.selection.map((id) => s.tree(s.active).byId(id).name);
  })).toEqual(["Button"]);
  await page.keyboard.press("Delete");
}

test("TC-1 steps 1, 2, 6: the sample in a full-window designer, no outside request, the help address (C1, C2, C5, C8)", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  const requests = [];
  page.on("request", (r) => requests.push(r.url()));
  const failed = [];
  page.on("requestfailed", (r) => failed.push(r.url()));
  const errors = await open(page);
  await page.evaluate(() => document.querySelector("#designer").rendered);

  const shape = await page.evaluate(() => {
    const d = document.querySelector("#designer");
    const doc = d.session.document;
    const frames = d.canvas.frames;
    const inside = (f, s) => f.x >= s.x && f.y >= s.y && f.x + f.w <= s.x + s.w && f.y + f.h <= s.y + s.h;
    return {
      mockups: doc.mockups.map((m) => m.name),
      sections: (doc.sections ?? []).map((s) => s.name),
      packs: doc.mockups.map((m) => m.options?.pack ?? doc.defaults.pack),
      placed: Object.fromEntries(frames.map((f) => [f.name, (doc.sections ?? []).filter((s) => inside(f, s)).map((s) => s.name)])),
      active: d.session.active,
      errors: doc.mockups.flatMap((m) => d.session.diagnostics(m.name).filter((x) => x.severity === "error").map((x) => `${m.name}: ${x.message}`)),
      help: d.getAttribute("help-href"),
    };
  });
  expect(shape).toEqual({
    mockups: ["Sign in", "Trails", "Dashboard", "Team settings"],
    sections: ["Phone app", "Web console"],
    packs: ["swiftui", "swiftui", "mui", "base"],
    placed: { "Sign in": ["Phone app"], "Trails": ["Phone app"], "Dashboard": ["Web console"], "Team settings": ["Web console"] },
    active: "Dashboard",
    errors: [],
    help: "designer-help.html", // C5
  });
  // C2: a struct used in two places, a ForEach over data, a form with text fields and a button.
  const dashboard = await code(page, "Dashboard");
  expect(dashboard.match(/struct StatTile: View/g)).toHaveLength(1);
  expect(dashboard.match(/StatTile\(title:/g)).toHaveLength(3);
  expect(await code(page, "Trails")).toMatch(/ForEach\(trails\) \{ name, distance, level in/);
  const signIn = await code(page, "Sign in");
  expect(signIn).toContain('TextField("Email"');
  expect(signIn).toContain('SecureField("Password")');
  expect(signIn).toContain('Button("Sign in")');
  await expect(page.locator(`${D} .mkd-designer__name`)).toHaveText("Dashboard");
  await expect(page.locator(`${D} .mkd-designer__diagnostics`)).toHaveText("0 diagnostics");

  // C1: the designer fills the window below the bar, at 1280 × 720 and at 800 × 600.
  for (const [width, height] of [[1280, 720], [800, 600]]) {
    await page.setViewportSize({ width, height });
    const fit = await page.evaluate(() => {
      const bar = document.querySelector(".bar").getBoundingClientRect();
      const d = document.querySelector("#designer").getBoundingClientRect();
      return { top: d.top - bar.bottom, bottom: d.bottom, width: d.width, scroll: document.documentElement.scrollHeight };
    });
    expect(Math.abs(fit.top)).toBeLessThan(1);
    expect(Math.abs(fit.bottom - height)).toBeLessThan(1);
    expect(Math.abs(fit.width - width)).toBeLessThan(1);
    expect(fit.scroll).toBeLessThanOrEqual(height);
  }

  // C8: every request is for the served folders, no script from another origin, none failed.
  const origin = new URL(page.url()).origin;
  const outside = requests.filter((u) => {
    const url = new URL(u);
    return url.origin !== origin || !/^\/(pages|dist|shared)\//.test(url.pathname);
  });
  expect(outside).toEqual([]);
  const scripts = await page.evaluate(() => [...document.scripts].map((s) => s.src).filter(Boolean).map((s) => new URL(s).origin));
  expect(scripts.every((o) => o === origin)).toBe(true);
  expect(failed).toEqual([]);
  expect(errors).toEqual([]);
});

test("TC-1 step 3: an edit is stored within 500 ms and survives a reload (C3)", async ({ page }) => {
  const errors = await open(page);
  await page.evaluate((k) => localStorage.removeItem(k), KEY);
  await reload(page);
  const before = await code(page, "Dashboard");
  expect(before).toContain(EXPORT_LINE);
  expect(await stored(page)).toBeNull(); // nothing edited, nothing stored

  await deleteExport(page);
  const after = before.replace(EXPORT_LINE, "");
  expect(await code(page, "Dashboard")).toBe(after);
  await page.waitForTimeout(600);
  expect(await stored(page)).toBe(await written(page));

  await reload(page);
  expect(await code(page, "Dashboard")).toBe(after);
  expect(await stored(page)).toBe(await written(page));

  // A stored document that does not open gives way to the sample.
  await page.evaluate((k) => localStorage.setItem(k, "{ not json"), KEY);
  await reload(page);
  expect(await written(page)).toBe(SAMPLE);
  expect(errors).toEqual([]);
});

test("TC-1 step 4: with storage throwing, the page opens the sample and keeps working (C3)", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", { configurable: true, get() { throw new DOMException("denied", "SecurityError"); } });
  });
  const errors = await open(page);
  expect(await written(page)).toBe(SAMPLE);
  await deleteExport(page);
  await page.waitForTimeout(600);
  expect(await code(page, "Dashboard")).not.toContain(EXPORT_LINE);
  expect(errors).toEqual([]);
});

test("TC-1 step 5: Save, Reset and Open (C4)", async ({ page }, info) => {
  const errors = await open(page);
  await page.evaluate((k) => localStorage.removeItem(k), KEY);
  await reload(page);
  await expect(page.locator(".bar button")).toHaveText(["Open", "Save", "Reset"]);
  await expect(page.locator('.bar input[type="file"]')).toHaveAttribute("accept", ".mkdesign,.json");

  await deleteExport(page);
  await page.waitForTimeout(600);
  const edited = await written(page);
  expect(edited).not.toBe(SAMPLE);

  // Save downloads design.mkdesign holding the stored document.
  const [download] = await Promise.all([page.waitForEvent("download"), page.click(".bar button >> text=Save")]);
  expect(download.suggestedFilename()).toBe("design.mkdesign");
  const savedPath = info.outputPath("design.mkdesign");
  await download.saveAs(savedPath);
  expect(readFileSync(savedPath, "utf8")).toBe(await stored(page));

  // Reset asks first: dismissed, nothing changes; confirmed, the sample is back and the key gone.
  page.once("dialog", (d) => d.dismiss());
  await page.click(".bar button >> text=Reset");
  expect(await written(page)).toBe(edited);
  page.once("dialog", (d) => d.accept());
  await page.click(".bar button >> text=Reset");
  await expect.poll(() => written(page)).toBe(SAMPLE);
  expect(await stored(page)).toBeNull();

  // Open with the saved file restores the edited document (and stores it).
  await page.setInputFiles('.bar input[type="file"]', savedPath);
  await expect.poll(() => written(page)).toBe(edited);
  await expect.poll(() => stored(page)).toBe(edited);

  // Open with a file that is not JSON: the reason in the alert, the document kept.
  await page.setInputFiles('.bar input[type="file"]', { name: "broken.json", mimeType: "application/json", buffer: Buffer.from("{ not json") });
  await expect(page.locator('.bar [role="alert"]')).toContainText("broken.json");
  await expect(page.locator('.bar [role="alert"]')).toContainText("not valid JSON");
  expect(await written(page)).toBe(edited);
  // A file that opens clears the alert.
  await page.setInputFiles('.bar input[type="file"]', savedPath);
  await expect(page.locator('.bar [role="alert"]')).toHaveText("");
  expect(errors).toEqual([]);
});

// TC-2: the help page (C6, C7, C8). The section ids are written by hand, one per topic of C6 (the
// canvas; mockups and frames; sections; selecting; editing, with the inspector; the gallery; the code
// view; commands and shortcuts, with the Commands menu; undo and redo; Preview; diagnostics; saving),
// plus the opening overview of the designer's parts.
const HELP_SECTIONS = [
  "parts", "canvas", "mockups", "sections", "selecting", "inspector", "editing", "gallery",
  "commands-menu", "commands", "undo", "preview", "code-view", "diagnostics", "saving",
];

test("TC-2: the help page, its command table and the way back to the demo (C6, C7, C8)", async ({ page }) => {
  const requests = [];
  page.on("request", (r) => requests.push(r.url()));
  const failed = [];
  page.on("requestfailed", (r) => failed.push(r.url()));
  const errors = await open(page);
  await page.evaluate((k) => localStorage.removeItem(k), KEY);
  await reload(page);
  // The session's command list, read from the demo's own DesignSession.
  const commands = await page.evaluate(() => document.querySelector("#designer").session.commands
    .map(({ name, label, shortcut }) => ({ name, label, shortcut: shortcut ?? "—" })));
  expect(commands.length).toBe(18);
  expect(commands[0]).toEqual({ name: "delete", label: "Delete", shortcut: "Delete" });
  expect(commands.at(-1)).toEqual({ name: "redo", label: "Redo", shortcut: "Mod+Shift+Z" });

  // An edit, then Help from the designer's toolbar.
  await deleteExport(page);
  const edited = await code(page, "Dashboard");
  expect(edited).not.toContain(EXPORT_LINE);
  await page.waitForTimeout(600);
  await page.click(`${D} [part="help"]`);
  await page.waitForURL(/\/pages\/designer-help\.html$/);
  await expect(page).toHaveTitle(/help/i);

  // C6: chrome.css, a link back to the demo, one section with an id per topic, in this order.
  const shape = await page.evaluate(() => ({
    chrome: [...document.querySelectorAll('link[rel="stylesheet"]')].some((l) => l.getAttribute("href") === "chrome.css"),
    back: [...document.querySelectorAll('a[href="designer-demo.html"]')].length,
    sections: [...document.querySelectorAll("main section[id]")].map((s) => s.id),
    headings: [...document.querySelectorAll("main section[id]")].map((s) => !!s.querySelector("h2")),
  }));
  expect(shape.chrome).toBe(true);
  expect(shape.back).toBeGreaterThan(0);
  expect(shape.sections).toEqual(HELP_SECTIONS);
  expect(shape.headings.every(Boolean)).toBe(true);

  // C7: the commands section's table, one row per command in the session's order: label, shortcut.
  const rows = await page.evaluate(() => [...document.querySelectorAll("#commands table tbody tr")].map((tr) => ({
    name: tr.dataset.command,
    label: tr.cells[0].textContent.trim(),
    shortcut: tr.cells[1].textContent.trim(),
  })));
  expect(rows).toEqual(commands);

  // C8: nothing outside the served folders, no script from elsewhere, no failed request.
  const origin = new URL(page.url()).origin;
  expect(requests.filter((u) => {
    const url = new URL(u);
    return url.origin !== origin || !/^\/(pages|dist|shared)\//.test(url.pathname);
  })).toEqual([]);
  expect(await page.evaluate(() => [...document.scripts].filter((s) => s.src && new URL(s.src).origin !== location.origin).length)).toBe(0);
  await page.waitForLoadState("load");
  const images = await page.evaluate(() => [...document.images].map((i) => ({ src: i.getAttribute("src"), ok: i.complete && i.naturalWidth > 0, alt: i.alt })));
  expect(images.filter((i) => !i.ok || !i.alt)).toEqual([]);

  // Back to the demo: the edit is still there.
  await page.click('main a[href="designer-demo.html"] >> nth=0');
  await page.waitForFunction(() => window.designerDemo === "ready");
  expect(await code(page, "Dashboard")).toBe(edited);
  expect(failed).toEqual([]);
  expect(errors).toEqual([]);
});
