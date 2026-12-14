// IT-58: drag and drop onto the outline and the view (R-TOOL-005) in the composite designer of
// pages/designer.html, which opens the hand-written fixtures/drag-sample.mkdesign: "Drop" (base) holds
// a VStack of Text("First"), Text("Second") and HStack #row of Button("Left") and Button("Right").
// The drags are real pointer drags (page.mouse); Playwright's CSS locators pierce open shadow roots.
//
// The code expected after each drop, the drop positions and the refusal sentences were written by
// hand from the fixture before the drag and drop existed (the inserted calls rewritten by hand from
// shared/reference/base.json's samples for R-TOOL-006, #31): the frame refusal is R-PACK-016.C6's own
// example, the subtree refusal the session's sentence for a move into one of its own descendants.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { expect, test } from "@playwright/test";

const HERE = dirname(fileURLToPath(import.meta.url));
const SAMPLE = readFileSync(join(HERE, "fixtures", "drag-sample.mkdesign"), "utf8");
const FRAME_IN_HSTACK = "A frame cannot be placed inside a horizontal stack";
const CODE = 'VStack {\n  Text("First")\n  Text("Second")\n  HStack {\n    Button("Left")\n    Button("Right")\n  }.id("row")\n}\n';
const AFTER_VIEW_DROP = 'VStack {\n  Text("First")\n  Text("Content")\n  Text("Second")\n  HStack {\n    Button("Left")\n    Button("Right")\n  }.id("row")\n}\n';
const AFTER_BEFORE = 'VStack {\n  Text("First")\n  Text("Second")\n  Text("Content")\n  HStack {\n    Button("Left")\n    Button("Right")\n  }.id("row")\n}\n';
const AFTER_INSIDE = 'VStack {\n  Text("First")\n  Text("Second")\n  Text("Content")\n  HStack {\n    Button("Left")\n    Button("Right")\n    Divider()\n  }.id("row")\n}\n';
const AFTER_AFTER = 'VStack {\n  Text("First")\n  Text("Second")\n  Text("Content")\n  HStack {\n    Button("Left")\n    Button("Right")\n    Divider()\n  }.id("row")\n  Text("Content")\n}\n';
const AFTER_MOVE = 'VStack {\n  Text("First")\n  HStack {\n    Button("Left")\n    Button("Right")\n  }.id("row")\n  Text("Second")\n}\n';

const D = "#designer";
const card = (name) => `${D} mockitdown-gallery .mkd-gallery__card[data-element="${name}"]`;
const row = (page, text) => page.locator(`${D} mockitdown-outline [role="treeitem"]`, { hasText: text });
const inView = (ordinal) => `${D} mockitdown-editor [data-mkd-node="${ordinal}"]`;
const shield = "[data-mkd-drag-shield]";
const reason = "[data-mkd-drag-ghost] [data-mkd-drag-reason]";

/** Open the designer page, then the fixture in its designer; record the code changes. */
async function open(page) {
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto("/pages/designer.html");
  await page.waitForFunction(() => window.mockitdownDemo === "rendered");
  await page.evaluate(async (text) => {
    window.changes = [];
    document.addEventListener("mockitdown-change", (e) => {
      if (e.detail.kind === "code") window.changes.push(e.detail.code);
    });
    const d = document.querySelector("#designer");
    await d.open(text);
    await d.rendered;
  }, SAMPLE);
  return errors;
}

/** Clear the selection (the gallery then offers what the root accepts) and wait for the tools. */
async function settle(page, clear = true) {
  await page.evaluate(async (c) => {
    const d = document.querySelector("#designer");
    if (c) d.session.select([]);
    const r = d.shadowRoot;
    await Promise.all(["mockitdown-gallery", "mockitdown-outline", "mockitdown-editor"].map((t) => r.querySelector(t).rendered));
  }, clear);
}

const centre = (b) => ({ x: b.x + b.width / 2, y: b.y + b.height / 2 });

async function box(locator) {
  // An outline row is redrawn when the hovered node changes: scroll, then measure the current one.
  await locator.scrollIntoViewIfNeeded().catch(() => {});
  return locator.boundingBox();
}

/** Press on `from`, move past the drag threshold, then to `to`; the pointer stays down. */
async function dragTo(page, from, to) {
  await page.mouse.move(from.x, from.y);
  await page.mouse.down();
  await page.mouse.move(from.x + 8, from.y + 8, { steps: 2 });
  await page.mouse.move(to.x, to.y, { steps: 6 });
}

