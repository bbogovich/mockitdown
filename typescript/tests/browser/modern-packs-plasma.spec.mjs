// The modern operating-system packs' system examples in a browser (R-PACK-008 TC-2 steps 18 to 22), here KDE Plasma: the pack's
// own examples are rendered through the gallery page (pages/packs.html) and checked through computed styles and
// geometry. A modern pack has no period (ADR-25.C2). Expected values are written by hand from the clauses.
import { expect, test } from "@playwright/test";
import { open, renderPack } from "./gallery-helpers.mjs";
import { wideLetters, wideLettersLoaded } from "./wide-fonts.mjs";

/** The second run of a test that is also made with the letters a Linux reader sees (R-WEB-005.C7). */
const WIDE = ", in a Linux reader's wider letters";

// kde-plasma: KDE Plasma 6, the desktop with the floating panel, Kickoff and Dolphin, the running applications, Kate and
// KMail, as the Plasma 6.4.5 screenshots of Wikimedia Commons and KDE's own of KMail show them (R-PACK-008 C10, C11, C42)
const PLASMA = ["kde-plasma-desktop", "kde-plasma-running", "kde-plasma-kate", "kde-plasma-kmail"];

/** Geometry and computed styles of the kde-plasma system examples, read in the page. */
function readPlasmaSystem(ids) {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  return Object.fromEntries(ids.map((id) => {
    const r = document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`).shadowRoot;
    const frame = r.querySelector(".mkd-frame");
    frame.scrollIntoView({ block: "center" });  // elementFromPoint sees only the viewport
    const el = (name, from = frame) => from.querySelector(`[data-el="${name}"]`);
    const all = (name, from = frame) => [...from.querySelectorAll(`[data-el="${name}"]`)];
    const bg = (e) => e && getComputedStyle(e).backgroundColor;
    const icon = (e) => e.querySelector("svg").dataset.icon;
    return [id, {
      screen: box(frame.querySelector(".mkd-screen")),
      art: getComputedStyle(el("PlasmaDesktop")).backgroundImage,
      files: all("DesktopFile").map((f) => ({ ...box(f), icon: icon(f) })),
      panel: box(el("FloatingPanel")), launcher: { ...box(el("KickoffButton")), icon: icon(el("KickoffButton")),
        bar: getComputedStyle(el("KickoffButton"), "::before").backgroundColor, open: el("KickoffButton").dataset.selected === "true" },
      tasks: all("TaskButton").map((t) => ({ ...box(t), icon: icon(t), variant: t.dataset.variant, bg: bg(t) })),
      tray: box(el("SystemTray")), clock: box(el("PanelClock")), peek: box(el("ShowDesktopButton")),
      kickoff: el("Kickoff") && { ...box(el("Kickoff")), list: box(el("KickoffCategories")), grid: box(el("KickoffGrid")), foot: box(el("KickoffFooter")),
        categories: all("KickoffCategory").map(box), items: all("KickoffItem").map((i) => ({ ...box(i), icon: icon(i) })) },
      windows: all("BreezeWindow").map((w) => {
        const b = box(w), bar = el("WindowDecoration", w);
        return { ...b, inactive: w.dataset.variant === "inactive", bar: bg(bar), title: box(bar.querySelector(".mkd-label__title")), icon: icon(bar),
          tools: box(el("ToolBar", w)), front: w.contains(r.elementFromPoint(b.left + 30, b.bottom - 12)) && w.contains(r.elementFromPoint(b.left + 60, b.top + 10)) };
      }),
      places: all("PlacesItem").map((p) => ({ ...box(p), bg: bg(p.firstElementChild) })),
      folders: all("FolderItem").map((f) => ({ ...box(f.querySelector("svg")), title: box(f.querySelector(".mkd-label__title")) })),
      view: bg(el("FolderView")), summary: box(el("FolderSummary")),
      kate: el("ToolViewBar") && { tools: box(el("ToolViewBar")), path: box(el("DocumentPath")), code: box(el("CodeEditor")), status: box(el("StatusBar")),
        texts: [...el("StatusBar", el("ToolViewBar").closest('[data-el="BreezeWindow"]')).children].map(box) },
      rows: all("MessageRow").map((m) => ({ ...box(m), bg: bg(m), variant: m.dataset.variant, title: getComputedStyle(m.querySelector(".mkd-listitem__title")).color,
        date: box(m.querySelector(".mkd-listitem__detail")), mark: box(m.querySelector("svg")) })),
      mail: el("MailBody") && { body: box(el("MailBody")), bar: box(el("PlainMessageBar")), tree: box(el("TreeView")) },
    }];
  }));
}

for (const wide of [false, true]) test(`TC-2: kde-plasma shows the Plasma desktop with Kickoff and Dolphin, the running applications, Kate and KMail (R-PACK-008 C10, C11, C42)${wide ? WIDE : ""}`, async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1700, height: 1100 });
  if (wide) await wideLetters(page, "Noto Sans");
  const errors = await open(page, "#pack=kde-plasma&tab=examples");
  if (wide) test.skip(!await wideLettersLoaded(page), "neither DejaVu Sans nor Verdana is installed");
  const summary = await renderPack(page, "kde-plasma");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  expect(summary.patterns.slice(0, 4)).toEqual(PLASMA);  // the pack's own first
  await page.evaluate(() => window.packGallery.tab("examples"));
  const middle = (b) => (b.left + b.right) / 2;
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    const s = await page.evaluate(readPlasmaSystem, PLASMA);
    const dark = appearance === "dark";
    const u = s["kde-plasma-desktop"].screen.width / 1440;  // the gallery may scale a wide mockup
    const inside = (b, o, at) => {
      expect(b.left, at).toBeGreaterThanOrEqual(o.left - 0.5);
      expect(b.right, at).toBeLessThanOrEqual(o.right + 0.5);
      expect(b.top, at).toBeGreaterThanOrEqual(o.top - 0.5);
      expect(b.bottom, at).toBeLessThanOrEqual(o.bottom + 0.5);
    };
    const window_ = dark ? "rgb(32, 35, 38)" : "rgb(239, 240, 241)", header = dark ? "rgb(41, 44, 48)" : "rgb(222, 224, 226)";
    const selected = dark ? "rgb(27, 65, 85)" : "rgb(194, 224, 245)", view = dark ? "rgb(20, 22, 24)" : "rgb(255, 255, 255)";

    // every screen: the wallpaper, the home folder and the Trash, the panel floating 8 points off the edges
    for (const id of PLASMA) {
      const x = s[id], at = `${appearance} ${id}`;
      expect(x.art, at).toContain("data:image/svg+xml");
      expect(x.files.map((f) => f.icon), at).toEqual(["kde-plasma:folderHome", "kde-plasma:trashDesktop"]);
      for (const f of x.files) inside(f, x.screen, at);
      expect((x.panel.left - x.screen.left) / u, at).toBeCloseTo(8, 0);
      expect((x.screen.right - x.panel.right) / u, at).toBeCloseTo(8, 0);
      expect((x.screen.bottom - x.panel.bottom) / u, at).toBeCloseTo(8, 0);
      expect(x.panel.height / u, at).toBeCloseTo(44, 0);
      expect(x.launcher.icon, at).toBe("kde-plasma:plasmaLogo");
      expect(x.launcher.left, at).toBeCloseTo(x.panel.left, 0);
      expect(x.tasks.map((t) => t.icon), at).toEqual(["settingsApp", "discoverApp", "dolphinApp", "kateApp", "kmailApp"].map((n) => `kde-plasma:${n}`));
      for (const t of [x.launcher, ...x.tasks, x.tray, x.clock, x.peek]) inside(t, x.panel, at);
      for (const [a, b] of [[x.tasks[4], x.tray], [x.tray, x.clock], [x.clock, x.peek]]) expect(a.right, at).toBeLessThanOrEqual(b.left + 0.5);
      expect((x.panel.right - x.peek.right) / u, at).toBeLessThan(8);
      for (const w of x.windows) {
        inside(w, x.screen, at);
        expect(w.bottom, at).toBeLessThan(x.panel.top);
        expect(w.bar, at).toBe(w.inactive ? window_ : header);
        expect(Math.abs(middle(w.title) - middle(w)), at).toBeLessThan(2);
      }
    }

    // the desktop: Kickoff over the panel's left end, open and with the focus; Dolphin beside it
    const d = s["kde-plasma-desktop"], k = d.kickoff, [dolphin] = d.windows;
    expect(d.launcher.open, appearance).toBe(true);
    expect(d.launcher.bar, appearance).toBe("rgb(61, 174, 233)");
    expect(k.left, appearance).toBeCloseTo(d.panel.left, 0);
    expect(k.bottom, appearance).toBeLessThan(d.panel.top);
    expect([k.width / u, k.height / u].map(Math.round), appearance).toEqual([655, 516]);
    expect(k.list.width / u, appearance).toBeCloseTo(235, 0);
    expect(k.categories.length, appearance).toBe(11);
    for (const c of k.categories) {
      inside(c, k.list, appearance);
      expect(c.bottom, appearance).toBeLessThanOrEqual(k.foot.top + 0.5);
    }
    expect(k.grid.left, appearance).toBeGreaterThanOrEqual(k.list.right - 0.5);
    expect(k.items.map((i) => i.icon.split(":")[1]), appearance).toEqual(["discoverApp", "dolphinApp", "settingsApp", "kateApp", "kmailApp", "konsoleApp"]);
    for (const [i, item] of k.items.entries()) {
      inside(item, k.grid, appearance);
      expect(item.left, appearance).toBeCloseTo(k.items[i % 4].left, 0);
      expect(item.top, appearance).toBeCloseTo(k.items[i < 4 ? 0 : 4].top, 0);
    }
    expect(dolphin.inactive, appearance).toBe(true);
    expect(dolphin.left, appearance).toBeGreaterThan(k.right);
    expect(d.tasks.map((t) => t.variant), appearance).toEqual(["pinned", "pinned", "running", "pinned", "pinned"]);
    expect(d.places.length, appearance).toBe(12);
    for (const p of d.places) inside(p, dolphin, appearance);
    expect(d.places.map((p) => p.bg), appearance).toEqual([selected, ...Array(11).fill("rgba(0, 0, 0, 0)")]);
    expect(d.view, appearance).toBe(view);
    expect(d.folders.length, appearance).toBe(8);
    for (const [i, f] of d.folders.entries()) {
      expect(f.width / u, appearance).toBeCloseTo(58, 0);
      expect(middle(f), appearance).toBeCloseTo(middle(d.folders[i % 3]), 0);
      expect(f.title.top, appearance).toBeGreaterThanOrEqual(f.bottom);
      inside(f, dolphin, appearance);
    }
    expect(d.summary.bottom, appearance).toBeCloseTo(dolphin.bottom, 0);
    expect(d.summary.left, appearance).toBeGreaterThanOrEqual(d.places[0].right - 0.5);

    // the running applications: KMail and Dolphin behind Kate, which alone has the focus
    const [kmail, files, kate] = s["kde-plasma-running"].windows;
    expect([kmail, files, kate].map((w) => w.icon), appearance).toEqual(["kde-plasma:kmailApp", "kde-plasma:dolphinApp", "kde-plasma:kateApp"]);
    expect([kmail, files, kate].map((w) => w.inactive), appearance).toEqual([true, true, false]);
    expect(kate.front, appearance).toBe(true);
    expect(kmail.right, appearance).toBeGreaterThan(files.left);
    expect(kate.top, appearance).toBeLessThan(Math.min(kmail.bottom, files.bottom));
    expect(s["kde-plasma-running"].tasks.map((t) => t.variant), appearance).toEqual(["pinned", "pinned", "running", "active", "running"]);
    expect(s["kde-plasma-running"].launcher.open, appearance).toBe(false);

    // Kate: the tool views' buttons left of the document, its path over the source, one line of status bar inside the window
    for (const id of ["kde-plasma-running", "kde-plasma-kate"]) {
      const e = s[id].kate, w = s[id].windows.at(-1), at = `${appearance} ${id}`;
      expect(e.tools.right, at).toBeLessThanOrEqual(e.code.left + 0.5);
      expect(e.path.bottom, at).toBeLessThanOrEqual(e.code.top + 0.5);
      expect(e.tools.width / u, at).toBeCloseTo(45, 0);
      for (const t of e.texts) {
        inside(t, w, at);
        expect(t.top, at).toBeGreaterThanOrEqual(e.code.bottom - 0.5);
      }
    }

    // KMail: the selected message, the unread ones in blue, the date under the status icon, the message below the list
    const m = s["kde-plasma-kmail"];
    expect(m.rows.map((x) => x.variant === "unread"), appearance).toEqual([false, true, false, true, false, false, false]);
    for (const row of m.rows) {
      inside(row, m.windows[0], appearance);
      expect(row.title === "rgb(61, 174, 233)", appearance).toBe(row.variant === "unread");
      expect(row.date.right, appearance).toBeCloseTo(row.mark.right, 0);
      expect(row.mark.top, appearance).toBeLessThan(row.date.top);
    }
    expect(m.rows[0].bg, appearance).toBe(selected);
    expect(m.mail.tree.right, appearance).toBeLessThan(m.rows[0].left);
    expect(m.mail.bar.top, appearance).toBeGreaterThanOrEqual(m.rows[6].bottom - 0.5);
    inside(m.mail.body, m.windows[0], appearance);
    expect(m.mail.bar.right, appearance).toBeLessThan(m.mail.body.left);
  }
  expect(errors).toEqual([]);
});
