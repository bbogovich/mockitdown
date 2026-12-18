// The retro pack win95 in a browser, as its requirement's test cases name it: the pack's examples and element
// samples are rendered through the gallery page (pages/packs.html) and checked through computed styles and
// geometry. Expected colours are written by hand from the requirement's clauses.
import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";
import { open, renderPack } from "./gallery-helpers.mjs";
import { wideLetters, wideLettersLoaded } from "./wide-fonts.mjs";

/** The second run of a test that is also made with the letters a Linux reader sees (R-WEB-005.C7). */
const WIDE = ", in a Linux reader's wider letters";

// win95: Windows 95 in the Windows Standard colour scheme on an 800 x 600 Super VGA screen in 256 colours, as
// toastytech's Windows 95 screenshots show it (R-PACK-008 C10, C11, C26, C27)
const W95_TEAL = "rgb(0, 128, 128)";
const W95_NAVY = "rgb(0, 0, 128)";
const W95_PURPLE = "rgb(128, 0, 128)";
const W95_GREY = "rgb(128, 128, 128)";
const W95_FACE = "rgb(192, 192, 192)";
const W95_BLACK = "rgb(0, 0, 0)";
const W95_WHITE = "rgb(255, 255, 255)";
const W95_RED = "rgb(255, 0, 0)";

