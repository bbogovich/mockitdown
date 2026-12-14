// The retro pack macos9 in a browser, as its requirement's test cases name it: the pack's examples and element
// samples are rendered through the gallery page (pages/packs.html) and checked through computed styles and
// geometry. Expected colours are written by hand from the requirement's clauses.
import { expect, test } from "@playwright/test";
import { open, renderPack } from "./gallery-helpers.mjs";

// macos9: Mac OS 9.2 with the Platinum appearance on the 800 x 600 screen in millions of colours, as toastytech's
// Mac OS 9.2.2 screenshots show it (R-PACK-008 C10, C11, C28, C29)
const M9_DESKTOP = "rgb(49, 66, 123)";
const M9_DESKTOP_DARK = "rgb(28, 39, 74)";
const M9_PLATINUM = "rgb(221, 221, 221)";

const M9_LOGO = ["rgb(97, 187, 70)", "rgb(253, 184, 39)", "rgb(245, 130, 31)", "rgb(224, 58, 62)", "rgb(150, 61, 151)",
  "rgb(0, 157, 220)"];

/** Geometry and computed styles of the macos9 system examples, read in the page. */
function readMacOS9System() {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const host = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`)?.shadowRoot;
  const text = (e) => e?.textContent.trim();
  const icon = (e) => e?.querySelector("[data-icon]")?.getAttribute("data-icon") ?? null;
  const screen = (r) => {
    const frame = r?.querySelector(".mkd-frame");
    if (!frame) return null;
    frame.scrollIntoView({ block: "center" });  // elementFromPoint sees only the viewport
    const desktop = frame.querySelector('.mkd-canvas[data-el="Desktop"]');
    const bar = desktop?.querySelector(':scope > .mkd-toolbar[data-el="MenuBar"]');
    const menus = bar ? [...bar.querySelectorAll(":scope > .mkd-menu")] : [];
    const apple = bar?.querySelector('.mkd-menu[data-el="AppleMenu"]');
    const logo = apple?.querySelector('svg[data-icon="macos9:appleLogo"]');
    const ls = logo && getComputedStyle(logo);
    const appMenu = bar?.querySelector('.mkd-menu[data-el="ApplicationMenu"]');
    const windows = desktop ? [...desktop.querySelectorAll(':scope > .mkd-card:is([data-el="Window"], [data-el="Finder"], [data-el="MetalWindow"])')].map((w) => {
      const header = w.querySelector(":scope > .mkd-card__header");
      const b = box(w);
      const probe = (x, y) => w.contains(r.elementFromPoint(x, y));
      return { title: text(header.querySelector(".mkd-card__title")), el: w.dataset.el, ...b,
        active: w.dataset.state !== "inactive", stripes: getComputedStyle(header).backgroundImage.includes("repeating-linear-gradient"),
        body: getComputedStyle(w).backgroundImage,
        onTop: [[b.left + 30, b.top + 6], [b.right - 30, b.top + 6], [b.left + 6, b.bottom - 6], [b.right - 6, b.bottom - 6]]
          .every(([x, y]) => probe(x, y)) };
    }) : [];
    const label = (sel) => [...frame.querySelectorAll(sel)].map((i) => ({ name: text(i.querySelector(".mkd-label__title")), ...box(i) }));
    const strip = frame.querySelector('.mkd-toolbar[data-el="ControlStrip"]');
    return {
      frame: { clientWidth: frame.clientWidth, clientHeight: frame.clientHeight },
      screen: box(frame.querySelector(".mkd-screen")),
      desktopBg: desktop && getComputedStyle(desktop).backgroundColor,
      bar: bar && { ...box(bar), bg: getComputedStyle(bar).backgroundColor },
      menus: menus.map((m) => [m.dataset.el, text(m.querySelector(".mkd-menu__trigger"))]),
      apple: apple && { first: menus[0] === apple, items: [...apple.querySelectorAll(":scope > .mkd-menu__popup > .mkd-menuitem")]
        .map((i) => [text(i.querySelector(".mkd-menuitem__label")), icon(i)]) },
      logo: logo ? { ...box(logo), mask: ls.maskImage || ls.webkitMaskImage, image: ls.backgroundImage } : null,
      app: appMenu && { last: menus.at(-1) === appMenu, label: text(appMenu.querySelector(".mkd-menu__trigger")), icon: icon(appMenu), ...box(appMenu) },
      windows,
      disks: label('.mkd-label[data-el="Disk"]'),
      trash: label('.mkd-label[data-el="TrashIcon"]'),
      strip: strip && { ...box(strip), modules: [...strip.querySelectorAll(":scope > .mkd-button")].map(icon) },
      ruler: !!frame.querySelector('[data-el="Ruler"]'),
      round: [...frame.querySelectorAll('.mkd-button[data-el="RoundButton"]')].map(icon),
      slider: !!frame.querySelector('[data-el="TimeSlider"]'),
      movie: box(frame.querySelector('[data-el="MetalWindow"] .mkd-canvas')),
    };
  };
  return { desktop: screen(host("macos9-desktop")), running: screen(host("macos9-running")), quicktime: screen(host("macos9-quicktime")) };
}

test("TC-2: macos9 shows the Finder with the Apple menu, AppleWorks and SimpleText running, and QuickTime Player, under the six-colour Apple logo (R-PACK-008 C10, C11, C28, C29)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1400, height: 1000 });
  const errors = await open(page, "#pack=macos9&tab=examples");
  const summary = await renderPack(page, "macos9");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  // the pack's own examples first, in index order
  expect(summary.patterns.slice(0, 3)).toEqual(["macos9-desktop", "macos9-running", "macos9-quicktime"]);
  await page.evaluate(() => window.packGallery.tab("examples"));
  const front = { desktop: "Finder", running: "AppleWorks", quicktime: "QuickTime Player" };
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    const s = await page.evaluate(readMacOS9System);
    const light = appearance === "light";
    for (const [id, x] of Object.entries(s)) {
      const at = `${appearance} ${id}`;
      // the whole 800 x 600 screen, the desktop blue, the Platinum menu bar across its top
      expect(x.frame, at).toEqual({ clientWidth: 800, clientHeight: 600 });
      expect(x.desktopBg, at).toBe(light ? M9_DESKTOP : M9_DESKTOP_DARK);
      expect(x.bar.top, at).toBeCloseTo(x.screen.top, 0);
      expect(x.bar.width, at).toBeCloseTo(800, 0);
      expect(x.bar.height, at).toBeCloseTo(20, 0);
      if (light) expect(x.bar.bg, at).toBe(M9_PLATINUM);
      // the Apple menu first, titled with the Apple logo masked from SVG and painted in its six stripes
      expect(x.apple.first, at).toBe(true);
      expect(x.logo.mask, at).toContain("data:image/svg+xml");
      expect(x.logo.width, at).toBeGreaterThanOrEqual(12);
      for (const c of M9_LOGO) expect(x.logo.image, at).toContain(c);
      // the Application menu last, at the right end, naming the frontmost application with its own icon
      expect(x.app, at).toMatchObject({ last: true, label: front[id] });
      expect(x.app.icon, at).toMatch(/^macos9:/);
      expect(x.app.right, at).toBeGreaterThan(x.screen.right - 12);
      // every window inside the screen below the menu bar; exactly one active, on top, its title bar striped
      // unless it is metal; the inactive ones' title bars plain
      for (const w of x.windows) {
        const wt = `${at} ${w.title}`;
        expect(w.left, wt).toBeGreaterThanOrEqual(x.screen.left - 0.5);
        expect(w.right, wt).toBeLessThanOrEqual(x.screen.right + 0.5);
        expect(w.top, wt).toBeGreaterThanOrEqual(x.bar.bottom - 0.5);
        expect(w.bottom, wt).toBeLessThanOrEqual(x.screen.bottom + 0.5);
        if (!w.active) expect(w.stripes, wt).toBe(false);
        if (w.active && w.el !== "MetalWindow") expect(w.stripes, wt).toBe(true);
      }
      const active = x.windows.filter((w) => w.active);
      expect(active.length, at).toBe(1);
      expect(active[0].onTop, at).toBe(true);
      // the hard disk at the top of the right edge, the Trash at its bottom, the Control Strip at the bottom left
      expect(x.disks[0], at).toMatchObject({ name: "Macintosh HD" });
      expect(x.disks[0].left, at).toBeGreaterThan(x.screen.right - 100);
      expect(x.disks[0].top, at).toBeLessThan(x.screen.top + 80);
      expect(x.trash.map((t) => t.name), at).toEqual(["Trash"]);
      expect(x.trash[0].left, at).toBeGreaterThan(x.screen.right - 100);
      expect(x.trash[0].bottom, at).toBeGreaterThan(x.screen.bottom - 70);
      expect(x.strip.left, at).toBeCloseTo(x.screen.left, 0);
      expect(x.strip.bottom, at).toBeCloseTo(x.screen.bottom, 0);
      expect(x.strip.modules.length, at).toBeGreaterThanOrEqual(6);
      for (const m of x.strip.modules) expect(m, at).toMatch(/^macos9:/);
    }
    // the Finder: the Apple menu pulled down with About This Computer and the Apple Menu Items, each with its icon;
    // the Macintosh HD window active
    const d = s.desktop;
    expect(d.menus.slice(1, -1).map(([, t]) => t)).toEqual(["File", "Edit", "View", "Window", "Special", "Help"]);
    expect(d.apple.items.map(([t]) => t)).toEqual(["About This Computer", "Apple System Profiler", "Calculator", "Chooser",
      "Control Panels", "Favorites", "Key Caps", "Network Browser", "Recent Applications", "Recent Documents",
      "Recent Servers", "Remote Access Status", "Scrapbook", "Sherlock 2", "Speakable Items", "Stickies"]);
    for (const [t, i] of d.apple.items.slice(1)) expect(i, t).toMatch(/^macos9:/);
    expect(d.windows.map((w) => [w.title, w.active])).toEqual([["Macintosh HD", true]]);
    // running: AppleWorks's letter active in front of SimpleText's Read Me
    const r = s.running;
    expect(r.menus.slice(1, -1).map(([, t]) => t)).toEqual(["File", "Edit", "Format", "Font", "Size", "Style", "Outline", "Window"]);
    expect(r.windows.map((w) => [w.title, w.active])).toEqual([["Read Me", false], ["Letter (WP)", true]]);
    expect(r.ruler).toBe(true);
    // QuickTime Player: its metal window in front of the Movies folder, the movie, the time slider and its buttons
    const q = s.quicktime;
    expect(q.menus.slice(1, -1).map(([, t]) => t)).toEqual(["File", "Edit", "Movie", "Favorites", "Window", "Help"]);
    expect(q.windows.map((w) => [w.title, w.active, w.el])).toEqual([["Movies", false, "Finder"], ["Harbour.mov", true, "MetalWindow"]]);
    expect(q.windows[1].body).toContain("gradient");
    expect(q.slider).toBe(true);
    expect(q.round.length).toBeGreaterThanOrEqual(5);
    for (const b of q.round) expect(b).toMatch(/^macos9:/);
    expect(q.movie.width).toBeGreaterThan(300);
  }
  expect(errors).toEqual([]);
});
