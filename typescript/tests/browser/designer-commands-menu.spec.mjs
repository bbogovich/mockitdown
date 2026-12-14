// IT-80: the designer's commands menu (R-TOOL-003 TC-4: C19-C22, V2; R-EDIT-009.C8; F-22.AC7) on
// pages/designer.html, which opens pages/designer-sample.mkdesign with the Inbox mockup (base pack)
// active: a Commands button in the toolbar and the same menu on a right-click, Shift+F10 or the
// ContextMenu key in the canvas and the outline, every `session.commands` entry with its shortcut and
// enabled state, keyboard navigation, and the inline prompt of Wrap in Stack, Convert To… and Extract
// Component…. The expected codes are written by hand from the sample: the Inbox with its button
// converted to the base pack's other button element (IconButton, its label kept as its one positional
// argument) and with the button extracted into `struct Component1` before the first view statement.
import { expect, test } from "@playwright/test";

const D = "#designer";
const COMMANDS = `${D} [part="commands"]`;
const MENU = `${D} [part="command-menu"]`;
const PROMPT = `${D} [part="command-prompt"]`;
const FIELD = `${PROMPT} input`;
const ERROR = `${D} [part="command-error"]`;
const EDITOR = `${D} mockitdown-editor`;
const BUTTON = `${EDITOR} .mkd-editor__view [data-el="Button"]`;
const TREE = `${D} mockitdown-outline [role="tree"]`;

const INBOX = [
  "// The inbox, with its folders",
  'let folders = ["Alpha", "Beta", "Gamma"]',
  "",
  "VStack(spacing: 12) {",
  '  Text("Inbox").font(.title)',
  "  List {",
  "    Card {",
  '      Text("Quarterly report")',
  '      Button("Open") {}.id("open")',
  "    }",
  "    ForEach(folders) { name in",
  "      Text(name)",
  "    }",
  "  }",
  "}",
  "",
].join("\n");

const CONVERTED = INBOX.replace('      Button("Open") {}.id("open")', '      IconButton("Open") {}.id("open")');

const EXTRACTED = [
  "// The inbox, with its folders",
  'let folders = ["Alpha", "Beta", "Gamma"]',
  "",
  "struct Component1: View {",
  "  var body: some View {",
  '    Button("Open") {}.id("open")',
  "  }",
  "}",
  "",
  "VStack(spacing: 12) {",
  '  Text("Inbox").font(.title)',
  "  List {",
  "    Card {",
  '      Text("Quarterly report")',
  "      Component1()",
  "    }",
  "    ForEach(folders) { name in",
  "      Text(name)",
  "    }",
  "  }",
  "}",
  "",
].join("\n");

async function open(page) {
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto("/pages/designer.html");
  await page.waitForFunction(() => window.mockitdownDemo === "rendered");
  return errors;
}

const code = (page) => page.evaluate(() => {
  const s = document.querySelector("#designer").session;
  return s.code(s.active);
});

const mockups = (page) => page.evaluate(() => {
  const s = document.querySelector("#designer").session;
  return { names: s.document.mockups.map((m) => m.name), active: s.active };
});

/** The menu's entries as the session gives them, the shortcut as the menu shows it (Mod: ⌘ on macOS, Ctrl elsewhere). */
const expectedEntries = (page) => page.evaluate(() => {
  const mac = /Mac|iPhone|iPad/.test(navigator.platform);
  const show = (s) => (s === null ? "" : s.replace("Mod", mac ? "⌘" : "Ctrl").replace("ArrowUp", "↑").replace("ArrowDown", "↓"));
  return document.querySelector("#designer").session.commands.map((c) => ({ name: c.name, label: c.label, shortcut: show(c.shortcut), disabled: !c.enabled }));
});

