// IT-15: the pack gallery (R-WEB-004) in a browser. pages/packs.html renders lazily; the tests use
// the page's `window.packGallery` hooks to select a pack and to render every mockup of it at once.
// Geometry of presentations, message bubbles, shapes, charts and SwiftUI containers (R-DEV-008, R-REND-013, R-REND-014, R-PACK-013, R-PACK-015).
import { expect, test } from "@playwright/test";
import { inspectGroupedStacks, inspectMockups, inspectPlacedShapes, inspectShapes, mountMockups } from "./geometry.mjs";
import { entryName, open, PACKS, REFERENCES, renderPack, shownFor } from "./gallery-helpers.mjs";

const PRESENTING = ["Alert", "Dialog", "Sheet", "Popover", "Toast", "Tooltip", "ConfirmationDialog"];

// R-DEV-008 TC-1 (C1–C3, C6) and TC-2 (C4, C5): each presenting element alone at fit, in every pack.
test("R-DEV-008 TC-1/TC-2: presentations alone at fit are drawn whole in every pack", async ({ page }) => {
  test.setTimeout(120_000);
  const errors = await open(page);
  const mockups = PACKS.flatMap((id) => REFERENCES[id].elements
    .filter((e) => PRESENTING.includes(e.name) && ["dialog", "toast", "tooltip"].includes(e.role))
    .map((e) => ({
      code: e.role === "toast" ? `${e.name}("Message")` : `${e.name}("Title") { Text("Content"); Button("Action") }`,
      label: `${id} ${e.name}`, attrs: { pack: id, device: "fit", caption: "false" },
    })));
  expect(mockups.length).toBeGreaterThan(PACKS.length * 4);
  await page.evaluate(mountMockups, { id: "alone", width: 900, mockups });
  expect(await page.evaluate(inspectMockups, { selector: "#alone mockitdown-mockup" })).toEqual([]);
  // A tooltip without content still shows an anchor (a placeholder button).
  await page.evaluate(mountMockups, { id: "alone", width: 900, mockups: PACKS.map((id) => (
    { code: 'Tooltip("Copied")', label: `${id} Tooltip alone`, attrs: { pack: id, device: "fit", caption: "false" } })) });
  expect(await page.evaluate(inspectMockups, { selector: "#alone mockitdown-mockup" })).toEqual([]);
  expect(errors).toEqual([]);
});

// R-DEV-008 TC-3 (C11): an alert with three buttons, as the History's Visual design page writes it, in a 320-point
// frame of every pack: its title, message and every button lie inside its panel (geometry.mjs).
test("R-DEV-008 TC-3: a three-button alert in a 320-point frame keeps its buttons inside its panel in every pack", async ({ page }) => {
  test.setTimeout(120_000);
  const errors = await open(page);
  const code = 'Alert("Save changes to “Letter to Ana”?", message: "If you don\'t save, your changes will be lost.", icon: "doc", '
    + 'buttons: ["Don\'t Save", "Cancel", "Save"], primary: "Save")';
  const mockups = PACKS.map((id) => ({ code, label: `${id} three-button Alert at 320`,
    attrs: { pack: id, width: "320", height: "400", chrome: "none", caption: "false" } }));
  await page.evaluate(mountMockups, { id: "narrow-alert", width: 400, mockups });
  expect(await page.evaluate(inspectMockups, { selector: "#narrow-alert mockitdown-mockup", presentations: false, fit: false })).toEqual([]);
  expect(errors).toEqual([]);
});

