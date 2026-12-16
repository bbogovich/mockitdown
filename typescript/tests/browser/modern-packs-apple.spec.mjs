// The modern operating-system packs' system examples in a browser (R-PACK-008 TC-2 steps 18 to 22), here the macOS and iOS: the pack's
// own examples are rendered through the gallery page (pages/packs.html) and checked through computed styles and
// geometry. A modern pack has no period (ADR-25.C2). Expected values are written by hand from the clauses.
import { expect, test } from "@playwright/test";
import { open, renderPack } from "./gallery-helpers.mjs";
import { wideLetters, wideLettersLoaded } from "./wide-fonts.mjs";

/** The second run of a test that is also made with the letters a Linux reader sees (R-WEB-005.C7). */
const WIDE = ", in a Linux reader's wider letters";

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
  const IOS = [...HOME, "swiftui-iphone-running", "swiftui-iphone-safari"];
  // each platform's entry: its app examples first, then the system's own in index order (R-PACK-047.C7)
  const first = {
    macos: ["swiftui-mac", ...MAC],
    ios: ["swiftui-iphone-list", "swiftui-iphone-detail", "swiftui-ipad", "swiftui-iphone-desktop", "swiftui-iphone-running",
      "swiftui-iphone-safari", "swiftui-ipad-desktop"],
  };
  const inside = (b, s, at) => {
    expect(b.left, at).toBeGreaterThanOrEqual(s.left - 0.5);
    expect(b.right, at).toBeLessThanOrEqual(s.right + 0.5);
    expect(b.top, at).toBeGreaterThanOrEqual(s.top - 0.5);
    expect(b.bottom, at).toBeLessThanOrEqual(s.bottom + 0.5);
  };
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    const s = {};
    for (const [platform, ids] of Object.entries({ macos: MAC, ios: IOS })) {
      const summary = await renderPack(page, "swiftui", platform);
      expect(summary.errors).toEqual([]);
      expect(summary.empty).toEqual([]);
      expect(summary.patterns.slice(0, first[platform].length)).toEqual(first[platform]);
      await page.evaluate(() => window.packGallery.tab("examples"));
      Object.assign(s, await page.evaluate(readAppleSystems, ids));
    }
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
