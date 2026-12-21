// The retro pack gem in a browser, as its requirement's test cases name it: the pack's examples and element
// samples are rendered through the gallery page (pages/packs.html) and checked through computed styles and
// geometry. Expected colours are written by hand from the requirement's clauses.
import { expect, test } from "@playwright/test";
import { open, renderPack } from "./gallery-helpers.mjs";
import { rgbs } from "./retro-helpers.mjs";

// gem: the Atari ST's medium-resolution palette (R-PACK-022.C3) and its monochrome high resolution (dark)
const ST_GREEN = "rgb(0, 224, 0)";
const ST_BLACK = "rgb(0, 0, 0)";
const ST_WHITE = "rgb(255, 255, 255)";

/** Geometry and computed styles of the gem samples (Elements tab) or examples (Examples tab), read in the page. */
function readGem() {
  const box = (e) => e && (({ left, right, top, bottom }) => ({ left, right, top, bottom }))(e.getBoundingClientRect());
  const css = (e, pseudo) => {
    if (!e) return null;
    const s = getComputedStyle(e, pseudo);
    return { bg: s.backgroundColor, image: s.backgroundImage, fg: s.color, border: s.borderTopColor,
      borderWidth: parseFloat(s.borderTopWidth), shadow: s.boxShadow, ...box(e) };
  };
  const root = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`)?.shadowRoot;
  const sample = (name) => document.querySelector(`.element[data-name="${name}"] mockitdown-mockup`)?.shadowRoot;
  const desktopParts = (r) => {
    const desk = r?.querySelector('.mkd-canvas[data-el="Desktop"]');
    if (!desk) return null;
    const windows = [...desk.querySelectorAll('.mkd-card[data-el="Window"], .mkd-card[data-el="ControlPanel"]')].map((w) => ({
      el: w.dataset.el, title: w.querySelector(".mkd-card__title")?.textContent, inactive: w.dataset.state === "inactive",
      mover: css(w.querySelector(":scope > .mkd-card__header")), info: w.querySelector('[data-el="InfoLine"]')?.textContent ?? null,
      ...box(w) }));
    return {
      desktop: css(desk),
      menubar: css(desk.querySelector('.mkd-toolbar[data-el="MenuBar"]')),
      titles: [...desk.querySelectorAll('.mkd-toolbar[data-el="MenuBar"] .mkd-menu__trigger')].map((t) => t.textContent.trim()),
      drives: [...desk.querySelectorAll(':scope > .mkd-label[data-el="DriveIcon"]')].map((d) => ({
        letter: d.dataset.kind, label: d.querySelector(".mkd-label__title")?.textContent, ...box(d) })),
      trash: box(desk.querySelector(':scope > .mkd-label[data-el="TrashIcon"]')),
      icons: [...desk.querySelectorAll(".mkd-card .mkd-label")].map((l) => l.dataset.el),
      windows,
    };
  };
  const alert = sample("Alert");
  const selector = sample("ItemSelector");
  const menu = sample("MenuTitle");
  return {
    sampleDesktop: desktopParts(sample("Desktop")),
    alertButtons: [...(alert?.querySelectorAll(".mkd-dialog__actions .mkd-button") ?? [])].map((b) => ({
      variant: b.dataset.variant, width: parseFloat(getComputedStyle(b).borderTopWidth) })),
    alertIcon: alert?.querySelector(".mkd-dialog__icon svg")?.getAttribute("data-icon") ?? null,
    selector: selector && {
      title: selector.querySelector(".mkd-dialog__title")?.textContent,
      fields: [...selector.querySelectorAll(".mkd-field__label")].map((l) => l.textContent),
      list: selector.querySelectorAll(".mkd-list .mkd-listitem").length,
      buttons: [...selector.querySelectorAll(".mkd-button")].map((b) => b.textContent.trim()),
    },
    popup: css(menu?.querySelector(".mkd-menu__popup")),
    disabled: css(menu?.querySelector('.mkd-menuitem[data-state="disabled"]'), "::after"),
    desktop: desktopParts(root("gem-desktop")),
    running: desktopParts(root("gem-running")),
    basic: root("gem-basic") && { buttons: root("gem-basic").querySelectorAll(".mkd-button").length },
  };
}

test("TC-1: gem shows the GEM Desktop in the Atari ST's medium-resolution colours (R-PACK-022 C3–C7)", async ({ page }) => {
  test.setTimeout(120_000);
  const errors = await open(page, "#pack=gem");
  const summary = await renderPack(page, "gem");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  // C9, R-PACK-008.C10: the pack's own examples first: the desktop, then the desktop with applications running
  expect(summary.patterns.slice(0, 3)).toEqual(["gem-desktop", "gem-running", "gem-basic"]);
  const samples = await page.evaluate(readGem);
  await page.evaluate(() => window.packGallery.tab("examples"));
  const ex = await page.evaluate(readGem);

  // C4: the green desktop, the drives A and B labelled FLOPPY DISK down the top left, the trash can at the bottom left
  for (const d of [ex.desktop, samples.sampleDesktop]) {
    expect(d.desktop.bg).toBe(ST_GREEN);
    expect(d.drives.map((x) => [x.letter, x.label])).toEqual([["A", "FLOPPY DISK"], ["B", "FLOPPY DISK"]]);
    const [a, b] = d.drives;
    expect(a.left - d.desktop.left).toBeLessThan(24);
    expect(b.left - d.desktop.left).toBeLessThan(24);
    expect(a.top - d.menubar.bottom).toBeLessThan(24);
    expect(b.top).toBeGreaterThanOrEqual(a.bottom);
    expect(d.trash.left - d.desktop.left).toBeLessThan(24);
    expect(d.desktop.bottom - d.trash.bottom).toBeLessThan(24);
    expect(d.trash.top).toBeGreaterThan((d.desktop.top + d.desktop.bottom) / 2);
  }

  // C5: the white menu bar with Desk, File, View and Options; an open menu a white box with a black border and a
  // one-point shadow, a disabled item under a grey dither
  expect(ex.desktop.menubar.bg).toBe(ST_WHITE);
  expect(ex.desktop.titles).toEqual(["Desk", "File", "View", "Options"]);
  expect(samples.popup.bg).toBe(ST_WHITE);
  expect(samples.popup.border).toBe(ST_BLACK);
  expect(samples.popup.shadow).toContain("rgb(0, 0, 0) 1px 2px 0px");
  expect(samples.disabled.image).toContain("repeating-conic-gradient");

  // C6: the active window's mover dithered black and white, an inactive one plain white; the info line under the title
  const active = ex.desktop.windows.find((w) => !w.inactive);
  const inactive = ex.desktop.windows.find((w) => w.inactive);
  expect(rgbs(active.mover.image)).toEqual(expect.arrayContaining([ST_BLACK, ST_WHITE]));
  expect(inactive.mover.image).toBe("none");
  expect(inactive.mover.bg).toBe(ST_WHITE);
  expect(active.info).toMatch(/bytes used in \d+ items?\./);
  expect(ex.desktop.icons).toEqual(expect.arrayContaining(["FolderIcon", "ProgramIcon", "FileIcon"]));

  // C7: the alert's icon and its default exit button with a thicker border than the other
  expect(samples.alertIcon).toBe("gem:exclamation");
  const def = samples.alertButtons.find((b) => b.variant === "primary");
  const other = samples.alertButtons.find((b) => b.variant !== "primary");
  expect(def.width).toBeGreaterThan(other.width);
  // C7: the item selector: its title, the Directory and Selection fields, the file list, OK and Cancel
  expect(samples.selector.title).toBe("ITEM SELECTOR");
  expect(samples.selector.fields).toEqual(expect.arrayContaining(["Directory:", "Selection:"]));
  expect(samples.selector.list).toBeGreaterThanOrEqual(4);
  expect(samples.selector.buttons).toEqual(expect.arrayContaining(["OK", "Cancel"]));

  // C3 dark: the monochrome high resolution, black on white windows over a grey dither desktop
  await page.selectOption("#appearance", "dark");
  await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
  const dark = await page.evaluate(readGem);
  expect(rgbs(dark.desktop.desktop.image)).toEqual(expect.arrayContaining([ST_BLACK, ST_WHITE]));
  expect(dark.desktop.menubar.bg).toBe(ST_WHITE);
  expect(dark.desktop.windows.find((w) => w.inactive).mover.bg).toBe(ST_WHITE);
  expect(errors).toEqual([]);
});

test("TC-1: gem shows applications running: a word processor with the Control Panel, and a BASIC editor (R-PACK-022 C9, R-PACK-008 C10)", async ({ page }) => {
  test.setTimeout(120_000);
  const errors = await open(page, "#pack=gem&tab=examples");
  const summary = await renderPack(page, "gem");
  expect(summary.errors).toEqual([]);
  await page.evaluate(() => window.packGallery.tab("examples"));
  const s = await page.evaluate(readGem);
  // the word processor owns the menu bar; its document window and the Control Panel accessory over the green desktop
  expect(s.running.desktop.bg).toBe(ST_GREEN);
  expect(s.running.titles).toEqual(expect.arrayContaining(["Desk", "File", "Block", "Style"]));
  expect(s.running.drives).toEqual([]);
  const doc = s.running.windows.find((w) => w.el === "Window");
  const panel = s.running.windows.find((w) => w.el === "ControlPanel");
  expect(doc.title).toBe("A:\\LETTER.DOC");
  expect(doc.inactive).toBe(true);
  expect(panel.inactive).toBe(false);
  // every window inside the screen, under the menu bar
  for (const w of s.running.windows) {
    expect(w.top).toBeGreaterThanOrEqual(s.running.menubar.bottom - 1);
    expect(w.right).toBeLessThanOrEqual(s.running.desktop.right + 1);
    expect(w.bottom).toBeLessThanOrEqual(s.running.desktop.bottom + 1);
  }
  // the BASIC editor's function-key buttons
  expect(s.basic.buttons).toBeGreaterThanOrEqual(10);
  expect(errors).toEqual([]);
});

// #251: an alert given a title and a message shows both, the title as the first line beside the icon, the message under it.
test("TC-1: a gem alert shows its title and its message (R-PACK-022 C7)", async ({ page }) => {
  const errors = await open(page);
  const read = await page.evaluate(async () => {
    const m = document.createElement("mockitdown-mockup");
    m.setAttribute("pack", "gem");
    m.setAttribute("device", "fit");
    m.setAttribute("caption", "false");
    m.code = 'Alert("Weather", message: "A storm warning moves the event.", icon: "stop", inline: true)';
    document.body.append(m);
    await m.rendered;
    const r = m.shadowRoot;
    const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
    const part = (sel) => { const e = r.querySelector(`.mkd-dialog[data-variant="alert"] ${sel}`); return e && { text: e.textContent.trim(), ...box(e) }; };
    const out = { title: part(".mkd-dialog__title"), message: part(".mkd-dialog__message"), icon: part(".mkd-dialog__icon") };
    m.remove();
    return out;
  });
  expect(read.title.text).toBe("Weather");
  expect(read.message.text).toBe("A storm warning moves the event.");
  expect(read.message.height).toBeGreaterThan(0);
  expect(read.message.top).toBeGreaterThanOrEqual(read.title.bottom - 1);
  expect(Math.abs(read.message.left - read.title.left)).toBeLessThan(2);
  expect(read.title.left).toBeGreaterThan(read.icon.right);
  expect(errors).toEqual([]);
});
