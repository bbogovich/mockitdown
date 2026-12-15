// The modern operating-system packs' system examples in a browser (R-PACK-008 TC-2 steps 18 to 22): the pack's own
// examples are rendered through the gallery page (pages/packs.html) and checked through computed styles and
// geometry. A modern pack has no period (ADR-25.C2). Expected values are written by hand from the clauses.
import { expect, test } from "@playwright/test";
import { open, renderPack } from "./gallery-helpers.mjs";
import { wideLetters, wideLettersLoaded } from "./wide-fonts.mjs";

/** The second run of a test that is also made with the letters a Linux reader sees (R-WEB-005.C7). */
const WIDE = ", in a Linux reader's wider letters";

// fluent: Windows 11 on the 1280 x 800 desktop, as the Windows 11 desktop screenshot of Wikipedia's article shows
// it (R-PACK-008 C10, C11, C38)
const W11_LOGO = ["rgb(44, 195, 251)", "rgb(0, 120, 212)"];
const W11_BLOOM = ["rgb(156, 188, 213)", "rgb(3, 51, 153)"];

/** Geometry and computed styles of the fluent system examples, read in the page. */
function readFluentSystem() {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const host = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`)?.shadowRoot;
  const text = (e) => e?.textContent.trim();
  const icon = (e) => e?.querySelector("[data-icon]")?.getAttribute("data-icon") ?? null;
  const screen = (r) => {
    const frame = r?.querySelector(".mkd-frame");
    if (!frame) return null;
    frame.scrollIntoView({ block: "center" });  // elementFromPoint sees only the viewport
    const desktop = frame.querySelector('.mkd-canvas[data-el="Desktop"]');
    const windows = desktop ? [...desktop.querySelectorAll(':scope > .mkd-card[data-el="Window"]')].map((w) => {
      const header = w.querySelector(":scope > .mkd-card__header");
      const b = box(w);
      const probe = (x, y) => w.contains(r.elementFromPoint(x, y));
      return { title: text(header?.querySelector(".mkd-card__title")), ...b, active: w.dataset.variant !== "inactive",
        icon: icon(header), radius: getComputedStyle(w).borderTopLeftRadius,
        onTop: [[b.left + 40, b.top + 16], [b.right - 160, b.top + 16], [b.left + 24, b.bottom - 24], [b.right - 24, b.bottom - 24]]
          .every(([x, y]) => probe(x, y)) };
    }) : [];
    const taskbar = frame.querySelector('.mkd-hstack[data-el="Taskbar"]');
    const apps = taskbar?.querySelector('[data-el="TaskbarApps"]');
    const start = taskbar?.querySelector('.mkd-button[data-el="StartButton"]');
    const logo = start?.querySelector('svg[data-icon="fluent:windowsLogo"]');
    const menu = frame.querySelector('.mkd-card[data-el="StartMenu"]');
    return {
      frame: { clientWidth: frame.clientWidth, clientHeight: frame.clientHeight },
      screen: box(frame.querySelector(".mkd-screen")),
      desktop: desktop && { ...box(desktop), image: getComputedStyle(desktop).backgroundImage },
      windows,
      taskbar: taskbar && { ...box(taskbar), bg: getComputedStyle(taskbar).backgroundColor,
        apps: box(apps), firstApp: apps?.firstElementChild === start,
        buttons: [...taskbar.querySelectorAll('.mkd-button[data-el="TaskbarButton"]')].map((b) => ({ label: text(b),
          pressed: b.dataset.selected === "true", icon: icon(b), indicator: getComputedStyle(b, "::after").width })),
        pins: [...taskbar.querySelectorAll('.mkd-button[data-el="TaskbarPin"]')].map(icon),
        search: !!taskbar.querySelector('[data-el="TaskbarSearch"]'),
        widgets: icon(taskbar.querySelector('[data-el="WidgetsButton"]')),
        clock: text(taskbar.querySelector('[data-el="Clock"]')),
        tray: box(taskbar.querySelector('[data-el="NotificationArea"]')) },
      start: start && { ...box(start), pressed: start.dataset.selected === "true" },
      logo: logo && (() => { const s = getComputedStyle(logo); return { ...box(logo), mask: s.maskImage || s.webkitMaskImage, image: s.backgroundImage }; })(),
      menu: menu && { ...box(menu), bg: getComputedStyle(menu).backgroundColor,
        search: !!menu.querySelector('[data-el="StartSearch"]'),
        sections: [...menu.querySelectorAll('[data-el="StartSection"] > .mkd-card__header .mkd-card__title')].map(text),
        pinned: [...menu.querySelectorAll('[data-el="PinnedApp"]')].map((p) => [text(p.querySelector(".mkd-label__title")), icon(p), box(p).top]),
        recommended: [...menu.querySelectorAll('[data-el="RecommendedItem"]')].map(icon),
        user: icon(menu.querySelector('[data-el="UserButton"]')),
        categories: menu.querySelectorAll('[data-el="AppCategory"]').length,
        power: !!menu.querySelector('[data-el="PowerButton"]') },
      icons: [...frame.querySelectorAll('.mkd-label[data-el="DesktopIcon"]')].map((i) => ({ name: text(i.querySelector(".mkd-label__title")), icon: icon(i), ...box(i) })),
      tabs: [...frame.querySelectorAll('[data-el="WindowTab"]')].map((t) => [text(t), t.dataset.selected === "true", icon(t)]),
      tree: [...frame.querySelectorAll('[data-el="TreeViewItem"]')].map(icon),
      tiles: [...frame.querySelectorAll('[data-el="FolderTile"]')].map((t) => [text(t.querySelector(".mkd-listitem__title")), icon(t)]),
      groups: [...frame.querySelectorAll('[data-el="GroupHeader"]')].map(text),
      address: text(frame.querySelector('[data-el="AddressBar"]')),
      rail: [...frame.querySelectorAll('[data-el="AppRailItem"]')].map((b) => [icon(b), b.dataset.selected === "true"]),
      messages: frame.querySelectorAll('[data-el="ListViewItem"]').length,
    };
  };
  return { desktop: screen(host("fluent-desktop")), running: screen(host("fluent-running")),
    explorer: screen(host("fluent-file-explorer")), edge: screen(host("fluent-edge")), outlook: screen(host("fluent-outlook")) };
}

test("TC-2: fluent shows the Windows 11 desktop with the Start menu, File Explorer, Microsoft Edge and Outlook snapped side by side, under the Windows logo (R-PACK-008 C10, C11, C38)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1700, height: 1100 });
  const errors = await open(page, "#pack=fluent&tab=examples");
  const summary = await renderPack(page, "fluent");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  // the pack's own examples first, in index order
  expect(summary.patterns.slice(0, 5)).toEqual(["fluent-desktop", "fluent-running", "fluent-file-explorer", "fluent-edge", "fluent-outlook"]);
  await page.evaluate(() => window.packGallery.tab("examples"));
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    const s = await page.evaluate(readFluentSystem);
    const light = appearance === "light";
    for (const [id, x] of Object.entries(s)) {
      const at = `${appearance} ${id}`;
      // the whole 1280 x 800 screen: the Bloom drawn in the stylesheet (its own colours in dark), the taskbar below
      expect(x.frame, at).toEqual({ clientWidth: 1280, clientHeight: 800 });
      expect(x.desktop.image, at).toContain("gradient");
      if (light) for (const c of W11_BLOOM) expect(x.desktop.image, at).toContain(c);
      else for (const c of W11_BLOOM) expect(x.desktop.image, at).not.toContain(c);
      expect(x.taskbar.bottom, at).toBeCloseTo(x.screen.bottom, 0);
      expect(x.taskbar.height, at).toBeCloseTo(48, 0);
      expect(x.taskbar.width, at).toBeCloseTo(1280, 0);
      expect(x.desktop.bottom, at).toBeCloseTo(x.taskbar.top, 0);
      // the centred taskbar: Start first, search, the apps; the weather at the left, the tray and clock at the right
      expect((x.taskbar.apps.left + x.taskbar.apps.right) / 2, at).toBeCloseTo((x.screen.left + x.screen.right) / 2, 0);
      expect(x.taskbar.firstApp, at).toBe(true);
      expect(x.taskbar.search, at).toBe(true);
      expect(x.taskbar.widgets, at).toBe("fluent:weatherSunny");
      expect(x.taskbar.tray.right, at).toBeCloseTo(x.screen.right, 0);
      expect(x.taskbar.clock, at).toMatch(/^\d{1,2}:\d\d [AP]M\s*\d{1,2}\/\d{1,2}\/\d{4}$/);
      for (const p of x.taskbar.pins) expect(p, at).toMatch(/^fluent:/);
      // the Windows 11 logo on Start, four squares masked from SVG in the logo's blues
      expect(x.logo.mask, at).toContain("data:image/svg+xml");
      expect(x.logo.width, at).toBeGreaterThanOrEqual(18);
      for (const c of W11_LOGO) expect(x.logo.image, at).toContain(c);
      // every window inside the desktop; at most one active and on top; one taskbar button per window in order,
      // the active window's pressed with the long indicator, each with the window's own icon
      for (const w of x.windows) {
        const wt = `${at} ${w.title}`;
        expect(w.left, wt).toBeGreaterThanOrEqual(x.screen.left - 0.5);
        expect(w.right, wt).toBeLessThanOrEqual(x.screen.right + 0.5);
        expect(w.top, wt).toBeGreaterThanOrEqual(x.screen.top - 0.5);
        expect(w.bottom, wt).toBeLessThanOrEqual(x.taskbar.top + 0.5);
        expect(w.icon, wt).toMatch(/^fluent:/);
      }
      const active = x.windows.filter((w) => w.active);
      expect(active.length, at).toBeLessThanOrEqual(1);
      for (const w of active) expect(w.onTop, `${at} ${w.title}`).toBe(true);
      expect(x.taskbar.buttons.map((b) => b.label), at).toEqual(x.windows.map((w) => w.title));
      expect(x.taskbar.buttons.filter((b) => b.pressed).map((b) => b.label), at).toEqual(active.map((w) => w.title));
      for (const b of x.taskbar.buttons) {
        expect(b.icon, `${at} ${b.label}`).toMatch(/^fluent:/);
        expect(parseFloat(b.indicator), `${at} ${b.label}`).toBeCloseTo(b.pressed ? 16 : 6, 0);
      }
      // the Recycle Bin at the top left of the desktop
      const bin = x.icons.find((i) => i.name === "Recycle Bin");
      expect(bin?.icon, at).toBe("fluent:recycleBin");
      expect(bin.left, at).toBeLessThan(x.screen.left + 40);
      expect(bin.top, at).toBeLessThan(x.screen.top + 40);
    }
    // the desktop: the Start menu open, centred above the taskbar, over File Explorer (inactive)
    const d = s.desktop;
    expect(d.start.pressed).toBe(true);
    expect(d.windows.map((w) => [w.title, w.active])).toEqual([["Home - File Explorer", false]]);
    expect((d.menu.left + d.menu.right) / 2).toBeCloseTo((d.screen.left + d.screen.right) / 2, 0);
    expect(d.menu.bottom).toBeLessThanOrEqual(d.taskbar.top - 8);
    expect(d.menu.bottom).toBeGreaterThanOrEqual(d.taskbar.top - 16);
    expect(d.menu.search).toBe(true);
    expect(d.menu.sections).toEqual(["Pinned", "Recommended", "All"]);
    expect(d.menu.categories).toBeGreaterThanOrEqual(4);
    expect(d.menu.pinned.length).toBeGreaterThanOrEqual(12);
    expect(d.menu.pinned[0].slice(0, 2)).toEqual(["Edge", "fluent:edgeBrowser"]);
    for (const [name, i] of d.menu.pinned) expect(i, name).toMatch(/^fluent:/);
    expect(new Set(d.menu.pinned.map(([, , top]) => Math.round(top))).size).toBeGreaterThanOrEqual(2);  // a grid, rows of apps
    for (const i of d.menu.recommended) expect(i).toMatch(/^fluent:/);
    expect(d.menu.user).toBe("fluent:userPicture");
    expect(d.menu.power).toBe(true);
    expect(d.tabs).toEqual([["Home", true, "fluent:explorerHome"]]);
    for (const i of d.tree) expect(i).toMatch(/^fluent:/);
    expect(d.groups).toEqual(["Quick access", "Recent"]);
    expect(d.tiles.map(([t]) => t).slice(0, 4)).toEqual(["Desktop", "Downloads", "Documents", "Pictures"]);
    for (const [t, i] of d.tiles) expect(i, t).toMatch(/^fluent:/);
    // running: Microsoft Edge active, snapped to the left half, File Explorer and Outlook in the right quarters
    const r = s.running;
    expect(r.start.pressed).toBe(false);
    expect(r.windows.map((w) => [w.title, w.active])).toEqual([["Projects - File Explorer", false],
      ["Contoso Outdoor - Microsoft Edge", true], ["Inbox - Nathan Lee - Outlook", false]]);
    const [files, edge, mail] = r.windows;
    expect([edge.left, edge.top, edge.width, edge.height].map(Math.round)).toEqual([r.screen.left, r.screen.top, 640, 752].map(Math.round));
    expect([files.left, files.top, files.width, files.height].map(Math.round)).toEqual([r.screen.left + 640, r.screen.top, 640, 376].map(Math.round));
    expect([mail.left, mail.top, mail.width, mail.height].map(Math.round)).toEqual([r.screen.left + 640, r.screen.top + 376, 640, 376].map(Math.round));
    for (const w of r.windows) expect(w.radius, w.title).toBe("0px");  // snapped windows lose their round corners
    // File Explorer on This PC: its tree of own icons, the drives
    const e = s.explorer;
    expect(e.windows.map((w) => [w.title, w.active])).toEqual([["This PC - File Explorer", true]]);
    expect(e.tabs[0]).toEqual(["This PC", true, "fluent:thisPC"]);
    for (const i of e.tree) expect(i).toMatch(/^fluent:/);
    expect(e.groups).toContain("Devices and drives");
    expect(e.tiles.map(([t]) => t)).toContain("Local Disk (C:)");
    for (const [t, i] of e.tiles) expect(i, t).toMatch(/^fluent:/);
    // Microsoft Edge: tabs in the title bar, the address bar
    const g = s.edge;
    expect(g.windows.map((w) => [w.title, w.active])).toEqual([["Contoso Outdoor - Microsoft Edge", true]]);
    expect(g.tabs.length).toBeGreaterThanOrEqual(3);
    expect(g.tabs[0].slice(0, 2)).toEqual(["Contoso Outdoor", true]);
    expect(g.address).toContain("contoso.com/outdoor");
    // Outlook: its app rail of own icons with Mail chosen, the message list
    const o = s.outlook;
    expect(o.windows.map((w) => [w.title, w.active])).toEqual([["Inbox - Nathan Lee - Outlook", true]]);
    expect(o.rail.slice(0, 4)).toEqual([["fluent:mailApp", true], ["fluent:calendarApp", false], ["fluent:peopleApp", false],
      ["fluent:toDoApp", false]]);
    expect(o.messages).toBeGreaterThanOrEqual(5);
  }
  expect(errors).toEqual([]);
});

// swiftui: the macOS 26 desktop and the iOS 26 and iPadOS 26 home screens, as the screenshots of Wikipedia's
// articles show them (R-PACK-008 C10, C11, C39)
const MAC = ["swiftui-mac-desktop", "swiftui-mac-running", "swiftui-mac-mail"];
const HOME = ["swiftui-iphone-desktop", "swiftui-ipad-desktop"];

/** Geometry and computed styles of the swiftui system examples, read in the page. */
function readAppleSystems(ids) {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const text = (e) => e?.textContent.trim();
  const icon = (e) => e?.querySelector("[data-icon]")?.getAttribute("data-icon") ?? null;
  return Object.fromEntries(ids.map((id) => {
    const r = document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`).shadowRoot;
    const frame = r.querySelector(".mkd-frame");
    frame.scrollIntoView({ block: "center" });  // elementFromPoint sees only the viewport
    const el = (name, from = frame) => from.querySelector(`[data-el="${name}"]`);
    const all = (name, from = frame) => [...from.querySelectorAll(`[data-el="${name}"]`)];
    const desktop = el("Desktop");
    // a home screen's wallpaper is painted on the element that also holds the status bar
    const painted = (e) => (!e || getComputedStyle(e).backgroundImage.includes("svg+xml") ? e : painted(e.parentElement));
    const root = desktop ?? painted(el("HomeScreen"));
    const bar = el("MenuBar");
    const dock = el("Dock") ?? el("HomeDock");
    return [id, {
      screen: box(frame.querySelector(".mkd-screen")),
      root: root && { ...box(root), image: getComputedStyle(root).backgroundImage },
      status: box(frame.querySelector(".mkd-chrome--status")),
      bar: bar && { ...box(bar), logo: icon(bar), logoBox: box(bar.querySelector("[data-icon]")), app: text(el("AppMenu", bar)),
        appWeight: getComputedStyle(el("AppMenu", bar).querySelector('[class*="__label"], [class*="__title"]') ?? el("AppMenu", bar)).fontWeight, clock: box(el("MenuBarClock", bar)) },
      windows: all("Window").map((w) => {
        const b = box(w);
        return { ...b, radius: parseFloat(getComputedStyle(w).borderTopLeftRadius), active: w.dataset.variant !== "inactive",
          onTop: [[b.left + 40, b.top + 20], [b.right - 30, b.top + 30], [b.left + 30, b.bottom - 30], [b.right - 30, b.bottom - 30]]
            .every(([x, y]) => w.contains(r.elementFromPoint(x, y))) };
      }),
      dock: dock && box(dock),
      items: all("DockItem").map((i) => ({ name: text(i) || i.getAttribute("aria-label"), icon: icon(i), ...box(i) })),
      apps: all("AppIcon").map((a) => ({ name: text(a.querySelector(".mkd-label__title")), icon: icon(a), docked: !!dock?.contains(a),
        tile: box(a.querySelector(".mkd-label__icon")), badge: box(a.querySelector(".mkd-badge")), ...box(a) })),
      widgets: all("HomeWidget").map(box),
      search: box(el("HomeSearch")),
      field: box(el("AddressField")),
    }];
  }));
}