/** The position in a row's upper, middle or lower third. */
function third(b, which) {
  const f = which === "upper" ? 0.15 : which === "lower" ? 0.85 : 0.5;
  return { x: b.x + Math.min(40, b.width / 2), y: b.y + b.height * f };
}

const state = (page) => page.evaluate(() => {
  const s = document.querySelector("#designer").session;
  const tree = s.tree(s.active);
  const sel = s.selection.map((id) => tree.byId(id));
  return {
    code: s.code(s.active), changes: window.changes.length, ids: [...s.selection],
    selected: sel.map((n) => n.name), parent: sel[0]?.parent?.name ?? null,
    text: sel[0] ? tree.source.slice(sel[0].first, sel[0].span.end) : null,
  };
});

test("TC-1: a card dropped on the gap between a VStack's children inserts it there, selected, in one change; Esc cancels (C1, C3, C5, C6, V1)", async ({ page }) => {
  const errors = await open(page);
  await settle(page);
  const first = await box(page.locator(inView("n2")));
  const second = await box(page.locator(inView("n3")));
  const stack = await box(page.locator(inView("n1")));
  const gap = { x: first.x + first.width / 2, y: (first.y + first.height + second.y) / 2 };
  await dragTo(page, centre(await box(page.locator(card("Text")))), gap);

  // C3: the VStack is outlined and a horizontal bar marks the gap between its first and second child.
  const target = page.locator(`${D} mockitdown-editor .mkd-editor__drop`);
  await expect(target).toHaveCount(1);
  await expect(target).toHaveAttribute("data-refused", "false");
  const t = await target.boundingBox();
  expect(Math.abs(t.y - stack.y)).toBeLessThan(2);
  expect(Math.abs(t.height - stack.height)).toBeLessThan(2);
  const bar = page.locator(`${D} mockitdown-editor .mkd-editor__bar`);
  await expect(bar).toHaveAttribute("data-orientation", "horizontal");
  const b = await bar.boundingBox();
  expect(b.width).toBeGreaterThan(b.height);
  expect(b.y + b.height / 2).toBeGreaterThanOrEqual(first.y + first.height - 3);
  expect(b.y + b.height / 2).toBeLessThanOrEqual(second.y + 3);
  await expect(page.locator(shield)).toHaveCSS("cursor", "grabbing");
  await page.mouse.up();

  // C5, C6, V1: Text("Content") (its sample's call, R-TOOL-006.C1) is the stack's second child, selected, after exactly one change.
  await settle(page, false);
  let s = await state(page);
  expect(s.code).toBe(AFTER_VIEW_DROP);
  expect(s.selected).toEqual(["Text"]);
  expect(s.parent).toBe("VStack");
  expect(s.text).toBe('Text("Content")');
  expect(s.changes).toBe(1);
  await expect(page.locator(shield)).toHaveCount(0);
  await expect(page.locator(`${D} mockitdown-editor .mkd-editor__bar`)).toHaveCount(0);

  // C3: over the HStack the bar runs vertically, between its buttons; C6: Esc cancels the drag.
  await settle(page);
  const left = await box(page.locator(`${D} mockitdown-editor [data-mkd-node="n6"]`));
  const right = await box(page.locator(`${D} mockitdown-editor [data-mkd-node="n7"]`));
  await dragTo(page, centre(await box(page.locator(card("Text")))), { x: (left.x + left.width + right.x) / 2, y: left.y + left.height / 2 });
  await expect(page.locator(`${D} mockitdown-editor .mkd-editor__bar`)).toHaveAttribute("data-orientation", "vertical");
  await page.keyboard.press("Escape");
  await expect(page.locator(shield)).toHaveCount(0);
  await expect(page.locator(`${D} mockitdown-editor .mkd-editor__bar`)).toHaveCount(0);
  await page.mouse.up();
  s = await state(page);
  expect(s.code).toBe(AFTER_VIEW_DROP);
  expect(s.changes).toBe(1);
  expect(errors).toEqual([]);
});

