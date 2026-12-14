// The retro pack gsos in a browser, as its requirement's test cases name it: the pack's examples and element
// samples are rendered through the gallery page (pages/packs.html) and checked through computed styles and
// geometry. Expected colours are written by hand from the requirement's clauses.
import { expect, test } from "@playwright/test";
import { open, renderPack } from "./gallery-helpers.mjs";
import { colours, inside } from "./retro-helpers.mjs";

/** Geometry and computed styles of the gsos example and samples, read in the page. */
function readGsos() {
  const box = (e) => e && (({ left, right, top, bottom }) => ({ left, right, top, bottom }))(e.getBoundingClientRect());
  const example = document.querySelector('.pattern[data-pattern="gsos-desktop"] mockitdown-mockup')?.shadowRoot;
  const sample = (name) => document.querySelector(`.element[data-name="${name}"] mockitdown-mockup`)?.shadowRoot;
  const desktopParts = (root) => {
    const desktop = root?.querySelector('.mkd-canvas[data-el="Desktop"]');
    const volumes = [...(desktop?.querySelectorAll(':scope > .mkd-label:is([data-el="Disk525"], [data-el="Disk35"], [data-el="RamDisk"], [data-el="HardDisk"])') ?? [])];
    return { desktop: box(desktop), volumes: volumes.map((v) => ({ el: v.dataset.el, ...box(v) })),
      trash: box(desktop?.querySelector(':scope > .mkd-label[data-el="TrashIcon"]')) };
  };
  const iconFill = (label) => label && getComputedStyle(label.querySelector(".mkd-label__icon"), "::before").backgroundColor;
  const italic = (label) => label && getComputedStyle(label.querySelector(".mkd-label__title")).fontStyle;
  return {
    sample: desktopParts(sample("Desktop")),
    example: desktopParts(example),
    sampleAlias: italic(sample("AliasIcon")?.querySelector('.mkd-label[data-el="AliasIcon"]')),
    exampleAlias: italic(example?.querySelector('.mkd-label[data-el="AliasIcon"]')),
    redFolder: iconFill(sample("Folder")?.querySelector('.mkd-label[data-color="red"]')),
    exampleColoured: [...(example?.querySelectorAll(".mkd-label[data-color]") ?? [])].map((l) => [l.dataset.color, iconFill(l)]),
    logo: sample("AppleMenu") && getComputedStyle(sample("AppleMenu").querySelector(".mkd-menu[data-el=\"AppleMenu\"] .mkd-button__icon"), "::before").backgroundImage,
  };
}

/** A column down the right edge: every icon's right edge near the desktop's, the icons one above another. */
function expectRightColumn(parts) {
  expect(parts.volumes.length).toBeGreaterThanOrEqual(3);
  for (const v of parts.volumes) {
    expect(parts.desktop.right - v.right).toBeLessThan(16);
    expect(v.left).toBeGreaterThan((parts.desktop.left + parts.desktop.right) / 2);
  }
  for (let i = 1; i < parts.volumes.length; i++) expect(parts.volumes[i].top).toBeGreaterThanOrEqual(parts.volumes[i - 1].bottom);
  // the Trash at the bottom right, below the volumes
  expect(parts.desktop.right - parts.trash.right).toBeLessThan(16);
  expect(parts.desktop.bottom - parts.trash.bottom).toBeLessThan(16);
  expect(parts.trash.top).toBeGreaterThanOrEqual(parts.volumes.at(-1).bottom);
}