/** Geometry and computed styles of the win95 system examples, read in the page. */
function readWin95System() {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const host = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`)?.shadowRoot;
  const text = (e) => e?.textContent.trim();
  const screen = (r) => {
    const frame = r?.querySelector(".mkd-frame");
    if (!frame) return null;
    frame.scrollIntoView({ block: "center" });  // elementFromPoint sees only the viewport
    const desktop = frame.querySelector('.mkd-canvas[data-el="Desktop"]');
    const windows = desktop ? [...desktop.querySelectorAll('.mkd-card[data-el="Window"]')].filter((w) => !w.parentElement.closest('[data-el="Window"]')).map((w) => {
      const header = w.querySelector(":scope > .mkd-card__header");
      const b = box(w);
      const probe = (x, y) => w.contains(r.elementFromPoint(x, y));
      return { title: text(header.querySelector(".mkd-card__title")), ...b,
        caption: getComputedStyle(header).backgroundColor,
        icon: header.querySelector("[data-icon]")?.getAttribute("data-icon") ?? null,
        menus: [...w.querySelectorAll(':scope > .mkd-card__body > .mkd-toolbar[data-el="MenuBar"] > .mkd-button')].map(text),
        onTop: [[b.left + 30, b.top + 9], [b.right - 60, b.top + 9], [b.left + 8, b.bottom - 6], [b.right - 8, b.bottom - 6]]
          .every(([x, y]) => probe(x, y)) };
    }) : [];
    const taskbar = frame.querySelector('.mkd-hstack[data-el="Taskbar"]');
    const start = taskbar?.querySelector('.mkd-button[data-el="StartButton"]');
    const logo = start?.querySelector('svg[data-icon="win95:windowsLogo"]');
    const ls = logo && getComputedStyle(logo);
    const menu = frame.querySelector('.mkd-card[data-el="StartMenu"]');
    const glyphs = (sel) => [...frame.querySelectorAll(sel)].map((i) => i.querySelector("[data-icon]")?.getAttribute("data-icon") ?? null);
    const counters = [...frame.querySelectorAll('[data-el="MineCounter"]')].map((c) => ({ text: text(c), bg: getComputedStyle(c).backgroundColor, fg: getComputedStyle(c).color }));
    const workspace = frame.querySelector('[data-el="Window"] .mkd-canvas');
    return {
      frame: { clientWidth: frame.clientWidth, clientHeight: frame.clientHeight },
      screen: box(frame.querySelector(".mkd-screen")),
      desktopBg: desktop && getComputedStyle(desktop).backgroundColor,
      desktopBox: box(desktop),
      windows,
      taskbar: taskbar && { ...box(taskbar), bg: getComputedStyle(taskbar).backgroundColor,
        buttons: [...taskbar.querySelectorAll('.mkd-button[data-el="TaskbarButton"]')].map((b) => ({ label: text(b),
          pressed: b.dataset.selected === "true", icon: b.querySelector("[data-icon]")?.getAttribute("data-icon") ?? null })),
        clock: text(taskbar.querySelector('[data-el="Clock"]')) },
      start: start && { label: text(start), pressed: start.dataset.selected === "true", first: taskbar.firstElementChild === start },
      logo: logo ? { ...box(logo), mask: ls.maskImage || ls.webkitMaskImage, image: ls.backgroundImage } : null,
      menu: menu && { ...box(menu), banner: text(menu.querySelector(".mkd-card__title")), banner2: text(menu.querySelector(".mkd-card__subtitle")),
        items: [...menu.querySelectorAll('.mkd-listitem[data-el="StartMenuItem"]')].map((i) => [text(i.querySelector(".mkd-listitem__title")),
          i.querySelector("[data-icon]")?.getAttribute("data-icon") ?? null]) },
      cascade: [...frame.querySelectorAll('[data-el="CascadeMenu"] .mkd-menuitem__label')].map(text),
      icons: [...frame.querySelectorAll('.mkd-label[data-el="DesktopIcon"]')].map((i) => ({
        name: text(i.querySelector(".mkd-label__title")), glyph: i.querySelector("[data-icon]")?.getAttribute("data-icon"), ...box(i) })),
      files: glyphs('.mkd-label[data-el="FileIcon"]'),
      cells: frame.querySelectorAll('[data-el="MineCell"]').length,
      counters,
      face: frame.querySelector('[data-el="FaceButton"] [data-icon]')?.getAttribute("data-icon") ?? null,
      tools: glyphs('.mkd-button[data-el="PaintTool"]'),
      swatches: frame.querySelectorAll('[data-el="ColorBox"] .mkd-swatches__swatch').length,
      workspace: workspace && getComputedStyle(workspace.parentElement).backgroundColor,
      ruler: !!frame.querySelector('[data-el="Ruler"]'),
    };
  };
  return { desktop: screen(host("win95-desktop")), running: screen(host("win95-running")), paint: screen(host("win95-paint")) };
}

for (const wide of [false, true]) test(`TC-2: win95 shows the desktop with the Start menu, Explorer, WordPad and Minesweeper running, and Paint, under the Windows logo (R-PACK-008 C10, C11, C26, C27)${wide ? WIDE : ""}`, async ({ page }) => {
  test.setTimeout(120_000);
  if (wide) await wideLetters(page, "MS Sans Serif");
  await page.setViewportSize({ width: 1400, height: 1000 });
  const errors = await open(page, "#pack=win95&tab=examples");
  if (wide) test.skip(!await wideLettersLoaded(page), "neither DejaVu Sans nor Verdana is installed");
  const summary = await renderPack(page, "win95");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  // the pack's own examples first, in index order
  expect(summary.patterns.slice(0, 3)).toEqual(["win95-desktop", "win95-running", "win95-paint"]);
  await page.evaluate(() => window.packGallery.tab("examples"));
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    const s = await page.evaluate(readWin95System);
    const light = appearance === "light";
    const active = light ? W95_NAVY : W95_PURPLE;
    for (const [id, x] of Object.entries(s)) {
      const at = `${appearance} ${id}`;
      // the whole 800 x 600 screen, the desktop teal (black in dark), the taskbar along its bottom
      expect(x.frame, at).toEqual({ clientWidth: 800, clientHeight: 600 });
      expect(x.desktopBg, at).toBe(light ? W95_TEAL : W95_BLACK);
      expect(x.taskbar.bottom, at).toBeCloseTo(x.screen.bottom, 0);
      expect(x.taskbar.height, at).toBeCloseTo(28, 0);
      expect(x.taskbar.width, at).toBeCloseTo(800, 0);
      expect(x.taskbar.bg, at).toBe(light ? W95_FACE : W95_BLACK);
      expect(x.taskbar.clock, at).toMatch(/^\d{1,2}:\d\d [AP]M$/);
      // the Start button first, the Windows logo masked from SVG, painted in red, green, blue and yellow
      expect(x.start, at).toMatchObject({ label: "Start", first: true });
      expect(x.logo.mask, at).toContain("data:image/svg+xml");
      expect(x.logo.width, at).toBe(16);
      for (const c of [W95_RED, "rgb(0, 255, 0)", "rgb(0, 0, 255)", "rgb(255, 255, 0)"]) expect(x.logo.image, at).toContain(c);
      // every window inside the desktop, above the taskbar; the active one's caption navy (purple in dark) and on top,
      // the others' grey; one taskbar button per window, in order, the active window's pressed
      for (const w of x.windows) {
        const wt = `${at} ${w.title}`;
        expect(w.left, wt).toBeGreaterThanOrEqual(x.screen.left - 0.5);
        expect(w.right, wt).toBeLessThanOrEqual(x.screen.right + 0.5);
        expect(w.top, wt).toBeGreaterThanOrEqual(x.screen.top - 0.5);
        expect(w.bottom, wt).toBeLessThanOrEqual(x.taskbar.top + 0.5);
        expect(w.icon, wt).toMatch(/^win95:/);
        if (light) expect(w.caption, wt).toBe(w.caption === W95_NAVY ? W95_NAVY : W95_GREY);
      }
      const front = x.windows.filter((w) => w.caption === active);
      for (const w of front) expect(w.onTop, `${at} ${w.title}`).toBe(true);
      expect(x.taskbar.buttons.map((b) => b.label), at).toEqual(x.windows.map((w) => w.title));
      expect(x.taskbar.buttons.filter((b) => b.pressed).map((b) => b.label), at).toEqual(front.map((w) => w.title));
      for (const b of x.taskbar.buttons) expect(b.icon, `${at} ${b.label}`).toMatch(/^win95:/);
    }
    // the desktop: its icons down the left edge, My Computer open but inactive while the Start menu is open with
    // the Windows 95 banner and the Programs cascade
    const d = s.desktop;
    expect(d.icons.map((i) => [i.name, i.glyph])).toEqual([["My Computer", "win95:computer"],
      ["Network Neighborhood", "win95:network"], ["Inbox", "win95:inbox"], ["Recycle Bin", "win95:recycleBin"],
      ["My Briefcase", "win95:briefcase"]]);
    for (const i of d.icons) expect(i.left).toBeLessThan(d.screen.left + 80);
    // each name whole and centred below its icon: a word wider than the icon's 74 points, as Neighborhood in DejaVu Sans,
    // hangs over both sides by two or, with whole-pixel letter widths, three
    const names = await page.evaluate(() => ["win95-desktop", "win95-running", "win95-paint"].flatMap((id) => {
      const r = document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`).shadowRoot;
      const screen = r.querySelector(".mkd-screen").getBoundingClientRect();
      return [...r.querySelectorAll('[data-el="DesktopIcon"]')].map((i) => {
        const range = document.createRange();
        range.selectNodeContents(i.querySelector(".mkd-label__title"));
        const t = range.getBoundingClientRect(), b = i.getBoundingClientRect();
        return { name: `${id} ${i.textContent.trim()}`, edge: t.left - screen.left, left: b.left - t.left, right: t.right - b.right };
      });
    }));
    expect(names.length).toBeGreaterThanOrEqual(5);
    for (const n of names) {
      expect(n.edge, n.name).toBeGreaterThanOrEqual(-2);
      expect(Math.max(n.left, n.right), n.name).toBeLessThanOrEqual(3);
      expect(Math.abs(n.left - n.right), n.name).toBeLessThanOrEqual(1);
    }
    expect(d.windows.map((w) => [w.title, w.caption === active])).toEqual([["My Computer", false]]);
    expect(d.windows[0].menus).toEqual(["File", "Edit", "View", "Help"]);
    expect(d.files).toEqual(["win95:floppy", "win95:drive", "win95:cdrom", "win95:controlPanel", "win95:printer"]);
    expect(d.start.pressed).toBe(true);
    expect([d.menu.banner, d.menu.banner2]).toEqual(["Windows", "95"]);
    expect(d.menu.items).toEqual([["Programs", "win95:programs"], ["Documents", "win95:documents"],
      ["Settings", "win95:settings"], ["Find", "win95:find"], ["Help", "win95:help"], ["Run...", "win95:run"],
      ["Shut Down...", "win95:shutDown"]]);
    expect(d.menu.left).toBeLessThanOrEqual(d.screen.left + 3);
    expect(d.menu.bottom).toBeLessThanOrEqual(d.taskbar.top + 3);
    expect(d.cascade).toEqual(expect.arrayContaining(["Accessories", "StartUp", "MS-DOS Prompt", "Windows Explorer"]));
    // running: Explorer behind WordPad behind Minesweeper, which is active
    const r = s.running;
    expect(r.start.pressed).toBe(false);
    expect(r.windows.map((w) => [w.title, w.caption === active])).toEqual([["Exploring - (C:)", false],
      ["Letter - WordPad", false], ["Minesweeper", true]]);
    expect(r.windows[0].menus).toEqual(["File", "Edit", "View", "Tools", "Help"]);
    expect(r.windows[1].menus).toEqual(["File", "Edit", "View", "Insert", "Format", "Help"]);
    expect(r.windows[2].menus).toEqual(["Game", "Help"]);
    expect(r.ruler).toBe(true);
    expect(r.cells).toBe(81);
    expect(r.counters.map((c) => [c.bg, c.fg])).toEqual([[W95_BLACK, W95_RED], [W95_BLACK, W95_RED]]);
    for (const c of r.counters) expect(c.text).toMatch(/^\d{3}$/);
    expect(r.face).toBe("win95:smiley");
    // Paint: its menus, sixteen tools of its own, 28 colours, the grey workspace round the picture
    const p = s.paint;
    expect(p.windows.map((w) => [w.title, w.caption === active])).toEqual([["harbour - Paint", true]]);
    expect(p.windows[0].menus).toEqual(["File", "Edit", "View", "Image", "Options", "Help"]);
    expect(p.tools.length).toBe(16);
    for (const t of p.tools) expect(t).toMatch(/^win95:/);
    expect(p.swatches).toBe(28);
    expect(p.workspace).toBe(light ? W95_GREY : W95_BLACK);
  }
  expect(errors).toEqual([]);
});