/** The open menu's entries as shown. */
const shownEntries = (page) => page.evaluate(() => {
  const menu = document.querySelector("#designer").shadowRoot.querySelector('[part="command-menu"]');
  return [...menu.querySelectorAll('[role="menuitem"]')].map((el) => ({
    name: el.dataset.command,
    label: el.querySelector('[part="command-label"]').textContent,
    shortcut: el.querySelector('[part="command-shortcut"]')?.textContent ?? "",
    disabled: el.getAttribute("aria-disabled") === "true",
  }));
});

/** The name of the menu entry that has the focus, or null. */
const focusedEntry = (page) => page.evaluate(() => {
  const a = document.querySelector("#designer").shadowRoot.activeElement;
  return a?.getAttribute("role") === "menuitem" ? a.dataset.command : null;
});

/** The suggestions of the open prompt's field. */
const suggestions = (page) => page.evaluate(() => {
  const root = document.querySelector("#designer").shadowRoot;
  const input = root.querySelector('[part="command-prompt"] input');
  return [...root.getElementById(input.getAttribute("list")).options].map((o) => o.value);
});

async function choose(page, name) {
  await page.locator(`${MENU} [data-command="${name}"]`).click();
}

test("TC-4: the Commands button lists every command with its shortcut and enabled state; disabled entries run nothing; keys move among enabled entries; Esc returns the focus (C19, C21)", async ({ page }) => {
  const errors = await open(page);
  await page.evaluate(() => document.querySelector("#designer").session.select([]));
  const button = page.locator(COMMANDS);
  await expect(button).toHaveCount(1);
  await expect(button).toHaveAttribute("aria-haspopup", "menu");
  await expect(button).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator(MENU)).toBeHidden();

  // Step 1: one menuitem per session.commands entry, in order, with its label and shortcut; three separators.
  await button.click();
  await expect(page.locator(MENU)).toBeVisible();
  await expect(page.locator(MENU)).toHaveAttribute("role", "menu");
  await expect(button).toHaveAttribute("aria-expanded", "true");
  const expected = await expectedEntries(page);
  expect(expected.length).toBe(18);
  expect(await shownEntries(page)).toEqual(expected);
  await expect(page.locator(`${MENU} [role="separator"]`)).toHaveCount(3);
  const order = await page.evaluate(() => [...document.querySelector("#designer").shadowRoot
    .querySelector('[part="command-menu"]').children].map((el) => el.getAttribute("role") === "separator" ? "|" : el.dataset.command));
  expect(order).toEqual(["delete", "duplicate", "cut", "copy", "paste", "moveUp", "moveDown", "wrap", "unwrap", "convert", "extractComponent", "|",
    "newMockup", "duplicateMockup", "deleteMockup", "|", "newSection", "deleteSection", "|", "undo", "redo"]);

  // Step 2: with nothing selected the selection commands are disabled, and Undo on a fresh document.
  const disabled = (await shownEntries(page)).filter((e) => e.disabled).map((e) => e.name);
  for (const name of ["delete", "duplicate", "cut", "copy", "wrap", "unwrap", "convert", "extractComponent", "undo"]) expect(disabled).toContain(name);
  // The focus is on the first enabled entry: Paste.
  expect(await focusedEntry(page)).toBe("paste");
  // Activating a disabled entry runs nothing and leaves the menu open (forced: Playwright waits for an
  // aria-disabled element to be enabled).
  const before = await code(page);
  await page.locator(`${MENU} [data-command="delete"]`).click({ force: true });
  await expect(page.locator(MENU)).toBeVisible();
  await page.locator(`${MENU} [data-command="extractComponent"]`).click({ force: true });
  await expect(page.locator(PROMPT)).toHaveCount(0);
  expect(await code(page)).toBe(before);
  expect(await page.evaluate(() => document.querySelector("#designer").session.canUndo)).toBe(false);

  // Step 3: Down, Up, Home and End move among the enabled entries only, wrapping.
  await page.locator(`${MENU} [data-command="paste"]`).focus();
  const enabled = (await shownEntries(page)).filter((e) => !e.disabled).map((e) => e.name);
  // No section is current on opening (R-TOOL-014.C11), so Delete Section is disabled too.
  expect(enabled).toEqual(["paste", "newMockup", "duplicateMockup", "deleteMockup", "newSection"]);
  await page.keyboard.press("ArrowDown");
  expect(await focusedEntry(page)).toBe("newMockup");
  await page.keyboard.press("End");
  expect(await focusedEntry(page)).toBe("newSection");
  await page.keyboard.press("ArrowDown");
  expect(await focusedEntry(page)).toBe("paste");
  await page.keyboard.press("ArrowUp");
  expect(await focusedEntry(page)).toBe("newSection");
  await page.keyboard.press("Home");
  expect(await focusedEntry(page)).toBe("paste");
  // Esc closes the menu and returns the focus to the Commands button.
  await page.keyboard.press("Escape");
  await expect(page.locator(MENU)).toBeHidden();
  await expect(button).toBeFocused();
  await expect(button).toHaveAttribute("aria-expanded", "false");

  // Enter on the button opens it too; a click outside closes it.
  await page.keyboard.press("Enter");
  await expect(page.locator(MENU)).toBeVisible();
  expect(await focusedEntry(page)).toBe("paste");
  await page.mouse.click(5, 5);
  await expect(page.locator(MENU)).toBeHidden();
  expect(errors).toEqual([]);
});

