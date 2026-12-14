// The retro pack winxp in a browser, as its requirement's test cases name it: the pack's examples and element
// samples are rendered through the gallery page (pages/packs.html) and checked through computed styles and
// geometry. Expected colours are written by hand from the requirement's clauses.
import { expect, test } from "@playwright/test";
import { open, renderPack } from "./gallery-helpers.mjs";

// winxp: Windows XP in the Luna Blue visual style on the 800 x 600 screen in 32-bit colour, as toastytech's Windows XP
// screenshots show it (R-PACK-008 C10, C11, C34, C35)
const XP_LOGO = ["rgb(255, 110, 19)", "rgb(143, 218, 11)", "rgb(80, 120, 255)", "rgb(254, 205, 11)"];
const XP_SKY = "rgb(44, 101, 232)";
const XP_HILL = "rgb(122, 161, 46)";

/** Geometry and computed styles of the winxp system examples, read in the page. */
function readWinXPSystem() {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const host = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`)?.shadowRoot;
  const text = (e) => e?.textContent.trim();
  const icon = (e) => e?.querySelector("[data-icon]")?.getAttribute("data-icon") ?? null;
  const logoOf = (l) => {
    if (!l) return null;
    const s = getComputedStyle(l);
    return { ...box(l), mask: s.maskImage || s.webkitMaskImage, image: s.backgroundImage };
  };
  const screen = (r) => {
    const frame = r?.querySelector(".mkd-frame");
    if (!frame) return null;
    frame.scrollIntoView({ block: "center" });  // elementFromPoint sees only the viewport
    const desktop = frame.querySelector('.mkd-canvas[data-el="Desktop"]');
    const windows = desktop ? [...desktop.querySelectorAll(':scope > .mkd-card:is([data-el="Window"], [data-el="MediaPlayer"])')].map((w) => {
      const header = w.querySelector(":scope > .mkd-card__header");
      const b = box(w);
      const probe = (x, y) => w.contains(r.elementFromPoint(x, y));
      return { title: w.dataset.el === "MediaPlayer" ? w.getAttribute("aria-label") ?? text(header?.querySelector(".mkd-card__title")) : text(header.querySelector(".mkd-card__title")),
        el: w.dataset.el, ...b, active: w.dataset.variant !== "inactive", icon: icon(header),
        menus: [...w.querySelectorAll(':scope > .mkd-card__body > .mkd-toolbar[data-el="MenuBar"] > .mkd-button')].map(text),
        throbber: logoOf(w.querySelector('[data-el="Throbber"] svg[data-icon="winxp:windowsLogo"]')),
        onTop: [[b.left + 40, b.top + 12], [b.right - 90, b.top + 12], [b.left + 24, b.bottom - 24], [b.right - 24, b.bottom - 24]]
          .every(([x, y]) => probe(x, y)) };
    }) : [];
    const taskbar = frame.querySelector('.mkd-hstack[data-el="Taskbar"]');
    const start = taskbar?.querySelector('.mkd-button[data-el="StartButton"]');
    const menu = frame.querySelector('.mkd-card[data-el="StartMenu"]');
    const cascade = frame.querySelector('[data-el="CascadeMenu"]');
    return {
      frame: { clientWidth: frame.clientWidth, clientHeight: frame.clientHeight },
      screen: box(frame.querySelector(".mkd-screen")),
      desktopImage: desktop && getComputedStyle(desktop).backgroundImage,
      windows,
      taskbar: taskbar && { ...box(taskbar), image: getComputedStyle(taskbar).backgroundImage,
        buttons: [...taskbar.querySelectorAll('.mkd-button[data-el="TaskbarButton"]')].map((b) => ({ label: text(b),
          pressed: b.dataset.selected === "true", icon: icon(b) })),
        clock: text(taskbar.querySelector('[data-el="Clock"]')),
        tray: box(taskbar.querySelector('[data-el="NotificationArea"]')) },
      start: start && { ...box(start), label: text(start), pressed: start.dataset.selected === "true",
        first: taskbar.firstElementChild === start, image: getComputedStyle(start).backgroundImage },
      logo: logoOf(start?.querySelector('svg[data-icon="winxp:windowsLogo"]')),
      menu: menu && { ...box(menu), user: text(menu.querySelector(".mkd-card__title")),
        programs: [...menu.querySelectorAll('[data-el="StartMenuPrograms"] .mkd-listitem[data-el="StartMenuItem"]')].map((i) => [text(i.querySelector(".mkd-listitem__title")), icon(i)]),
        places: [...menu.querySelectorAll('[data-el="StartMenuPlaces"] .mkd-listitem[data-el="StartMenuItem"]')].map((i) => [text(i.querySelector(".mkd-listitem__title")), icon(i)]),
        actions: [...menu.querySelectorAll('.mkd-card__actions .mkd-button')].map((b) => [text(b), icon(b)]) },
      cascade: cascade && { ...box(cascade), items: [...cascade.querySelectorAll(".mkd-menuitem")].map((i) => [text(i.querySelector(".mkd-menuitem__label")), icon(i)]),
        logos: [...cascade.querySelectorAll('svg[data-icon="winxp:windowsLogo"]')].map(logoOf) },
      icons: [...frame.querySelectorAll('.mkd-label[data-el="DesktopIcon"]')].map((i) => ({ name: text(i.querySelector(".mkd-label__title")), icon: icon(i), ...box(i) })),
      files: [...frame.querySelectorAll('.mkd-label[data-el="FileIcon"]')].map(icon),
      groups: [...frame.querySelectorAll('[data-el="GroupHeader"]')].map(text),
      sections: [...frame.querySelectorAll('[data-el="TaskPaneSection"]')].map((s) => text(s.querySelector(".mkd-accordion__title, summary, .mkd-accordion__header"))),
      tasks: [...frame.querySelectorAll('[data-el="PlayerTask"]')].map((t) => [text(t), t.dataset.selected === "true"]),
      playerLogo: logoOf(frame.querySelector('[data-el="PlayerTaskList"] svg[data-icon="winxp:windowsLogo"]')),
      transport: [...frame.querySelectorAll('.mkd-button[data-el="TransportButton"]')].map(icon),
      nowPlaying: box(frame.querySelector('[data-el="NowPlaying"]')),
      nowPlayingBg: frame.querySelector('[data-el="NowPlaying"]') && getComputedStyle(frame.querySelector('[data-el="NowPlaying"]')).backgroundColor,
      playlist: [...frame.querySelectorAll('[data-el="PlaylistItem"]')].map(text),
      status: text(frame.querySelector('[data-el="PlayerStatus"]')),
      folders: [...frame.querySelectorAll('[data-el="TreeViewItem"]')].map((i) => icon(i)),
      toolbar: [...frame.querySelectorAll('.mkd-button[data-el="ToolBarButton"]')].map((b) => [text(b), icon(b)]),
      folderBar: text(frame.querySelector('[data-el="FolderBar"]')),
      preview: !!frame.querySelector('[data-el="PreviewPane"]'),
      tools: [...frame.querySelectorAll('.mkd-button[data-el="PaintTool"]')].map(icon),
      swatches: frame.querySelectorAll('[data-el="ColorBox"] .mkd-swatches__swatch').length,
    };
  };
  return { desktop: screen(host("winxp-desktop")), running: screen(host("winxp-running")), player: screen(host("winxp-media-player")),
    mail: screen(host("winxp-outlook-express")), paint: screen(host("winxp-paint")) };
}

test("TC-2: winxp shows the Luna desktop with the Start menu and All Programs, My Computer, Windows Media Player and Outlook Express running, and Paint, under the Windows flag (R-PACK-008 C10, C11, C34, C35)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1400, height: 1000 });
  const errors = await open(page, "#pack=winxp&tab=examples");
  const summary = await renderPack(page, "winxp");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  // the pack's own examples first, in index order
  expect(summary.patterns.slice(0, 5)).toEqual(["winxp-desktop", "winxp-running", "winxp-media-player", "winxp-outlook-express", "winxp-paint"]);
  await page.evaluate(() => window.packGallery.tab("examples"));
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    const s = await page.evaluate(readWinXPSystem);
    const light = appearance === "light";
    for (const [id, x] of Object.entries(s)) {
      const at = `${appearance} ${id}`;
      // the whole 800 x 600 screen: the hill and sky drawn in the stylesheet (dusk in dark), the taskbar along its bottom
      expect(x.frame, at).toEqual({ clientWidth: 800, clientHeight: 600 });
      expect(x.desktopImage, at).toContain("gradient");
      if (light) for (const c of [XP_SKY, XP_HILL]) expect(x.desktopImage, at).toContain(c);
      else for (const c of [XP_SKY, XP_HILL]) expect(x.desktopImage, at).not.toContain(c);
      expect(x.taskbar.bottom, at).toBeCloseTo(x.screen.bottom, 0);
      expect(x.taskbar.height, at).toBeCloseTo(30, 0);
      expect(x.taskbar.width, at).toBeCloseTo(800, 0);
      expect(x.taskbar.image, at).toContain("gradient");
      expect(x.taskbar.clock, at).toMatch(/^\d{1,2}:\d\d [AP]M$/);
      expect(x.taskbar.tray.right, at).toBeCloseTo(x.screen.right, 0);
      // the green start button first, the Windows flag masked from SVG in red, green, blue and yellow
      expect(x.start, at).toMatchObject({ label: "start", first: true });
      expect(x.start.left, at).toBeCloseTo(x.screen.left, 0);
      expect(x.logo.mask, at).toContain("data:image/svg+xml");
      expect(x.logo.width, at).toBeGreaterThanOrEqual(18);
      for (const c of XP_LOGO) expect(x.logo.image, at).toContain(c);
      // every window inside the desktop above the taskbar; at most one active and on top; one taskbar button per
      // window in order, the active window's pressed, each with the window's own icon
      for (const w of x.windows) {
        const wt = `${at} ${w.title}`;
        expect(w.left, wt).toBeGreaterThanOrEqual(x.screen.left - 0.5);
        expect(w.right, wt).toBeLessThanOrEqual(x.screen.right + 0.5);
        expect(w.top, wt).toBeGreaterThanOrEqual(x.screen.top - 0.5);
        expect(w.bottom, wt).toBeLessThanOrEqual(x.taskbar.top + 0.5);
        if (w.el === "Window") expect(w.icon, wt).toMatch(/^winxp:/);
      }
      const active = x.windows.filter((w) => w.active);
      expect(active.length, at).toBeLessThanOrEqual(1);
      for (const w of active) expect(w.onTop, `${at} ${w.title}`).toBe(true);
      expect(x.taskbar.buttons.map((b) => b.label), at).toEqual(x.windows.map((w) => w.title));
      expect(x.taskbar.buttons.filter((b) => b.pressed).map((b) => b.label), at).toEqual(active.map((w) => w.title));
      for (const b of x.taskbar.buttons) expect(b.icon, `${at} ${b.label}`).toMatch(/^winxp:/);
      // the Recycle Bin at the bottom right of the desktop
      const bin = x.icons.find((i) => i.name === "Recycle Bin");
      expect(bin?.icon, at).toBe("winxp:recycleBin");
      expect(bin.right, at).toBeGreaterThan(x.screen.right - 60);
      expect(bin.bottom, at).toBeGreaterThan(x.taskbar.top - 60);
    }
    // the desktop: the Start menu open over My Computer (inactive), All Programs open with Windows Update under the flag
    const d = s.desktop;
    expect(d.start.pressed).toBe(true);
    expect(d.windows.map((w) => [w.title, w.active])).toEqual([["My Computer", false]]);
    expect(d.windows[0].menus).toEqual(["File", "Edit", "View", "Favorites", "Tools", "Help"]);
    expect(d.windows[0].throbber.mask).toContain("data:image/svg+xml");
    expect(d.sections).toEqual(["System Tasks", "Other Places", "Details"]);
    expect(d.groups).toEqual(["Files Stored on This Computer", "Hard Disk Drives", "Devices with Removable Storage"]);
    for (const f of d.files) expect(f).toMatch(/^winxp:/);
    expect(d.menu.left).toBeCloseTo(d.screen.left, 0);
    expect(d.menu.bottom).toBeCloseTo(d.taskbar.top, 0);
    expect(d.menu.programs.slice(0, 2)).toEqual([["Internet", "winxp:internet"], ["E-mail", "winxp:email"]]);
    expect(d.menu.places).toEqual([["My Documents", "winxp:myDocuments"], ["My Recent Documents", "winxp:recentDocuments"],
      ["My Pictures", "winxp:myPictures"], ["My Music", "winxp:myMusic"], ["My Computer", "winxp:computer"],
      ["Control Panel", "winxp:controlPanel"], ["Printers and Faxes", "winxp:printer"], ["Help and Support", "winxp:help"],
      ["Search", "winxp:find"], ["Run...", "winxp:run"]]);
    expect(d.menu.actions).toEqual([["Log Off", "winxp:logOff"], ["Turn Off Computer", "winxp:turnOff"]]);
    expect(d.cascade.items.slice(0, 2)).toEqual([["Windows Catalog", "winxp:windowsLogo"], ["Windows Update", "winxp:windowsLogo"]]);
    for (const [name, i] of d.cascade.items) expect(i, name).toMatch(/^winxp:/);
    for (const l of d.cascade.logos) for (const c of XP_LOGO) expect(l.image).toContain(c);
    expect(d.cascade.left).toBeGreaterThan(d.menu.left + 150);
    // running: My Computer and Windows Media Player inactive behind Outlook Express
    const r = s.running;
    expect(r.start.pressed).toBe(false);
    expect(r.windows.map((w) => [w.title, w.el, w.active])).toEqual([["My Computer", "Window", false],
      ["Windows Media Player", "MediaPlayer", false], ["Inbox - Outlook Express", "Window", true]]);
    expect(r.folderBar).toBe("Inbox");
    expect(r.preview).toBe(true);
    // Windows Media Player 8: its own skin, the task list with the flag, the black Now Playing pane and the transport
    const p = s.player;
    expect(p.windows.map((w) => [w.title, w.el, w.active])).toEqual([["Windows Media Player", "MediaPlayer", true]]);
    expect(p.tasks).toEqual([["Now Playing", true], ["Media Guide", false], ["Copy from CD", false], ["Media Library", false],
      ["Radio Tuner", false], ["Copy to CD or Device", false], ["Skin Chooser", false]]);
    for (const c of XP_LOGO) expect(p.playerLogo.image).toContain(c);
    expect(p.nowPlayingBg).toBe("rgb(0, 0, 0)");
    expect(p.playlist.length).toBeGreaterThanOrEqual(3);
    expect(p.status).toContain("Ready");
    expect(p.transport.slice(0, 4)).toEqual(["winxp:play", "winxp:stop", "winxp:previous", "winxp:next"]);
    // Outlook Express 6: its menus, toolbar of its own icons, the folder bar, folders, the message list and preview
    const m = s.mail;
    expect(m.windows.map((w) => [w.title, w.active])).toEqual([["Inbox - Outlook Express", true]]);
    expect(m.windows[0].menus).toEqual(["File", "Edit", "View", "Tools", "Message", "Help"]);
    expect(m.toolbar.map(([t]) => t)).toEqual(["Create Mail", "Reply", "Reply All", "Forward", "Print", "Delete", "Send/Recv",
      "Addresses", "Find"]);
    for (const [t, i] of m.toolbar) expect(i, t).toMatch(/^winxp:/);
    expect(m.folderBar).toBe("Inbox");
    for (const i of m.folders) expect(i).toMatch(/^winxp:/);
    expect(m.preview).toBe(true);
    // Paint: its menus, sixteen tools of its own, 28 colours
    const t = s.paint;
    expect(t.windows.map((w) => [w.title, w.active])).toEqual([["untitled - Paint", true]]);
    expect(t.windows[0].menus).toEqual(["File", "Edit", "View", "Image", "Colors", "Help"]);
    expect(t.tools.length).toBe(16);
    for (const i of t.tools) expect(i).toMatch(/^winxp:/);
    expect(t.swatches).toBe(28);
  }
  expect(errors).toEqual([]);
});
