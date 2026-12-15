// The chakra pack in a browser (R-PACK-044 TC-1 step 3 and V1): the dashboard rendered through the gallery page
// (pages/packs.html) in both appearances, checked through computed styles and geometry, the contrast of the text on the
// pack's elements and its dashboard, and the colour palettes, variants and sizes of its controls. Expected values are
// written by hand from the clauses: Chakra UI's default theme.
import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { lowContrastText } from "./contrast-helpers.mjs";
import { open, renderPack } from "./gallery-helpers.mjs";

const { tokens } = JSON.parse(readFileSync(new URL("../../../shared/packs/chakra/pack.json", import.meta.url), "utf8"));
const rgb = (hex) => `rgb(${hex.match(/[0-9a-f]{2}/g).map((h) => parseInt(h, 16)).join(", ")})`;
/** The theme's colours by token (C3), light and dark; test_chakra.py checks the values. */
const THEME = Object.fromEntries(["light", "dark"].map((a) => {
  const t = { ...tokens.light, ...(a === "dark" ? tokens.dark : {}) };
  return [a, (name) => rgb(t[name])];
}));
const SVG = /^url\("data:image\/svg\+xml,/;
/** Chakra's contrast colour on its solid green, teal and orange reads 3.3:1 to 3.7:1. */
const SHORTFALLS = ['.mkd-toast[data-severity="success"]', '.mkd-alert[data-variant="solid"][data-severity="warning"]',
  ...["green", "teal", "orange"].map((p) => `[data-design="${p}"][data-variant="solid"]`)].flatMap((s) => [s, `${s} *`]).join(", ");
const CLEAR = "rgba(0, 0, 0, 0)";

/** The dashboard's parts, read in the page. */
function readDashboard() {
  const box = (e) => (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const text = (e) => e?.textContent.trim();
  const css = (e, p) => getComputedStyle(e, p);
  const root = document.querySelector('.pattern[data-pattern="chakra-dashboard"] mockitdown-mockup').shadowRoot;
  const all = (s) => [...root.querySelectorAll(s)];
  const screen = root.querySelector(".mkd-screen");
  const primary = all(".mkd-button").find((b) => text(b) === "New project");
  const selected = root.querySelector('.mkd-navitem[data-selected="true"] .mkd-navitem__row');
  return {
    browser: !!root.querySelector('.mkd-chrome[data-chrome="browser"]'),
    screen: { ...box(screen), over: screen.scrollHeight - screen.clientHeight, wider: screen.scrollWidth - screen.clientWidth, bg: css(screen).backgroundColor },
    primary: { bg: css(primary).backgroundColor, ink: css(primary).color, height: box(primary).height, radius: css(primary).borderTopLeftRadius },
    selected: { label: text(selected), bg: css(selected).backgroundColor, icon: css(selected.querySelector(".mkd-icon")).maskImage },
    stats: all(".mkd-stat").map((s) => {
      const change = s.querySelector(".mkd-stat__change");
      return { ...box(s), value: text(s.querySelector(".mkd-stat__value")), change: css(change).color, bg: css(change).backgroundColor, arrow: css(change, "::before").maskImage };
    }),
    head: all(".mkd-table th").map(text),
    rows: all(".mkd-table tbody tr").length,
    badges: all(".mkd-table .mkd-badge").map((b) => ({ label: text(b), ink: css(b).color, bg: css(b).backgroundColor })),
    bars: all(".mkd-table .mkd-progress__track").map((t) => ({ height: css(t).height, part: Math.round(100 * box(t.firstElementChild).width / box(t).width) })),
    timeline: all(".mkd-timelineitem").map((i) => ({ title: text(i.querySelector(".mkd-timelineitem__title")), dot: css(i.querySelector(".mkd-timelineitem__dot")).backgroundColor })),
  };
}

test("TC-1 step 3: chakra shows the dashboard with its stats, table with statuses and timeline in Chakra's theme, nothing fetched (R-PACK-044 C2, C3, C5, C7, C9)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1700, height: 1100 });
  const requests = [];
  page.on("request", (r) => requests.push(r.url()));
  const errors = await open(page, "#pack=chakra&tab=examples");
  const summary = await renderPack(page, "chakra");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  expect(summary.patterns[0]).toBe("chakra-dashboard");
  await page.evaluate(() => window.packGallery.tab("examples"));
  const origin = new URL(page.url()).origin;
  for (const appearance of ["light", "dark"]) {
    const c = THEME[appearance];
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    const s = await page.evaluate(readDashboard);
    expect(s.browser).toBe(true);
    expect(s.screen.over, appearance).toBeLessThanOrEqual(0);
    expect(s.screen.wider, appearance).toBeLessThanOrEqual(0);
    expect(s.screen.bg).toBe(c("bg"));
    // the solid button in the default gray palette, size sm: 36 points, the l2 corner
    expect(s.primary).toMatchObject({ bg: c("gray-solid"), ink: c("gray-contrast"), radius: "4px" });
    expect(s.primary.height).toBeCloseTo(36, 0);
    expect(s.selected).toMatchObject({ label: "Overview", bg: c("gray-subtle") });
    expect(s.selected.icon).toMatch(SVG);
    // four stats in a row, a rise green under an up arrow, a fall red under a down arrow
    expect(s.stats.map((x) => x.value)).toEqual(["1,204", "86", "94%", "42 min"]);
    expect(new Set(s.stats.map((x) => Math.round(x.top))).size).toBe(1);
    expect(s.stats.map((x) => x.change)).toEqual(["green", "red", "green", "green"].map((p) => c(`${p}-fg`)));
    expect(s.stats[0].arrow).toMatch(SVG);
    expect(s.stats[1].arrow).not.toBe(s.stats[0].arrow);
    // the table: a progress bar and a badge in its status' palette in every row
    expect(s.head).toEqual(["Project", "Owner", "Progress", "Due", "Status"]);
    expect(s.rows).toBe(7);
    const want = [["On track", "green"], ["At risk", "orange"], ["In review", "purple"], ["Shipped", "blue"], ["Blocked", "red"], ["On track", "green"], ["Planned", "gray"]];
    expect(s.badges).toEqual(want.map(([label, p]) => ({ label, ink: c(`${p}-fg`), bg: c(`${p}-subtle`) })));
    expect(s.bars.map((b) => b.part)).toEqual([80, 45, 62, 100, 20, 55, 10]);
    for (const b of s.bars) expect(b.height).toBe("8px");
    expect(s.timeline).toHaveLength(5);
    expect(s.timeline[0]).toEqual({ title: "Version 2.4 released", dot: c("teal-solid") });
    expect(s.timeline[1].dot).toBe(c("gray-solid"));
    expect(s.timeline[2].dot).toBe(c("red-solid"));
  }
  // nothing fetched from elsewhere (C5, ADR-16.D4)
  expect(requests.filter((u) => !u.startsWith(origin) && !u.startsWith("data:") && !u.startsWith("blob:"))).toEqual([]);
  expect(errors).toEqual([]);
});

test("TC-1 step 3: chakra keeps the contrast of its text on its elements and its dashboard (R-PACK-044 C3)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1700, height: 1100 });
  const errors = await open(page, "#pack=chakra&tab=examples");
  await renderPack(page, "chakra");
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    for (const tab of ["elements", "examples"]) {
      await page.evaluate((name) => window.packGallery.tab(name), tab);
      await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
      // the shared examples are TC-2's. Chakra's own shortfalls, as the implementation page records: white on the solid
      // green and teal and, in light, the solid orange.
      await page.evaluate(() => { for (const p of document.querySelectorAll('.pattern:not([data-pattern^="chakra-"])')) p.style.display = "none"; });
      const { measured, found } = await page.evaluate(lowContrastText, { skip: SHORTFALLS });
      expect(measured, `${appearance} ${tab}`).toBeGreaterThan(30);
      expect(found, `${appearance} ${tab}`).toEqual({});
    }
  }
  expect(errors).toEqual([]);
});