test("TC-4: mockup and section commands from the menu, each one undo step; New Section opens the name field (C19, C21, C22, F-22.AC7)", async ({ page }) => {
  const errors = await open(page);
  const menu = async () => {
    await page.locator(COMMANDS).click();
    await expect(page.locator(MENU)).toBeVisible();
  };
  // Step 4: New Mockup, Duplicate Mockup, Delete Mockup.
  await menu();
  await choose(page, "newMockup");
  await expect(page.locator(MENU)).toBeHidden();
  // New Mockup opens the template picker on Blank (C22, R-TOOL-015.C4; templates.spec.mjs): Enter takes it.
  await expect(page.locator(`${D} [part="template-picker"]`)).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(page.locator(`${D} [part="template-picker"]`)).toBeHidden();
  expect(await mockups(page)).toEqual({ names: ["Sign in", "Inbox", "Mockup 1"], active: "Mockup 1" });
  await menu();
  await choose(page, "duplicateMockup");
  expect(await mockups(page)).toEqual({ names: ["Sign in", "Inbox", "Mockup 1", "Mockup 1-copy"], active: "Mockup 1-copy" });
  await menu();
  await choose(page, "deleteMockup");
  expect((await mockups(page)).names).toEqual(["Sign in", "Inbox", "Mockup 1"]);
  // Each was one step: Undo from the menu three times gives back the sample's mockups.
  for (const names of [["Sign in", "Inbox", "Mockup 1", "Mockup 1-copy"], ["Sign in", "Inbox", "Mockup 1"], ["Sign in", "Inbox"]]) {
    await menu();
    await choose(page, "undo");
    expect((await mockups(page)).names).toEqual(names);
  }

  // Step 5: New Section opens the inline name field over the new section's label; Delete Section removes it.
  const sections = () => page.evaluate(() => document.querySelector("#designer").session.document.sections.map((s) => s.name));
  expect(await sections()).toEqual(["Main"]);
  await menu();
  await choose(page, "newSection");
  const field = page.locator(`${D} mockitdown-canvas [part="section"]`).nth(1).locator('[part="rename-field"]');
  await expect(field).toBeFocused();
  await expect(field).toHaveValue("Section 2");
  await field.fill("Checkout");
  await field.press("Enter");
  expect(await sections()).toEqual(["Main", "Checkout"]);
  expect(await page.evaluate(() => document.querySelector("#designer").session.currentSection)).toBe(1);
  await menu();
  await choose(page, "deleteSection");
  expect(await sections()).toEqual(["Main"]);
  expect(errors).toEqual([]);
});