test("TC-2: a card dropped in the upper, middle and lower third of an outline row goes before, inside and after it (C1, C2, C5)", async ({ page }) => {
  const errors = await open(page);
  const drops = [["Text", "upper", "before", AFTER_BEFORE], ["Divider", "middle", "inside", AFTER_INSIDE], ["Text", "lower", "after", AFTER_AFTER]];
  for (const [name, which, zone, expected] of drops) {
    await settle(page);
    const hstack = await box(row(page, "HStack"));
    await dragTo(page, centre(await box(page.locator(card(name)))), third(hstack, which));
    await expect(row(page, "HStack")).toHaveAttribute("data-drop", zone);
    await page.mouse.up();
    await settle(page, false);
    const s = await state(page);
    expect(s.code).toBe(expected);
    expect(s.selected).toEqual([name]);
    await expect(page.locator(`${D} mockitdown-outline [data-drop]`)).toHaveCount(0);
  }
  expect((await state(page)).changes).toBe(3);
  expect(errors).toEqual([]);
});

test("TC-2: refused positions show not-allowed and the reason and drop nothing; a row dragged after its sibling moves, its id kept (C1, C2, C4, C5)", async ({ page }) => {
  const errors = await open(page);
  await settle(page);

  // C4: a frame over the HStack's middle third: refused by the role rules.
  await dragTo(page, centre(await box(page.locator(card("NavigationSplitView")))), third(await box(row(page, "HStack")), "middle"));
  await expect(row(page, "HStack")).toHaveAttribute("data-drop", "inside refused");
  await expect(page.locator(shield)).toHaveCSS("cursor", "not-allowed");
  await expect(page.locator(reason)).toHaveText(FRAME_IN_HSTACK);
  await page.mouse.up();
  expect((await state(page)).code).toBe(CODE);

  // C4: the HStack row dragged onto its own child's row.
  await row(page, "HStack").locator(".mkd-outline__twisty").click();
  await expect(row(page, "Left")).toHaveCount(1);
  await dragTo(page, centre(await box(row(page, "HStack"))), third(await box(row(page, "Left")), "middle"));
  await expect(row(page, "Left")).toHaveAttribute("data-drop", "inside refused");
  await expect(page.locator(shield)).toHaveCSS("cursor", "not-allowed");
  await expect(page.locator(reason)).toHaveText("Cannot move HStack into one of its own descendants");
  await page.mouse.up();
  let s = await state(page);
  expect(s.code).toBe(CODE);
  expect(s.changes).toBe(0);

  // C1, C5: the Second row dropped in the HStack row's lower third moves after it, its node id kept.
  await settle(page);
  const id = await page.evaluate(() => document.querySelector("#designer").session.nodeFor("Drop", "n3"));
  await dragTo(page, centre(await box(row(page, "Second"))), third(await box(row(page, "HStack")), "lower"));
  await expect(row(page, "HStack")).toHaveAttribute("data-drop", "after");
  await page.mouse.up();
  await settle(page, false);
  s = await state(page);
  expect(s.code).toBe(AFTER_MOVE);
  expect(s.ids).toEqual([id]);
  expect(s.text).toBe('Text("Second")');
  expect(s.changes).toBe(1);
  expect(errors).toEqual([]);
});

// TC-3 (C13, #136). Chromium honours the sources' unprefixed `user-select: none` and starts no
// selection on them; Safari knows only `-webkit-user-select`, and there a drag selected the page's
// text. `selectable` takes the sources' own rule away, so that Chromium, too, would select (without the
// drag module's guard these drags select the outline, the toolbar and the page's paragraph), and
// `preselect` selects the page's paragraph first, which a drag must clear.
const ROOT_STYLE = "color-scheme: light; user-select: text;";

async function selectable(page) {
  await page.evaluate((style) => {
    document.documentElement.setAttribute("style", style);
    const r = document.querySelector("#designer").shadowRoot;
    for (const t of ["mockitdown-gallery", "mockitdown-outline"]) {
      const s = document.createElement("style");
      s.textContent = "[part=card],[part=row]{user-select:text!important}";
      r.querySelector(t).shadowRoot.append(s);
    }
  }, ROOT_STYLE);
}

const preselect = (page) => page.evaluate(() => document.getSelection().selectAllChildren(document.querySelector("header p")));

/** The selected text, whether it is a range, the root's computed `user-select` and its style attribute. */
const selection = (page) => page.evaluate(() => {
  const s = document.getSelection();
  return { text: s.toString(), range: s.type === "Range", root: getComputedStyle(document.documentElement).userSelect, style: document.documentElement.getAttribute("style") };
});
const NONE = { text: "", range: false, root: "none" };
const IDLE = { text: "", range: false, root: "text", style: ROOT_STYLE };

