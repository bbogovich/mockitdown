// The mantine pack in a browser (R-PACK-045 TC-1 step 3, V1 and TC-2): the app shell rendered through the gallery page
// (pages/packs.html) in both appearances, checked through computed styles and geometry, the contrast of the text on the
// pack's elements and its example, the palettes, variants, radii, sizes and error state of its controls, and the command
// palette and the form with every shared example, also in a Linux reader's wider letters. Expected values are written by
// hand from the clauses: Mantine's default theme.
import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { lowContrastText } from "./contrast-helpers.mjs";
import { open, patternsFor, renderPack } from "./gallery-helpers.mjs";
import { wideLetters, wideLettersLoaded } from "./wide-fonts.mjs";

const { tokens } = JSON.parse(readFileSync(new URL("../../../shared/packs/mantine/pack.json", import.meta.url), "utf8"));
const rgb = (hex) => `rgb(${hex.match(/[0-9a-f]{2}/g).map((h) => parseInt(h, 16)).join(", ")})`;
/** The theme's colours by token (C3), light and dark; test_mantine.py checks the values. */
const THEME = Object.fromEntries(["light", "dark"].map((a) => {
  const t = { ...tokens.light, ...(a === "dark" ? tokens.dark : {}) };
  const value = (name) => { const ref = /^var\(--mkd-([\w-]+)\)$/.exec(t[name]); return ref ? value(ref[1]) : t[name]; };
  return [a, (name) => rgb(value(name))];
}));
const SVG = /^url\("data:image\/svg\+xml,/;
const CLEAR = "rgba(0, 0, 0, 0)";

/** The app shell's parts, read in the page. */
function readShell() {
  const box = (e) => (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const text = (e) => e?.textContent.trim();
  const css = (e, p) => getComputedStyle(e, p);
  const root = document.querySelector('.pattern[data-pattern="mantine-app-shell"] mockitdown-mockup').shadowRoot;
  const all = (s) => [...root.querySelectorAll(s)];
  const part = (name) => box(root.querySelector(`[data-el="${name}"]`));
  const screen = root.querySelector(".mkd-screen");
  const selected = root.querySelector('.mkd-navitem[data-selected="true"] .mkd-navitem__row');
  const cut = all(".mkd-text, .mkd-button, .mkd-navitem__label, .mkd-card__title, .mkd-badge, .mkd-table td, .mkd-stat__foot")
    .filter((e) => e.scrollWidth > e.clientWidth + 1 && css(e).textOverflow !== "ellipsis").map(text);
  return {
    browser: !!root.querySelector('.mkd-chrome[data-chrome="browser"]'), cut,
    screen: { ...box(screen), over: screen.scrollHeight - screen.clientHeight, wider: screen.scrollWidth - screen.clientWidth, bg: css(screen).backgroundColor },
    header: part("AppShellHeader"), navbar: part("AppShellNavbar"), main: part("AppShellMain"),
    links: all('[data-el="AppShellNavbar"] .mkd-navitem__label').map(text),
    selected: { label: text(selected), bg: css(selected).backgroundColor, ink: css(selected).color, left: box(selected).left,
      parent: box(selected.parentElement.parentElement.closest(".mkd-navitem").querySelector(".mkd-navitem__row")).left },
    icon: css(root.querySelector(".mkd-navitem .mkd-icon")).maskImage,
    stats: all(".mkd-stat").map((s) => ({ top: Math.round(box(s).top), value: text(s.querySelector(".mkd-stat__value")), change: css(s.querySelector(".mkd-stat__change")).color })),
    rings: all('[data-el="RingProgress"]').map((r) => {
      const [ring, value] = [box(r.querySelector(".mkd-progress__ring")), box(r.querySelector(".mkd-progress__value"))];
      return { value: text(r.querySelector(".mkd-progress__value")), stroke: css(r.querySelector(".mkd-progress__bar")).stroke,
        centred: Math.hypot((ring.left + ring.right - value.left - value.right) / 2, (ring.top + ring.bottom - value.top - value.bottom) / 2) < 2 };
    }),
    head: all(".mkd-table th").map(text),
    stripes: all(".mkd-table tbody tr").map((r) => css(r.querySelector("td")).backgroundColor),
    badges: all(".mkd-table .mkd-badge").map((b) => [text(b), css(b).color, css(b).backgroundColor]),
  };
}

test("TC-1 step 3: mantine shows the app shell with its nested links, rings and table in Mantine's theme, nothing fetched (R-PACK-045 C2, C3, C5, C7, C9)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1700, height: 1100 });
  const requests = [];
  page.on("request", (r) => requests.push(r.url()));
  const errors = await open(page, "#pack=mantine&tab=examples");
  const summary = await renderPack(page, "mantine");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  expect(summary.patterns[0]).toBe("mantine-app-shell");
  await page.evaluate(() => window.packGallery.tab("examples"));
  const origin = new URL(page.url()).origin;
  for (const appearance of ["light", "dark"]) {
    const c = THEME[appearance];
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    const s = await page.evaluate(readShell);
    expect(s.browser).toBe(true);
    expect(s.screen.over, appearance).toBeLessThanOrEqual(0);
    expect(s.screen.wider, appearance).toBeLessThanOrEqual(0);
    expect(s.cut, appearance).toEqual([]);
    expect(s.screen.bg).toBe(c("bg"));
    // the shell: the header across the top, the navbar to the foot, the page in the rest
    expect(s.header.width).toBeCloseTo(s.screen.width, 0);
    expect(s.header.height).toBeCloseTo(60, 0);
    expect(s.navbar.top).toBeCloseTo(s.header.bottom, 0);
    expect(s.navbar.bottom).toBeCloseTo(s.screen.bottom, 0);
    expect(s.main.left).toBeCloseTo(s.navbar.right, 0);
    expect(s.main.right).toBeCloseTo(s.screen.right, 0);
    // the links, one open over its children, the selected child on the light blue ground and indented
    expect(s.links).toEqual(["Dashboard", "Analytics", "Audience", "Acquisition", "Retention", "Reports", "Campaigns", "Releases", "Settings", "Help", "Sign out"]);
    expect(s.selected).toMatchObject({ label: "Audience", bg: c("blue-light"), ink: c("blue-light-color") });
    expect(s.selected.left).toBeGreaterThan(s.selected.parent + 15);
    expect(s.icon).toMatch(SVG);
    expect(s.stats.map((x) => x.value)).toEqual(["18,204", "31,960", "34%", "2:41"]);
    expect(new Set(s.stats.map((x) => x.top)).size).toBe(1);
    expect(s.stats.map((x) => x.change)).toEqual(["green", "green", "red", "green"].map((p) => c(`color-${p}`)));
    expect(s.rings).toEqual([["72%", "teal"], ["45%", "grape"], ["88%", "blue"]].map(([value, p]) => ({ value, stroke: c(`${p}-filled`), centred: true })));
    expect(s.head).toEqual(["Page", "Visitors", "Trend", "Source", "Status"]);
    expect(s.stripes).toEqual([0, 1, 2, 3, 4, 5].map((n) => (n % 2 ? CLEAR : c("stripe"))));
    const want = [["Growing", "teal"], ["Steady", "blue"], ["Growing", "teal"], ["Falling", "red"], ["New", "grape"], ["Steady", "blue"]];
    expect(s.badges).toEqual(want.map(([label, p]) => [label, c(`${p}-light-color`), c(`${p}-light`)]));
  }
  // nothing fetched from elsewhere (C5, ADR-16.D4)
  expect(requests.filter((u) => !u.startsWith(origin) && !u.startsWith("data:") && !u.startsWith("blob:"))).toEqual([]);
  expect(errors).toEqual([]);
});

/** Where the kit itself falls short (the implementation page's table), as "ink on ground": dimmed text, placeholders,
 * an error, the link, white on the filled ground of most palettes and, in light, the palette's own text on its light
 * ground and on the page. Anything else below AA is the pack's fault. */
const PALETTES = ["dark", "gray", "red", "pink", "grape", "violet", "indigo", "blue", "cyan", "teal", "green", "lime", "yellow", "orange"];
const shortfalls = (c) => new Set([
  ...["bg", "surface", "surface-2"].flatMap((g) => ["dimmed", "placeholder", "error", "anchor"].map((i) => [i, g])),
  ["placeholder", "filled-input"],
  ...PALETTES.flatMap((p) => [["white", `${p}-filled`], [`${p}-filled`, "white"], [`${p}-light-color`, `${p}-light`], [`${p}-outline`, "bg"]]),
].map(([i, g]) => `${c(i)} on ${c(g)}`));
const hexes = (key) => key.match(/#[0-9a-f]{6}/g).map(rgb).join(" on ");

test("TC-1 step 3: mantine keeps the contrast of its text on its elements and its app shell, but for the kit's own shortfalls (R-PACK-045 C3)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1700, height: 1100 });
  const errors = await open(page, "#pack=mantine&tab=examples");
  await renderPack(page, "mantine");
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    for (const tab of ["elements", "examples"]) {
      await page.evaluate((name) => window.packGallery.tab(name), tab);
      await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
      // the shared examples are TC-2's
      await page.evaluate(() => { for (const p of document.querySelectorAll('.pattern:not([data-pattern^="mantine-"])')) p.style.display = "none"; });
      const { measured, found } = await page.evaluate(lowContrastText, {});
      expect(measured, `${appearance} ${tab}`).toBeGreaterThan(30);
      const known = shortfalls(THEME[appearance]);
      expect(Object.keys(found).filter((k) => !known.has(hexes(k))), `${appearance} ${tab}`).toEqual([]);
    }
  }
  expect(errors).toEqual([]);
});