test("TC-4: a right-click on the canvas selects the element under the pointer and opens the menu there; Shift+F10 in the outline opens it at the selected row (C20)", async ({ page }) => {
  // A window tall enough for the menu below or above the pointer.
  await page.setViewportSize({ width: 1280, height: 1000 });
  const errors = await open(page);
  await page.evaluate(() => {
    window.menuDefault = [];
    window.addEventListener("contextmenu", (e) => window.menuDefault.push(e.defaultPrevented));
    document.querySelector("#designer").session.select([]);
  });
  // Step 6: right-click the unselected button.
  const box = await page.locator(BUTTON).boundingBox();
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  await page.mouse.click(x, y, { button: "right" });
  await expect(page.locator(MENU)).toBeVisible();
  const sel = await page.evaluate(() => {
    const s = document.querySelector("#designer").session;
    const tree = s.tree(s.active);
    return s.selection.map((id) => tree.byId(id).name);
  });
  expect(sel).toEqual(["Button"]);
  const at = await page.locator(MENU).boundingBox();
  // At the pointer: its left edge there, and its top there, or its bottom when the window has no room below.
  expect(Math.abs(at.x - x)).toBeLessThanOrEqual(2);
  expect(Math.min(Math.abs(at.y - y), Math.abs(at.y + at.height - y))).toBeLessThanOrEqual(2);
  expect(await page.evaluate(() => window.menuDefault)).toEqual([true]);
  // With the button selected, the selection commands are enabled.
  const enabled = (await shownEntries(page)).filter((e) => !e.disabled).map((e) => e.name);
  for (const name of ["delete", "duplicate", "cut", "copy", "convert", "extractComponent"]) expect(enabled).toContain(name);
  expect(await focusedEntry(page)).toBe("delete");
  await page.keyboard.press("Escape");
  await expect(page.locator(MENU)).toBeHidden();

  // A right-click on an element of a selection keeps the selection.
  await page.evaluate(() => {
    const s = document.querySelector("#designer").session;
    const card = s.tree(s.active).nodes.find((n) => n.name === "Card");
    s.select(card.children.map((n) => n.id));
  });
  const kept = await page.evaluate(() => [...document.querySelector("#designer").session.selection]);
  expect(kept.length).toBe(2);
  await page.mouse.click(x, y, { button: "right" });
  await expect(page.locator(MENU)).toBeVisible();
  expect(await page.evaluate(() => [...document.querySelector("#designer").session.selection])).toEqual(kept);
  await page.keyboard.press("Escape");

  // Shift+F10 in the outline opens the menu at the first selected row; Esc gives the focus back to the tree.
  await page.evaluate(() => {
    const s = document.querySelector("#designer").session;
    s.select([s.tree(s.active).nodes.find((n) => n.name === "Card").id]);
  });
  await page.locator(TREE).focus();
  await page.keyboard.press("Shift+F10");
  await expect(page.locator(MENU)).toBeVisible();
  const row = await page.locator(`${D} mockitdown-outline [role="treeitem"][aria-selected="true"]`).first().boundingBox();
  const near = await page.locator(MENU).boundingBox();
  expect(near.y).toBeGreaterThanOrEqual(row.y - 1);
  expect(near.y).toBeLessThanOrEqual(row.y + row.height + 2);
  await page.keyboard.press("Escape");
  await expect(page.locator(MENU)).toBeHidden();
  await expect(page.locator(TREE)).toBeFocused();
  // The ContextMenu key does the same.
  await page.keyboard.press("ContextMenu");
  await expect(page.locator(MENU)).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator(MENU)).toBeHidden();
  expect(errors).toEqual([]);
});

