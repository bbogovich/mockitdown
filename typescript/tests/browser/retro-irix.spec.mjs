// The retro pack irix in a browser, as its requirement's test cases name it: the pack's examples and element
// samples are rendered through the gallery page (pages/packs.html) and checked through computed styles and
// geometry. Expected colours are written by hand from the requirement's clauses.
import { expect, test } from "@playwright/test";
import { open, renderPack } from "./gallery-helpers.mjs";

// irix: SGI IRIX 6.5 with the IRIX Interactive Desktop (R-PACK-033 TC-1 step 3): the default scheme read from the
// GUI Gallery's IRIX 6.5 screenshots (SRC-26#refs), written here by hand
const IX_DESKTOP = "rgb(76, 113, 158)";
const IX_KHAKI = "rgb(165, 159, 128)";
const IX_GREY = "rgb(128, 128, 128)";
const IX_PANEL = "rgb(193, 193, 193)";
const IX_PATH = "rgb(185, 142, 142)";
const IX_VIEW = "rgb(114, 156, 156)";

/** Geometry and computed styles of the irix desktop example and of mockups made in the page, read in the page. */
function readIrix() {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const css = (e, pseudo) => {
    if (!e) return null;
    const s = getComputedStyle(e, pseudo);
    return { bg: s.backgroundColor, image: s.backgroundImage, fg: s.color, mask: s.maskImage || s.webkitMaskImage,
      font: s.fontStyle, outlineWidth: parseFloat(s.outlineWidth), content: s.content, ...box(e), pw: parseFloat(s.width),
      cl: s.left, cr: s.right, position: s.position };
  };
  const win = (w) => w && { ...css(w), el: w.dataset.el, inactive: w.dataset.variant === "inactive",
    title: w.querySelector(".mkd-card__title")?.textContent, header: css(w.querySelector(":scope > .mkd-card__header")),
    menuButton: css(w.querySelector(":scope > .mkd-card__header"), "::before"),
    buttons: css(w.querySelector(":scope > .mkd-card__header"), "::after") };
  const host = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`)?.shadowRoot;
  const r = host("irix-desktop");
  const frame = r?.querySelector(".mkd-frame");
  const root = r?.querySelector('.mkd-canvas[data-el="IrixDesktop"]');
  const chest = root?.querySelector(':scope > [data-el="Toolchest"]');
  const dv = root?.querySelector(':scope > [data-el="DirectoryView"]');
  return {
    frame: frame && { clientWidth: frame.clientWidth, clientHeight: frame.clientHeight, outline: parseFloat(getComputedStyle(frame).outlineWidth) },
    root: css(root),
    chest: chest && { ...win(chest), titles: [...chest.querySelectorAll('[data-el="ToolchestMenu"] > .mkd-menu__trigger')].map((t) => t.textContent.trim()),
      drawer: css(chest.querySelector('[data-el="ToolchestMenu"] > .mkd-menu__trigger'), "::after") },
    icons: [...(root?.querySelectorAll(":scope > .mkd-label") ?? [])].map((i) => ({ ...css(i), el: i.dataset.el,
      name: css(i.querySelector(".mkd-label__title")), svg: css(i.querySelector("svg.mkd-icon")), glyph: i.querySelector("svg")?.dataset.icon })),
    dv: dv && { ...win(dv), path: css(dv.querySelector('.mkd-textfield .mkd-field__control')),
      roller: css(dv.querySelector('.mkd-slider[data-el="Thumbwheel"][data-orientation="vertical"] .mkd-slider__track')),
      view: css(dv.querySelector('[data-el="IconView"]')), viewer: css(dv.querySelector('[data-el="ContentViewer"]')),
      count: css(dv.querySelector(".mkd-card__subtitle")) },
  };
}

/** Render `source` in the irix pack in a mockup added to the page; what `read` returns about its shadow root. */
async function irixMockup(page, source, read) {
  return page.evaluate(async ([src, fn]) => {
    const m = document.createElement("mockitdown-mockup");
    m.setAttribute("pack", "irix");
    m.setAttribute("device", "fit");
    const script = document.createElement("script");
    script.type = "text/mockitdown";
    script.textContent = src;
    m.append(script);
    document.body.append(m);
    await m.rendered;
    return new Function("r", fn)(m.shadowRoot);
  }, [source, read]);
}

test("TC-1: irix shows the IRIX 6.5 desktop, 4Dwm windows, the Toolchest, vector icons and the SGI cube (R-PACK-033 C2–C7, C11)", async ({ page }) => {
  test.setTimeout(180_000);
  // wide enough that the gallery shows the 1280-point screen at its own size
  await page.setViewportSize({ width: 1800, height: 1300 });
  const external = [];
  page.on("request", (req) => { if (!req.url().startsWith("http://127.0.0.1") && !req.url().startsWith("data:")) external.push(req.url()); });
  const errors = await open(page, "#pack=irix");
  const summary = await renderPack(page, "irix");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  // C9: the pack's own examples first, in index order
  expect(summary.patterns.slice(0, 5)).toEqual(["irix-desktop", "irix-running", "irix-winterm", "irix-jot",
    "irix-system-manager"]);
  await page.evaluate(() => window.packGallery.tab("examples"));
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    const d = await page.evaluate(readIrix);
    const at = appearance;
    // C2: the whole 1280 x 1024 screen, the monitor drawn outside it (R-DEV-001.C4); C3: the blue desktop in both
    expect(d.frame.clientWidth, at).toBe(1280);
    expect(d.frame.clientHeight, at).toBe(1024);
    expect(d.frame.outline, at).toBeGreaterThan(0);
    expect(d.root.bg, at).toBe(IX_DESKTOP);
    // C5: the Toolchest at the top left, its titles, each with its drawer; inactive here, so its title bar grey
    expect(d.chest.left - d.root.left, at).toBeLessThan(20);
    expect(d.chest.top - d.root.top, at).toBeLessThan(20);
    expect(d.chest.titles, at).toEqual(["Desktop", "Selected", "Find", "System", "Demos", "Help"]);
    expect(d.chest.drawer.image, at).toContain("data:image/svg+xml");
    expect(d.chest.header.bg, at).toBe(IX_GREY);
    // C5: the unpositioned icons line up down the right edge, vector pictures over italic names
    expect(d.icons.map((i) => i.el), at).toEqual(["CameraIcon", "MicIcon", "HomeIcon", "DumpsterIcon", "CdromIcon"]);
    for (const [k, i] of d.icons.entries()) {
      expect(d.root.right - i.right, `${at} ${i.el}`).toBeLessThan(40);
      if (k > 0) expect(i.top, `${at} ${i.el}`).toBeGreaterThan(d.icons[k - 1].bottom);
      expect(i.glyph, `${at} ${i.el}`).toMatch(/^irix:/);
      expect(i.svg.width, `${at} ${i.el}`).toBe(56);
      expect(i.name.font, `${at} ${i.el}`).toBe("italic");
    }
    // C4: the active Directory View: khaki frame and title bar, the window-menu button at its left, the minimise and
    // maximise buttons at its right, the italic title
    expect(d.dv.inactive, at).toBe(false);
    expect(d.dv.header.bg, at).toBe(IX_KHAKI);
    expect(d.dv.bg, at).toBe(IX_KHAKI);
    expect(d.dv.header.font, at).not.toBe("");
    // (the buttons are the title bar's pseudo-elements, placed in the frame's 5-point border box)
    expect([d.dv.menuButton.position, d.dv.menuButton.cl, d.dv.menuButton.pw], at).toEqual(["absolute", "5px", 22]);
    expect(d.dv.menuButton.image, at).toContain("data:image/svg+xml");
    expect([d.dv.buttons.position, d.dv.buttons.cr, d.dv.buttons.pw], at).toEqual(["absolute", "5px", 44]);
    expect(d.dv.header.left - d.dv.left, at).toBeLessThan(8);
    expect(d.dv.right - d.dv.header.right, at).toBeLessThan(8);
    // C7: the path in the pink field, the roller at the left of the teal icon view, the Content Viewer below it,
    // the count along the bottom
    expect(d.dv.path.bg, at).toBe(IX_PATH);
    expect(d.dv.view.bg, at).toBe(IX_VIEW);
    expect(d.dv.roller.right, at).toBeLessThanOrEqual(d.dv.view.left);
    expect(d.dv.roller.image, at).toContain("repeating-linear-gradient");
    expect(d.dv.viewer.top, at).toBeGreaterThanOrEqual(d.dv.view.bottom);
    expect(d.dv.count.bottom, at).toBeGreaterThan(d.dv.viewer.bottom);
    expect(d.dv.count.bottom, at).toBeLessThanOrEqual(d.dv.bottom);
  }

  // C4: an inactive window's title bar grey, the active one's khaki
  const wins = await irixMockup(page, `VStack(spacing: 8) {
  Window("Active") { Text("x") }.frame(width: 240, height: 90)
  Window("Inactive") { Text("y") }.inactive().frame(width: 240, height: 90)
}`, `return [...r.querySelectorAll('.mkd-card[data-el="Window"] > .mkd-card__header')].map((h) => getComputedStyle(h).backgroundColor);`);
  expect(wins).toEqual([IX_KHAKI, IX_GREY]);
  // C5: .iconSize(_:) scales the vector icon
  const sizes = await irixMockup(page, `HStack { HomeIcon("small").iconSize(32); HomeIcon("large").iconSize(96) }`,
    `return [...r.querySelectorAll('svg.mkd-icon')].map((s) => [s.tagName, s.getBoundingClientRect().width]);`);
  expect(sizes).toEqual([["svg", 32], ["svg", 96]]);
  // C6: the thumbwheel's ribs and home button; C11: the cube on About This System and atop the System menu, masked
  // from the pack's own SVG
  const parts = await irixMockup(page, `VStack(alignment: .leading, spacing: 8) {
  Thumbwheel("Size", value: 0.5).frame(width: 200)
  AboutIrix { LabeledContent("Model", value: "O2") }.frame(width: 300)
  ToolchestMenu("System", open: true) { SgiLogo(); MenuItem("About This System") }
}`, `const s = (e, p) => getComputedStyle(e, p);
  const about = r.querySelector('[data-el="AboutIrix"] > .mkd-card__body');
  const logo = r.querySelector('.mkd-menu__popup svg[data-icon="irix:sgiLogo"]');
  return { ribs: s(r.querySelector('[data-variant="thumbwheel"] .mkd-slider__track')).backgroundImage,
    home: s(r.querySelector('[data-variant="thumbwheel"] .mkd-slider__control'), "::after").width,
    about: s(about, "::before").maskImage || s(about, "::before").webkitMaskImage, aboutW: s(about, "::before").width,
    menu: logo && (s(logo).maskImage || s(logo).webkitMaskImage),
    first: r.querySelector('.mkd-menu__popup').firstElementChild.dataset.el };`);
  expect(parts.ribs).toContain("repeating-linear-gradient");
  expect(parts.home).toBe("16px");
  expect(parts.about).toContain("data:image/svg+xml");
  expect(parts.aboutW).toBe("64px");
  expect(parts.menu).toContain("data:image/svg+xml");
  expect(parts.first).toBe("SgiLogo");
  expect(external).toEqual([]);
  expect(errors).toEqual([]);
});

const IX_BLACK = "rgb(0, 0, 0)";
const IX_WHITE = "rgb(255, 255, 255)";
const IX_TEAL = "rgb(62, 113, 136)";
const IX_PAGE = "rgb(255, 255, 231)";
const IX_BULLET_ON = "rgb(0, 170, 85)";
const IX_YELLOW = "rgb(255, 255, 0)";

/** Geometry and computed styles of the irix examples with applications running, read in the page. */
function readIrixSystem() {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const host = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`)?.shadowRoot;
  const screen = (r) => {
    const frame = r?.querySelector(".mkd-frame");
    if (!frame) return null;
    frame.scrollIntoView({ block: "center" });  // elementFromPoint sees only the viewport
    const root = frame.querySelector('.mkd-canvas[data-el="IrixDesktop"]');
    const windows = [...root.querySelectorAll(":scope > .mkd-card")].map((w) => {
      const header = w.querySelector(":scope > .mkd-card__header");
      const b = box(w);
      const probe = (x, y) => w.contains(r.elementFromPoint(x, y));
      const menubar = w.querySelector(':scope > .mkd-card__body > .mkd-toolbar[data-el="MenuBar"]');
      return { el: w.dataset.el, title: w.querySelector(".mkd-card__title")?.textContent, ...b,
        inactive: w.dataset.variant === "inactive", caption: getComputedStyle(header).backgroundColor,
        menus: menubar ? [...menubar.querySelectorAll(":scope > .mkd-button")].map((m) => m.textContent.trim()) : [],
        onTop: [[b.left + 40, b.top + 12], [b.right - 60, b.top + 12], [b.left + 12, b.bottom - 8], [b.right - 12, b.bottom - 8]]
          .every(([x, y]) => probe(x, y)) };
    });
    const term = frame.querySelector('[data-el="WinTerm"] > .mkd-card__body');
    const jot = frame.querySelector('[data-el="JotWindow"] > .mkd-card__body');
    const sm = frame.querySelector('[data-el="SystemManager"] > .mkd-card__body');
    const panes = sm ? [...sm.children].filter((c) => c.dataset.el !== "MenuBar") : [];
    const mini = frame.querySelector('.mkd-label[data-el="MinimizedIcon"]');
    const desk = frame.querySelector('.mkd-card[data-el="Desk"][data-selected="true"]');
    return {
      frame: { clientWidth: frame.clientWidth, clientHeight: frame.clientHeight },
      root: { ...box(root), bg: getComputedStyle(root).backgroundColor },
      windows,
      term: term && { bg: getComputedStyle(term).backgroundColor, fg: getComputedStyle(term.querySelector(".mkd-text")).color,
        mono: getComputedStyle(term.querySelector(".mkd-text")).fontFamily, text: term.textContent },
      jot: jot && { bg: getComputedStyle(jot).backgroundColor, lines: jot.querySelectorAll(":scope > .mkd-text").length },
      sm: sm && { left: { ...box(panes[0]), bg: getComputedStyle(panes[0]).backgroundColor },
        right: { ...box(panes[1]), bg: getComputedStyle(panes[1]).backgroundColor },
        links: [...panes[0].querySelectorAll(".mkd-link")].map((l) => [l.textContent, getComputedStyle(l, "::before").backgroundColor]),
        status: (() => { const s = frame.querySelector('[data-el="SystemManager"] .mkd-card__subtitle'); return s && { ...box(s), display: getComputedStyle(s).display, text: s.textContent }; })() },
      mini: mini && { ...box(mini), glyph: mini.querySelector("[data-icon]")?.getAttribute("data-icon") },
      desks: frame.querySelectorAll('.mkd-card[data-el="Desk"]').length,
      current: desk && getComputedStyle(desk).outlineColor,
    };
  };
  return { running: screen(host("irix-running")), winterm: screen(host("irix-winterm")), jot: screen(host("irix-jot")),
    sysmgr: screen(host("irix-system-manager")) };
}