/** Render a mockup in the pack at fit and read each button, field, avatar, switch and check box. */
const read = (page, source, appearance = "light") => page.evaluate(async ([src, mode]) => {
  const m = document.createElement("mockitdown-mockup");
  m.setAttribute("pack", "mantine");
  m.setAttribute("device", "fit");
  m.setAttribute("appearance", mode);
  const script = document.createElement("script");
  script.type = "text/mockitdown";
  script.textContent = src;
  m.append(script);
  document.body.replaceChildren(m);
  await m.rendered;
  return { diagnostics: m.diagnostics.map(String), parts: [...m.shadowRoot.querySelectorAll(".mkd-button, .mkd-alert, .mkd-field__control, .mkd-field__helper, .mkd-avatar, .mkd-toggle__track, .mkd-checkbox__box")].map((e) => {
    const s = getComputedStyle(e);
    const b = e.getBoundingClientRect();
    return { bg: s.backgroundColor, image: s.backgroundImage, ink: s.color, line: s.borderTopColor, radius: s.borderTopLeftRadius, height: Math.round(b.height), top: b.top };
  }) };
}, [source, appearance]);

test("V1: a palette gives a button its filled, light, outline, subtle, default, white, transparent and gradient forms, .radius(_:) its corner (R-PACK-045 C3, C9)", async ({ page }) => {
  await page.setViewportSize({ width: 1400, height: 900 });
  const errors = await open(page, "#pack=mantine");
  for (const appearance of ["light", "dark"]) {
    const c = THEME[appearance];
    const one = await read(page, 'Button("Save").variant(.light).color(.grape)', appearance);
    expect(one.diagnostics).toEqual([]);
    expect(one.parts[0]).toMatchObject({ bg: c("grape-light"), ink: c("grape-light-color"), height: 36, radius: "8px" });
    const variants = ["filled", "light", "outline", "subtle", "default", "white", "transparent", "gradient"];
    const { diagnostics, parts } = await read(page, `HStack {\n${variants.map((v) => `  Button("Save").variant(.${v}).color(.grape)`).join("\n")}\n}`, appearance);
    expect(diagnostics).toEqual([]);
    const [filled, light, outline, subtle, plain, white, transparent, gradient] = parts;
    expect(filled).toMatchObject({ bg: c("grape-filled"), ink: c("white") });
    expect(light).toMatchObject({ bg: c("grape-light"), ink: c("grape-light-color"), line: CLEAR });
    expect(outline).toMatchObject({ bg: CLEAR, ink: c("grape-outline"), line: c("grape-outline") });
    expect(plain).toMatchObject({ bg: c("default"), ink: c("default-color"), line: c("default-border") });
    expect(white).toMatchObject({ bg: c("white"), ink: c("grape-filled") });
    for (const b of [subtle, transparent]) expect(b).toMatchObject({ bg: CLEAR, ink: c("grape-light-color"), line: CLEAR });
    expect(gradient.image).toContain("linear-gradient(45deg");
  }
  // an alert's colour outweighs its severity, in whichever order the palettes stand
  const alerts = await read(page, 'VStack {\n  Alert("Failed", color: .red)\n  Alert("Saved", color: .green)\n  Alert("Note")\n}');
  expect(alerts.parts.map((p) => p.bg)).toEqual(["red", "green", "blue"].map((p) => THEME.light(`${p}-light`)));
  const { parts } = await read(page, `HStack {\n${["xs", "sm", "md", "lg", "xl"].map((r) => `  Button("Save").radius(.${r})`).join("\n")}\n}`);
  expect(parts.map((p) => p.radius)).toEqual(["2px", "4px", "8px", "16px", "32px"]);
  expect(errors).toEqual([]);
});