test("TC-4: Convert To… and Extract Component… ask for their name in an inline prompt; a refusal keeps it open; Esc cancels; one Undo restores the code (C21, C22, V2)", async ({ page }) => {
  const errors = await open(page);
  const box = await page.locator(BUTTON).boundingBox();
  const rightClick = async () => {
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2, { button: "right" });
    await expect(page.locator(MENU)).toBeVisible();
  };
  // Step 7: Convert To… shows the prompt in place of the menu, the pack's buttons as suggestions.
  await rightClick();
  await choose(page, "convert");
  await expect(page.locator(MENU)).toBeHidden();
  await expect(page.locator(PROMPT)).toBeVisible();
  await expect(page.locator(FIELD)).toBeFocused();
  await expect(page.locator(FIELD)).toHaveValue("");
  expect(await suggestions(page)).toEqual(["IconButton"]);
  // An unknown name: the refusal beside the field, the prompt kept, nothing changed.
  await page.locator(FIELD).fill("Nope");
  await page.locator(FIELD).press("Enter");
  await expect(page.locator(ERROR)).toBeVisible();
  await expect(page.locator(ERROR)).toContainText("Nope is not an element of pack 'base'");
  await expect(page.locator(PROMPT)).toBeVisible();
  expect(await code(page)).toBe(INBOX);
  // A valid name converts the element, as one step.
  await page.locator(FIELD).fill("IconButton");
  await page.locator(FIELD).press("Enter");
  await expect(page.locator(PROMPT)).toHaveCount(0);
  expect(await code(page)).toBe(CONVERTED);
  await page.evaluate(() => document.querySelector("#designer").session.undo());
  expect(await code(page)).toBe(INBOX);

  // Esc in the prompt cancels with no change.
  await rightClick();
  await choose(page, "convert");
  await page.locator(FIELD).fill("IconButton");
  await page.locator(FIELD).press("Escape");
  await expect(page.locator(PROMPT)).toHaveCount(0);
  expect(await code(page)).toBe(INBOX);

  // Wrap in Stack: prefilled VStack, the containers the pack accepts there as suggestions.
  await rightClick();
  await choose(page, "wrap");
  await expect(page.locator(FIELD)).toHaveValue("VStack");
  const wraps = await suggestions(page);
  expect(wraps).toContain("HStack");
  expect(wraps).not.toContain("Text");
  await page.locator(FIELD).press("Escape");

  // Step 8 (V2): Extract Component… prefilled with an unused Component<n>; Enter replaces the element by a call.
  await rightClick();
  await page.locator(`${MENU} [data-command="extractComponent"]`).focus();
  await page.keyboard.press("Enter");
  await expect(page.locator(FIELD)).toHaveValue("Component1");
  await page.locator(FIELD).press("Enter");
  await expect(page.locator(PROMPT)).toHaveCount(0);
  expect(await code(page)).toBe(EXTRACTED);
  // One Undo, from the menu, restores the code.
  await page.locator(COMMANDS).click();
  await choose(page, "undo");
  expect(await code(page)).toBe(INBOX);
  expect(errors).toEqual([]);
});

test("TC-4: in Preview mode there is no Commands button and a right-click opens no menu; a mode change closes the menu (C19, C20, C21)", async ({ page }) => {
  const errors = await open(page);
  await page.locator(COMMANDS).click();
  await expect(page.locator(MENU)).toBeVisible();
  await page.evaluate(() => { document.querySelector("#designer").mode = "code"; });
  await expect(page.locator(MENU)).toBeHidden();
  // Code mode keeps the button (outside Preview mode).
  await expect(page.locator(COMMANDS)).toBeVisible();
  // Step 9: Preview mode.
  await page.evaluate(() => { document.querySelector("#designer").mode = "preview"; });
  await page.evaluate(() => document.querySelector("#designer").rendered);
  await expect(page.locator(COMMANDS)).toBeHidden();
  const canvas = await page.locator(`${D} mockitdown-canvas`).boundingBox();
  await page.mouse.click(canvas.x + canvas.width / 2, canvas.y + canvas.height / 2, { button: "right" });
  await expect(page.locator(MENU)).toBeHidden();
  expect(errors).toEqual([]);
});
