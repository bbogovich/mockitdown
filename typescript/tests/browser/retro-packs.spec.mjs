// The retro packs in a browser, one test per pack (R-PACK-020 …, TC-1 step 3): the pack's gallery example
// and element samples are rendered through the gallery page (pages/packs.html) and checked through computed
// styles and geometry. Expected colours are written by hand from the requirement's clauses.
import { expect, test } from "@playwright/test";
import { open, renderPack } from "./gallery-helpers.mjs";

const BLUE = "rgb(84, 84, 252)";
const CYAN = "rgb(84, 252, 252)";
const GREEN = "rgb(84, 252, 84)";
const YELLOW = "rgb(252, 252, 84)";
const RED = "rgb(252, 84, 84)";
const WHITE = "rgb(252, 252, 252)";

/** Computed styles of the parts of the win1 example and samples, read in the page. */
function readWin1() {
  const style = (e) => (e ? getComputedStyle(e) : null);
  const pick = (e) => {
    const s = style(e);
    return s && { bg: s.backgroundColor, image: s.backgroundImage, size: s.backgroundSize, fg: s.color,
      border: s.borderTopColor, box: (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect()) };
  };
  const example = document.querySelector('.pattern[data-pattern="win1-calendar-cardfile"] mockitdown-mockup')?.shadowRoot;
  const sample = (name) => document.querySelector(`.element[data-name="${name}"] mockitdown-mockup`)?.shadowRoot;
  const ex = (sel) => pick(example?.querySelector(sel));
  const windows = [...(example?.querySelectorAll('.mkd-card[data-el="Window"]') ?? [])];
  const active = windows.find((w) => w.dataset.variant !== "inactive");
  const inactive = windows.find((w) => w.dataset.variant === "inactive");
  const vs = sample("VScrollBar");
  return {
    menubar: ex('.mkd-toolbar[data-el="MenuBar"]'),
    menubarItem: ex('.mkd-toolbar[data-el="MenuBar"] .mkd-button__label, .mkd-toolbar[data-el="MenuBar"] .mkd-button'),
    activeCaption: pick(active?.querySelector(":scope > .mkd-card__header")),
    activeTitle: pick(active?.querySelector(".mkd-card__titles")),
    inactiveCaption: pick(inactive?.querySelector(":scope > .mkd-card__header")),
    inactiveTitle: pick(inactive?.querySelector(".mkd-card__titles")),
    desktop: ex('.mkd-vstack[data-el="Desktop"]'),
    iconArea: ex('.mkd-hstack[data-el="IconArea"]'),
    track: pick(example?.querySelector('.mkd-slider[data-orientation="vertical"] .mkd-slider__track')),
    thumb: pick(example?.querySelector('.mkd-slider[data-orientation="vertical"] .mkd-slider__thumb')),
    sampleTrack: pick(vs?.querySelector(".mkd-slider__track")),
    selectedDay: ex('.mkd-calendar__day[aria-selected="true"]'),
    popup: pick(sample("PopupMenu")?.querySelector(".mkd-menu__popup")),
    popupHilite: pick(sample("PopupMenu")?.querySelector('.mkd-menuitem[data-selected="true"]')),
    sampleMenubar: pick(sample("MenuBar")?.querySelector('.mkd-toolbar[data-el="MenuBar"]')),
    sampleDesktop: pick(sample("Desktop")?.querySelector('.mkd-vstack[data-el="Desktop"]')),
    sampleIconArea: pick(sample("IconArea")?.querySelector('.mkd-hstack[data-el="IconArea"]')),
    sampleCard: pick(sample("IndexCard")?.querySelector(".mkd-card")),
    sampleStack: pick(sample("CardStack")?.querySelector('.mkd-zstack[data-el="CardStack"]')),
  };
}

/** The rgb() colours of a background-image, in order. */
const colours = (image) => image.match(/rgb\([^)]*\)/g) ?? [];

test("TC-1: win1 shows the Windows 1.0 default colours (R-PACK-020 C4–C7)", async ({ page }) => {
  test.setTimeout(120_000);
  const errors = await open(page, "#pack=win1");
  const summary = await renderPack(page, "win1");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  expect(summary.patterns.some((p) => p.startsWith("win1"))).toBe(true);
  await page.evaluate(() => window.packGallery.tab("examples"));
  const s = await page.evaluate(readWin1);

  // C6: yellow menu bars with black items; an open menu is a white box with a black border, its item inverted
  expect(s.menubar.bg).toBe(YELLOW);
  expect(s.menubar.fg).toBe("rgb(0, 0, 0)");
  expect(s.sampleMenubar.bg).toBe(YELLOW);
  expect(s.popup.bg).toBe(WHITE);
  expect(s.popup.border).toBe("rgb(0, 0, 0)");
  expect(s.popupHilite.bg).toBe("rgb(0, 0, 0)");
  expect(s.popupHilite.fg).toBe("rgb(255, 255, 255)");

  // C5: blue captions; the active one dotted black and white, the title white on a black field
  expect(s.activeCaption.bg).toBe(BLUE);
  expect(colours(s.activeCaption.image)).toEqual(expect.arrayContaining(["rgb(0, 0, 0)", "rgb(255, 255, 255)"]));
  expect(s.activeTitle.bg).toBe("rgb(0, 0, 0)");
  expect(s.activeTitle.fg).toBe("rgb(255, 255, 255)");
  expect(s.inactiveCaption.bg).toBe(BLUE);
  expect(s.inactiveCaption.image).toBe("none");
  expect(s.inactiveTitle.bg).toBe("rgb(0, 0, 0)");
  // the title field sits centred in its caption
  const mid = (b) => (b.left + b.right) / 2;
  expect(Math.abs(mid(s.activeTitle.box) - mid(s.activeCaption.box))).toBeLessThan(3);

  // C4: one-pixel checkerboards: the desktop blue and cyan, the icon area cyan and green
  for (const d of [s.desktop, s.sampleDesktop]) {
    expect(colours(d.image)).toEqual(expect.arrayContaining([BLUE, CYAN]));
    expect(d.size).toBe("2px 2px");
  }
  for (const d of [s.iconArea, s.sampleIconArea]) {
    expect(colours(d.image)).toEqual(expect.arrayContaining([CYAN, GREEN]));
    expect(d.size).toBe("2px 2px");
  }
  // the icon area runs along the bottom, under the tiled windows
  expect(s.iconArea.box.top).toBeGreaterThanOrEqual(s.activeCaption.box.bottom);

  // C7: red scroll track, white thumb outlined in black; a selected calendar cell inverted
  expect(s.track.bg).toBe(RED);
  expect(s.sampleTrack.bg).toBe(RED);
  expect(s.thumb.bg).toBe(WHITE);
  expect(s.thumb.border).toBe("rgb(0, 0, 0)");
  expect(s.selectedDay.bg).toBe("rgb(0, 0, 0)");
  expect(s.selectedDay.fg).toBe("rgb(255, 255, 255)");

  // C8: the index card is white; the card stack stands on the blue application workspace
  expect(s.sampleCard.bg).toBe(WHITE);
  expect(s.sampleStack.bg).toBe(BLUE);
  expect(errors).toEqual([]);
});
