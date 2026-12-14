// IT-55: the resizable split between the designer's outline and gallery (R-TOOL-003.C2, C3, C23, TC-5)
// in a browser, on pages/designer.html in a 1280 x 800 window. The expected positions are worked out
// here from the column's height: the outline and the gallery share what the 5 px resizer leaves, each
// at least 80 px.
import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 1280, height: 800 } });

const D = "#designer";
const SPLIT = `${D} [part="split-resizer"]`;
const EDGE = 5;
const MIN = 80;

async function open(page) {
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto("/pages/designer.html");
  await page.waitForFunction(() => window.mockitdownDemo === "rendered");
  return errors;
}

/** The left column's geometry, `layout.left.split` and the resizer's aria values. */
const read = (page) => page.evaluate(() => {
  const d = document.querySelector("#designer");
  const box = (sel) => d.shadowRoot.querySelector(sel).getBoundingClientRect();
  const [column, outline, edge, gallery] = [".mkd-designer__left", ".mkd-designer__outline", '[part="split-resizer"]', ".mkd-designer__gallery"].map(box);
  const aria = (n) => Number(d.shadowRoot.querySelector('[part="split-resizer"]').getAttribute(`aria-${n}`));
  return {
    column: column.height, top: column.top, bottom: column.bottom,
    outline: outline.height, gallery: gallery.height,
    edge: { x: edge.x + edge.width / 2, y: edge.y + edge.height / 2, width: edge.width, height: edge.height, top: edge.top, bottom: edge.bottom },
    outlineBottom: outline.bottom, galleryTop: gallery.top,
    split: d.layout.left.split, now: aria("valuenow"), min: aria("valuemin"), max: aria("valuemax"),
  };
});

const setLayout = (page, layout) => page.evaluate((l) => { document.querySelector("#designer").layout = l; }, layout);
const setHeight = (page, height) => page.evaluate((h) => { document.querySelector("#designer").style.cssText = h && `flex:none;min-height:0;height:${h}`; }, height);

/** Drag the split by `dy` from its centre, in steps. */
async function drag(page, dy) {
  const { edge } = await read(page);
  await page.mouse.move(edge.x, edge.y);
  await page.mouse.down();
  await page.mouse.move(edge.x, edge.y + dy, { steps: 5 });
  await page.mouse.up();
}

/** The aria values say what is shown: the outline's share in percent, between those the limits allow. */
function expectAria(r) {
  const h = r.column - EDGE;
  expect(r.now).toBe(Math.round((r.outline / h) * 100));
  expect(r.min).toBe(Math.round((MIN / h) * 100));
  expect(r.max).toBe(Math.round(((h - MIN) / h) * 100));
}

