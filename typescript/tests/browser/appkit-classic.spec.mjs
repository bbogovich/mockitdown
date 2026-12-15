// The appkit-classic pack in a browser (R-PACK-040 TC-1 step 3): its macOS 14 Sonoma desktop rendered through the
// gallery page (pages/packs.html), in both appearances, checked through computed styles and geometry. Expected values
// are written by hand from the clauses; Sonoma's own sizes are those of its screenshots (SRC-31).
import { expect, test } from "@playwright/test";
import { open, renderPack } from "./gallery-helpers.mjs";
import { wideLetters, wideLettersLoaded } from "./wide-fonts.mjs";

const WIDE = ", in a Linux reader's wider letters";

/** Geometry and computed styles of the appkit-desktop example, read in the page. */
function readSonoma() {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const root = document.querySelector('.pattern[data-pattern="appkit-desktop"] mockitdown-mockup')?.shadowRoot;
  const frame = root?.querySelector(".mkd-frame");
  if (!frame) return null;
  frame.scrollIntoView({ block: "center" });
  const css = (e, p, pseudo) => e && getComputedStyle(e, pseudo)[p];
  const icon = (e) => e?.querySelector("[data-icon]")?.getAttribute("data-icon") ?? null;
  const desktop = frame.querySelector('.mkd-canvas[data-el="Desktop"]');
  const bar = frame.querySelector('[data-el="MenuBar"]');
  const win = frame.querySelector('.mkd-card[data-el="Window"]');
  const toolbar = win?.querySelector('[data-el="NSToolbar"]');
  const sidebar = win?.querySelector('[data-el="NSSourceList"]');
  const table = win?.querySelector('[data-el="NSTableView"]');
  const dock = frame.querySelector('[data-el="Dock"]');
  const rows = table ? [...table.querySelectorAll("tbody tr")] : [];
  const overflow = [...frame.querySelectorAll(".mkd-text, .mkd-label__title, .mkd-listitem__title, th, td, .mkd-button")]
    .filter((e) => e.offsetParent && e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).textOverflow !== "ellipsis")
    .map((e) => e.textContent.trim().slice(0, 30));
  return {
    frame: { clientWidth: frame.clientWidth, clientHeight: frame.clientHeight },
    screen: box(frame.querySelector(".mkd-screen")),
    tokens: { accent: getComputedStyle(frame).getPropertyValue("--mkd-accent").trim(),
      font: getComputedStyle(frame).fontFamily, fontSize: parseFloat(css(table?.querySelector("td"), "fontSize")) },
    wallpaper: css(desktop, "backgroundImage"),
    bar: bar && { ...box(bar), bg: css(bar, "backgroundColor"), blur: css(bar, "backdropFilter"),
      logo: icon(bar.querySelector('[data-el="AppleMenu"]')),
      app: bar.querySelector('[data-el="AppMenu"]')?.textContent.trim(), appWeight: css(bar.querySelector('[data-el="AppMenu"] .mkd-menu__trigger'), "fontWeight"),
      clock: bar.querySelector('[data-el="MenuBarClock"]')?.textContent.trim(),
      extras: bar.querySelectorAll('[data-el="MenuBarExtra"]').length },
    window: win && { ...box(win), radius: css(win, "borderTopLeftRadius"), shadow: css(win, "boxShadow"),
      lights: ["close", "min", "max"].map((_, i) => css(win, "backgroundImage", "::before")).length,
      lightsImage: css(win, "backgroundImage", "::before") },
    toolbar: toolbar && { ...box(toolbar), line: css(toolbar, "borderBottomWidth"),
      items: [...toolbar.querySelectorAll('[data-el="NSToolbarItem"]')].map((b) => [b.dataset.selected === "true", css(b, "backgroundColor"), css(b, "boxShadow")]) },
    sidebar: sidebar && { ...box(sidebar), bg: css(sidebar, "backgroundColor"),
      heads: [...sidebar.querySelectorAll(".mkd-section__header")].map((h) => h.textContent.trim()),
      selected: [...sidebar.querySelectorAll('[data-selected="true"]')].map((i) => i.textContent.trim()) },
    table: table && { ...box(table), pane: css(table.parentElement, "backgroundColor"), heads: [...table.querySelectorAll("th")].map((h) => h.textContent.trim()),
      sorted: [...table.querySelectorAll("th")].findIndex((h) => h.querySelector(".mkd-table__sort")),
      rowH: rows[0] && box(rows[0]).height,
      fills: rows.slice(0, 4).map((r) => css(r.querySelector("td"), "backgroundColor")),
      selected: rows.findIndex((r) => r.getAttribute("aria-selected") === "true"),
      selectedColor: (() => { const r = rows.find((x) => x.getAttribute("aria-selected") === "true"); return r && [css(r.querySelector("td"), "backgroundColor"), css(r.querySelector("td"), "color")]; })() },
    disk: (() => { const d = frame.querySelector('[data-el="DesktopIcon"]'); return d && { ...box(d), icon: icon(d), name: d.textContent.trim() }; })(),
    dock: dock && { ...box(dock), radius: css(dock, "borderTopLeftRadius"), blur: css(dock, "backdropFilter"),
      items: [...dock.querySelectorAll('[data-el="DockItem"]')].map((d) => [d.getAttribute("aria-label") || d.textContent.trim(), icon(d), d.dataset.state === "running"]),
      separators: dock.querySelectorAll('[data-el="DockSeparator"]').length },
    glass: [...frame.querySelectorAll("*")].some((e) => /glass/.test(e.className?.baseVal ?? e.className)),
    overflow,
  };
}