test("TC-1: gsos shows the desktop volumes, aliases and coloured icons (R-PACK-021 C3, C6)", async ({ page }) => {
  test.setTimeout(120_000);
  const errors = await open(page, "#pack=gsos");
  const summary = await renderPack(page, "gsos");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  expect(summary.patterns).toContain("gsos-desktop");
  // the samples are measured on the Elements tab, the example on the Examples tab (a hidden tab has no geometry)
  const samples = await page.evaluate(readGsos);
  await page.evaluate(() => window.packGallery.tab("examples"));
  const s = { ...samples, ...Object.fromEntries(Object.entries(await page.evaluate(readGsos)).filter(([k]) => k.startsWith("example"))) };

  // C6: the volumes in a column down the right edge, the Trash at the bottom right
  expectRightColumn(s.sample);
  expectRightColumn(s.example);
  expect(s.sample.volumes.map((v) => v.el)).toEqual(["HardDisk", "Disk35", "Disk525", "Disk525", "RamDisk"]);
  // an alias shows its name in italics
  expect(s.sampleAlias).toBe("italic");
  expect(s.exampleAlias).toBe("italic");
  // C3, C6: .iconColor(.red) fills the icon with the Color menu's red
  expect(s.redFolder).toBe("rgb(221, 0, 51)");
  expect(s.exampleColoured.length).toBeGreaterThan(0);
  for (const [, fill] of s.exampleColoured) expect(fill).not.toBe("rgb(255, 255, 255)");
  // C3: the Apple menu's six-colour stripes, light green to blue, in colours of the Color menu
  // a stop with two positions computes as two stops of one colour
  expect([...new Set(colours(s.logo))]).toEqual(["rgb(17, 221, 0)", "rgb(255, 255, 0)", "rgb(255, 102, 0)", "rgb(221, 0, 51)",
    "rgb(221, 34, 221)", "rgb(34, 34, 255)"]);
  expect(errors).toEqual([]);
});