test("C9: the sizes xs to xl of the controls are the kit's, and an error is told by its colour and its message below (R-PACK-045 C9)", async ({ page }) => {
  await page.setViewportSize({ width: 1400, height: 1100 });
  const errors = await open(page, "#pack=mantine");
  const sizes = ["xs", "sm", "md", "lg", "xl"];
  for (const [name, want] of [["Button", [30, 36, 42, 50, 60]], ["TextInput", [30, 36, 42, 50, 60]], ["Avatar", [16, 26, 38, 56, 84]], ["Switch", [16, 20, 24, 30, 36]], ["Checkbox", [16, 20, 24, 30, 36]]]) {
    const { diagnostics, parts } = await read(page, `VStack(alignment: .leading) {\n${sizes.map((s) => `  ${name}("Ana Lima", size: "${s}")`).join("\n")}\n}`);
    expect(diagnostics).toEqual([]);
    expect(parts.map((p) => p.height), name).toEqual(want);
  }
  for (const appearance of ["light", "dark"]) {
    const c = THEME[appearance];
    const { parts } = await read(page, 'VStack {\n  TextInput("Email", value: "ana@example.com", description: "For the programme")\n  TextInput("Email", value: "ana@", error: "Not an address")\n}', appearance);
    const [first, second, third, fourth] = parts.toSorted((a, b) => a.top - b.top);
    expect(first.ink).toBe(c("dimmed")); // the description above its input
    expect(second.line).toBe(c("field-border"));
    expect(third).toMatchObject({ line: c("error"), ink: c("error") });
    expect(fourth.ink).toBe(c("error")); // the error below
  }
  expect(errors).toEqual([]);
});