for (const wide of [false, true]) test(`TC-1: swiftui keeps the stepper and the titles of the iPad and iPhone examples inside their cards (R-PACK-014 C15, C16)${wide ? WIDE : ""}`, async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1700, height: 1100 });
  if (wide) await wideLetters(page, "-apple-system");
  const errors = await open(page, "#pack=swiftui&tab=examples");
  if (wide) test.skip(!await wideLettersLoaded(page), "neither DejaVu Sans nor Verdana is installed");
  const summary = await renderPack(page, "swiftui");
  expect(summary.errors).toEqual([]);
  await page.evaluate(() => window.packGallery.tab("examples"));
  const cards = await page.evaluate(() => ["swiftui-ipad", "swiftui-iphone-detail"].flatMap((id) => {
    const r = document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`).shadowRoot;
    const box = (e) => e && (({ left, right, width }) => ({ left, right, width }))(e.getBoundingClientRect());
    const word = (e) => { const range = document.createRange(); range.selectNodeContents(e); return box(range); };
    return [...r.querySelectorAll('[data-el="GroupBox"]')].map((c) => {
      const title = c.querySelector(".mkd-card__title"), s = c.querySelector(".mkd-stepper");
      return { ...box(c), title: title.textContent, text: word(title), room: box(title),
        stepper: s && { label: word(s.querySelector(".mkd-stepper__label")), value: word(s.querySelector(".mkd-stepper__value")),
          buttons: box(s.querySelector(".mkd-stepper__buttons")) } };
    });
  }));
  expect(cards.map((c) => c.title)).toEqual(["Prep", "Cook", "Calories", "Rating", "Ingredients", "Nutrition", "Method",
    "Distance", "Gain", "Time", "Elevation"]);
  for (const c of cards) {
    // the title whole, over the padding at its right at most
    expect(c.text.right, c.title).toBeLessThanOrEqual(c.room.right + 0.5);
    expect(c.text.right, c.title).toBeLessThanOrEqual(c.right - 1.5);
  }
  // the example's stepper stands in its card's column, clear of the 16-point padding
  const beside = ({ label, value, buttons }) => [value.left - label.right, buttons.left - value.right];
  const { stepper, right } = cards.find((c) => c.stepper);
  expect(stepper.buttons.width).toBeCloseTo(95, 0);
  expect(stepper.buttons.right).toBeLessThanOrEqual(right - 15.5);
  for (const gap of beside(stepper)) expect(gap).toBeGreaterThanOrEqual(9.5);
  // in a card too narrow for it, the buttons keep their full size and reach into the padding, then the gaps give way
  const narrow = await page.evaluate(async () => {
    const m = document.createElement("mockitdown-mockup");
    m.setAttribute("pack", "swiftui");
    m.setAttribute("device", "tablet");
    m.code = 'GroupBox("Ingredients") { Stepper("Servings", value: 4) }.frame(width: 210)';
    m.style.cssText = "display:block;width:1400px";
    document.body.replaceChildren(m);
    await m.rendered;
    const r = m.shadowRoot;
    const box = (e) => (({ left, right, width }) => ({ left, right, width }))(e.getBoundingClientRect());
    const word = (e) => { const range = document.createRange(); range.selectNodeContents(e); return box(range); };
    return { right: box(r.querySelector('[data-el="GroupBox"]')).right, label: word(r.querySelector(".mkd-stepper__label")),
      value: word(r.querySelector(".mkd-stepper__value")), buttons: box(r.querySelector(".mkd-stepper__buttons")) };
  });
  expect(narrow.buttons.width).toBeCloseTo(95, 0);
  expect(narrow.buttons.right).toBeLessThanOrEqual(narrow.right - 1.5);
  expect(narrow.buttons.right).toBeGreaterThan(narrow.right - 15.5);
  for (const gap of beside(narrow)) {
    expect(gap).toBeGreaterThanOrEqual(2.5);
    expect(gap).toBeLessThanOrEqual(10.5);
  }
  expect(errors).toEqual([]);
});

/** The buttons of a form with and without a section, and the row and the text field's control each is measured against. */
async function readFormButtons(page, { pack, device, style = "", idiom = "" }) {
  const button = pack === "catalyst" ? "UIButton" : "Button";
  const code = `Form {
  TextField("Name", text: "Ada")
  ${button}("Reset All Defaults")
  ${button}("Delete", role: .destructive)
  ${button}("Save").variant(.borderedProminent)
  ${button}("Filled").frame(maxWidth: .infinity)
  ${button}("Fixed").frame(width: 120)
  Section("Backup") { ${button}("Back Up Now") }
}${style}${idiom}`;
  return page.evaluate(async ([code, pack, device]) => {
    const m = document.createElement("mockitdown-mockup");
    m.setAttribute("pack", pack);
    m.setAttribute("device", device);
    m.code = code;
    m.style.cssText = "display:block;width:1600px";
    document.body.replaceChildren(m);
    await m.rendered;
    const r = m.shadowRoot;
    const box = (e) => (({ left, right, width }) => ({ left, right, width }))(e.getBoundingClientRect());
    return { diagnostics: m.diagnostics.map(String), field: box(r.querySelector(".mkd-textfield .mkd-field__control")),
      buttons: Object.fromEntries([...r.querySelectorAll(".mkd-form__row > .mkd-button")].map((b) => {
        const range = document.createRange(), row = b.parentElement, css = getComputedStyle(row);
        range.selectNodeContents(b);
        const { left, right } = box(row);
        return [b.textContent.trim(), { ...box(b), text: box(range).width,
          row: { left: left + parseFloat(css.paddingLeft), right: right - parseFloat(css.paddingRight) } }];
      })) };
  }, [code, pack, device]);
}

for (const wide of [false, true]) test(`TC-1: a Button in a Form is sized to its title on the Mac, in swiftui and catalyst, and spans its row on a phone and a tablet (R-PACK-014 C8, C17)${wide ? WIDE : ""}`, async ({ page }) => {
  await page.setViewportSize({ width: 1700, height: 1100 });
  if (wide) await wideLetters(page, "-apple-system");
  const errors = await open(page, "#pack=swiftui");
  if (wide) test.skip(!await wideLettersLoaded(page), "neither DejaVu Sans nor Verdana is installed");
  const SIZED = ["Reset All Defaults", "Delete", "Save", "Back Up Now"];
  for (const pack of ["swiftui", "catalyst"]) for (const device of ["desktop", "wide"]) for (const style of ["", ".formStyle(.columns)", ".formStyle(.grouped)"]) {
    const at = `${pack} ${device} ${style}`;
    const { diagnostics, field, buttons } = await readFormButtons(page, { pack, device, style });
    expect(diagnostics, at).toEqual([]);
    const columns = style !== ".formStyle(.grouped)";
    for (const title of SIZED) {
      const b = buttons[title];
      // the title and the push button's 12 points at each side of it
      expect(Math.abs(b.width - b.text - 24), `${at} ${title}`).toBeLessThanOrEqual(1);
    }
    for (const [title, b] of Object.entries(buttons)) {
      // in the controls column, under the text field, or at the start of the grouped row
      expect(Math.abs(b.left - (columns ? field.left : b.row.left)), `${at} ${title}`).toBeLessThanOrEqual(1);
    }
    // a width of its own is kept, and .frame(maxWidth: .infinity) still fills the controls column or the row
    expect(buttons.Fixed.width, at).toBeCloseTo(120, 0);
    expect(Math.abs(buttons.Filled.right - buttons.Filled.row.right), at).toBeLessThanOrEqual(1);
  }
  // iOS and iPadOS, and Mac Catalyst's iPad idiom: the button is the whole row, as before
  for (const at of [{ pack: "swiftui", device: "phone" }, { pack: "swiftui", device: "tablet" },
    { pack: "catalyst", device: "desktop", idiom: "\n.userInterfaceIdiom(.pad)" }]) {
    const { diagnostics, buttons } = await readFormButtons(page, at);
    expect(diagnostics).toEqual([]);
    for (const title of SIZED) {
      const b = buttons[title];
      expect(Math.abs(b.left - b.row.left), `${at.pack} ${at.device} ${title}`).toBeLessThanOrEqual(6);
      expect(Math.abs(b.right - b.row.right), `${at.pack} ${at.device} ${title}`).toBeLessThanOrEqual(6);
    }
  }
  expect(errors).toEqual([]);
});

test("TC-2: swiftui shows the macOS desktop with the Apple logo, the Finder, Safari, Mail and the Dock, and the iPhone and iPad home screens (R-PACK-008 C10, C11, C39)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1700, height: 1100 });
  const errors = await open(page, "#pack=swiftui&tab=examples");
  const summary = await renderPack(page, "swiftui");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  // the four app examples stay first, then the systems' own in index order
  expect(summary.patterns.slice(0, 11)).toEqual(["swiftui-iphone-list", "swiftui-iphone-detail", "swiftui-ipad", "swiftui-mac",
    ...MAC, "swiftui-iphone-desktop", "swiftui-iphone-running", "swiftui-iphone-safari", "swiftui-ipad-desktop"]);
  await page.evaluate(() => window.packGallery.tab("examples"));
  const inside = (b, s, at) => {
    expect(b.left, at).toBeGreaterThanOrEqual(s.left - 0.5);
    expect(b.right, at).toBeLessThanOrEqual(s.right + 0.5);
    expect(b.top, at).toBeGreaterThanOrEqual(s.top - 0.5);
    expect(b.bottom, at).toBeLessThanOrEqual(s.bottom + 0.5);
  };
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    const s = await page.evaluate(readAppleSystems, [...MAC, ...HOME, "swiftui-iphone-running", "swiftui-iphone-safari"]);
    const middle = (b) => (b.left + b.right) / 2;
    for (const id of MAC) {
      const at = `${appearance} ${id}`, x = s[id];
      // the wallpaper, drawn as SVG in the stylesheet, fills the screen; the menu bar lies on it at the top
      expect(x.root.image, at).toContain("data:image/svg+xml");
      expect(x.root.width, at).toBeCloseTo(x.screen.width, 0);
      expect(x.root.height, at).toBeCloseTo(x.screen.height, 0);
      expect(x.bar.top, at).toBeCloseTo(x.screen.top, 0);
      expect(x.bar.width, at).toBeCloseTo(x.screen.width, 0);
      // the Apple logo first, then the front app's name in bold; the clock at the right
      expect(x.bar.logo, at).toBe("swiftui:appleLogo");
      expect(x.bar.logoBox.left, at).toBeLessThan(x.screen.left + 40);
      expect(x.bar.logoBox.height, at).toBeGreaterThanOrEqual(12);
      expect(x.bar.app, at).toBe({ "swiftui-mac-desktop": "Finder", "swiftui-mac-running": "Safari", "swiftui-mac-mail": "Mail" }[id]);
      expect(Number(x.bar.appWeight), at).toBeGreaterThanOrEqual(600);
      expect(x.bar.clock.right, at).toBeGreaterThan(x.screen.right - 24);
      // rounded windows between the menu bar and the Dock, the last one active and on top
      for (const [i, w] of x.windows.entries()) {
        inside(w, { left: x.screen.left, right: x.screen.right, top: x.bar.bottom, bottom: x.dock.top }, `${at} window ${i}`);
        expect(w.radius, at).toBeGreaterThanOrEqual(16);
        expect(w.active, at).toBe(i === x.windows.length - 1);
      }
      expect(x.windows.length, at).toBe(id === "swiftui-mac-running" ? 3 : 1);
      expect(x.windows.at(-1).onTop, at).toBe(true);
      // the Dock floats centred above the bottom edge, its icons on one line: the Finder first, the Trash last
      expect(middle(x.dock), at).toBeCloseTo(middle(x.screen), 0);
      expect(x.dock.bottom, at).toBeLessThan(x.screen.bottom);
      expect(x.dock.bottom, at).toBeGreaterThan(x.screen.bottom - 20);
      expect(x.items.length, at).toBe(24);
      expect([x.items[0].icon, x.items.at(-1).icon], at).toEqual(["swiftui:finderApp", "swiftui:trashCan"]);
      for (const i of x.items) {
        expect(i.icon, `${at} ${i.name}`).toMatch(/^swiftui:/);
        expect(i.top, `${at} ${i.name}`).toBeCloseTo(x.items[0].top, 0);
        inside(i, x.dock, `${at} ${i.name}`);
      }
    }
    for (const id of HOME) {
      const at = `${appearance} ${id}`, x = s[id];
      // the wallpaper runs behind the status bar over the whole screen
      expect(x.root.image, at).toContain("data:image/svg+xml");
      expect(x.root.top, at).toBeLessThanOrEqual(x.status.top + 0.5);
      expect(x.root.bottom, at).toBeGreaterThanOrEqual(x.dock.bottom);
      for (const w of x.widgets) inside(w, x.root, `${at} widget`);
      // square app icons, the docked ones in the glass Dock at the bottom without names
      for (const a of x.apps) {
        expect(a.icon, `${at} ${a.name}`).toMatch(/^swiftui:.*App$/);
        expect(a.tile.width, `${at} ${a.name}`).toBeCloseTo(a.tile.height, 0);
        inside(a.tile, a.docked ? x.dock : x.root, `${at} ${a.name}`);
        if (a.badge) {  // the red count sits on the icon's top right corner
          expect(Math.abs(middle(a.badge) - a.tile.right), `${at} ${a.name}`).toBeLessThan(14);
          expect(a.badge.top, `${at} ${a.name}`).toBeLessThan(a.tile.top);
        }
      }
      expect(x.apps.filter((a) => a.docked).length, at).toBe(id === "swiftui-iphone-desktop" ? 4 : 8);
      expect(x.apps.filter((a) => a.badge).length, at).toBe(2);
      expect(middle(x.dock), at).toBeCloseTo(middle(x.screen), 0);
      // a grid: 4 columns on the iPhone, 6 on the iPad
      const columns = new Set(x.apps.filter((a) => !a.docked).map((a) => Math.round(middle(a.tile))));
      expect(columns.size, at).toBe(id === "swiftui-iphone-desktop" ? 4 : 6);
    }
    expect(s["swiftui-iphone-desktop"].search.bottom).toBeLessThan(s["swiftui-iphone-desktop"].dock.top);
    // an open app on the iPhone stands under the status bar, its field at the bottom inside the screen
    for (const id of ["swiftui-iphone-running", "swiftui-iphone-safari"]) {
      const x = s[id];
      expect(x.status.top, id).toBeGreaterThanOrEqual(x.screen.top - 60);
      expect(x.field.left, id).toBeGreaterThan(x.screen.left);
      expect(x.field.right, id).toBeLessThan(x.screen.right);
      expect(x.field.bottom, id).toBeGreaterThan(x.screen.bottom - 80);
    }
  }
  expect(errors).toEqual([]);
});

// android: the Android 16 home screen and Recents overview, as the screenshots of Wikimedia Commons show them, and
// Gmail, Google Maps and Messages, as those of Wikipedia's articles do (R-PACK-008 C10, C11, C40)
const ANDROID = ["android-desktop", "android-running", "android-gmail", "android-maps", "android-messages"];

/** Geometry and computed styles of the android system examples, read in the page. */
function readAndroidSystem(ids) {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  return Object.fromEntries(ids.map((id) => {
    const r = document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`).shadowRoot;
    const frame = r.querySelector(".mkd-frame");
    const el = (name, from = frame) => from.querySelector(`[data-el="${name}"]`);
    const all = (name, from = frame) => [...from.querySelectorAll(`[data-el="${name}"]`)];
    const bg = (e) => e && getComputedStyle(e).backgroundColor;
    const apps = (from) => from && all("AppIcon", from).map((a) => {
      const svg = a.querySelector("svg");
      const title = a.querySelector(".mkd-label__title");
      return { icon: svg.dataset.icon, ...box(svg), radius: getComputedStyle(svg).borderTopLeftRadius,
        named: getComputedStyle(title).display !== "none", title: box(title) };
    });
    const map = el("StreetMap");
    return [id, {
      frame: box(frame), screen: box(frame.querySelector(".mkd-screen")),
      wallpaper: getComputedStyle(frame).backgroundImage, frameBg: bg(frame),
      status: { ...box(frame.querySelector(".mkd-chrome--status")), color: getComputedStyle(frame.querySelector(".mkd-chrome--status")).color },
      home: box(frame.querySelector(".mkd-chrome--home")),
      date: box(el("AtAGlance")), grid: apps(el("AppGrid")), hotseat: apps(el("Hotseat")),
      search: el("SearchWidget") && { ...box(el("SearchWidget")), radius: parseFloat(getComputedStyle(el("SearchWidget")).borderTopLeftRadius),
        icons: [...el("SearchWidget").querySelectorAll("svg")].map((i) => i.dataset.icon), bg: bg(el("SearchWidget")) },
      cards: all("RecentsCard").map((c) => ({ icon: box(c.querySelector(".mkd-card__header svg")), name: c.querySelector(".mkd-card__header svg").dataset.icon,
        body: box(c.querySelector(".mkd-card__body")) })),
      actions: all("OverviewAction").map(box),
      app: bg(el("GoogleApp")),
      map: map && { ...box(map), art: getComputedStyle(map, "::before").backgroundImage, filter: getComputedStyle(map, "::before").filter },
      places: all("MapPlace").map(box), panel: map && box(map.nextElementSibling),
      fabs: [...frame.querySelectorAll(".mkd-fab")].map((f) => ({ ...box(f), bg: bg(f) })),
      tabs: [...frame.querySelectorAll(".mkd-tabs__tab")].map((t) => ({ ...box(t), selected: t.getAttribute("aria-selected") === "true",
        pill: bg(t.querySelector(".mkd-tabs__icon")) })),
    }];
  }));
}