/** The parts of the gsos system examples (R-PACK-021.C12), read on the Examples tab. */
function readGsosExamples() {
  const box = (e) => e && (({ left, right, top, bottom }) => ({ left, right, top, bottom }))(e.getBoundingClientRect());
  const root = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`)?.shadowRoot;
  const desktop = root("gsos-desktop");
  // elementFromPoint finds only what is in the viewport
  desktop?.host.scrollIntoView({ block: "center" });
  const windows = [...(desktop?.querySelectorAll('.mkd-card[data-el="FinderWindow"]') ?? [])];
  const [back, front] = windows.map(box);
  // the middle of the overlap: the topmost element there belongs to the front window
  const hit = back && front && desktop.elementFromPoint((Math.max(back.left, front.left) + Math.min(back.right, front.right)) / 2,
    (Math.max(back.top, front.top) + Math.min(back.bottom, front.bottom)) / 2);
  const wp = root("gsos-word-processor");
  const ruler = wp?.querySelector('.mkd-canvas[data-el="Ruler"]');
  const stack = root("gsos-card-stack");
  const paint = root("gsos-paint");
  const swatches = [...(paint?.querySelectorAll('[data-el="ColorSwatches"] .mkd-swatches__swatch') ?? [])];
  return {
    windows: windows.length,
    back, front,
    frontOnTop: !!hit && hit.closest('.mkd-card[data-el="FinderWindow"]') === windows[1],
    // innerText: the sort mark, hidden in GS/OS (the sorted column is underlined), is not read
    frontColumns: [...(windows[1]?.querySelectorAll(".mkd-table thead th") ?? [])].map((th) => th.innerText.trim()),
    screen: box(desktop?.querySelector(".mkd-screen")),
    ruler: box(ruler),
    stops: [...(ruler?.querySelectorAll('[data-el="TabStop"]') ?? [])].map(box),
    rulerText: box(wp?.querySelector('[data-el="Window"] .mkd-scroll')),
    styles: [...(wp?.querySelectorAll('[data-el="Window"] .mkd-scroll .mkd-text') ?? [])].map((t) => {
      const c = getComputedStyle(t);
      return [c.fontWeight, c.fontStyle, c.textDecorationLine];
    }),
    stackScreen: box(stack?.querySelector(".mkd-screen")),
    palettes: [...(stack?.querySelectorAll('.mkd-card[data-el="Palette"]') ?? [])].map((p) => ({ title: p.querySelector(".mkd-card__title")?.textContent, ...box(p) })),
    roundRects: stack?.querySelectorAll('.mkd-button[data-el="Button"]').length ?? 0,
    paletteTools: stack?.querySelectorAll('.mkd-card[data-el="Palette"] [data-el="ToolButton"]').length ?? 0,
    iconButtons: stack?.querySelectorAll('[data-el="IconButton"]').length ?? 0,
    fields: stack?.querySelectorAll(':is([data-el="TextEdit"], [data-el="LineEdit"])').length ?? 0,
    paintScreen: box(paint?.querySelector(".mkd-screen")),
    canvas: box(paint?.querySelector('.mkd-canvas[data-el="Canvas"]')),
    tools: [...(paint?.querySelectorAll('[data-el="ToolButton"]') ?? [])].map(box),
    swatches: swatches.map((w) => ({ bg: getComputedStyle(w).backgroundColor, ...box(w) })),
  };
}

test("TC-1: gsos shows the Finder with a list window and three application mimics (R-PACK-021 C12–C14)", async ({ page }) => {
  test.setTimeout(120_000);
  const errors = await open(page, "#pack=gsos&tab=examples");
  const summary = await renderPack(page, "gsos");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  // the pack's own examples first (R-WEB-004.C33)
  expect(summary.patterns.slice(0, 5)).toEqual(["gsos-desktop", "gsos-running", "gsos-word-processor", "gsos-card-stack", "gsos-paint"]);
  await page.evaluate(() => window.packGallery.tab("examples"));
  const s = await page.evaluate(readGsosExamples);

  // the Finder: a second window, in list view with three columns, over the first
  expect(s.windows).toBe(2);
  expect(s.frontColumns).toEqual(["Name", "Size", "Kind"]);
  expect(s.front.left).toBeLessThan(s.back.right);
  expect(s.front.top).toBeLessThan(s.back.bottom);
  expect(s.front.top).toBeGreaterThan(s.back.top);
  expect(s.frontOnTop).toBe(true);
  expect(inside(s.front, s.screen)).toBe(true);
  // C14: the bezel is outside the screen, which keeps all 640 x 400 points
  for (const box of [s.screen, s.stackScreen, s.paintScreen]) {
    expect(Math.round(box.right - box.left)).toBe(640);
    expect(Math.round(box.bottom - box.top)).toBe(400);
  }

  // the word processor: a ruler with tab stops above a letter in several styles
  expect(s.ruler).not.toBeNull();
  expect(s.stops.length).toBeGreaterThanOrEqual(3);
  for (const stop of s.stops) expect(inside(stop, s.ruler)).toBe(true);
  expect(s.ruler.bottom).toBeLessThanOrEqual(s.rulerText.top + 1);
  const styles = s.styles.flat();
  expect(styles).toContain("700");
  expect(styles).toContain("italic");
  expect(styles).toContain("underline");

  // the card stack: the Tools and Navigation palettes on the screen, fields, round-rect and icon buttons
  expect(s.palettes.map((p) => p.title)).toEqual(["Tools", "Navigation"]);
  for (const p of s.palettes) expect(inside(p, s.stackScreen)).toBe(true);
  expect(s.fields).toBeGreaterThanOrEqual(3);
  expect(s.roundRects).toBeGreaterThanOrEqual(2);
  expect(s.iconButtons).toBeGreaterThanOrEqual(3);
  expect(s.paletteTools).toBeGreaterThanOrEqual(18);

  // the paint program: the tool column right of the canvas, the 16-colour palette bar along the bottom
  expect(s.tools.length).toBeGreaterThanOrEqual(12);
  for (const t of s.tools) expect(t.left).toBeGreaterThanOrEqual(s.canvas.right - 1);
  expect(s.swatches.map((w) => w.bg)).toEqual([
    "rgb(0, 0, 0)", "rgb(0, 0, 153)", "rgb(136, 85, 0)", "rgb(85, 85, 85)", "rgb(0, 119, 34)", "rgb(34, 34, 255)",
    "rgb(255, 102, 0)", "rgb(170, 170, 170)", "rgb(221, 0, 51)", "rgb(221, 34, 221)", "rgb(255, 255, 0)",
    "rgb(255, 153, 136)", "rgb(17, 221, 0)", "rgb(102, 170, 255)", "rgb(255, 255, 255)", "rgb(136, 136, 136)"]);
  for (const w of s.swatches) {
    expect(w.top).toBe(s.swatches[0].top);
    expect(w.top).toBeGreaterThanOrEqual(s.canvas.bottom - 1);
    expect(inside(w, s.paintScreen)).toBe(true);
  }
  expect(errors).toEqual([]);
});

// gsos: GS/OS System 6.0.1 as the toastytech GS/OS screenshots show it (R-PACK-021 C15, C16; R-PACK-008.C10, C11)
const GS_RAINBOW = ["rgb(17, 221, 0)", "rgb(255, 255, 0)", "rgb(255, 102, 0)", "rgb(221, 0, 51)", "rgb(221, 34, 221)", "rgb(34, 34, 255)"];

/** Geometry and computed styles of the gsos system examples and the logo's places, read in the page. */
function readGsosSystem() {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const host = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`)?.shadowRoot;
  /** A pseudo-element painting the logo: its stripes and its mask. */
  const logo = (el, pseudo = "::before") => {
    if (!el) return null;
    const p = getComputedStyle(el, pseudo);
    return { image: p.backgroundImage, mask: p.maskImage || p.webkitMaskImage, w: parseFloat(p.width), h: parseFloat(p.height) };
  };
  const screen = (r) => {
    const frame = r?.querySelector(".mkd-frame");
    if (!frame) return null;
    frame.scrollIntoView({ block: "center" });
    const desktop = frame.querySelector('.mkd-canvas[data-el="Desktop"]');
    const menubar = desktop?.querySelector(':scope > .mkd-toolbar[data-el="MenuBar"]');
    const cards = desktop ? [...desktop.querySelectorAll(':scope > .mkd-card')].map((w) => {
      const b = box(w);
      const probe = (x, y) => w.contains(r.elementFromPoint(x, y));
      return { el: w.dataset.el, title: w.querySelector(".mkd-card__title")?.textContent, active: w.dataset.state !== "inactive", ...b,
        onTop: probe(b.left + 20, b.top + 30) && probe(b.right - 20, b.bottom - 20) };
    }) : [];
    return {
      frame: { clientWidth: frame.clientWidth, clientHeight: frame.clientHeight },
      screen: box(frame.querySelector(".mkd-screen")),
      desktopImage: desktop && getComputedStyle(desktop).backgroundImage,
      menubar: box(menubar),
      menus: menubar ? [...menubar.querySelectorAll(':scope > .mkd-menu:not([data-el="AppleMenu"])')].map((m) => m.textContent.trim()) : [],
      apple: logo(menubar?.querySelector('.mkd-menu[data-el="AppleMenu"] .mkd-button__icon')),
      appleFirst: menubar?.querySelector(":scope > .mkd-menu")?.dataset.el,
      cards,
      volumes: desktop ? desktop.querySelectorAll(':scope > .mkd-label:is([data-el="HardDisk"], [data-el="Disk35"], [data-el="Disk525"], [data-el="RamDisk"], [data-el="TrashIcon"])').length : 0,
    };
  };
  const sample = (name) => document.querySelector(`.element[data-name="${name}"] mockitdown-mockup`)?.shadowRoot;
  return {
    desktop: screen(host("gsos-desktop")), running: screen(host("gsos-running")),
    boot: logo(sample("BootScreen")?.querySelector('.mkd-card[data-el="BootScreen"] > .mkd-card__header')),
    about: logo(sample("AboutBox")?.querySelector('.mkd-dialog[data-el="AboutBox"] .mkd-dialog__header')),
  };
}

