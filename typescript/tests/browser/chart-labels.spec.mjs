// Text drawn on a chart's own colours in every pack (R-REND-012, #217), in a browser: the values of a heat map's cells,
// strong or weak, and the names and shares in the areas of a pie, a donut and a treemap, also when the chart is given a
// tint of each named colour, read at WCAG 2.2 AA (4.5:1, large text 3:1) on the fill under them, light and dark. Each
// entry of the gallery's side panel, and each pack it hides, is drawn on its own default device. The fills are left as
// the pack draws them.
import { expect, test } from "@playwright/test";
import { lowContrastText } from "./contrast-helpers.mjs";
import { ENTRIES, INDEX, entryName, open } from "./gallery-helpers.mjs";

const HUES = ["red", "orange", "yellow", "green", "mint", "teal", "cyan", "blue", "indigo", "purple", "pink", "brown", "gray", "white", "black"];
const SIX = 'labels: ["A", "B", "C", "D", "E", "F"], values: [20, 19, 18, 17, 16, 15], showValues: true';
const HEAT = "matrix: [[0, 1, 2, 3, 4, 5], [6, 7, 8, 9, 10, 11]], showValues: true";
const charts = (tint = "") => `Heatmap(${HEAT})${tint}\nPieChart(${SIX})${tint}\nDonutChart(${SIX})${tint}\nTreemap(${SIX})${tint}`;
const SOURCE = `VStack {\n${charts()}\n${HUES.map((h) => charts(`.tint(.${h})`)).join("\n")}\n}`;
/** Values in the cells (12 per heat map), shares in the areas of the pie and donut (6 each), names and values in the treemap. */
const ON = ".mkd-chart__label--on, .mkd-chart__label--cell";

/** Draws the source on its own, in the entry's pack and platform; the mockup's diagnostics. */
const draw = (page, { pack, platform }, appearance) => page.evaluate(async ([p, on, look, src]) => {
  const m = document.createElement("mockitdown-mockup");
  m.setAttribute("pack", p);
  if (on) m.setAttribute("platform", on);
  m.setAttribute("appearance", look);
  const script = document.createElement("script");
  script.type = "text/mockitdown";
  script.textContent = src;
  m.append(script);
  document.body.replaceChildren(m);
  await m.rendered;
  return m.diagnostics.map(String);
}, [pack, platform ?? null, appearance, SOURCE]);

const ALL = [...ENTRIES, ...(INDEX.hidden ?? []).map((p) => ({ pack: typeof p === "string" ? p : p.pack ?? p.id }))];

for (const entry of ALL) {
  test(`#217: text on the chart colours of ${entryName(entry)} reads, tinted or not, light and dark (R-REND-012)`, async ({ page }) => {
    test.setTimeout(60_000);
    await open(page);
    for (const appearance of ["light", "dark"]) {
      expect(await draw(page, entry, appearance), appearance).toEqual([]);
      const onFill = await page.evaluate((sel) => document.querySelector("mockitdown-mockup").shadowRoot.querySelectorAll(sel).length, ON);
      expect(onFill, appearance).toBeGreaterThanOrEqual((1 + HUES.length) * 12);
      const { found } = await page.evaluate(lowContrastText, {});
      const onCharts = Object.fromEntries(Object.entries(found).filter(([k]) => /mkd-chart__label--(on|cell)/.test(k)));
      expect(onCharts, appearance).toEqual({});
    }
  });
}