// R-PACK-009 TC-2 (C6): a badged IconButton in every pack. A badge that hangs over the button (absolute) covers at
// most a corner of the icon and, where the pack keeps base's placement, is set off by a ring of the background; a badge
// a pack stands inside the button (static) is inside it and clear of the icon. Base's own one-figure badge covers at most 16 square points of
// the icon's box (it covered 31 before #235).
test("R-PACK-009 TC-2: an IconButton's badge hangs over its corner, clear of the icon, in every pack", async ({ page }) => {
  test.setTimeout(120_000);
  const errors = await open(page);
  const code = 'HStack(spacing: 16) { IconButton("bell").badge(3); IconButton("bell").badge(12) }.padding()';
  const mockups = PACKS.flatMap((id) => ["light", "dark"].map((appearance) => ({ code, label: `${id} ${appearance}`,
    attrs: { pack: id, width: "360", height: "120", chrome: "none", caption: "false", appearance } })));
  await page.evaluate(mountMockups, { id: "badges", width: 400, mockups });
  const wrong = await page.$$eval("#badges mockitdown-mockup", (els) => els.flatMap((m) => {
    const out = [];
    const box = (e) => e.getBoundingClientRect();
    const overlap = (a, b) => [Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left)),
      Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top))];
    const buttons = [...m.shadowRoot.querySelectorAll(".mkd-button")].filter((b) => b.querySelector(":scope > .mkd-button__badge"));
    if (buttons.length !== 2) return [`${m.dataset.label}: ${buttons.length} badged buttons`];
    for (const b of buttons) {
      const badge = b.querySelector(":scope > .mkd-button__badge");
      const icon = b.querySelector(".mkd-button__icon") || b.querySelector(".mkd-icon");
      const [B, G, I] = [box(b), box(badge), box(icon)];
      const [ox, oy] = overlap(G, I);
      const cs = getComputedStyle(badge);
      const what = `${m.dataset.label} badge ${badge.textContent.trim()}`;
      if (cs.position === "static") {
        if (G.left < B.left - 0.5 || G.right > B.right + 0.5 || G.top < B.top - 0.5 || G.bottom > B.bottom + 0.5) out.push(`${what}: outside its button`);
        if (ox * oy > 0) out.push(`${what}: covers the icon (${ox} x ${oy})`);
      } else if (m.getAttribute("pack") === "base") {
        if (badge.textContent.trim().length === 1 && ox * oy > 16) out.push(`${what}: covers more than a corner of the icon (${ox} x ${oy})`);
        if (!/ 2px$/.test(cs.boxShadow) || G.right <= B.right || G.top >= B.top) out.push(`${what}: not over the corner with its ring (${cs.boxShadow})`);
      }
    }
    return out;
  }));
  expect(wrong).toEqual([]);
  expect(errors).toEqual([]);
});

// R-DEV-008.V1: eight captioned toggles at fit in a 300-pixel host keep their natural width; the host scrolls.
test("R-DEV-008 V1: a fit row of eight toggles in a 300 px host keeps its width and scrolls", async ({ page }) => {
  const errors = await open(page);
  const code = `HStack(alignment: .top, spacing: 16) {\n${Array.from({ length: 8 }, (_, i) =>
    `  VStack(alignment: .leading, spacing: 4) { Toggle("Label"); Text("variant ${i + 1}").font(.caption) }`).join("\n")}\n}`;
  await page.evaluate(mountMockups, { id: "narrow", width: 300,
    mockups: PACKS.map((id) => ({ code, label: `${id} toggles`, attrs: { pack: id, device: "fit", caption: "false" } })) });
  const rows = await page.$$eval("#narrow mockitdown-mockup", (els) => els.map((m) => {
    const frame = m.shadowRoot.querySelector(".mkd-frame");
    const cell = frame.closest(".mkd-cell");
    return { label: m.dataset.label, width: frame.getBoundingClientRect().width, scroll: frame.scrollWidth,
      client: frame.clientWidth, cellScrolls: cell.scrollWidth > cell.clientWidth };
  }));
  for (const r of rows) {
    expect(r.scroll, `${r.label}: frame keeps its content width`).toBeLessThanOrEqual(r.client + 1);
    expect(r.width, `${r.label}: frame wider than the host`).toBeGreaterThan(300);
    expect(r.cellScrolls, `${r.label}: the host scrolls`).toBe(true);
  }
  expect(await page.evaluate(inspectMockups, { selector: "#narrow mockitdown-mockup", presentations: false, fit: false })).toEqual([]);
  expect(errors).toEqual([]);
});