test("TC-5: the split between the outline and the gallery — half, dragged, by key, its limits, set by a host, kept (C2, C3, C23)", async ({ page }) => {
  const errors = await open(page);
  const split = page.locator(SPLIT);
  await expect(split).toHaveCount(1);
  await expect(split).toHaveAttribute("role", "separator");
  await expect(split).toHaveAttribute("aria-orientation", "horizontal");
  await expect(split).toHaveAttribute("tabindex", "0");
  await expect(split).toHaveAccessibleName("Resize the outline and the gallery");
  await expect(split).toHaveCSS("cursor", "row-resize");

  // C2: between the outline and the gallery, at half the column.
  const start = await read(page);
  expect(start.split).toBe(0.5);
  expect(start.edge.height).toBe(EDGE);
  expect(start.edge.width).toBe(240);
  expect(start.edge.y).toBeCloseTo(start.top + start.column / 2, 0);
  expect(start.outlineBottom).toBeCloseTo(start.edge.top, 1);
  expect(start.galleryTop).toBeCloseTo(start.edge.bottom, 1);
  expect(start.outline).toBeCloseTo(start.gallery, 1);
  expectAria(start);
  expect(start.now).toBe(50);

  // Dragged up by 100: the outline loses them, the gallery gains them.
  await drag(page, -100);
  const up = await read(page);
  expect(up.outline).toBeCloseTo(start.outline - 100, 0);
  expect(up.gallery).toBeCloseTo(start.gallery + 100, 0);
  expect(up.split).toBeCloseTo((start.outline - 100) / (start.column - EDGE), 3);
  expectAria(up);

  // Down and Up on the focused resizer: 16 px each; other keys do nothing.
  await split.focus();
  await page.keyboard.press("ArrowDown");
  const down = await read(page);
  expect(down.edge.y).toBeCloseTo(up.edge.y + 16, 0);
  expectAria(down);
  await page.keyboard.press("ArrowUp");
  expect((await read(page)).edge.y).toBeCloseTo(up.edge.y, 0);
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("ArrowRight");
  expect((await read(page)).edge.y).toBeCloseTo(up.edge.y, 0);

  // To the top and the bottom: 80 px stay.
  await drag(page, -1000);
  const top = await read(page);
  expect(top.outline).toBeCloseTo(MIN, 1);
  expect(top.now).toBe(top.min);
  await split.focus();
  await page.keyboard.press("ArrowUp");
  expect((await read(page)).outline).toBeCloseTo(MIN, 1);
  await drag(page, 1000);
  const bottom = await read(page);
  expect(bottom.gallery).toBeCloseTo(MIN, 1);
  expect(bottom.now).toBe(bottom.max);
  expectAria(bottom);

  // C3: set by a host, in part; out of range clamped; anything else ignored.
  await setLayout(page, { left: { split: 0.25 } });
  const quarter = await read(page);
  expect(quarter.split).toBe(0.25);
  expect(quarter.outline).toBeCloseTo((quarter.column - EDGE) / 4, 1);
  expect(await page.evaluate(() => document.querySelector("#designer").layout)).toEqual({
    left: { size: 240, collapsed: false, split: 0.25 }, right: { size: 260, collapsed: false },
  });
  await setLayout(page, { left: { split: 2 } });
  const high = await read(page);
  expect(high.gallery).toBeCloseTo(MIN, 1);
  expect(high.split).toBeCloseTo(1 - MIN / (high.column - EDGE), 5);
  await setLayout(page, { left: { split: -1 } });
  const low = await read(page);
  expect(low.outline).toBeCloseTo(MIN, 1);
  expect(low.split).toBeCloseTo(MIN / (low.column - EDGE), 5);
  for (const bad of [NaN, "0.7", null]) await setLayout(page, { left: { split: bad } });
  expect((await read(page)).split).toBe(low.split);

  // Collapsed and expanded, through Preview and back, and as the panel gets wider: kept.
  await setLayout(page, { left: { split: 0.3 } });
  const toggle = page.locator(`${D} .mkd-designer__toggle[data-panel="left"]`);
  await toggle.click();
  await expect(split).toBeHidden();
  await toggle.click();
  await expect(split).toBeVisible();
  expect(await read(page)).toMatchObject({ split: 0.3, now: 30 });
  await page.evaluate(() => { document.querySelector("#designer").mode = "preview"; });
  await expect(split).toBeHidden();
  await page.evaluate(() => { document.querySelector("#designer").mode = "design"; });
  await setLayout(page, { left: { size: 400 } });
  const wide = await read(page);
  expect(wide.split).toBe(0.3);
  expect(wide.edge.width).toBe(400);
  expect(wide.outline).toBeCloseTo((wide.column - EDGE) * 0.3, 1);
  expect(errors).toEqual([]);
});

test("TC-5: a layout saved before the split was there keeps the split, and one set while collapsed shows when expanded (C3, C23)", async ({ page }) => {
  const errors = await open(page);
  await setLayout(page, { left: { size: 300, collapsed: false }, right: { size: 200, collapsed: false } });
  expect(await read(page)).toMatchObject({ split: 0.5, now: 50 });
  await setLayout(page, { left: { split: 0.7 } });
  await setLayout(page, { left: { size: 300, collapsed: false }, right: { size: 200, collapsed: false } });
  expect((await read(page)).split).toBe(0.7);

  // A collapsed column has no height to measure: the value is kept to 0..1, the panes to 80 px when shown.
  await setLayout(page, { left: { collapsed: true, split: 0.4 } });
  await setLayout(page, { left: { collapsed: false } });
  expect((await read(page)).split).toBe(0.4);
  await setLayout(page, { left: { collapsed: true } });
  await setLayout(page, { left: { split: 2 } });
  expect((await read(page)).split).toBe(1);
  await setLayout(page, { left: { collapsed: false } });
  await expect.poll(async () => (await read(page)).now).toBeGreaterThan(50);
  const shown = await read(page);
  expect(shown.gallery).toBeCloseTo(MIN, 1);
  expectAria(shown);
  // A key moves the boundary from where it is shown.
  await page.locator(SPLIT).focus();
  await page.keyboard.press("ArrowUp");
  expect((await read(page)).gallery).toBeCloseTo(MIN + 16, 0);

  // A designer given its layout before it is in the page.
  const early = await page.evaluate(() => {
    const d = document.createElement("mockitdown-designer");
    d.layout = { left: { split: 0.3 } };
    return d.layout.left;
  });
  expect(early).toEqual({ size: 240, collapsed: false, split: 0.3 });
  expect(errors).toEqual([]);
});