/** Whether a `selectstart` is let through in the page and in a component's shadow root (it does not leave one). */
const startable = (page, tag) => page.evaluate((t) => {
  const inside = document.querySelector("#designer").shadowRoot.querySelector(t).shadowRoot.querySelector("[part=card],[part=row]");
  return [document.querySelector("header p"), inside].map((el) => el.dispatchEvent(new Event("selectstart", { bubbles: true, cancelable: true })));
}, tag);

/** Drag slowly over the threshold, as a hand does, then along the points, checking that nothing is selected on the way. */
async function dragSelectingNothing(page, from, points) {
  await page.mouse.move(from.x, from.y);
  await page.mouse.down();
  expect((await selection(page)).root).toBe("none");
  for (let i = 1; i <= 6; i++) {
    await page.mouse.move(from.x + i, from.y);
    if (i < 4) await expect(page.locator(shield)).toHaveCount(0);
    else expect(await selection(page)).toMatchObject(NONE);
  }
  await expect(page.locator(shield)).toHaveCount(1);
  for (const p of points) {
    await page.mouse.move(p.x, p.y, { steps: 5 });
    expect(await selection(page)).toMatchObject(NONE);
  }
}

/** The points a drag passes: the outline's first row, the toolbar, the page's paragraph. */
async function across(page) {
  const list = [row(page, "VStack").first(), page.locator(`${D} [part="zoom"]`), page.locator("header p")];
  const out = [];
  for (const l of list) out.push(centre(await l.boundingBox()));
  return out;
}

/** Outside a drag the page's text is selected by the pointer as ever. */
async function expectTextSelects(page) {
  const p = await page.locator("header p").boundingBox();
  await page.mouse.move(p.x + 150, p.y + 12);
  await page.mouse.down();
  await page.mouse.move(p.x + 400, p.y + 12, { steps: 4 });
  await page.mouse.up();
  expect((await selection(page)).text.length).toBeGreaterThan(10);
  await page.evaluate(() => document.getSelection().removeAllRanges());
}

test("TC-3: a dragged card or outline row selects no text of the page and clears what was selected; text selects as before afterwards (C13)", async ({ page }) => {
  const errors = await open(page);
  await settle(page);
  await selectable(page);
  await expectTextSelects(page);

  // A card across the outline, the toolbar and the page's paragraph into the view, dropped there.
  await preselect(page);
  const first = await box(page.locator(inView("n2")));
  const second = await box(page.locator(inView("n3")));
  const gap = { x: first.x + first.width / 2, y: (first.y + first.height + second.y) / 2 };
  await dragSelectingNothing(page, centre(await box(page.locator(`${card("Divider")} .mkd-gallery__name`))), [...await across(page), gap]);
  await page.mouse.up();
  expect(await selection(page)).toEqual(IDLE);
  await settle(page, false);
  expect((await state(page)).code).toBe(CODE.replace('Text("First")\n', 'Text("First")\n  Divider()\n'));
  await expectTextSelects(page);
  await page.evaluate(() => document.querySelector("#designer").session.undo());

  // An outline row onto another row.
  await settle(page);
  await preselect(page);
  await dragSelectingNothing(page, centre(await box(row(page, "Second").locator(".mkd-outline__name"))),
    [...await across(page), third(await box(row(page, "HStack")), "lower")]);
  await page.mouse.up();
  expect(await selection(page)).toEqual(IDLE);
  await settle(page, false);
  expect((await state(page)).code).toBe(AFTER_MOVE);

  // Text fields and the code view select their text: a double-click selects a word.
  await page.evaluate(() => {
    const s = document.querySelector("#designer").session;
    s.select([s.nodeFor("Drop", "n2")]);
  });
  await settle(page, false);
  const word = (locator) => locator.evaluate((el) => el.value.slice(el.selectionStart, el.selectionEnd));
  const field = page.locator(`${D} mockitdown-inspector input`).filter({ visible: true }).first();
  await field.fill("Hello");
  await field.dblclick({ position: { x: 14, y: 10 } });
  expect(await word(field)).toBe("Hello");
  await page.locator(`${D} [data-mode="code"]`).click();
  const code = page.locator(`${D} mockitdown-code textarea`);
  await code.dblclick({ position: { x: 20, y: 12 } });
  expect(await word(code)).toBe("VStack");
  expect(errors).toEqual([]);
});

