// The retro pack nextstep in a browser, as its requirement's test cases name it: the pack's examples and element
// samples are rendered through the gallery page (pages/packs.html) and checked through computed styles and
// geometry. Expected colours are written by hand from the requirement's clauses.
import { expect, test } from "@playwright/test";
import { open, renderPack } from "./gallery-helpers.mjs";

// nextstep: NeXTSTEP 3.3 on the MegaPixel display as toastytech's NeXTSTEP 2.0 and 3.3 screenshots show it
// (R-PACK-008 C10, C11, C22, C23)
const NX_BLACK = "rgb(0, 0, 0)";
const NX_DARK = "rgb(85, 85, 85)";
const NX_LIGHT = "rgb(170, 170, 170)";
const NX_WHITE = "rgb(255, 255, 255)";

/** Geometry and computed styles of the nextstep system examples, read in the page. */
function readNextstepSystem() {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const host = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`)?.shadowRoot;
  const screen = (r) => {
    const frame = r?.querySelector(".mkd-frame");
    if (!frame) return null;
    frame.scrollIntoView({ block: "center" });
    const ws = frame.querySelector('.mkd-canvas[data-el="Workspace"]');
    const cards = ws ? [...ws.querySelectorAll(":scope > .mkd-card")] : [];
    const windows = cards.filter((c) => ["key", "main", "inactive"].includes(c.dataset.variant)).map((w) => {
      const b = box(w);
      const probe = (x, y) => w.contains(r.elementFromPoint(x, y));
      const header = w.querySelector(":scope > .mkd-card__header");
      return { title: w.querySelector(".mkd-card__title")?.textContent, key: w.dataset.variant === "key", ...b,
        headerBg: getComputedStyle(header).backgroundColor, headerFg: getComputedStyle(header).color,
        onTop: probe(b.left + 30, b.top + 12) && probe(b.right - 30, b.bottom - 20) };
    });
    const menus = cards.filter((c) => ["menu", "torn"].includes(c.dataset.variant)).map((m) => ({
      title: m.querySelector(".mkd-card__title")?.textContent, torn: m.dataset.variant === "torn", ...box(m),
      items: [...m.querySelectorAll(".mkd-menuitem")].map((i) => {
        const shortcut = i.querySelector(".mkd-menuitem__shortcut")?.textContent ?? "";
        return i.textContent.trim().slice(0, i.textContent.trim().length - shortcut.trim().length).trim();
      }) }));
    const dock = ws?.querySelector(':scope > .mkd-vstack[data-el="Dock"]');
    const tiles = dock ? [...dock.querySelectorAll(':scope > .mkd-button[data-el="DockTile"]')].map((t) => ({
      ...box(t), icon: t.querySelector("[data-icon]")?.getAttribute("data-icon"), idle: t.dataset.variant === "idle" })) : [];
    const logo = dock?.querySelector('svg[data-icon="nextstep:nextLogo"]');
    const ls = logo && getComputedStyle(logo);
    return {
      frame: { clientWidth: frame.clientWidth, clientHeight: frame.clientHeight },
      screen: box(frame.querySelector(".mkd-screen")),
      desktop: ws && getComputedStyle(ws).backgroundColor,
      windows, menus, dock: box(dock), tiles,
      logo: logo ? { ...box(logo), mask: ls.maskImage || ls.webkitMaskImage, bg: ls.backgroundColor } : null,
      miniwindows: ws ? [...ws.querySelectorAll(':scope > .mkd-button[data-el="MiniWindow"]')].map(box) : [],
      columns: frame.querySelectorAll('.mkd-list[data-el="BrowserColumn"]').length,
      pathIcons: frame.querySelectorAll('[data-el="PathView"] [data-el="FileIcon"]').length,
      shelfIcons: frame.querySelectorAll('[data-el="Shelf"] [data-el="FileIcon"]').length,
      categoryTiles: [...frame.querySelectorAll('.mkd-chip[data-variant="category"]')].map((t) => t.textContent.trim()),
      rows: frame.querySelectorAll(".mkd-table tbody tr").length,
      chart: !!frame.querySelector(".mkd-chart svg"),
      text: frame.textContent,
    };
  };
  return { desktop: screen(host("nextstep-desktop")), running: screen(host("nextstep-running")), improv: screen(host("nextstep-improv")) };
}

test("TC-2: nextstep shows the Workspace Manager, Mail in front of Edit and Lotus Improv under the NeXT logo (R-PACK-008 C10, C11, C22, C23)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1800, height: 1000 });
  const errors = await open(page, "#pack=nextstep&tab=examples");
  const summary = await renderPack(page, "nextstep");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  // the pack's own examples first, in index order
  expect(summary.patterns.slice(0, 3)).toEqual(["nextstep-desktop", "nextstep-running", "nextstep-improv"]);
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    await page.evaluate(() => window.packGallery.tab("examples"));
    const s = await page.evaluate(readNextstepSystem);
    const light = appearance === "light";
    for (const [id, x] of Object.entries(s)) {
      const at = `${appearance} ${id}`;
      // the whole 1120 x 832 MegaPixel screen, the workspace dark grey (black in dark)
      expect(x.frame, at).toEqual({ clientWidth: 1120, clientHeight: 832 });
      expect(x.desktop, at).toBe(light ? NX_DARK : NX_BLACK);
      // the active application's main menu at the top-left corner of the screen
      const main = x.menus.find((m) => !m.torn);
      expect(Math.abs(main.left - x.screen.left), at).toBeLessThan(1.5);
      expect(Math.abs(main.top - x.screen.top), at).toBeLessThan(1.5);
      expect(main.items.slice(-2), at).toEqual(["Hide", main.title === "Workspace" ? "Log Out" : "Quit"]);
      // the Dock down the right edge: the NeXT logo on its first tile, masked from SVG, the Recycler at its foot
      expect(Math.abs(x.dock.right - x.screen.right), at).toBeLessThan(1.5);
      expect(Math.abs(x.dock.top - x.screen.top), at).toBeLessThan(1.5);
      expect(x.tiles[0].icon, at).toBe("nextstep:nextLogo");
      expect(x.logo.mask, at).toContain("data:image/svg+xml");
      expect(x.logo.bg, at).toBe(NX_BLACK);
      expect(x.logo.width, at).toBeGreaterThanOrEqual(48);
      const recycler = x.tiles[x.tiles.length - 1];
      expect(recycler.icon, at).toBe("nextstep:recycler");
      expect(Math.abs(recycler.bottom - x.screen.bottom), at).toBeLessThan(1.5);
      for (const t of x.tiles) expect(t.icon, at).toMatch(/^nextstep:/);
      // every window inside the screen and left of the Dock; exactly one key window, black-titled, on top
      for (const w of x.windows) {
        expect(w.left, `${at} ${w.title}`).toBeGreaterThanOrEqual(x.screen.left - 0.5);
        expect(w.right, `${at} ${w.title}`).toBeLessThanOrEqual(x.dock.left + 0.5);
        expect(w.top, `${at} ${w.title}`).toBeGreaterThanOrEqual(x.screen.top - 0.5);
        expect(w.bottom, `${at} ${w.title}`).toBeLessThanOrEqual(x.screen.bottom + 0.5);
        expect(w.headerBg, `${at} ${w.title}`).toBe(w.key ? (light ? NX_BLACK : NX_WHITE) : (light ? NX_LIGHT : NX_DARK));
        expect(w.headerFg, `${at} ${w.title}`).toBe(w.key ? (light ? NX_WHITE : NX_BLACK) : (light ? NX_BLACK : NX_WHITE));
      }
      const key = x.windows.filter((w) => w.key);
      expect(key.length, at).toBe(1);
      expect(key[0].onTop, `${at} ${key[0].title}`).toBe(true);
    }
    // the Workspace Manager: the Workspace menu, the File Viewer with its shelf, path and browser; no application running
    expect(s.desktop.menus.map((m) => m.title)).toEqual(["Workspace"]);
    expect(s.desktop.menus[0].items).toEqual(["Info", "File", "Edit", "Disk", "View",
      "Tools", "Windows", "Services", "Hide", "Log Out"]);
    expect(s.desktop.windows.map((w) => w.title)).toEqual(["File Viewer"]);
    expect(s.desktop.text).toContain("available on hard disk");
    expect(s.desktop.shelfIcons).toBeGreaterThanOrEqual(3);
    expect(s.desktop.pathIcons).toBe(2);
    expect(s.desktop.columns).toBeGreaterThanOrEqual(3);
    expect(s.desktop.tiles.slice(1, -1).filter((t) => !t.idle).length).toBe(1);
    // Mail running: its menu and the torn-off Message menu, its mailbox key in front of Edit, two miniwindows
    expect(s.running.menus.map((m) => [m.title, m.torn])).toEqual([["Mail", false], ["Message", true]]);
    expect(s.running.windows.map((w) => [w.title, w.key])).toEqual([["north-quay.rtf — ~/Survey", false],
      ["Active.mbox — ~/Mailboxes", true]]);
    expect(s.running.rows).toBeGreaterThanOrEqual(5);
    expect(s.running.miniwindows.length).toBe(2);
    for (const m of s.running.miniwindows) expect(Math.abs(m.bottom - s.running.screen.bottom)).toBeLessThan(1.5);
    expect(s.running.tiles.filter((t) => ["nextstep:mail", "nextstep:edit"].includes(t.icon)).map((t) => t.idle)).toEqual([false, false]);
    // Lotus Improv: the category tiles, the worksheet key beside the inactive chart
    expect(s.improv.menus.map((m) => m.title)).toEqual(["Improv"]);
    expect(s.improv.windows.map((w) => [w.title, w.key])).toEqual([["Sales Plan: Chart", false], ["Sales Plan: Worksheet", true]]);
    expect(s.improv.categoryTiles).toEqual(["Product", "Year", "Quarter"]);
    expect(s.improv.rows).toBeGreaterThanOrEqual(5);
    expect(s.improv.chart).toBe(true);
  }
  expect(errors).toEqual([]);
});

// #235 asked whether the alert panel's white title bar in dark is a fault. It is not: an attention panel is the key
// window, and the dark appearance turns the greys round, so a key title bar is white with black text in dark
// (R-PACK-008 C22, R-PACK-050 C5). The panel's bar takes the key window's colours in both appearances, in nextstep and
// in openstep, which draw it with the same partial (next-appkit.css).
test("TC-2: an alert panel's title bar is the key window's, black in light and white in dark, in nextstep and openstep (R-PACK-008 C22, R-PACK-050 C5)", async ({ page }) => {
  await open(page);
  const code = 'Text("Notes")\n\nAlertPanel("Close", icon: "Edit", message: "Save changes?", buttons: ["Don\'t Save", "Cancel", "Save"], primary: "Save")';
  for (const pack of ["nextstep", "openstep"]) {
    for (const [appearance, bar] of [["light", "rgb(0, 0, 0)"], ["dark", "rgb(255, 255, 255)"]]) {
      const seen = await page.evaluate(async ([p, a, src]) => {
        document.getElementById("alert-bar")?.remove();
        const m = document.createElement("mockitdown-mockup");
        m.id = "alert-bar";
        for (const [k, v] of Object.entries({ pack: p, appearance: a, caption: "false", width: "480", height: "300" })) m.setAttribute(k, v);
        m.code = src;
        document.body.append(m);
        await m.rendered;
        const root = m.shadowRoot;
        return { panel: getComputedStyle(root.querySelector(".mkd-dialog"), "::before").backgroundColor,
          window: getComputedStyle(root.querySelector(".mkd-chrome--window")).backgroundColor };
      }, [pack, appearance, code]);
      expect(seen, `${pack} ${appearance}`).toEqual({ panel: bar, window: bar });
    }
  }
});
