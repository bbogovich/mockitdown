// The retro pack cde in a browser, as its requirement's test cases name it: the pack's examples and element
// samples are rendered through the gallery page (pages/packs.html) and checked through computed styles and
// geometry. Expected colours are written by hand from the requirement's clauses.
import { expect, test } from "@playwright/test";
import { open, renderPack } from "./gallery-helpers.mjs";

// cde: the Common Desktop Environment of Solaris 8 in the Solaris default palette on a Sun's 1152 x 900 screen, as
// toastytech's Solaris 8 CDE screenshots show it (R-PACK-008 C10, C11, C30, C31)
const CDE_BACKDROP = "rgb(82, 74, 140)";
const CDE_BACKDROP_DARK = "rgb(47, 52, 55)";
const CDE_ACTIVE = "rgb(181, 74, 123)";
const CDE_INACTIVE = "rgb(173, 181, 198)";
const CDE_WS = "rgb(99, 99, 156)";
const CDE_TEXT = "rgb(255, 247, 239)";

/** Geometry and computed styles of the cde system examples, read in the page. */
function readCdeSystem() {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const host = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`)?.shadowRoot;
  const text = (e) => e?.textContent.trim();
  const icon = (e) => e?.querySelector("[data-icon]")?.getAttribute("data-icon") ?? null;
  const screen = (r) => {
    const frame = r?.querySelector(".mkd-frame");
    if (!frame) return null;
    frame.scrollIntoView({ block: "center" });  // elementFromPoint sees only the viewport
    const ws = frame.querySelector('[data-el="Workspace"]');
    const before = ws && getComputedStyle(ws, "::before");
    const after = ws && getComputedStyle(ws, "::after");
    const panel = frame.querySelector('[data-el="FrontPanel"]');
    const sw = panel?.querySelector('[data-el="WorkspaceSwitch"]');
    const windows = ws ? [...ws.querySelectorAll(':scope > [data-el="DtWindow"]')].map((w) => {
      const b = box(w);
      const probe = (x, y) => w.contains(r.elementFromPoint(x, y));
      const bar = w.querySelector(":scope > .mkd-card__header");
      return { title: text(bar.querySelector(".mkd-card__title")), ...b, active: w.dataset.variant !== "inactive",
        frame: getComputedStyle(w).backgroundColor, titleBg: getComputedStyle(bar).backgroundColor,
        menus: [...w.querySelectorAll('.mkd-button[data-el="XmCascadeButton"]')].map(text),
        onTop: [[b.left + 8, b.top + 40], [b.right - 8, b.top + 40], [b.left + 8, b.bottom - 8], [b.right - 8, b.bottom - 8]]
          .every(([x, y]) => probe(x, y)) };
    }) : [];
    return {
      frame: { clientWidth: frame.clientWidth, clientHeight: frame.clientHeight },
      screen: box(frame.querySelector(".mkd-screen")),
      workspace: ws && { ...box(ws), bg: getComputedStyle(ws).backgroundColor,
        shadow: before.backgroundColor, face: after.backgroundColor,
        masks: [before.maskImage || before.webkitMaskImage, after.maskImage || after.webkitMaskImage] },
      panel: panel && { ...box(panel), controls: [...panel.querySelectorAll(':scope > [data-el="FrontPanelControl"]')]
        .map((c) => ({ icon: icon(c), ...box(c), arrow: getComputedStyle(c, "::before").content })) },
      switch: sw && { ...box(sw), buttons: [...sw.querySelectorAll('[data-el="WorkspaceButton"]')].map((b) => ({ label: text(b),
        bg: getComputedStyle(b).backgroundColor, fg: getComputedStyle(b).color, selected: b.dataset.selected === "true",
        shadow: getComputedStyle(b).boxShadow })), controls: [...sw.querySelectorAll('[data-el="SwitchControl"]')].map(icon) },
      windows,
      icons: [...frame.querySelectorAll('[data-el="DtWindowIcon"]')].map((i) => ({ name: text(i), icon: icon(i), ...box(i) })),
      path: [...frame.querySelectorAll('[data-el="IconPath"] [data-el="DtIcon"]')].map(text),
      grid: [...frame.querySelectorAll('[data-el="DtIconGrid"] [data-el="DtIcon"]')].map(icon),
      gridBg: (() => { const g = frame.querySelector('[data-el="DtIconGrid"]'); return g && getComputedStyle(g).backgroundColor; })(),
      text: [...frame.querySelectorAll('.mkd-field[data-kind="multiline"] .mkd-field__control')].map((t) => getComputedStyle(t).backgroundColor),
      rows: frame.querySelectorAll(".mkd-table tbody tr").length,
      days: frame.querySelectorAll('[data-el="CalendarDay"]').length,
      month: (() => { const m = frame.querySelector('[data-el="CalendarMonth"]'); return m && getComputedStyle(m).gridTemplateColumns.split(" ").length; })(),
      styleIcons: [...frame.querySelectorAll('[data-el="DtIconButton"]')].map(icon),
    };
  };
  return { desktop: screen(host("cde-desktop")), running: screen(host("cde-running")), calendar: screen(host("cde-calendar")) };
}

test("TC-2: cde shows the Solaris 8 desktop with the Front Panel and File Manager, the Text Editor, Mailer and Terminal running, and the Calendar, under the Solaris backdrop (R-PACK-008 C10, C11, C30, C31)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1500, height: 1100 });
  const errors = await open(page, "#pack=cde&tab=examples");
  const summary = await renderPack(page, "cde");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  // the pack's own examples first, in index order
  expect(summary.patterns.slice(0, 3)).toEqual(["cde-desktop", "cde-running", "cde-calendar"]);
  await page.evaluate(() => window.packGallery.tab("examples"));
  const active = { desktop: "File Manager - dana", running: "Text Editor - notes.txt", calendar: "Calendar : dana@kestrel" };
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    const s = await page.evaluate(readCdeSystem);
    const light = appearance === "light";
    for (const [id, x] of Object.entries(s)) {
      const at = `${appearance} ${id}`;
      // the whole 1152 x 900 screen is the workspace, the backdrop the embossed Solaris logo tiled from SVG
      expect(x.frame, at).toEqual({ clientWidth: 1152, clientHeight: 900 });
      expect(x.workspace.width, at).toBeCloseTo(1152, 0);
      expect(x.workspace.height, at).toBeCloseTo(900, 0);
      expect(x.workspace.bg, at).toBe(light ? CDE_BACKDROP : CDE_BACKDROP_DARK);
      for (const m of x.workspace.masks) expect(m, at).toContain("data:image/svg+xml");
      expect(x.workspace.shadow, at).not.toBe(x.workspace.bg);
      expect(x.workspace.face, at).not.toBe(x.workspace.bg);
      // the Front Panel centred along the screen's bottom edge: the controls with their subpanel arrows, each a cde:
      // icon, and the workspace switch with four buttons, the lock, the busy light and Exit
      expect(x.panel.bottom, at).toBeCloseTo(x.screen.bottom, 0);
      expect(Math.abs((x.panel.left + x.panel.right) / 2 - (x.screen.left + x.screen.right) / 2), at).toBeLessThan(2);
      expect(x.panel.controls.length, at).toBe(10);
      for (const c of x.panel.controls) {
        expect(c.icon, at).toMatch(/^cde:/);
        expect(c.arrow, at).not.toBe("none");
      }
      expect(x.panel.controls.slice(0, 5).every((c) => c.right <= x.switch.left + 0.5), at).toBe(true);
      expect(x.panel.controls.slice(5).every((c) => c.left >= x.switch.right - 0.5), at).toBe(true);
      expect(x.switch.buttons.map((b) => b.label), at).toEqual(["One", "Two", "Three", "Four"]);
      expect(x.switch.controls, at).toEqual(["cde:lock", "cde:globe", "cde:exit"]);
      expect(x.switch.buttons.filter((b) => b.selected).map((b) => b.label), at).toEqual(["One"]);
      if (light) for (const b of x.switch.buttons) expect([b.bg, b.fg], at).toEqual([CDE_WS, "rgb(255, 255, 255)"]);
      // every window inside the screen above the Front Panel; exactly one active, in the active colour set, on top
      for (const w of x.windows) {
        const wt = `${at} ${w.title}`;
        expect(w.left, wt).toBeGreaterThanOrEqual(x.screen.left - 0.5);
        expect(w.right, wt).toBeLessThanOrEqual(x.screen.right + 0.5);
        expect(w.top, wt).toBeGreaterThanOrEqual(x.screen.top - 0.5);
        expect(w.bottom, wt).toBeLessThanOrEqual(x.panel.top + 0.5);
        if (light) expect([w.frame, w.titleBg], wt).toEqual(w.active ? [CDE_ACTIVE, CDE_ACTIVE] : [CDE_INACTIVE, CDE_INACTIVE]);
      }
      const front = x.windows.filter((w) => w.active);
      expect(front.map((w) => w.title), at).toEqual([active[id]]);
      expect(front[0].onTop, at).toBe(true);
      // minimised windows are icons down the workspace's left edge, each a cde: icon
      for (const i of x.icons) {
        expect(i.icon, at).toMatch(/^cde:/);
        expect(i.left, at).toBeLessThan(x.screen.left + 20);
      }
    }
    // the File Manager on the home folder: its menus, the icon path, the path, the icons on the select colour
    const d = s.desktop;
    expect(d.windows.map((w) => w.title)).toEqual(["File Manager - dana"]);
    expect(d.windows[0].menus).toEqual(["File", "Selected", "View", "Help"]);
    expect(d.path).toEqual(["/", "export", "home", "dana"]);
    expect(d.grid.length).toBeGreaterThanOrEqual(10);
    for (const i of d.grid) expect(i).toMatch(/^cde:/);
    if (light) expect(d.gridBg).toBe("rgb(148, 148, 165)");
    expect(d.icons.map((i) => i.name)).toEqual(["Terminal", "Calculator"]);
    // running: the Terminal and the Mailer inactive behind the Text Editor, its text on the text colour set
    const r = s.running;
    expect(r.windows.map((w) => [w.title, w.active])).toEqual([["Terminal", false], ["Mailer - Inbox", false], ["Text Editor - notes.txt", true]]);
    expect(r.windows[1].menus).toEqual(["Mailbox", "Message", "Edit", "Attachments", "View", "Compose", "Move", "Help"]);
    expect(r.windows[2].menus).toEqual(["File", "Edit", "Format", "Options", "Help"]);
    expect(r.rows).toBeGreaterThanOrEqual(5);
    if (light) expect(r.text).toContain(CDE_TEXT);
    expect(r.icons.map((i) => i.name)).toEqual(["File Manager"]);
    // the Calendar's month in front of the Style Manager
    const c = s.calendar;
    expect(c.windows.map((w) => [w.title, w.active])).toEqual([["Style Manager", false], ["Calendar : dana@kestrel", true]]);
    expect(c.windows[1].menus).toEqual(["File", "Edit", "View", "Browse", "Help"]);
    expect(c.month).toBe(7);
    expect(c.days).toBe(35);
    expect(c.styleIcons.length).toBe(9);
    for (const i of c.styleIcons) expect(i).toMatch(/^cde:/);
  }
  expect(errors).toEqual([]);
});