test("TC-2: gsos shows the Finder desktop and Teach with desk accessories under the rainbow Apple logo (R-PACK-008 C10, C11; R-PACK-021 C15, C16)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1400, height: 1000 });
  const errors = await open(page, "#pack=gsos&tab=examples");
  const summary = await renderPack(page, "gsos");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    await page.evaluate(() => window.packGallery.tab("examples"));
    const ex = await page.evaluate(readGsosSystem);
    await page.evaluate(() => window.packGallery.tab("elements"));
    const el = await page.evaluate(readGsosSystem);
    for (const id of ["desktop", "running"]) {
      const x = ex[id];
      const at = `${appearance} ${id}`;
      // the whole 640 x 400 super hi-res screen, the dithered desktop pattern, the menu bar across the top
      expect(x.frame, at).toEqual({ clientWidth: 640, clientHeight: 400 });
      expect(x.desktopImage, at).toContain("repeating-conic-gradient");
      expect(Math.abs(x.menubar.top - x.screen.top), at).toBeLessThan(1);
      expect(Math.round(x.menubar.width), at).toBe(640);
      // the Apple menu first, titled with the rainbow Apple logo: six stripes masked by the logo's SVG
      expect(x.appleFirst, at).toBe("AppleMenu");
      expect([...new Set(colours(x.apple.image))], at).toEqual(GS_RAINBOW);
      expect(x.apple.mask, at).toContain("data:image/svg+xml");
      expect(x.apple.w, at).toBeGreaterThanOrEqual(12);
      expect(x.apple.h, at).toBeGreaterThanOrEqual(14);
      // every window inside the screen below the menu bar; exactly one active, drawn on top of the others
      for (const w of x.cards) {
        expect(w.left, `${at} ${w.title}`).toBeGreaterThanOrEqual(x.screen.left - 0.5);
        expect(w.right, `${at} ${w.title}`).toBeLessThanOrEqual(x.screen.right + 0.5);
        expect(w.top, `${at} ${w.title}`).toBeGreaterThanOrEqual(x.menubar.bottom - 0.5);
        expect(w.bottom, `${at} ${w.title}`).toBeLessThanOrEqual(x.screen.bottom + 0.5);
      }
      const active = x.cards.filter((w) => w.active);
      expect(active.length, at).toBe(1);
      expect(active[0].onTop, `${at} ${active[0].title}`).toBe(true);
    }
    // the Finder: the System 6.0.1 menus, the volumes and the Trash
    expect(ex.desktop.menus).toEqual(["File", "Edit", "Windows", "View", "Disk", "Special", "Colors", "Extras"]);
    expect(ex.desktop.volumes).toBeGreaterThanOrEqual(5);
    // Teach running: its menus, the document behind the Calculator and Find File, the Finder's icons gone
    expect(ex.running.menus).toEqual(["File", "Edit", "Font", "Style", "Size"]);
    expect(ex.running.cards.map((w) => [w.el, w.title, w.active])).toEqual([["TeachWindow", "Harbour.Notes", false],
      ["FindFile", "Find File", false], ["Calculator", "Calculator", true]]);
    expect(ex.running.volumes).toBe(0);
    // the boot screen and the About box draw the same logo
    for (const [name, l] of [["BootScreen", el.boot], ["AboutBox", el.about]]) {
      expect([...new Set(colours(l.image))], `${appearance} ${name}`).toEqual(GS_RAINBOW);
      expect(l.mask, `${appearance} ${name}`).toContain("data:image/svg+xml");
    }
    expect(el.boot.h).toBeGreaterThanOrEqual(40);
  }
  expect(errors).toEqual([]);
});