// R-REND-013 TC-2 (C4): a long message wraps inside its bubble, the bubble at most 75% of its container.
test("R-REND-013 TC-2: MessageBubble with a 40-word text wraps inside the bubble in every pack", async ({ page }) => {
  const errors = await open(page);
  const words = Array.from({ length: 40 }, (_, i) => ["lorem", "ipsum", "dolor", "sit", "amet", "consectetur"][i % 6]).join(" ");
  const mockups = PACKS.flatMap((id) => [
    { code: `MessageBubble("${words}")`, label: `${id} fit`, attrs: { pack: id, device: "fit", caption: "false" } },
    { code: 'MessageBubble("Text")', label: `${id} fit, one word`, attrs: { pack: id, device: "fit", caption: "false" } },
    { code: `MessageBubble("${words}")`, label: `${id} phone`, attrs: { pack: id, device: "phone", width: "320", height: "400", caption: "false" } },
  ]);
  await page.evaluate(mountMockups, { id: "bubbles", width: 900, mockups });
  const problems = await page.$$eval("#bubbles mockitdown-mockup", (els) => els.flatMap((m) => {
    const out = [];
    const message = m.shadowRoot.querySelector(".mkd-message");
    const bubble = message?.querySelector(".mkd-message__bubble");
    if (!bubble) return [`${m.dataset.label}: no bubble`];
    const b = bubble.getBoundingClientRect();
    const range = document.createRange();
    range.selectNodeContents(bubble);
    for (const line of range.getClientRects()) {
      if (line.left < b.left - 1 || line.right > b.right + 1 || line.top < b.top - 1 || line.bottom > b.bottom + 1) {
        out.push(`${m.dataset.label}: a line of text (${Math.round(line.left)}–${Math.round(line.right)}) leaves the bubble (${Math.round(b.left)}–${Math.round(b.right)})`);
        break;
      }
    }
    const container = message.getBoundingClientRect().width;
    if (b.width > container * 0.75 + 1) out.push(`${m.dataset.label}: bubble ${Math.round(b.width)} px is wider than 75% of ${Math.round(container)} px`);
    return out;
  }));
  expect(problems).toEqual([]);
  expect(errors).toEqual([]);
});

// R-REND-014 TC-1 (C1–C4, V1): circle, ellipse, capsule and rounded rectangle in a 160 × 96 frame, and a
// frameless circle in a 200 × 80 row, in every shipped pack.
test("R-REND-014 TC-1: shapes keep their frame; a circle is a centred circle, an ellipse never a capsule", async ({ page }) => {
  test.setTimeout(120_000);
  const errors = await open(page);
  const SHAPES = [
    ["circle", "Circle().frame(width: 160, height: 96)", "160×96"],
    ["ellipse", "Ellipse().frame(width: 160, height: 96)", "160×96"],
    ["capsule", "Capsule().frame(width: 160, height: 96)", "160×96"],
    ["rounded", "RoundedRectangle(cornerRadius: 12).frame(width: 160, height: 96)", "160×96"],
    ["stroked circle", "Circle().stroke(Color.red, lineWidth: 2).frame(width: 160, height: 96)", "160×96"],
  ];
  const mockups = PACKS.flatMap((id) => SHAPES.map(([what, code]) => ({ code, label: `${id} ${what}`, attrs: { pack: id, device: "fit", caption: "false" } })));
  await page.evaluate(mountMockups, { id: "shapes", width: 900, mockups });
  await page.$$eval("#shapes mockitdown-mockup", (els, frames) => els.forEach((m, i) => { m.dataset.frame = frames[i % frames.length]; }),
    SHAPES.map((s) => s[2]));
  expect(await page.evaluate(inspectShapes, { selector: "#shapes mockitdown-mockup" })).toEqual([]);
  // C3: a circle without a frame fills the shorter side of the space offered.
  const free = await page.evaluate(async (packs) => {
    const host = document.createElement("div");
    host.id = "free-circle";
    document.body.append(host);
    const out = [];
    for (const pack of packs) {
      const el = document.createElement("mockitdown-mockup");
      el.setAttribute("pack", pack);
      el.setAttribute("device", "fit");
      el.setAttribute("caption", "false");
      el.code = "HStack { Circle() }.frame(width: 200, height: 80)";
      host.append(el);
      await el.rendered;
      const shape = el.shadowRoot.querySelector(".mkd-shape");
      const stack = el.shadowRoot.querySelector(".mkd-hstack").getBoundingClientRect();
      const before = getComputedStyle(shape, "::before");
      const d = Math.min(stack.width, stack.height);
      if (Math.abs(parseFloat(before.width) - d) > 1.5 || Math.abs(parseFloat(before.height) - d) > 1.5) {
        out.push(`${pack}: frameless circle ${before.width}×${before.height} in a ${stack.width}×${stack.height} row`);
      }
    }
    host.remove();
    return out;
  }, PACKS);
  expect(free).toEqual([]);
  expect(errors).toEqual([]);
});