// #235: in dark (High Contrast Black) the black pixels of the pack's own glyphs, on the desktop, in windows and in the
// Programs submenu, are drawn in the palette's dark grey, never black on the black screen; in light they stay black.
test("TC-2: win95's glyphs keep their black outlines visible in dark (R-PACK-008 C27)", async ({ page }) => {
  const errors = await open(page);
  const code = readFileSync(new URL("../../../shared/patterns/win95-desktop.mockitdown", import.meta.url), "utf8");
  for (const [appearance, ink] of [["light", W95_BLACK], ["dark", W95_GREY]]) {
    const fills = await page.evaluate(async ([src, a]) => {
      const m = document.createElement("mockitdown-mockup");
      for (const [k, v] of Object.entries({ pack: "win95", device: "desktop", chrome: "none", caption: "false", appearance: a })) m.setAttribute(k, v);
      m.code = src;
      document.body.append(m);
      await m.rendered;
      const paths = [...m.shadowRoot.querySelectorAll('svg path[fill="#000000"]')];
      const where = (p) => p.closest(".mkd-menu, .mkd-menuitem") ? "menu" : p.closest('[data-el="DesktopIcon"]') ? "desktop" : "other";
      const out = paths.map((p) => [where(p), getComputedStyle(p).fill]);
      m.remove();
      return out;
    }, [code, appearance]);
    expect(new Set(fills.map(([w]) => w)), appearance).toEqual(new Set(["menu", "desktop", "other"]));
    expect([...new Set(fills.map(([, f]) => f))], appearance).toEqual([ink]);
  }
  expect(errors).toEqual([]);
});
