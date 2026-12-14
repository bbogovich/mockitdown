// The retro pack aqua in a browser, as its requirement's test cases name it: the pack's examples and element
// samples are rendered through the gallery page (pages/packs.html) and checked through computed styles and
// geometry. Expected colours are written by hand from the requirement's clauses.
import { expect, test } from "@playwright/test";
import { open, renderPack } from "./gallery-helpers.mjs";

// aqua: Mac OS X 10.2 Jaguar on the 1024 x 768 screen in millions of colours, as toastytech's Mac OS X 10.1
// screenshots show it (R-PACK-008 C10, C11, C32, C33)
const AQ_LOGO = ["rgb(155, 199, 244)", "rgb(53, 124, 204)", "rgb(104, 172, 243)"];
const AQ_CLOSE = "rgb(200, 38, 28)";

/** Geometry and computed styles of the aqua system examples, read in the page. */
function readAquaSystem() {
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
    const logo = apple?.querySelector('svg[data-icon="aqua:appleLogo"]');
    const ls = logo && getComputedStyle(logo);
    const appMenu = bar?.querySelector('.mkd-menu[data-el="AppMenu"]');
    const windows = desktop ? [...desktop.querySelectorAll(':scope > .mkd-card:is([data-el="Window"], [data-el="MetalWindow"])')].map((w) => {
      const header = w.querySelector(":scope > .mkd-card__header");
      const b = box(w);
      const probe = (x, y) => w.contains(r.elementFromPoint(x, y));
      return { title: text(header.querySelector(".mkd-card__title")), el: w.dataset.el, ...b,
        active: w.dataset.state !== "inactive", close: getComputedStyle(header, "::before").backgroundImage.includes("rgb(200, 38, 28)"),
        onTop: [[b.left + 80, b.top + 6], [b.right - 30, b.top + 6], [b.left + 6, b.bottom - 6], [b.right - 6, b.bottom - 6]]
          .every(([x, y]) => probe(x, y)) };
    }) : [];
    const dock = frame.querySelector('.mkd-toolbar[data-el="Dock"]');
    const items = dock ? [...dock.querySelectorAll(':scope > .mkd-button[data-el="DockItem"]')] : [];
    return {
      frame: { clientWidth: frame.clientWidth, clientHeight: frame.clientHeight },
      screen: box(frame.querySelector(".mkd-screen")),
      desktopImage: desktop && getComputedStyle(desktop).backgroundImage,
      bar: bar && box(bar),
      menus: menus.map((m) => [m.dataset.el, text(m.querySelector(".mkd-menu__trigger"))]),
      apple: apple && { first: menus[0] === apple, open: apple.dataset.open === "true",
        items: [...apple.querySelectorAll(":scope > .mkd-menu__popup > .mkd-menuitem")].map((i) => text(i.querySelector(".mkd-menuitem__label"))) },
      logo: logo ? { ...box(logo), mask: ls.maskImage || ls.webkitMaskImage, image: ls.backgroundImage, bg: ls.backgroundColor } : null,
      app: appMenu && { second: menus[1] === appMenu, label: text(appMenu.querySelector(".mkd-menu__trigger")),
        weight: getComputedStyle(appMenu.querySelector(".mkd-menu__trigger")).fontWeight },
      windows,
      disks: [...frame.querySelectorAll('.mkd-label[data-el="DiskIcon"]')].map((i) => ({ name: text(i.querySelector(".mkd-label__title")), icon: icon(i), ...box(i) })),
      dock: dock && { ...box(dock), items: items.map((i) => ({ name: i.getAttribute("aria-label"), icon: icon(i),
        running: i.dataset.state === "running", tile: getComputedStyle(i.querySelector(".mkd-button__icon")).backgroundImage })) },
      sources: [...frame.querySelectorAll('[data-el="SourceItem"]')].map((i) => [text(i), icon(i)]),
      round: [...frame.querySelectorAll('.mkd-button[data-el="RoundButton"]')].map(icon),
      lcd: !!frame.querySelector('[data-el="StatusDisplay"]'),
      bookmarks: [...frame.querySelectorAll('[data-el="Bookmark"]')].map(text),
      drawer: box(frame.querySelector('[data-el="Drawer"]')),
    };
  };
  return { desktop: screen(host("aqua-desktop")), running: screen(host("aqua-running")), itunes: screen(host("aqua-itunes")),
    safari: screen(host("aqua-safari")) };
}