test("TC-1: irix shows winterm in front of jot with the Desks Overview, a shell session, a jot document and System Manager (R-PACK-033 C4, C5, C7, C8, C9)", async ({ page }) => {
  test.setTimeout(180_000);
  await page.setViewportSize({ width: 1800, height: 1300 });
  const errors = await open(page, "#pack=irix&tab=examples");
  const summary = await renderPack(page, "irix");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  await page.evaluate(() => window.packGallery.tab("examples"));
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    const s = await page.evaluate(readIrixSystem);
    for (const [id, x] of Object.entries(s)) {
      const at = `${appearance} ${id}`;
      // C2, C3: the whole 1280 x 1024 screen, the blue desktop in both appearances
      expect(x.frame, at).toEqual({ clientWidth: 1280, clientHeight: 1024 });
      expect(x.root.bg, at).toBe(IX_DESKTOP);
      // C4: every window inside the screen; exactly one active, khaki, on top; the others grey
      for (const w of x.windows) {
        const wt = `${at} ${w.title}`;
        expect(w.left, wt).toBeGreaterThanOrEqual(x.root.left - 0.5);
        expect(w.right, wt).toBeLessThanOrEqual(x.root.right + 0.5);
        expect(w.top, wt).toBeGreaterThanOrEqual(x.root.top - 0.5);
        expect(w.bottom, wt).toBeLessThanOrEqual(x.root.bottom + 0.5);
        expect(w.caption, wt).toBe(w.inactive ? IX_GREY : IX_KHAKI);
      }
      const active = x.windows.filter((w) => !w.inactive);
      expect(active.length, at).toBe(1);
      expect(active[0].onTop, `${at} ${active[0].title}`).toBe(true);
      // C5: the Toolchest at the top left of every desktop
      expect(x.windows[0].el, at).toBe("Toolchest");
    }
    // running: the Desks Overview, jot behind the active winterm, a minimised application down the right edge
    const r = s.running;
    expect(r.windows.map((w) => [w.el, w.inactive])).toEqual([["Toolchest", true], ["DesktopOverview", true],
      ["JotWindow", true], ["WinTerm", false]]);
    expect(r.windows[1].title).toBe("Desks Overview");
    expect(r.windows[1].menus).toEqual(["Overview", "Desk", "Window", "Help"]);
    expect(r.desks).toBe(2);
    expect(r.current).toBe(IX_YELLOW);
    expect(r.mini.glyph).toMatch(/^irix:/);
    expect(r.root.right - r.mini.right).toBeLessThan(40);
    expect(r.term.bg).toBe(IX_BLACK);
    expect(r.jot.bg).toBe(IX_WHITE);
    // winterm: a shell session in the fixed-width font, white on black
    const w = s.winterm;
    expect(w.windows.map((v) => [v.el, v.inactive])).toEqual([["Toolchest", true], ["WinTerm", false]]);
    expect(w.windows[1].title).toBe("winterm");
    expect([w.term.bg, w.term.fg]).toEqual([IX_BLACK, IX_WHITE]);
    expect(w.term.mono).toMatch(/Courier|monospace/);
    for (const needle of ["guest@octane 1% uname -a", "IRIX64 octane 6.5", "hinv", "MIPS R10000"]) expect(w.term.text).toContain(needle);
    // jot: its menu bar over a document on white
    const j = s.jot;
    const jw = j.windows.find((v) => v.el === "JotWindow");
    expect(jw.inactive).toBe(false);
    expect(jw.title).toMatch(/^jot - /);
    expect(jw.menus).toEqual(["File", "Edit", "Search", "Format", "Help"]);
    expect(j.jot.bg).toBe(IX_WHITE);
    expect(j.jot.lines).toBeGreaterThanOrEqual(10);
    // System Manager: its menu bar, the categories on teal at the left with the chosen one's bullet green, the
    // tasks on the pale page at the right, the status line along the bottom
    const m = s.sysmgr;
    const mw = m.windows.find((v) => v.el === "SystemManager");
    expect(mw.title).toBe("System Manager on octane");
    expect(mw.menus).toEqual(["File", "Help"]);
    expect(m.sm.left.bg).toBe(IX_TEAL);
    expect(m.sm.right.bg).toBe(IX_PAGE);
    expect(m.sm.left.right).toBeLessThanOrEqual(m.sm.right.left + 0.5);
    expect(m.sm.links.map(([t]) => t)).toEqual(["Overview", "About This System", "Search", "Software",
      "Hardware and Devices", "Security and Access Control", "Networking and Connectivity", "Files and Data",
      "System Performance"]);
    expect(m.sm.links.filter(([, c]) => c === IX_BULLET_ON).map(([t]) => t)).toEqual(["Hardware and Devices"]);
    expect(m.sm.status.display).not.toBe("none");
    expect(m.sm.status.top).toBeGreaterThanOrEqual(m.sm.left.bottom);
    expect(m.sm.status.bottom).toBeLessThanOrEqual(mw.bottom);
  }
  expect(errors).toEqual([]);
});
