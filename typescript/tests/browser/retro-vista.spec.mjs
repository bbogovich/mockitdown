// The retro pack vista in a browser, as its requirement's test cases name it: the pack's examples and element
// samples are rendered through the gallery page (pages/packs.html) and checked through computed styles and
// geometry. Expected colours are written by hand from the requirement's clauses.
import { expect, test } from "@playwright/test";
import { open, renderPack } from "./gallery-helpers.mjs";

// vista: Windows Vista with Aero on the 1024 x 768 screen in 32-bit colour, as toastytech's Windows Vista screenshots
// show it (R-PACK-008 C10, C11, C36, C37)
const VISTA_LOGO = ["rgb(205, 71, 30)", "rgb(128, 174, 59)", "rgb(74, 163, 213)", "rgb(251, 200, 43)"];
const VISTA_AURORA = ["rgb(11, 61, 79)", "rgb(142, 211, 74)"];

/** Geometry and computed styles of the vista system examples, read in the page. */
function readVistaSystem() {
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
      return { title: text(header?.querySelector(".mkd-card__title")), el: w.dataset.el, ...b,
        active: w.dataset.variant !== "inactive", icon: icon(header),
        menus: [...w.querySelectorAll('.mkd-toolbar[data-el="MenuBar"] > .mkd-button')].map(text),
        onTop: [[b.left + 40, b.top + 14], [b.right - 120, b.top + 14], [b.left + 24, b.bottom - 24], [b.right - 24, b.bottom - 24]]
          .every(([x, y]) => probe(x, y)) };
    }) : [];
    const taskbar = frame.querySelector('.mkd-hstack[data-el="Taskbar"]');
    const orb = taskbar?.querySelector('.mkd-button[data-el="StartOrb"]');
    const menu = frame.querySelector('.mkd-card[data-el="StartMenu"]');
    const sidebar = frame.querySelector('[data-el="GadgetSidebar"]');
    return {
      frame: { clientWidth: frame.clientWidth, clientHeight: frame.clientHeight },
      screen: box(frame.querySelector(".mkd-screen")),
      desktopImage: desktop && getComputedStyle(desktop).backgroundImage,
      windows,
      taskbar: taskbar && { ...box(taskbar), image: getComputedStyle(taskbar).backgroundImage,
        buttons: [...taskbar.querySelectorAll('.mkd-button[data-el="TaskbarButton"]')].map((b) => ({ label: text(b),
          pressed: b.dataset.selected === "true", icon: icon(b) })),
        quick: [...taskbar.querySelectorAll('[data-el="QuickLaunch"] [data-icon]')].map((i) => i.getAttribute("data-icon")),
        clock: text(taskbar.querySelector('[data-el="Clock"]')),
        tray: box(taskbar.querySelector('[data-el="NotificationArea"]')) },
      orb: orb && { ...box(orb), pressed: orb.dataset.selected === "true", first: taskbar.firstElementChild === orb,
        image: getComputedStyle(orb).backgroundImage },
      logo: logoOf(orb?.querySelector('svg[data-icon="vista:windowsLogo"]')),
      sidebar: sidebar && { ...box(sidebar), clock: !!sidebar.querySelector('[data-el="ClockGadget"]'),
        slides: !!sidebar.querySelector('[data-el="SlideShowGadget"] [data-el="Thumbnail"]'),
        feed: text(sidebar.querySelector('[data-el="FeedGadget"]')) },
      menu: menu && { ...box(menu), picture: icon(menu.querySelector(":scope > .mkd-card__header")),
        programs: [...menu.querySelectorAll('[data-el="StartMenuPrograms"] .mkd-listitem[data-el="StartMenuItem"]')].map((i) => [text(i.querySelector(".mkd-listitem__title")), icon(i)]),
        places: [...menu.querySelectorAll('[data-el="StartMenuPlaces"] .mkd-listitem[data-el="StartMenuItem"]')].map((i) => [text(i.querySelector(".mkd-listitem__title")), icon(i.querySelector(".mkd-listitem__leading"))]),
        power: [...menu.querySelectorAll('[data-el="StartMenuPlaces"] .mkd-button')].map(icon),
        search: !!menu.querySelector('[data-el="StartSearch"]') },
      icons: [...frame.querySelectorAll('.mkd-label[data-el="DesktopIcon"]')].map((i) => ({ name: text(i.querySelector(".mkd-label__title")), icon: icon(i), ...box(i) })),
      groups: [...frame.querySelectorAll('[data-el="GroupHeader"]')].map(text),
      drives: [...frame.querySelectorAll('[data-el="DriveTile"]')].map((d) => [text(d.querySelector(".mkd-listitem__title")), icon(d)]),
      links: [...frame.querySelectorAll('[data-el="FavoriteLink"]')].map(icon),
      commands: [...frame.querySelectorAll('.mkd-button[data-el="CommandButton"]')].map((b) => [text(b), icon(b)]),
      tabs: [...frame.querySelectorAll('[data-el="PlayerTab"]')].map((t) => [text(t), t.dataset.selected === "true"]),
      transport: [...frame.querySelectorAll('.mkd-button[data-el="TransportButton"]')].map((b) => [icon(b), b.dataset.variant]),
      thumbnails: frame.querySelectorAll('[data-el="Thumbnail"]').length,
      thumbImage: (() => { const t = frame.querySelector('[data-el="Thumbnail"]'); return t ? getComputedStyle(t, "::before").backgroundImage : null; })(),
      playlist: [...frame.querySelectorAll('[data-el="PlaylistItem"]')].map(text),
      folders: [...frame.querySelectorAll('[data-el="TreeViewItem"]')].map(icon),
      toolbar: [...frame.querySelectorAll('.mkd-button[data-el="ToolBarButton"]')].map((b) => [text(b), icon(b)]),
      preview: !!frame.querySelector('[data-el="PreviewPane"]'),
    };
  };
  return { desktop: screen(host("vista-desktop")), running: screen(host("vista-running")), player: screen(host("vista-media-player")),
    gallery: screen(host("vista-photo-gallery")), mail: screen(host("vista-mail")) };
}

