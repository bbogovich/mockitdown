// The modern operating-system packs' system examples in a browser (R-PACK-008 TC-2 steps 18 to 22), here GNOME: the pack's
// own examples are rendered through the gallery page (pages/packs.html) and checked through computed styles and
// geometry. A modern pack has no period (ADR-25.C2). Expected values are written by hand from the clauses.
import { expect, test } from "@playwright/test";
import { open, renderPack } from "./gallery-helpers.mjs";

// gtk: GNOME 48 and 49, the Activities overview and the desktop with Files, Text Editor and Calendar, as the
// screenshots of Wikimedia Commons show them (R-PACK-008 C10, C11, C41)
const GNOME = ["gtk-desktop", "gtk-running", "gtk-calendar", "gtk-text-editor"];

/** Geometry and computed styles of the gtk system examples, read in the page. */
function readGnomeSystem(ids) {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  return Object.fromEntries(ids.map((id) => {
    const r = document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`).shadowRoot;
    const frame = r.querySelector(".mkd-frame");
    frame.scrollIntoView({ block: "center" });  // elementFromPoint sees only the viewport
    const el = (name, from = frame) => from.querySelector(`[data-el="${name}"]`);
    const all = (name, from = frame) => [...from.querySelectorAll(`[data-el="${name}"]`)];
    const bg = (e) => e && getComputedStyle(e).backgroundColor;
    return [id, {
      screen: box(frame.querySelector(".mkd-screen")), shell: bg(el("Shell")),
      bar: { ...box(el("TopBar")), bg: bg(el("TopBar")), clock: box(el("TopBarClock")), status: box(el("SystemStatus")),
        colours: [...el("TopBarClock").querySelectorAll("span")].map((e) => getComputedStyle(e).color) },
      activities: { ...box(el("ActivitiesButton")), bg: bg(el("ActivitiesButton")) },
      search: el("OverviewSearch") && { ...box(el("OverviewSearch")), bg: bg(el("OverviewSearch")) },
      workspaces: all("Workspace").map((w) => ({ ...box(w), art: getComputedStyle(w).backgroundImage })),
      windows: all("ShellWindow").map((w) => {
        const b = box(w);
        return { ...b, backdrop: w.dataset.variant === "backdrop", header: getComputedStyle(w.querySelector(".mkd-appbar > *")).opacity,
          side: bg(w.querySelector('.mkd-split__col[data-col="sidebar"]')), view: bg(w.querySelector('.mkd-split__col[data-col="content"]') ?? el("EditorText", w)),
          front: w.contains(r.elementFromPoint(b.left + 30, b.bottom - 30)) && w.contains(r.elementFromPoint(b.left + 30, b.top + 20)) };
      }),
      preview: el("PreviewIcon") && { ...box(el("PreviewIcon").querySelector("svg")), icon: el("PreviewIcon").querySelector("svg").dataset.icon,
        front: !!r.elementFromPoint(...((b) => [(b.left + b.right) / 2, (b.top + b.bottom) / 2])(box(el("PreviewIcon"))))?.closest('[data-el="PreviewIcon"]') },
      dash: el("Dash") && { ...box(el("Dash")), bg: bg(el("Dash")), items: all("DashItem").map((i) => ({ ...box(i.querySelector("svg")),
        icon: i.querySelector("svg").dataset.icon, dot: getComputedStyle(i, "::after").content !== "none" })) },
      folders: all("FolderIcon").map((f) => ({ ...box(f.querySelector("svg")), title: box(f.querySelector(".mkd-label__title")) })),
      days: all("MonthDay").map((d) => ({ ...box(d), variant: d.dataset.variant })),
      events: all("MonthEvent").map((e) => ({ ...box(e), bar: getComputedStyle(e).borderLeftColor })),
      mini: box(el("MiniCalendar")), foot: !!frame.querySelector('svg[data-icon="gtk:gnomeFoot"]'),
    }];
  }));
}

test("TC-2: gtk shows the Activities overview with Files and the dash, and the desktop with Text Editor, Files and Calendar (R-PACK-008 C10, C11, C41)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1700, height: 1100 });
  const errors = await open(page, "#pack=gtk&tab=examples");
  const summary = await renderPack(page, "gtk");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  expect(summary.patterns.slice(0, 4)).toEqual(GNOME);  // the pack's own first
  await page.evaluate(() => window.packGallery.tab("examples"));
  const middle = (b) => (b.left + b.right) / 2;
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    const s = await page.evaluate(readGnomeSystem, GNOME);
    const dark = appearance === "dark";
    const u = s["gtk-desktop"].screen.width / 1440;  // the gallery may scale a wide mockup
    const inside = (b, o, at) => {
      expect(b.left, at).toBeGreaterThanOrEqual(o.left - 0.5);
      expect(b.right, at).toBeLessThanOrEqual(o.right + 0.5);
      expect(b.top, at).toBeGreaterThanOrEqual(o.top - 0.5);
      expect(b.bottom, at).toBeLessThanOrEqual(o.bottom + 0.5);
    };

    // every screen: the bar along the top, black on the desktop, white text with the clock in the middle; no foot
    for (const id of GNOME) {
      const x = s[id], at = `${appearance} ${id}`, overview = id === "gtk-desktop";
      expect(x.shell, at).toBe("rgb(34, 34, 38)");
      expect(x.bar.top, at).toBeCloseTo(x.screen.top, 0);
      expect(x.bar.width, at).toBeCloseTo(x.screen.width, 0);
      expect(x.bar.height / u, at).toBeCloseTo(32, 0);
      expect(x.bar.bg, at).toBe(overview ? "rgba(0, 0, 0, 0)" : "rgb(0, 0, 0)");
      expect(x.activities.bg, at).toBe(overview ? "rgb(94, 94, 97)" : "rgba(0, 0, 0, 0)");
      expect(Math.abs(middle(x.bar.clock) - middle(x.screen)), at).toBeLessThan(2);
      expect(new Set(x.bar.colours), at).toEqual(new Set(["rgb(255, 255, 255)"]));
      expect(x.activities.left, at).toBeLessThan(x.screen.left + 10);
      expect(x.bar.status.right, at).toBeGreaterThan(x.screen.right - 10);
      expect(x.foot, at).toBe(false);
      for (const w of x.workspaces) expect(w.art, at).toContain("data:image/svg+xml");
      for (const w of x.windows) inside(w, x.workspaces[0], at);
    }

    // the overview: search, the workspace in the middle and the next one cut off by the edge, Files' icon, the dash
    const o = s["gtk-desktop"], [first, next] = o.workspaces, [files] = o.windows;
    expect(o.search.bg, appearance).toBe("rgb(64, 64, 69)");
    expect(o.search.top, appearance).toBeGreaterThan(o.bar.bottom);
    expect(o.search.bottom, appearance).toBeLessThan(first.top);
    for (const b of [o.search, first, o.dash]) expect(Math.abs(middle(b) - middle(o.screen)), appearance).toBeLessThan(2);
    expect(first.width / o.screen.width, appearance).toBeCloseTo(0.747, 2);
    expect(next.left, appearance).toBeGreaterThan(first.right);
    expect(next.left, appearance).toBeLessThan(o.screen.right - 40);
    expect(next.right, appearance).toBeGreaterThan(o.screen.right);
    expect(next.height, appearance).toBeLessThan(first.height);
    expect(o.preview.icon, appearance).toBe("gtk:filesApp");
    expect(o.preview.front, appearance).toBe(true);
    expect(o.preview.top, appearance).toBeLessThan(files.bottom);
    expect(o.preview.bottom, appearance).toBeGreaterThan(files.bottom);
    expect(middle(o.preview), appearance).toBeCloseTo(middle(files), 0);
    expect(o.dash.bg, appearance).toBe("rgb(56, 56, 59)");
    expect(o.dash.top, appearance).toBeGreaterThan(first.bottom);
    expect(o.dash.bottom, appearance).toBeLessThan(o.screen.bottom);
    expect(o.dash.items.map((i) => i.icon), appearance).toEqual(["gtk:webApp", "gtk:calendarApp", "gtk:filesApp", "gtk:softwareApp", "gtk:textEditorApp", "gtk:calculatorApp"]);
    expect(o.dash.items.map((i) => i.dot), appearance).toEqual([false, false, true, false, false, false]);
    for (const i of o.dash.items) {
      expect(i.width / u, appearance).toBeCloseTo(64, 0);
      inside(i, o.dash, appearance);
    }
    expect(o.folders.length, appearance).toBe(8);
    for (const [i, f] of o.folders.entries()) {
      expect(f.top, appearance).toBeCloseTo(o.folders[i < 4 ? 0 : 4].top, 0);
      expect(f.title.top, appearance).toBeGreaterThanOrEqual(f.bottom);
      inside(f, files, appearance);
    }

    // the desktop: Calendar and Files behind Text Editor, which alone has the focus
    const [calendar, behind, editor] = s["gtk-running"].windows;
    expect([calendar, behind, editor].map((w) => w.backdrop), appearance).toEqual([true, true, false]);
    expect([calendar, behind, editor].map((w) => w.header), appearance).toEqual(["0.5", "0.5", "1"]);
    expect(editor.front, appearance).toBe(true);
    expect(behind.right, appearance).toBeGreaterThan(editor.left);
    expect(calendar.bottom, appearance).toBeGreaterThan(behind.top);
    expect(s["gtk-running"].workspaces[0].top, appearance).toBeCloseTo(s["gtk-running"].bar.bottom, 0);
    expect(s["gtk-running"].workspaces[0].bottom, appearance).toBeCloseTo(s["gtk-running"].screen.bottom, 0);
    expect(behind.side, appearance).toBe(dark ? "rgb(40, 40, 44)" : "rgb(242, 242, 244)");
    expect([files.side, files.view, s["gtk-text-editor"].windows[0].view], appearance).toEqual(dark
      ? ["rgb(46, 46, 50)", "rgb(29, 29, 32)", "rgb(29, 29, 32)"] : ["rgb(235, 235, 237)", "rgb(255, 255, 255)", "rgb(255, 255, 255)"]);

    // Calendar: six weeks of seven equal days, today's Monday the 23rd, the events inside the window
    const c = s["gtk-calendar"];
    expect(c.days.length, appearance).toBe(42);
    expect(c.days.findIndex((d) => d.variant === "today"), appearance).toBe(28);
    for (const [i, d] of c.days.entries()) {
      expect(d.left, appearance).toBeCloseTo(c.days[i % 7].left, 0);
      expect(d.width, appearance).toBeCloseTo(c.days[0].width, 0);
      expect(d.height, appearance).toBeCloseTo(c.days[0].height, 0);
      inside(d, c.windows[0], appearance);
    }
    expect(c.mini.right, appearance).toBeLessThanOrEqual(c.days[0].left + 0.5);
    for (const e of c.events) inside(e, c.windows[0], appearance);
    expect(new Set(c.events.map((e) => e.bar)), appearance).toEqual(new Set(dark
      ? ["rgb(98, 160, 234)", "rgb(87, 227, 137)", "rgb(255, 163, 72)", "rgb(192, 97, 203)"]
      : ["rgb(53, 132, 228)", "rgb(46, 194, 126)", "rgb(255, 120, 0)", "rgb(145, 65, 172)"]));
  }
  expect(errors).toEqual([]);
});