/** Render a mockup in the pack at fit and read each button, field and avatar. */
const read = (page, source, appearance = "light") => page.evaluate(async ([src, mode]) => {
  const m = document.createElement("mockitdown-mockup");
  m.setAttribute("pack", "chakra");
  m.setAttribute("device", "fit");
  m.setAttribute("appearance", mode);
  const script = document.createElement("script");
  script.type = "text/mockitdown";
  script.textContent = src;
  m.append(script);
  document.body.replaceChildren(m);
  await m.rendered;
  return { diagnostics: m.diagnostics.map(String), parts: [...m.shadowRoot.querySelectorAll(".mkd-button, .mkd-field__control, .mkd-avatar, .mkd-progress__bar")].map((e) => {
    const s = getComputedStyle(e);
    return { bg: s.backgroundColor, ink: s.color, line: s.borderTopColor, ring: s.boxShadow, height: Math.round(e.getBoundingClientRect().height) };
  }) };
}, [source, appearance]);

test("V1: a colour palette gives a button its solid, subtle, surface, outline, ghost and plain forms, and reaches everything in a container (R-PACK-044 C3, C9)", async ({ page }) => {
  await page.setViewportSize({ width: 1400, height: 900 });
  const errors = await open(page, "#pack=chakra");
  for (const appearance of ["light", "dark"]) {
    const c = THEME[appearance];
    const one = await read(page, 'Button("Save").colorPalette(.teal)', appearance);
    expect(one.diagnostics).toEqual([]);
    expect(one.parts[0]).toMatchObject({ bg: c("teal-solid"), ink: c("teal-contrast"), height: 40 });
    const { diagnostics, parts } = await read(page, `HStack {\n${["solid", "subtle", "surface", "outline", "ghost", "plain"].map((v) => `  Button("Save").variant(.${v})`).join("\n")}\n  Progress(value: 50)\n}\n.colorPalette(.teal)`, appearance);
    expect(diagnostics).toEqual([]);
    const [solid, subtle, surface, outline, ghost, plain, bar] = parts;
    expect(solid).toMatchObject({ bg: c("teal-solid"), ink: c("teal-contrast") });
    expect(subtle).toMatchObject({ bg: c("teal-subtle"), ink: c("teal-fg"), ring: "none" });
    expect(surface).toMatchObject({ bg: c("teal-subtle"), ink: c("teal-fg") });
    expect(surface.ring).toContain(c("teal-muted"));
    expect(outline).toMatchObject({ bg: CLEAR, ink: c("teal-fg"), line: c("teal-border") });
    for (const b of [ghost, plain]) expect(b).toMatchObject({ bg: CLEAR, ink: c("teal-fg"), line: CLEAR });
    expect(bar.bg).toBe(c("teal-solid"));
  }
  expect(errors).toEqual([]);
});

test("C9: the sizes 2xs to 2xl of a button, an input and an avatar are the kit's (R-PACK-044 C9)", async ({ page }) => {
  await page.setViewportSize({ width: 1400, height: 1100 });
  const errors = await open(page, "#pack=chakra");
  const sizes = ["2xs", "xs", "sm", "md", "lg", "xl", "2xl"];
  for (const [name, want] of [["Button", [24, 32, 36, 40, 44, 48, 64]], ["Input", [28, 32, 36, 40, 44, 48, 64]], ["Avatar", [24, 32, 36, 40, 44, 48, 64]]]) {
    const { diagnostics, parts } = await read(page, `VStack(alignment: .leading) {\n${sizes.map((s) => `  ${name}("Ana Lima", size: "${s}")`).join("\n")}\n}`);
    expect(diagnostics).toEqual([]);
    expect(parts.map((p) => p.height), name).toEqual(want);
  }
  expect(errors).toEqual([]);
});