for (const wide of [false, true]) test(`TC-2: android shows the home screen with the hotseat and the search box, the Recents overview, Gmail, Google Maps and Messages (R-PACK-008 C10, C11, C40)${wide ? WIDE : ""}`, async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1400, height: 1100 });
  if (wide) await wideLetters(page, "Roboto");
  const errors = await open(page, "#pack=android&tab=examples");
  if (wide) test.skip(!await wideLettersLoaded(page), "neither DejaVu Sans nor Verdana is installed");
  const summary = await renderPack(page, "android");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  expect(summary.patterns.slice(0, 5)).toEqual(ANDROID);  // the pack's own first
  await page.evaluate(() => window.packGallery.tab("examples"));
  const middle = (b) => (b.left + b.right) / 2;
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    const s = await page.evaluate(readAndroidSystem, ANDROID);
    const dark = appearance === "dark";
    const inside = (b, o, at) => {
      expect(b.left, at).toBeGreaterThanOrEqual(o.left - 0.5);
      expect(b.right, at).toBeLessThanOrEqual(o.right + 0.5);
      expect(b.top, at).toBeGreaterThanOrEqual(o.top - 0.5);
      expect(b.bottom, at).toBeLessThanOrEqual(o.bottom + 0.5);
    };

    // the home screen: the wallpaper behind the white status bar, the date, the apps, the hotseat, the search box
    const h = s["android-desktop"];
    expect(h.wallpaper, appearance).toContain("data:image/svg+xml");
    expect(h.status.color, appearance).toBe("rgb(255, 255, 255)");
    expect(h.date.left, appearance).toBeLessThan(h.screen.left + 40);
    expect(h.date.top, appearance).toBeGreaterThan(h.status.bottom);
    expect([h.grid.length, h.hotseat.length], appearance).toEqual([5, 5]);
    for (const row of [h.grid, h.hotseat]) {
      for (const [i, a] of row.entries()) {
        const at = `${appearance} ${a.icon}`;
        expect(a.icon, at).toMatch(/^android:.*App$/);
        expect([a.width, a.height], at).toEqual([54, 54]);
        expect(a.radius, at).toBe("50%");
        expect(a.top, at).toBeCloseTo(row[0].top, 0);
        expect(middle(a), at).toBeCloseTo(middle(h.hotseat[i]), 0);
        expect(a.named, at).toBe(row === h.grid);
        inside(a, h.screen, at);
      }
    }
    expect(h.hotseat.map((a) => a.icon), appearance).toEqual(["android:phoneApp", "android:messagesApp", "android:playStoreApp", "android:chromeApp", "android:cameraApp"]);
    expect(h.grid[0].title.bottom, appearance).toBeLessThan(h.hotseat[0].top);
    expect(h.hotseat[0].bottom, appearance).toBeLessThan(h.search.top);
    expect(h.search.icons, appearance).toEqual(["android:googleG", "android:voiceMic", "android:lens"]);
    expect(h.search.radius, appearance).toBeCloseTo(h.search.height / 2, 0);
    expect(middle(h.search), appearance).toBeCloseTo(middle(h.screen), 0);
    expect(h.search.bottom, appearance).toBeLessThanOrEqual(h.home.top);
    expect(h.search.bg, appearance).toBe(dark ? "rgb(40, 42, 47)" : "rgb(255, 255, 255)");

    // the overview: the last app in the middle under its icon, the one before cut off by the left edge
    const o = s["android-running"], [maps, chrome] = o.cards;
    expect([maps.name, chrome.name], appearance).toEqual(["android:mapsApp", "android:chromeApp"]);
    expect(middle(chrome.body), appearance).toBeCloseTo(middle(o.screen), 0);
    expect(middle(chrome.icon), appearance).toBeCloseTo(middle(chrome.body), 0);
    expect(chrome.icon.bottom, appearance).toBeLessThan(chrome.body.top);
    expect(chrome.body.width, appearance).toBeCloseTo(272, 0);
    expect(maps.body.left, appearance).toBeLessThan(o.screen.left);
    expect(maps.body.right, appearance).toBeGreaterThan(o.screen.left + 20);
    expect(maps.body.right, appearance).toBeLessThan(chrome.body.left);
    for (const a of o.actions) {
      expect(a.top, appearance).toBeGreaterThan(chrome.body.bottom);
      inside(a, o.screen, `${appearance} action`);
    }

    // Google's apps: their blue scheme, not the baseline purple
    for (const id of ["android-gmail", "android-maps", "android-messages"]) {
      expect(s[id].app, `${appearance} ${id}`).toBe(dark ? "rgb(19, 19, 20)" : "rgb(255, 255, 255)");
    }
    const g = s["android-gmail"], t = s["android-messages"], m = s["android-maps"];
    expect(g.fabs[0].bg, appearance).toBe(dark ? "rgb(8, 66, 160)" : "rgb(211, 227, 253)");
    expect(g.fabs[0].bottom, appearance).toBeLessThan(g.tabs[0].top);
    expect(g.tabs.map((x) => x.selected), appearance).toEqual([true, false]);
    expect(g.tabs[0].pill, appearance).toBe(dark ? "rgb(0, 74, 119)" : "rgb(194, 231, 255)");
    expect(t.fabs[0].bg, appearance).toBe(dark ? "rgb(168, 199, 250)" : "rgb(11, 87, 208)");
    expect(t.fabs[0].right, appearance).toBeGreaterThan(t.screen.right - 24);

    // Google Maps: the drawn map up to the top, recoloured in dark; places on it; the panel over its bottom; teal
    expect(m.map.art, appearance).toContain("data:image/svg+xml");
    expect(m.map.filter === "none", appearance).toBe(!dark);
    expect(m.places.length, appearance).toBe(5);
    for (const p of m.places) inside(p, m.screen, `${appearance} place`);
    inside(m.search, m.screen, `${appearance} Search here`);
    expect(m.panel.top, appearance).toBeLessThan(m.map.bottom);
    expect(m.panel.bottom, appearance).toBeLessThanOrEqual(m.tabs[0].top);
    expect(m.fabs.length, appearance).toBe(3);
    expect(m.fabs[2].bg, appearance).toBe(dark ? "rgb(127, 211, 221)" : "rgb(0, 123, 131)");
    for (const f of m.fabs) expect(f.bottom, appearance).toBeLessThan(m.panel.top);
    expect(m.tabs.map((x) => x.selected), appearance).toEqual([true, false, false]);
  }
  expect(errors).toEqual([]);
});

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