// R-REND-014 TC-2 (C3, C7, C8): where a shape stands in a stack of 200 × 100. Per axis: a length its frame gives is
// kept and placed by the stack's alignment, centred by default; an axis without one is filled.
const STACK = [200, 100];
const FRAMES = { "no frame": [null, null], "a width": [40, null], "a height": [null, 30], "both": [40, 30] };
const STACKS = [ // the stack, and where it puts a length on each axis (0 start, 0.5 middle, 1 end; null: along the stack)
  ["ZStack", 0.5, 0.5], ["ZStack(alignment: .topLeading)", 0, 0], ["ZStack(alignment: .bottomTrailing)", 1, 1],
  ["ZStack(alignment: .top)", 0.5, 0], ["ZStack(alignment: .bottom)", 0.5, 1],
  ["HStack", null, 0.5], ["HStack(alignment: .top)", null, 0], ["HStack(alignment: .bottom)", null, 1],
  ["VStack", 0.5, null], ["VStack(alignment: .leading)", 0, null], ["VStack(alignment: .trailing)", 1, null],
];
function placedShapes({ packs, shapes, stacks, frames, sizes = FRAMES }) {
  const items = [];
  for (const pack of packs) for (const shape of shapes) for (const [stack, ...at] of stacks) for (const frame of frames) {
    const size = sizes[frame];
    const args = ["width", "height"].flatMap((k, i) => (size[i] === null ? [] : [`${k}: ${size[i]}`])).join(", ");
    const box = [0, 1].map((i) => (size[i] === null ? 0 : at[i] === null ? "*" : (STACK[i] - size[i]) * at[i]))
      .concat(size.map((v, i) => v ?? STACK[i]));
    items.push({ code: `${stack} { ${shape}${args && `.frame(${args})`} }.frame(width: ${STACK[0]}, height: ${STACK[1]})`,
      label: `${pack}: ${shape} with ${frame} in ${stack}`, attrs: { pack, device: "fit", caption: "false" }, box: box.join(",") });
  }
  return items;
}
async function misplaced(page, items) {
  await page.evaluate(mountMockups, { id: "placed", width: 600, mockups: items.map(({ box, ...m }) => m) });
  await page.$$eval("#placed mockitdown-mockup", (els, [boxes, stack]) => els.forEach((m, i) => {
    m.dataset.box = boxes[i]; m.dataset.stack = stack; }), [items.map((m) => m.box), STACK.join("×")]);
  return page.evaluate(inspectPlacedShapes, { selector: "#placed mockitdown-mockup" });
}