test("TC-3: a cancelled drag or press leaves nothing behind: Esc, a cancelled pointer, a lost focus, a lost release (C6, C7, C13)", async ({ page }) => {
  const errors = await open(page);
  await settle(page);
  await selectable(page);
  const pointer = (type) => page.evaluate((t) => document.body.dispatchEvent(new PointerEvent(t, { bubbles: true, pointerId: window.pressed, buttons: 0 })), type);
  await page.evaluate(() => window.addEventListener("pointerdown", (e) => { window.pressed = e.pointerId; }, true));
  const ends = {
    Escape: () => page.keyboard.press("Escape"),
    pointercancel: () => pointer("pointercancel"),
    blur: () => page.evaluate(() => window.dispatchEvent(new Event("blur"))),
    "a move with no button pressed": () => pointer("pointermove"),
  };
  for (const [how, end] of Object.entries(ends)) {
    for (const [tag, source] of [["mockitdown-gallery", page.locator(`${card("Divider")} .mkd-gallery__name`)], ["mockitdown-outline", row(page, "Second").locator(".mkd-outline__name")]]) {
      await test.step(how, async () => {
        await settle(page);
        await preselect(page);
        const points = await across(page);
        await dragSelectingNothing(page, centre(await box(source)), points);
        expect(await startable(page, tag)).toEqual([false, false]);
        await end();
        await expect(page.locator(shield)).toHaveCount(0);
        await expect(page.locator("[data-mkd-drag-ghost]")).toHaveCount(0);
        expect(await selection(page)).toEqual(IDLE);
        // The button is still down: moving on starts neither a drag nor a selection (after Esc, Safari
        // would start one, so `selectstart` stays cancelled until the release).
        expect(await startable(page, tag)).toEqual(how === "Escape" ? [false, false] : [true, true]);
        await page.mouse.move(points[0].x, points[0].y, { steps: 4 });
        expect(await selection(page)).toEqual(IDLE);
        await expect(page.locator(shield)).toHaveCount(0);
        await page.mouse.up();
        expect(await startable(page, tag)).toEqual([true, true]);

        // Pressed only, not yet a drag. (Esc does not end a press; its release does.)
        const at = centre(await box(source));
        await page.mouse.move(at.x, at.y);
        await page.mouse.down();
        expect((await selection(page)).root).toBe("none");
        if (how === "Escape") await page.mouse.up();
        else await end();
        expect(await selection(page)).toMatchObject({ root: "text", style: ROOT_STYLE });
        await page.mouse.up();
        await expectTextSelects(page);
      });
    }
  }
  const s = await state(page);
  expect(s.code).toBe(CODE);
  expect(s.changes).toBe(0);
  expect(errors).toEqual([]);
});

test("TC-3: a press released without moving focuses and clicks as before (C13)", async ({ page }) => {
  const errors = await open(page);
  await settle(page);
  expect(await page.evaluate(() => document.documentElement.getAttribute("style"))).toBe(null);

  // A row: selected, the tree focused. A card: focused; a double-click on it inserts (R-TOOL-004.C8).
  await row(page, "Second").locator(".mkd-outline__name").click();
  expect((await state(page)).text).toBe('Text("Second")');
  const focused = (tag) => page.evaluate((t) => {
    const a = document.querySelector("#designer").shadowRoot.querySelector(t).shadowRoot.activeElement;
    return a?.dataset.element ?? a?.getAttribute("role") ?? null;
  }, tag);
  expect(await focused("mockitdown-outline")).toBe("tree");
  await settle(page);
  const name = page.locator(`${card("Divider")} .mkd-gallery__name`);
  const at = centre(await box(name));
  await page.mouse.move(at.x, at.y);
  await page.mouse.down();
  expect(await focused("mockitdown-gallery")).toBe("Divider");
  await page.mouse.up();
  expect((await state(page)).changes).toBe(0);
  await name.dblclick();
  await settle(page, false);
  expect((await state(page)).changes).toBe(1);
  expect((await state(page)).selected).toEqual(["Divider"]);
  expect(await page.evaluate(() => document.documentElement.getAttribute("style"))).toBe(null);
  expect(errors).toEqual([]);
});