test("TC-2: vista shows the Aero desktop with the Start menu and the Sidebar, Explorer, Windows Media Player 11, Windows Photo Gallery and Windows Mail, under the Windows logo (R-PACK-008 C10, C11, C36, C37)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1500, height: 1100 });
  const errors = await open(page, "#pack=vista&tab=examples");
  const summary = await renderPack(page, "vista");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  // the pack's own examples first, in index order
  expect(summary.patterns.slice(0, 5)).toEqual(["vista-desktop", "vista-running", "vista-media-player", "vista-photo-gallery", "vista-mail"]);
  await page.evaluate(() => window.packGallery.tab("examples"));
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    const s = await page.evaluate(readVistaSystem);
    const light = appearance === "light";
    for (const [id, x] of Object.entries(s)) {
      const at = `${appearance} ${id}`;
      // the whole 1024 x 768 screen: the aurora drawn in the stylesheet (darker in dark), the taskbar along its bottom
      expect(x.frame, at).toEqual({ clientWidth: 1024, clientHeight: 768 });
      expect(x.desktopImage, at).toContain("gradient");
      if (light) for (const c of VISTA_AURORA) expect(x.desktopImage, at).toContain(c);
      else for (const c of VISTA_AURORA) expect(x.desktopImage, at).not.toContain(c);
      expect(x.taskbar.bottom, at).toBeCloseTo(x.screen.bottom, 0);
      expect(x.taskbar.height, at).toBeCloseTo(30, 0);
      expect(x.taskbar.width, at).toBeCloseTo(1024, 0);
      expect(x.taskbar.image, at).toContain("gradient");
      expect(x.taskbar.clock, at).toMatch(/^\d{1,2}:\d\d [AP]M$/);
      expect(x.taskbar.tray.right, at).toBeCloseTo(x.screen.right, 0);
      expect(x.taskbar.quick.length, at).toBeGreaterThanOrEqual(2);
      for (const q of x.taskbar.quick) expect(q, at).toMatch(/^vista:/);
      // the round Start orb first, the Windows flag masked from SVG in red, green, blue and yellow
      expect(x.orb.first, at).toBe(true);
      expect(x.orb.left, at).toBeLessThan(x.screen.left + 8);
      expect(x.orb.width, at).toBeCloseTo(x.orb.height, 0);
      expect(x.orb.image, at).toContain("radial-gradient");
      expect(x.logo.mask, at).toContain("data:image/svg+xml");
      expect(x.logo.width, at).toBeGreaterThanOrEqual(18);
      for (const c of VISTA_LOGO) expect(x.logo.image, at).toContain(c);
      // the Sidebar along the right edge with the clock, a slide show and the feed headlines
      expect(x.sidebar.right, at).toBeCloseTo(x.screen.right, 0);
      expect(x.sidebar.bottom, at).toBeLessThanOrEqual(x.taskbar.top + 0.5);
      expect([x.sidebar.clock, x.sidebar.slides, x.sidebar.feed], at).toEqual([true, true, "View headlines"]);
      // every window inside the desktop left of the Sidebar and above the taskbar; at most one active and on top;
      // one taskbar button per window in order, the active window's pressed, each with the window's own icon
      for (const w of x.windows) {
        const wt = `${at} ${w.title}`;
        expect(w.left, wt).toBeGreaterThanOrEqual(x.screen.left - 0.5);
        expect(w.right, wt).toBeLessThanOrEqual(x.sidebar.left + 0.5);
        expect(w.top, wt).toBeGreaterThanOrEqual(x.screen.top - 0.5);
        expect(w.bottom, wt).toBeLessThanOrEqual(x.taskbar.top + 0.5);
        if (w.el === "Window") expect(w.icon, wt).toMatch(/^vista:/);
      }
      const active = x.windows.filter((w) => w.active);
      expect(active.length, at).toBeLessThanOrEqual(1);
      for (const w of active) expect(w.onTop, `${at} ${w.title}`).toBe(true);
      expect(x.taskbar.buttons.map((b) => b.label), at).toEqual(x.windows.map((w) => w.title));
      expect(x.taskbar.buttons.filter((b) => b.pressed).map((b) => b.label), at).toEqual(active.map((w) => w.title));
      for (const b of x.taskbar.buttons) expect(b.icon, `${at} ${b.label}`).toMatch(/^vista:/);
      // the Recycle Bin at the top left of the desktop
      const bin = x.icons.find((i) => i.name === "Recycle Bin");
      expect(bin?.icon, at).toBe("vista:recycleBin");
      expect(bin.left, at).toBeLessThan(x.screen.left + 40);
      expect(bin.top, at).toBeLessThan(x.screen.top + 40);
    }
    // the desktop: the Start menu open over Computer (inactive), the orb pressed
    const d = s.desktop;
    expect(d.orb.pressed).toBe(true);
    expect(d.windows.map((w) => [w.title, w.active])).toEqual([["Computer", false]]);
    expect(d.links).toEqual(["vista:documents", "vista:pictures", "vista:music"]);
    expect(d.commands.slice(0, 3)).toEqual([["Organize", "vista:organize"], ["Views", "vista:views"],
      ["System properties", "vista:systemProperties"]]);
    expect(d.groups).toEqual(["Hard Disk Drives (1)", "Devices with Removable Storage (1)"]);
    expect(d.drives).toEqual([["Local Disk (C:)", "vista:drive"], ["DVD Drive (D:)", "vista:dvdDrive"]]);
    expect(d.menu.left).toBeCloseTo(d.screen.left, 0);
    expect(d.menu.bottom).toBeCloseTo(d.taskbar.top, 0);
    expect(d.menu.picture).toBe("vista:userPicture");
    expect(d.menu.programs.slice(0, 2)).toEqual([["Internet", "vista:internet"], ["E-mail", "vista:email"]]);
    for (const [name, i] of d.menu.programs) expect(i, name).toMatch(/^vista:/);
    expect(d.menu.places.map(([t]) => t)).toEqual(["Nathan", "Documents", "Pictures", "Music", "Games", "Search", "Recent Items",
      "Computer", "Network", "Connect To", "Control Panel", "Default Programs", "Help and Support"]);
    for (const [name, i] of d.menu.places) expect(i, name).toBe(null);
    expect(d.menu.power).toEqual(["vista:powerOff", "vista:padlock", "vista:arrowRight"]);
    expect(d.menu.search).toBe(true);
    // running: Pictures and Windows Media Player inactive behind Windows Photo Gallery
    const r = s.running;
    expect(r.orb.pressed).toBe(false);
    expect(r.windows.map((w) => [w.title, w.el, w.active])).toEqual([["Pictures", "Window", false],
      ["Windows Media Player", "MediaPlayer", false], ["All Pictures and Videos - Windows Photo Gallery", "Window", true]]);
    expect(r.thumbnails).toBeGreaterThanOrEqual(6);
    expect(r.thumbImage).toContain("gradient");
    // Windows Media Player 11: the six tabs with Library chosen, the library in album view and the round Pause
    const p = s.player;
    expect(p.windows.map((w) => [w.title, w.el, w.active])).toEqual([["Windows Media Player", "MediaPlayer", true]]);
    expect(p.tabs).toEqual([["Now Playing", false], ["Library", true], ["Rip", false], ["Burn", false], ["Sync", false],
      ["Media Guide", false]]);
    expect(p.transport.map(([i]) => i)).toEqual(["vista:shuffle", "vista:repeat", "vista:stop", "vista:previous", "vista:pause",
      "vista:next", "vista:mute"]);
    expect(p.transport[4][1]).toBe("large");
    expect(p.playlist.length).toBeGreaterThanOrEqual(3);
    for (const i of p.folders) expect(i).toMatch(/^vista:/);
    // Windows Photo Gallery: its command bar of own icons, the tree, the pictures and the round slide-show button
    const g = s.gallery;
    expect(g.windows.map((w) => [w.title, w.active])).toEqual([["All Pictures and Videos - Windows Photo Gallery", true]]);
    expect(g.commands.map(([t]) => t)).toEqual(["File", "Fix", "Info", "Print", "E-mail", "Burn", "Make a Movie", "Open"]);
    for (const [t, i] of g.commands.slice(1)) expect(i, t).toMatch(/^vista:/);
    for (const i of g.folders) expect(i).toMatch(/^vista:/);
    expect(g.thumbnails).toBeGreaterThanOrEqual(8);
    expect(g.transport.map(([i]) => i)).toEqual(["vista:zoomGlass", "vista:actualSize", "vista:previous", "vista:slideShow",
      "vista:next", "vista:rotateLeft", "vista:rotateRight", "vista:wmDelete"]);
    // Windows Mail: its menus, toolbar of own icons, folders and the preview
    const m = s.mail;
    expect(m.windows.map((w) => [w.title, w.active])).toEqual([["Inbox - Windows Mail", true]]);
    expect(m.windows[0].menus).toEqual(["File", "Edit", "View", "Tools", "Message", "Help"]);
    expect(m.toolbar.map(([t]) => t)).toEqual(["Create Mail", "Reply", "Reply All", "Forward", "Send/Receive", "Contacts",
      "Windows Calendar"]);
    for (const [t, i] of m.toolbar) expect(i, t).toMatch(/^vista:/);
    for (const i of m.folders) expect(i).toMatch(/^vista:/);
    expect(m.preview).toBe(true);
  }
  expect(errors).toEqual([]);
});