test("R-REND-014 TC-2: a framed shape follows its stack's alignment, an axis without a frame is filled", async ({ page }) => {
  test.setTimeout(120_000);
  const errors = await open(page);
  const shapes = ["Circle()", "Ellipse()", "Capsule()", "Rectangle()", "RoundedRectangle(cornerRadius: 6)"];
  expect(await misplaced(page, placedShapes({ packs: ["swiftui"], shapes, stacks: STACKS, frames: Object.keys(FRAMES) }))).toEqual([]);
  // a Group is no container of its own; a frame that is filled on one axis is a frame on the other
  const of = (code, box) => ({ code: code.replace("}", "}.frame(width: 200, height: 100)"), label: code, box,
    attrs: { pack: "swiftui", device: "fit", caption: "false" } });
  expect(await misplaced(page, [
    of("HStack { Rectangle().frame(maxWidth: .infinity, height: 30) }", "0,35,200,30"),
    of("ZStack { Rectangle().frame(maxWidth: .infinity, height: 30) }", "0,35,200,30"),
    of("VStack { Rectangle().frame(maxWidth: .infinity, height: 30) }", "0,0,200,30"),
    of("ZStack { Circle().frame(width: 40, height: 30).offset(x: 10, y: 5) }", "90,40,40,30"),
    of('ZStack { Circle().frame(width: 40, height: 30).callout("1") }', "80,35,40,30"),
  ])).toEqual([]);
  expect(errors).toEqual([]);
});

// R-REND-014 TC-2 (C9): a line thinner than the 8-point minimum of a shape without a frame, on each axis.
const LINES = { "1 high": [null, 1], "4 high": [null, 4], "1 wide": [1, null], "4 wide": [4, null], "4 × 1": [4, 1] };
const lines = (packs, shapes, stacks, frames = Object.keys(LINES)) => placedShapes({ packs, shapes, stacks, frames, sizes: LINES });

test("R-REND-014 TC-2: a 1-point and a 4-point line are drawn as thin as their frame", async ({ page }) => {
  test.setTimeout(120_000);
  const errors = await open(page);
  const shapes = ["Rectangle()", "Capsule()", "Ellipse()", "RoundedRectangle(cornerRadius: 6)"];
  expect(await misplaced(page, lines(["swiftui"], shapes, STACKS))).toEqual([]);
  const stacks = STACKS.filter(([s]) => ["ZStack", "HStack", "VStack"].includes(s));
  // sketch draws its pencil stroke as a 2-point border, so a shape there is at least 4 points thick
  expect(await misplaced(page, lines(PACKS.filter((p) => p !== "sketch"), ["Rectangle()"], stacks))).toEqual([]);
  expect(await misplaced(page, lines(["sketch"], ["Rectangle()"], stacks, ["4 high", "4 wide"]))).toEqual([]);
  expect(errors).toEqual([]);
});

test("R-REND-014 TC-2: a shape stands there in every shipped pack", async ({ page }) => {
  test.setTimeout(180_000);
  const errors = await open(page);
  const stacks = STACKS.filter(([s]) => ["ZStack", "ZStack(alignment: .bottomTrailing)", "HStack", "VStack"].includes(s));
  expect(await misplaced(page, placedShapes({ packs: PACKS, shapes: ["Circle()", "Rectangle()"], stacks, frames: ["no frame", "a height", "both"] }))).toEqual([]);
  expect(errors).toEqual([]);
});

// R-REND-014 TC-3 (C10): a Group has no layout of its own. Each stack is drawn with its children, then with them in a
// Group, with the first outside one, and in a Group in a Group; every child keeps its box, and in a ZStack they are layered.
const GROUPED = [
  ["Rectangle().frame(width: 40, height: 30)", "Circle().frame(width: 20, height: 20)"],
  ['Text("One")', 'Text("Two words")'],
  ["Color.blue", 'Text("On top")'],
  ["Rectangle().frame(height: 4)", "Rectangle().frame(width: 4)"],
  ["Rectangle()", "Circle()"],
  ['Text("A")', "Spacer()", 'Text("B")'],
  ['Text("A").frame(maxWidth: .infinity)', 'Button("Go")'],
];
const GROUPINGS = {
  "all in a Group": (c) => `Group { ${c.join("; ")} }`,
  "the first outside the Group": (c) => `${c[0]}; Group { ${c.slice(1).join("; ")} }`,
  "a Group in a Group": (c) => `Group { ${c[0]}; Group { ${c.slice(1).join("; ")} } }`,
};
function groupedPairs(packs, stacks, contents = GROUPED) {
  const items = [];
  for (const pack of packs) for (const stack of stacks) for (const children of contents) for (const [how, group] of Object.entries(GROUPINGS)) {
    const of = (body, label) => ({ code: `${stack} { ${body} }.frame(width: ${STACK[0]}, height: ${STACK[1]})`, label,
      attrs: { pack, device: "fit", caption: "false" } });
    items.push(of(children.join("; "), "direct"), of(group(children), `${pack}: ${children.join("; ")} in ${stack}, ${how}`));
  }
  return items;
}
async function regrouped(page, items) {
  await page.evaluate(mountMockups, { id: "grouped", width: 600, mockups: items });
  return page.evaluate(inspectGroupedStacks, { selector: "#grouped mockitdown-mockup" });
}