for (const wide of [false, true]) test(`TC-1: appkit-classic draws the macOS 14 Sonoma desktop with the Finder, the menu bar and the Dock, in both appearances (R-PACK-040 C2, C3, C5, C7, C8)${wide ? WIDE : ""}`, async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1700, height: 1100 });
  const external = [];
  page.on("request", (req) => { if (!req.url().startsWith("http://127.0.0.1") && !req.url().startsWith("data:")) external.push(req.url()); });
  if (wide) await wideLetters(page, "-apple-system");
  const errors = await open(page, "#pack=appkit-classic&tab=examples");
  if (wide) test.skip(!await wideLettersLoaded(page), "neither DejaVu Sans nor Verdana is installed");
  const summary = await renderPack(page, "appkit-classic");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  expect(summary.patterns[0]).toBe("appkit-desktop");  // the pack's own first
  await page.evaluate(() => window.packGallery.tab("examples"));
  const looks = {};
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    const s = await page.evaluate(readSonoma);
    const at = appearance;
    const dark = appearance === "dark";
    const u = s.screen.width / 1280;  // the gallery may scale a wide mockup
    // the whole 1280 x 800 screen, the system font at 13 points, the system blue (C3)
    expect(s.frame, at).toEqual({ clientWidth: 1280, clientHeight: 800 });
    expect(s.tokens.accent, at).toBe(dark ? "#0a84ff" : "#007aff");
    expect(s.tokens.fontSize / u, at).toBeCloseTo(13, 1);
    expect(s.tokens.font, at).toMatch(/^-apple-system, /);
    // the drawn desktop picture, no photograph (C8)
    expect(s.wallpaper, at).toContain(`url("data:image/svg+xml,`);
    expect(s.wallpaper, at).not.toMatch(/url\("(https?:|data:image\/(png|jpe?g|webp))/);
    looks[appearance] = { wallpaper: s.wallpaper, window: s.sidebar.bg, table: s.table.pane };
    // the translucent menu bar along the top: the Apple logo, the application's name in bold, the clock (C2, C8)
    expect(Math.round(s.bar.top - s.screen.top), at).toBe(0);
    expect(Math.round(s.bar.width / u), at).toBe(1280);
    expect(Math.round(s.bar.height / u), at).toBe(24);
    expect(s.bar.bg, at).toMatch(/^rgba\(.*, 0\.\d+\)$/);
    expect(s.bar.blur, at).toContain("blur");
    expect(s.bar.logo, at).toBe("appkit-classic:appleLogo");
    expect(s.bar.app, at).toBe("Finder");
    expect(Number(s.bar.appWeight), at).toBeGreaterThanOrEqual(600);
    expect(s.bar.clock, at).toBe("Mon Nov 23  9:41 AM");
    expect(s.bar.extras, at).toBe(4);
    // the Finder window: 10-point corners, the traffic lights, a shadow, no Liquid Glass (C2)
    expect(s.window.radius, at).toBe("10px");
    expect(s.window.shadow, at).not.toBe("none");
    expect(s.window.lightsImage, at).toContain("radial-gradient");
    expect(Math.round(s.window.width / u), at).toBe(860);
    expect(s.window.top, at).toBeGreaterThan(s.bar.bottom);
    expect(s.glass, at).toBe(false);
    // the unified toolbar: 52 points under a hairline, its items plain icons without a bezel (C2)
    expect(Math.round(s.toolbar.height / u), at).toBe(52);
    expect(Math.round(s.toolbar.top), at).toBe(Math.round(s.window.top));
    expect(s.toolbar.line, at).toBe("1px");
    for (const [selected, bg, shadow] of s.toolbar.items) {  // the chosen view a faint rounded fill, as the Finder's
      expect(shadow, at).toBe("none");
      if (selected) expect(bg, at).toMatch(/^rgba\(.*, 0\.\d+\)$/);
      else expect(bg, at).toBe("rgba(0, 0, 0, 0)");
    }
    expect(s.toolbar.items.filter(([selected]) => selected).length, at).toBe(1);
    // the source list under the traffic lights, translucent, its sections and the selected Documents (C5)
    expect(Math.round(s.sidebar.top), at).toBe(Math.round(s.window.top));
    expect(s.sidebar.bg, at).toMatch(/^rgba\(.*, 0\.\d+\)$/);
    expect(s.sidebar.heads, at).toEqual(["Favorites", "Locations"]);
    expect(s.sidebar.selected, at).toEqual(["Documents"]);
    // the table: columns sorted by Name, alternating rows, the selected row in the accent colour with white text (C5)
    expect(s.table.heads, at).toEqual(["Name", "Date Modified", "Size", "Kind"]);
    expect(s.table.sorted, at).toBe(0);
    expect(Math.round(s.table.rowH / u), at).toBe(24);
    expect(s.table.fills[0], at).not.toBe(s.table.fills[1]);
    expect(s.table.fills[1], at).toBe(s.table.fills[3]);
    expect(s.table.selected, at).toBe(2);
    expect(s.table.selectedColor, at).toEqual([dark ? "rgb(0, 89, 209)" : "rgb(0, 99, 225)", "rgb(255, 255, 255)"]);
    // Macintosh HD at the top right, the Dock at the bottom centre: frosted, Finder running, Downloads and the Trash
    // after the separator, every icon drawn by the pack (C7, C8)
    expect(s.disk.name, at).toBe("Macintosh HD");
    expect(s.disk.icon, at).toBe("appkit-classic:internalDisk");
    expect(s.disk.right, at).toBeLessThanOrEqual(s.screen.right);
    expect(s.disk.left, at).toBeGreaterThan(s.window.right);
    expect(Math.round((s.dock.left + s.dock.right) / 2 - (s.screen.left + s.screen.right) / 2), at).toBe(0);
    expect(s.dock.bottom, at).toBeLessThanOrEqual(s.screen.bottom);
    expect(s.dock.radius, at).toBe("18px");
    expect(s.dock.blur, at).toContain("blur");
    expect(s.dock.separators, at).toBe(1);
    expect(s.dock.items[0], at).toEqual(["Finder", "appkit-classic:finderApp", true]);
    expect(s.dock.items.slice(-2).map(([n, i]) => [n, i]), at).toEqual([["Downloads", "appkit-classic:downloadsFolder"], ["Trash", "appkit-classic:trashCan"]]);
    for (const [n, i] of s.dock.items) expect(i, n).toMatch(/^appkit-classic:/);
    // nothing spills out of its box
    expect(s.overflow, at).toEqual([]);
  }
  // dark mode is its own look: the evening picture, dark sidebar and table (C3)
  expect(looks.dark.wallpaper).not.toBe(looks.light.wallpaper);
  expect(looks.dark.window).not.toBe(looks.light.window);
  expect([looks.light.table, looks.dark.table]).toEqual(["rgb(255, 255, 255)", "rgb(30, 30, 30)"]);
  expect(external).toEqual([]);  // nothing fetched at run time (C8)
  expect(errors).toEqual([]);
});