test("TC-5: the split follows the column's height and is kept; without room for 80 px each, half and half (C23)", async ({ page }) => {
  const errors = await open(page);
  await setLayout(page, { left: { split: 0.2 } });
  const before = await read(page);
  expect(before.outline).toBeCloseTo((before.column - EDGE) * 0.2, 1);

  // Shorter: 0.2 would leave the outline less than 80 px, so 80 are shown, and the split is kept.
  await setHeight(page, "300px");
  await expect.poll(async () => (await read(page)).now).toBeGreaterThan(20);
  const short = await read(page);
  expect(short.outline).toBeCloseTo(MIN, 1);
  expect(short.split).toBe(0.2);
  expectAria(short);

  // No room for 80 px each: half and half inside the column; a drag, a key and a host change nothing shown.
  await setHeight(page, "170px");
  await expect.poll(async () => (await read(page)).now).toBe(50);
  const tiny = await read(page);
  expect(tiny.column).toBeLessThan(2 * MIN + EDGE);
  expect(tiny.outline).toBeCloseTo(tiny.gallery, 1);
  expect(tiny.outline + tiny.gallery + EDGE).toBeCloseTo(tiny.column, 1);
  expect([tiny.min, tiny.max]).toEqual([50, 50]);
  await drag(page, 20);
  await page.locator(SPLIT).focus();
  await page.keyboard.press("ArrowDown");
  expect(await read(page)).toMatchObject({ split: 0.2, now: 50 });
  await setLayout(page, { left: { split: 0.25 } });
  expect(await read(page)).toMatchObject({ split: 0.25, now: 50 });

  // High again: the split that was asked for.
  await setHeight(page, "");
  await expect.poll(async () => (await read(page)).now).toBe(25);
  const after = await read(page);
  expect(after.column).toBeCloseTo(before.column, 1);
  expect(after.outline).toBeCloseTo((after.column - EDGE) * 0.25, 1);
  expect(errors).toEqual([]);
});

test("TC-5: a drag of the split selects no text, follows the pointer back inside its limits and ends with the press (C23)", async ({ page }) => {
  const errors = await open(page);
  const start = await read(page);
  await page.mouse.move(start.edge.x, start.edge.y);
  await page.mouse.down();
  await page.mouse.move(start.edge.x + 500, start.bottom + 200, { steps: 5 });
  expect((await read(page)).gallery).toBeCloseTo(MIN, 1);
  expect(await page.evaluate(() => String(getSelection()))).toBe("");
  // Back to 40 below the start: the boundary is under the pointer again, not offset by the overshoot.
  await page.mouse.move(start.edge.x, start.edge.y + 40, { steps: 5 });
  expect((await read(page)).edge.y).toBeCloseTo(start.edge.y + 40, 0);
  await page.mouse.up();
  await page.mouse.move(start.edge.x, start.edge.y - 60, { steps: 3 });
  expect((await read(page)).edge.y).toBeCloseTo(start.edge.y + 40, 0);
  // The right button drags nothing.
  const now = await read(page);
  await page.mouse.move(now.edge.x, now.edge.y);
  await page.mouse.down({ button: "right" });
  await page.mouse.move(now.edge.x, now.edge.y - 60, { steps: 3 });
  await page.mouse.up({ button: "right" });
  expect((await read(page)).edge.y).toBeCloseTo(now.edge.y, 0);
  expect(errors).toEqual([]);
});