test("R-REND-014 TC-3: the children of a Group stand as the stack's own children", async ({ page }) => {
  test.setTimeout(120_000);
  const errors = await open(page);
  const stacks = STACKS.map(([s]) => s).filter((s) => !s.includes(".top)") && !s.includes(".bottom)"));
  expect(await regrouped(page, groupedPairs(["swiftui"], stacks))).toEqual([]);
  expect(errors).toEqual([]);
});

test("R-REND-014 TC-3: the children of a Group stand so in every shipped pack", async ({ page }) => {
  test.setTimeout(180_000);
  const errors = await open(page);
  // but where Group is the pack's own element: Mantine's Group is a row (R-PACK-045.C4)
  const own = PACKS.filter((id) => REFERENCES[id].elements.some((e) => e.name === "Group" && e.role !== "group"));
  expect(own).toEqual(["mantine"]);
  expect(await regrouped(page, groupedPairs(PACKS.filter((id) => !own.includes(id)), ["ZStack", "HStack", "VStack"], GROUPED.slice(0, 2)))).toEqual([]);
  expect(errors).toEqual([]);
});

// R-PACK-013 TC-2 (C3): every chart card of the base gallery draws at least one mark from its declared data.
test("R-PACK-013 TC-2: every base chart sample draws at least one mark", async ({ page }) => {
  const errors = await open(page, "#pack=base");
  await page.evaluate(() => window.packGallery.renderAll());
  const charts = REFERENCES.base.elements.filter((e) => e.role === "chart").map((e) => e.name);
  expect(charts.length).toBeGreaterThan(10);
  const marks = await page.evaluate((names) => names.map((name) => {
    const m = document.querySelector(`.element[data-name="${name}"] mockitdown-mockup`);
    const svg = m?.shadowRoot.querySelector("svg.mkd-chart__svg");
    const drawn = svg ? [...svg.querySelectorAll("circle, rect, path, polygon, polyline")]
      .filter((el) => !/mkd-chart__(grid|axis|track)/.test(el.getAttribute("class") || "")) : [];
    return [name, drawn.length];
  }), charts);
  expect(marks.filter(([, n]) => n < 1).map(([name]) => name)).toEqual([]);
  expect(errors).toEqual([]);
});