/** C7: the pack's own examples, first in the gallery. */
const OWN = ["mantine-app-shell", "mantine-spotlight", "mantine-form"];

/** Every example's diagnostics and controls, the own examples' overflow, and the parts of the command palette and the form. */
function readExamples(own) {
  const box = (e) => (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const css = (e, p) => getComputedStyle(e, p);
  const text = (e) => e?.textContent.trim();
  const out = { diagnostics: [], overflow: {}, controls: {}, deleteAccount: null, steppers: {} };
  // the controls of the shared examples, the size and corner each has (Button, TextField, Toggle … in Mantine's style)
  const size = (name, e) => { (out.controls[name] ??= []).push(`${Math.round(box(e).height)} ${css(e).borderTopLeftRadius}`); };
  for (const p of document.querySelectorAll(".pattern")) {
    const id = p.dataset.pattern;
    const m = p.querySelector("mockitdown-mockup");
    for (const d of m.diagnostics) out.diagnostics.push(`${id}: ${String(d)}`);
    const frame = m.shadowRoot.querySelector(".mkd-frame");
    if (!frame.closest(".mkd-pack-mantine")) out.diagnostics.push(`${id}: not in the pack`);
    if (!own.includes(id)) {
      for (const e of frame.querySelectorAll(".mkd-button:not([data-icon-only='true'])")) size("button", e);
      for (const e of frame.querySelectorAll(".mkd-field:not([data-kind='multiline']) .mkd-field__control")) size("field", e);
      for (const e of frame.querySelectorAll(".mkd-toggle__track")) size("switch", e);
      for (const e of frame.querySelectorAll(".mkd-checkbox__box")) size("checkbox", e);
      for (const e of frame.querySelectorAll(".mkd-stepper__buttons")) size("stepper", e);
      for (const e of frame.querySelectorAll(".mkd-steps__marker")) size("step", e);
      for (const e of frame.querySelectorAll(".mkd-card")) (out.controls.card ??= []).push(`${css(e).borderTopWidth} ${css(e).borderTopLeftRadius}`);
      for (const e of frame.querySelectorAll(".mkd-stepper")) (out.steppers[id] ??= []).push([text(e.querySelector(".mkd-stepper__label")), text(e.querySelector(".mkd-stepper__value")) ?? null]);
      const del = [...frame.querySelectorAll(".mkd-button")].find((b) => text(b) === "Delete account");
      if (del) out.deleteAccount = { bg: css(del).backgroundColor, ink: css(del).color };
      continue;
    }
    const screen = frame.querySelector(".mkd-screen");
    const cut = [...frame.querySelectorAll(".mkd-text, .mkd-listitem__title, .mkd-listitem__subtitle, .mkd-button, .mkd-field__control, .mkd-segmented__item, .mkd-toggle, .mkd-card__title, .mkd-badge, .mkd-chip, .mkd-breadcrumb, .mkd-table td")]
      .filter((e) => e.offsetParent && e.scrollWidth > e.clientWidth + 1 && css(e).textOverflow !== "ellipsis").map((e) => text(e).slice(0, 30));
    if (screen.scrollWidth > screen.clientWidth + 1) cut.push(`screen wider by ${screen.scrollWidth - screen.clientWidth}`);
    if (screen.scrollHeight > screen.clientHeight + 1) cut.push(`screen taller by ${screen.scrollHeight - screen.clientHeight}`);
    for (const main of frame.querySelectorAll('[data-el="AppShellMain"]')) {
      const foot = Math.max(...[...main.querySelectorAll("*")].map((e) => box(e).bottom));
      if (foot > box(main).bottom + 1) cut.push(`page taller by ${Math.round(foot - box(main).bottom)}`);
    }
    out.overflow[id] = cut;
  }
  const rootOf = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`).shadowRoot;
  const palette = rootOf("mantine-spotlight");
  const [dialog, layer, page] = [".mkd-layer[data-kind='spotlight'] > .mkd-dialog", ".mkd-layer[data-kind='spotlight']", ".mkd-screen"].map((q) => box(palette.querySelector(q)));
  const actions = [...palette.querySelectorAll('[data-el="SpotlightAction"]')];
  out.spotlight = {
    shell: ["AppShellHeader", "AppShellNavbar", "AppShellMain"].every((n) => palette.querySelector(`[data-el="${n}"]`)),
    centred: Math.abs((dialog.left + dialog.right) / 2 - (page.left + page.right) / 2), width: Math.round(dialog.width),
    inside: dialog.top > page.top && dialog.bottom < page.bottom, veil: Math.round(layer.width - page.width), veilTop: Math.round(layer.top - page.top),
    search: text(palette.querySelector('[data-el="SpotlightSearch"] .mkd-field__input')),
    groups: [...palette.querySelectorAll('[data-el="SpotlightGroup"] > .mkd-section__header')].map(text),
    actions: actions.map((a) => text(a.querySelector(".mkd-listitem__title"))),
    chosen: actions.map((a) => css(a).backgroundColor), keys: [...palette.querySelectorAll('[data-el="SpotlightAction"] .mkd-kbd')].map(text),
    foot: box(palette.querySelector('[data-el="SpotlightFooter"]')).top >= box(actions.at(-1)).bottom,
  };
  const form = rootOf("mantine-form");
  const error = form.querySelector('.mkd-field[data-state="error"]');
  const control = box(error.querySelector(".mkd-field__control"));
  out.form = {
    dates: [...form.querySelectorAll('[data-el="DatePickerInput"] .mkd-field__input')].map(text),
    tops: new Set([...form.querySelectorAll('[data-el="DatePickerInput"], [data-el="TimeInput"]')].map((e) => Math.round(box(e.querySelector(".mkd-field__control")).top))).size,
    errors: form.querySelectorAll('[data-state="error"]').length,
    error: { label: text(error.querySelector(".mkd-field__label")).replace(/\s*\*$/, ""), message: text(error.querySelector(".mkd-field__helper")), ink: css(error.querySelector(".mkd-field__helper")).color,
      line: css(error.querySelector(".mkd-field__control")).borderTopColor, below: box(error.querySelector(".mkd-field__helper")).top >= control.bottom },
    tags: [...form.querySelectorAll('[data-el="TagsInput"] .mkd-chip')].map((e) => [text(e), Math.round(box(e).top)]),
    switches: [...form.querySelectorAll(".mkd-toggle")].map((t) => t.dataset.on === "true"),
    beside: box(form.querySelector('[data-el="Alert"]')).left > box(form.querySelector('[data-el="TagsInput"]')).right,
  };
  return out;
}

for (const wide of [false, true]) test(`TC-2: mantine shows its app shell, command palette and form first, then every shared example with its controls in the kit's style, in light and dark (R-PACK-045 C3, C4, C7, C9)${wide ? ", in a Linux reader's wider letters" : ""}`, async ({ page }) => {
  test.setTimeout(240_000);
  await page.setViewportSize({ width: 1700, height: 1100 });
  const requests = [];
  page.on("request", (r) => requests.push(r.url()));
  if (wide) await wideLetters(page, "-apple-system");
  const errors = await open(page, "#pack=mantine&tab=examples");
  if (wide) test.skip(!await wideLettersLoaded(page), "neither DejaVu Sans nor Verdana is installed");
  const summary = await renderPack(page, "mantine");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  expect(summary.patterns.slice(0, OWN.length)).toEqual(OWN);
  expect(summary.patterns).toEqual(patternsFor("mantine").map((p) => p.id));
  expect(summary.patterns.length).toBe(OWN.length + 12);
  await page.evaluate(() => window.packGallery.tab("examples"));
  for (const appearance of ["light", "dark"]) {
    const c = THEME[appearance];
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    const s = await page.evaluate(readExamples, OWN);
    expect(s.diagnostics, appearance).toEqual([]);
    for (const id of OWN) expect(s.overflow[id], `${appearance} ${id}`).toEqual([]);
    // the command palette: centred near the top over the veiled shell, its first action chosen
    expect(s.spotlight, appearance).toMatchObject({ shell: true, width: 600, inside: true, veil: 0, veilTop: 0, search: "re", groups: ["Pages", "Actions"], foot: true });
    expect(s.spotlight.centred, appearance).toBeLessThan(2);
    expect(s.spotlight.actions).toEqual(["Reports", "Retention", "Releases", "Create a report", "Resume the newsletter"]);
    expect(s.spotlight.chosen, appearance).toEqual([c("accent"), CLEAR, CLEAR, CLEAR, CLEAR]);
    expect(s.spotlight.keys).toEqual(["⌘N", "⌘R"]);
    // the form: both dates and the time in a row, the end date alone in error with its message below, tags in one line
    expect(s.form, appearance).toMatchObject({ dates: ["Apr 17, 2027", "Apr 16, 2027"], tops: 1, errors: 1, switches: [true, true, false], beside: true });
    expect(s.form.error, appearance).toEqual({ label: "Ends", message: "Ends before it starts", ink: c("error"), line: c("error"), below: true });
    expect(s.form.tags.map(([t]) => t)).toEqual(["sailing", "night", "beginners"]);
    expect(new Set(s.form.tags.map(([, top]) => top)).size, appearance).toBe(1);
    // the shared examples' controls are the kit's: 36-point buttons, fields and number steppers with 8-point corners,
    // the 20-point switch and check box, 42-point steps, outlined cards
    const kinds = Object.fromEntries(Object.entries(s.controls).map(([k, v]) => [k, [...new Set(v)]]));
    expect(kinds, appearance).toEqual({ button: ["36 8px"], field: ["36 8px"], switch: ["20 1000px"], checkbox: ["20 8px"], stepper: ["36 8px"], step: ["42 50%"], card: ["1px 8px"] });
    // the core's number stepper, though Mantine's Stepper is a row of steps (R-EVAL-004.C13)
    expect(s.steppers, appearance).toEqual({ settings: [["Reminders per day", "3"]], "product-page": [["Quantity: 1", null]] });
    expect(s.deleteAccount, appearance).toEqual({ bg: c("default"), ink: c("color-red") });
    // every example's text readable but for the kit's own shortfalls (C3)
    const { measured, found } = await page.evaluate(lowContrastText, {});
    expect(measured, appearance).toBeGreaterThan(500);
    const known = shortfalls(c);
    expect(Object.entries(found).filter(([k]) => !known.has(hexes(k))), appearance).toEqual([]);
  }
  const origin = new URL(page.url()).origin;
  expect(requests.filter((u) => !u.startsWith(origin) && !u.startsWith("data:") && !u.startsWith("blob:"))).toEqual([]);
  expect(errors).toEqual([]);
});