test("TC-2: aqua shows the Finder with the Apple menu, Mail, Safari and iTunes running, iTunes and Safari, under the blue Apple logo (R-PACK-008 C10, C11, C32, C33)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1400, height: 1000 });
  const errors = await open(page, "#pack=aqua&tab=examples");
  const summary = await renderPack(page, "aqua");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  // the pack's own examples first, in index order
  expect(summary.patterns.slice(0, 4)).toEqual(["aqua-desktop", "aqua-running", "aqua-itunes", "aqua-safari"]);
  await page.evaluate(() => window.packGallery.tab("examples"));
  const front = { desktop: "Finder", running: "Mail", itunes: "iTunes", safari: "Safari" };
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    const s = await page.evaluate(readAquaSystem);
    const light = appearance === "light";
    for (const [id, x] of Object.entries(s)) {
      const at = `${appearance} ${id}`;
      // the whole 1024 x 768 screen, the wave desktop, the menu bar across its top
      expect(x.frame, at).toEqual({ clientWidth: 1024, clientHeight: 768 });
      expect(x.desktopImage, at).toContain("gradient");
      expect(x.bar.top, at).toBeCloseTo(x.screen.top, 0);
      expect(x.bar.width, at).toBeCloseTo(1024, 0);
      expect(x.bar.height, at).toBeCloseTo(22, 0);
      // the Apple menu first, its blue gel Apple logo masked from SVG (graphite in the dark appearance; white on the
      // highlight while the menu is pulled down)
      expect(x.apple.first, at).toBe(true);
      expect(x.logo.mask, at).toContain("data:image/svg+xml");
      expect(x.logo.width, at).toBeGreaterThanOrEqual(13);
      if (x.apple.open) expect(x.logo.bg, at).toBe("rgb(255, 255, 255)");
      else if (light) for (const c of AQ_LOGO) expect(x.logo.image, at).toContain(c);
      else for (const c of AQ_LOGO) expect(x.logo.image, at).not.toContain(c);
      // the application menu next, the frontmost application's name in bold
      expect(x.app, at).toMatchObject({ second: true, label: front[id] });
      expect(Number(x.app.weight), at).toBeGreaterThanOrEqual(700);
      // every window inside the screen below the menu bar; exactly one active and on top, its close button red,
      // the inactive ones' grey
      for (const w of x.windows) {
        const wt = `${at} ${w.title}`;
        expect(w.left, wt).toBeGreaterThanOrEqual(x.screen.left - 0.5);
        expect(w.right, wt).toBeLessThanOrEqual(x.screen.right + 0.5);
        expect(w.top, wt).toBeGreaterThanOrEqual(x.bar.bottom - 0.5);
        expect(w.bottom, wt).toBeLessThanOrEqual(x.screen.bottom + 0.5);
        expect(w.close, wt).toBe(w.active && light);
      }
      const active = x.windows.filter((w) => w.active);
      expect(active.length, at).toBe(1);
      expect(active[0].onTop, at).toBe(true);
      // the hard disk at the top of the right edge, the Dock centred along the bottom, the Trash last
      expect(x.disks[0], at).toMatchObject({ name: "Macintosh HD", icon: "aqua:hardDisk" });
      expect(x.disks[0].right, at).toBeGreaterThan(x.screen.right - 30);
      expect(x.disks[0].top, at).toBeLessThan(x.bar.bottom + 30);
      expect(x.dock.bottom, at).toBeCloseTo(x.screen.bottom, 0);
      expect(Math.abs((x.dock.left + x.dock.right) / 2 - (x.screen.left + x.screen.right) / 2), at).toBeLessThan(2);
      expect(x.dock.items.length, at).toBeGreaterThanOrEqual(8);
      expect(x.dock.items[0], at).toMatchObject({ name: "Finder", icon: "aqua:finder", running: true });
      expect(x.dock.items.at(-1), at).toMatchObject({ name: "Trash", icon: "aqua:trash" });
      // the Dock's icons are the pack's own pictures, without the glossy tile
      for (const i of x.dock.items) {
        expect(i.icon, `${at} ${i.name}`).toMatch(/^aqua:/);
        expect(i.tile, `${at} ${i.name}`).toBe("none");
      }
    }
    // the Finder: the Apple menu pulled down, Macintosh HD the only window, active
    const d = s.desktop;
    expect(d.menus.slice(2).map(([, t]) => t)).toEqual(["File", "Edit", "View", "Go", "Window", "Help"]);
    expect(d.apple.items).toEqual(["About This Mac", "Get Mac OS X Software…", "System Preferences…", "Dock", "Location",
      "Recent Items", "Force Quit…", "Sleep", "Restart…", "Shut Down…", "Log Out…"]);
    expect(d.windows.map((w) => [w.title, w.active])).toEqual([["Macintosh HD", true]]);
    // running: Mail's viewer with its mailbox drawer active in front of Safari and iTunes
    const r = s.running;
    expect(r.menus.slice(2).map(([, t]) => t)).toEqual(["File", "Edit", "View", "Mailbox", "Message", "Format", "Window", "Help"]);
    expect(r.windows.map((w) => [w.el, w.active])).toEqual([["MetalWindow", false], ["MetalWindow", false], ["Window", true]]);
    expect(r.windows[0].title).toBe("iTunes");
    expect(r.windows[2].title).toMatch(/^In/);
    expect(r.drawer).not.toBeNull();
    expect(r.lcd).toBe(true);
    for (const name of ["Finder", "Mail", "Safari", "iTunes"]) {
      expect(r.dock.items.find((i) => i.name === name)?.running, name).toBe(true);
    }
    // iTunes 4: its metal window with the transport buttons, the LCD and the Source list
    const t = s.itunes;
    expect(t.menus.slice(2).map(([, m]) => m)).toEqual(["File", "Edit", "Controls", "Visualizer", "Advanced", "Window", "Help"]);
    expect(t.windows.at(-1)).toMatchObject({ title: "iTunes", el: "MetalWindow", active: true });
    expect(t.round).toEqual(["aqua:previous", "aqua:pause", "aqua:next"]);
    expect(t.lcd).toBe(true);
    expect(t.sources.slice(0, 3)).toEqual([["Library", "aqua:library"], ["Radio", "aqua:radio"], ["Music Store", "aqua:musicStore"]]);
    for (const [name, i] of t.sources) expect(i, name).toMatch(/^aqua:/);
    // Safari 1.0: its metal window with the bookmarks bar, in front of a TextEdit document
    const f = s.safari;
    expect(f.menus.slice(2).map(([, m]) => m)).toEqual(["File", "Edit", "View", "History", "Bookmarks", "Window", "Help"]);
    expect(f.windows.map((w) => [w.el, w.active])).toEqual([["Window", false], ["MetalWindow", true]]);
    expect(f.windows[0].title).toBe("Untitled");
    expect(f.bookmarks.length).toBeGreaterThanOrEqual(4);
  }
  expect(errors).toEqual([]);
});