// R-PACK-015 TC-1 (C1–C5) and TC-2 (C6–C8): SwiftUI presentations and navigation containers at fit, from the
// declared samples; boxes measured in the shadow roots.
test("R-PACK-015 TC-1/TC-2: SwiftUI presentations and navigation containers at fit", async ({ page }) => {
  test.setTimeout(120_000);
  const errors = await open(page, "#pack=swiftui");
  const sample = (n) => REFERENCES.swiftui.elements.find((e) => e.name === n).sample;
  const fit = { pack: "swiftui", device: "fit", caption: "false" };
  const cases = {
    alert2: sample("Alert"),
    alert3: 'Alert("Save changes?") { Text("Unsaved edits."); Button("Save"); Button("Don\'t Save", role: .destructive); Button("Cancel", role: .cancel) }',
    confirm: sample("ConfirmationDialog"),
    popover: sample("Popover"),
    sheet: sample("Sheet"),
    tab: 'Tab("Search", systemImage: "magnifyingglass") { Text("Find") }',
    tabview: sample("TabView"),
    page: `${sample("TabView")}.tabViewStyle(.page)`,
    split: sample("NavigationSplitView"),
    prominent: `${sample("NavigationSplitView")}.navigationSplitViewStyle(.prominentDetail)`,
  };
  const mockups = [...Object.entries(cases).map(([label, code]) => ({ code, label, attrs: fit })),
    { code: `${sample("TabView")}.tabViewStyle(.sidebarAdaptable)`, label: "sidebarAdaptable", attrs: { ...fit, device: "tablet" } }];
  await page.evaluate(mountMockups, { id: "present", width: 1400, mockups });
  expect(await page.evaluate(inspectMockups, { selector: "#present mockitdown-mockup" })).toEqual([]);
  const m = await page.evaluate(() => {
    const out = {};
    for (const el of document.querySelectorAll("#present mockitdown-mockup")) {
      const r = el.shadowRoot;
      const q = (s) => r.querySelector(s);
      const b = (s) => { const e = q(s); if (!e) return null; const x = e.getBoundingClientRect(); return { l: x.left, r: x.right, t: x.top, b: x.bottom, w: x.width, h: x.height }; };
      const all = (s) => [...r.querySelectorAll(s)].map((e) => { const x = e.getBoundingClientRect(); return { l: x.left, t: x.top, w: x.width }; });
      out[el.dataset.label] = {
        dialog: b(".mkd-dialog"), actions: all(".mkd-dialog__actions > .mkd-button"),
        radius: q(".mkd-dialog") ? getComputedStyle(q(".mkd-dialog")).borderTopLeftRadius : null,
        cancel: b('.mkd-dialog__actions > [data-role="cancel"]'), rows: b('.mkd-dialog__actions > :not([data-role="cancel"])'),
        arrow: b(".mkd-dialog__arrow"), anchor: b(".mkd-popover__anchor"),
        frame: b(".mkd-frame"), panel: b(".mkd-tabs__panel"), bar: b(".mkd-tabs__bar"), tabs: all(".mkd-tabs__tab"),
        pill: q('.mkd-tabs__tab[aria-selected="true"]') ? getComputedStyle(q('.mkd-tabs__tab[aria-selected="true"]')).backgroundColor : null,
        split: b(".mkd-split"), sidebar: b('[data-col="sidebar"]'), detail: b('[data-col="detail"]'),
        title: q(".mkd-split__title")?.textContent ?? null,
      };
    }
    return out;
  });
  // C1: about 300 wide, 34-point corners, two capsules side by side, three stacked
  expect(m.alert2.dialog.w).toBeGreaterThan(280);
  expect(m.alert2.radius).toBe("34px");
  expect(m.alert2.actions[0].t).toBe(m.alert2.actions[1].t);
  expect(new Set(m.alert3.actions.map((a) => a.t)).size).toBe(3);
  // C2: the cancel action set apart below the rows
  expect(m.confirm.cancel.t).toBeGreaterThan(m.confirm.rows.b);
  // C3: the arrow between the anchor and the bubble, pointing up
  expect(m.popover.arrow.t).toBeGreaterThanOrEqual(m.popover.anchor.b - 1);
  expect(m.popover.arrow.b).toBeLessThanOrEqual(m.popover.dialog.t + 1);
  // C5: one tab item in the bar
  expect(m.tab.tabs.length).toBe(1);
  // C6: the content above the bar at fit; the selected item's pill; page dots near the bottom of the pages
  expect(m.tabview.panel.b).toBeLessThanOrEqual(m.tabview.bar.t + 1);
  expect(m.tabview.pill).not.toBe("rgba(0, 0, 0, 0)");
  // (#216: the dots stand over the bottom edge of the pages, not under them)
  expect(m.page.bar.b).toBeLessThanOrEqual(m.page.panel.b + 1);
  expect(m.page.bar.b).toBeGreaterThanOrEqual(m.page.panel.b - 24);
  expect(m.page.bar.t).toBeGreaterThan(m.page.panel.t);
  expect(m.page.bar.h).toBeLessThan(30);
  // C6: .sidebarAdaptable on a tablet: the tabs as a column beside the content
  expect(m.sidebarAdaptable.tabs[1].t).toBeGreaterThan(m.sidebarAdaptable.tabs[0].t);
  expect(m.sidebarAdaptable.panel.l).toBeGreaterThanOrEqual(m.sidebarAdaptable.bar.r - 1);
  // C7, C8, V1: at least 640 × 360, sidebar titled Mail beside the detail; .prominentDetail spans the frame
  expect(m.split.split.w).toBeGreaterThanOrEqual(640);
  expect(m.split.split.h).toBeGreaterThanOrEqual(360);
  expect(m.split.title).toBe("Mail");
  expect(m.split.detail.l).toBeGreaterThanOrEqual(m.split.sidebar.r - 1);
  expect(m.prominent.detail.w).toBeGreaterThanOrEqual(m.prominent.split.w - 1);
  expect(errors).toEqual([]);
});

// R-WEB-004 TC-11 step 2 (C9): element samples at device="fit"; an example takes the device and chrome
// its index entry names, and otherwise neither attribute, so the pack's defaults apply.
test("TC-11: element cards render at fit, examples with their index entry's device and chrome (C9)", async ({ page }) => {
  test.setTimeout(120_000);
  const errors = await open(page);
  for (const entry of [{ pack: "base" }, { pack: "swiftui", platform: "ios" }, { pack: "swiftui", platform: "macos" }, { pack: "win95" }]) {
    const id = entryName(entry);
    const { platform, elements, patterns: entries } = shownFor(entry);
    const summary = await renderPack(page, entry.pack, entry.platform);
    expect(summary.errors, id).toEqual([]);
    const cards = await page.$$eval("main .element mockitdown-mockup", (els) => els.map((m) => ({
      label: m.dataset.label, device: m.getAttribute("device") })));
    const expected = elements.length + elements.filter((e) => e.variants_sample).length;
    expect(cards.length, id).toBe(expected);
    for (const c of cards) expect(c.device, `${id} ${c.label}`).toBe("fit");
    const examples = await page.$$eval("main .pattern mockitdown-mockup", (els) => els.map((m) => ({
      pattern: m.closest(".pattern").dataset.pattern,
      device: m.getAttribute("device"), chrome: m.getAttribute("chrome") })));
    expect(examples.map((e) => e.pattern), id).toEqual(entries.map((p) => p.id));
    for (const [i, p] of entries.entries()) {
      // on a platform, the device is the one the example is drawn with there (examplesOn, R-PACK-047.C7)
      expect(examples[i].device, `${id} ${p.id} device`).toBe(p.device ?? null);
      if (platform && p.device) expect(platform.devices, `${id} ${p.id} device`).toContain(p.device);
      expect(examples[i].chrome, `${id} ${p.id} chrome`).toBe(p.chrome ?? null);
    }
  }
  expect(errors).toEqual([]);
});

// R-WEB-004 TC-11 step 3 (C10): a card's mockup is created only when the card comes near the viewport.
test("TC-11: element cards create their mockups lazily, as they come near the viewport (C10)", async ({ page }) => {
  await page.setViewportSize({ width: 1200, height: 900 });
  const errors = await open(page, "#pack=base&tab=elements");
  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
  const cards = await page.locator("main .element").count();
  expect(cards).toBe(REFERENCES.base.elements.length);
  const before = await page.locator("mockitdown-mockup").count();
  expect(before, "mockups before scrolling").toBeLessThan(cards);
  const last = page.locator("main .element").last();
  await last.scrollIntoViewIfNeeded();
  await expect(last.locator("mockitdown-mockup").first()).toBeAttached();
  const after = await page.locator("mockitdown-mockup").count();
  expect(after, "mockups after scrolling to the end").toBeGreaterThan(before);
  expect(errors).toEqual([]);
});
