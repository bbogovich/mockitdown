// The shared examples in every pack (R-PACK-008 C45, TC-2 step 24): what the pack renders of dashboard, admin-console,
// calendar, list-detail, wizard and sign-in stays readable and on its screen. Geometry only, read in the pack's own
// pixels, and the two whose width depends on their text also with letters a tenth wider than this machine's, so that
// no expectation hangs on one machine's fonts.
import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { CHUNKS, open, PACKS, PATTERNS } from "./gallery-helpers.mjs";
import { wideLetters, wideLettersLoaded } from "./wide-fonts.mjs";

const IDS = ["dashboard", "admin-console", "calendar", "list-detail", "wizard", "sign-in"];
const SHARED = Object.fromEntries(PATTERNS.filter((p) => IDS.includes(p.id) && !p.packs).map((p) => [p.id, p]));
const source = (pattern, pack) => readFileSync(new URL(`../../../shared/patterns/${pattern.variants?.[pack] ?? pattern.file}`, import.meta.url), "utf8");

/** Draws one source alone; the facts the tests read of it, lengths in the frame's own pixels. */
const draw = (page, pack, device, src, wide = false) => page.evaluate(async ([p, d, code, wider]) => {
  const m = document.createElement("mockitdown-mockup");
  m.setAttribute("pack", p);
  if (d) m.setAttribute("device", d);
  m.code = code;
  m.style.cssText = "display:block;width:1400px";
  document.body.replaceChildren(m);
  await m.rendered;
  const root = m.shadowRoot;
  if (wider) {
    const style = document.createElement("style");
    style.textContent = ".mkd-frame * { letter-spacing: .06em !important; }";
    root.append(style);
  }
  const frame = root.querySelector(".mkd-frame");
  const screen = root.querySelector(".mkd-screen");
  const unit = frame.getBoundingClientRect().width / frame.offsetWidth;
  const box = (e) => e.getBoundingClientRect();
  const s = box(screen);

  // the farthest any part reaches past the screen, and the columns and steps whose own box cuts their content
  let past = 0;
  for (const e of screen.querySelectorAll(":not(svg *)")) {
    const r = box(e);
    if (r.width && r.height) past = Math.max(past, (r.right - s.right) / unit);
  }
  const cut = [...screen.querySelectorAll(".mkd-split__col, .mkd-steps, .mkd-steps *")]
    .filter((e) => e.clientWidth > 0 && e.scrollWidth > e.clientWidth + 1).map((e) => e.className);

  const charts = [...screen.querySelectorAll(".mkd-chart:not([data-kind='sparkline']) .mkd-chart__svg")].map((svg) =>
    Math.min(box(svg).width / svg.viewBox.baseVal.width, box(svg).height / svg.viewBox.baseVal.height) / unit);

  const events = [...screen.querySelectorAll(".mkd-schedule__event")].map((e) => {
    const [title, time] = [box(e.children[0]), box(e.children[1])];
    const own = box(e);
    const shown = time.top < own.bottom - 1 && time.left < own.right - 1;
    const line = document.createRange();
    line.selectNodeContents(e.children[0]);
    return {
      text: e.textContent,
      short: e.dataset.short === "true",
      over: shown && Math.min(title.bottom, time.bottom) - Math.max(title.top, time.top) > unit && Math.min(title.right, time.right) - Math.max(title.left, time.left) > unit,
      titleCut: Math.max(0, box(line).bottom - title.bottom, title.bottom - own.bottom, own.top - title.top) / unit,
    };
  });

  const card = screen.querySelector(".mkd-card");
  const steps = [...screen.querySelectorAll(".mkd-steps__title")].map((t) => [t.textContent, box(t).width > 0]);
  return {
    width: s.width / unit, cards: [...screen.querySelectorAll(".mkd-chart:not([data-kind='sparkline'])")].flatMap((c) => c.closest(".mkd-card") ?? []).map(box)
      .map((c) => [(c.left - s.left) / unit, (s.right - c.right) / unit, c.top / unit]),
    diagnostics: m.diagnostics.map(String), past: Math.round(past), cut, charts, events, steps,
    columns: [...screen.querySelectorAll(".mkd-split__col")].filter((c) => box(c).width > 0).length,
    sides: card && [(box(card).left - s.left) / unit, (s.right - box(card).right) / unit],
  };
}, [pack, device, src, wide]);

for (let chunk = 0; chunk < CHUNKS; chunk++) {
  const packs = PACKS.filter((_, i) => i % CHUNKS === chunk);
  /** The packs of this chunk showing the example, each with the example's source. */
  const showing = (id) => packs.filter((p) => !SHARED[id].omit?.includes(p)).map((p) => [p, source(SHARED[id], p)]);
  const part = `(${chunk + 1}/${CHUNKS}) (R-PACK-008 C45)`;

  test(`TC-2: a chart of a shared example keeps its labels near their own size ${part}`, async ({ page }) => {
    test.setTimeout(180_000);
    await open(page);
    for (const id of ["dashboard", "admin-console"]) {
      for (const [pack, src] of showing(id)) {
        const drawn = await draw(page, pack, SHARED[id].device, src);
        expect(drawn.diagnostics, `${id} ${pack}`).toEqual([]);
        expect(drawn.charts.length, `${id} ${pack}`).toBeGreaterThan(1);
        // dashboard's charts stand side by side over a wide window, filling its width
        if (id === "dashboard" && drawn.width > 1100) {
          expect(new Set(drawn.cards.map(([, , top]) => Math.round(top))).size, `${id} ${pack}`).toBe(1);
          expect(drawn.cards.at(-1)[1], `${id} ${pack}`).toBeLessThan(60);
        }
        for (const scale of drawn.charts) {
          expect(scale, `${id} ${pack}`).toBeLessThanOrEqual(1.31);
          expect(scale, `${id} ${pack}`).toBeGreaterThan(0.45);
        }
      }
    }
  });

  test(`TC-2: an event of the week calendar draws its title and time apart ${part}`, async ({ page }) => {
    test.setTimeout(180_000);
    await open(page);
    for (const [pack, src] of showing("calendar")) {
      for (const wide of [false, true]) {
        const { events } = await draw(page, pack, "desktop", src, wide);
        expect(events.filter((e) => e.short).length, pack).toBe(6);
        for (const e of events) {
          expect(e.over, `${pack}: ${e.text}`).toBe(false);
          expect(e.titleCut, `${pack}: ${e.text}`).toBeLessThanOrEqual(1);
        }
      }
    }
  });

  test(`TC-2: list-detail and wizard fit a phone ${part}`, async ({ page }) => {
    test.setTimeout(180_000);
    await open(page);
    for (const [pack, src] of showing("list-detail")) {
      const drawn = await draw(page, pack, "phone", src);
      expect([drawn.past, drawn.cut, drawn.columns], `list-detail ${pack}`).toEqual([0, [], 1]);
    }
    for (const [pack, src] of showing("wizard")) {
      for (const wide of [false, true]) {
        const drawn = await draw(page, pack, "phone", src, wide);
        expect([drawn.past, drawn.cut], `wizard ${pack}${wide ? ", wider letters" : ""}`).toEqual([0, []]);
        expect(drawn.steps, pack).toEqual(["Details", "Team", "Billing", "Review"].map((t) => [t, true]));
      }
    }
  });

  test(`TC-2: the sign-in card stands in the middle of the screen ${part}`, async ({ page }) => {
    test.setTimeout(180_000);
    await open(page);
    for (const [pack, src] of showing("sign-in")) {
      for (const device of ["", "desktop", "phone"]) {
        const { sides } = await draw(page, pack, device, src);
        expect(Math.abs(sides[0] - sides[1]), `${pack} ${device || "own device"}: ${sides}`).toBeLessThanOrEqual(1);
      }
    }
  });
}

test("TC-2: a width limit centres only what its stack centres (R-PACK-008 C45)", async ({ page }) => {
  await open(page);
  const left = async (src) => (await draw(page, "base", "desktop", src)).sides;
  const card = `Card("Limited") { Text("Body") }.frame(maxWidth: 300)`;
  expect((await left(`VStack(alignment: .leading) { ${card} }`))[0]).toBeLessThanOrEqual(1);
  expect((await left(`VStack(alignment: .trailing) { ${card}; Text("A wider line of text than the card, so the stack is wide").frame(maxWidth: .infinity) }`))[1]).toBeLessThanOrEqual(1);
  const middle = await left(`VStack { ${card}; Spacer() }.frame(maxWidth: .infinity)`);
  expect(Math.abs(middle[0] - middle[1])).toBeLessThanOrEqual(1);
});

test("TC-2: a plot's own height sets how far it grows, an author's frame height wins (R-PACK-008 C45)", async ({ page }) => {
  await open(page);
  const scale = async (args, frame = "") => (await draw(page, "base", "desktop", `Chart(kind: .bar, values: [3, 5, 4]${args})${frame}`)).charts[0];
  expect(await scale("")).toBeCloseTo(1.3, 1);
  expect(await scale(", chartHeight: 100")).toBeCloseTo(1.3, 1);
  expect(await scale("", ".frame(height: 400)")).toBeGreaterThan(1.5);
});

// The figures and steps of the examples of swiftui and win95 (R-PACK-008 C46), in this machine's letters and in a Linux
// reader's (R-WEB-005.C7): the family each pack names first is the one drawn in wide letters.
for (const [pack, family] of [["swiftui", "-apple-system"], ["win95", "MS Sans Serif"]]) {
  for (const wide of [false, true]) {
    test(`TC-2: ${pack} keeps the figures of dashboard and admin-console inside their cards and wizard on its screen${wide ? ", in a Linux reader's wider letters" : ""} (R-PACK-008 C46)`, async ({ page }) => {
      if (wide) await wideLetters(page, family);
      await open(page);
      if (wide) test.skip(!await wideLettersLoaded(page), "neither DejaVu Sans nor Verdana is installed");
      for (const [id, figures] of [["dashboard", 3], ["admin-console", 4], ["wizard", 0]]) {
        const drawn = await draw(page, pack, SHARED[id].device, source(SHARED[id], pack));
        expect([drawn.diagnostics, drawn.past, drawn.cut], id).toEqual([[], 0, []]);
        const stats = await page.evaluate(() => [...document.querySelector("mockitdown-mockup").shadowRoot.querySelectorAll(".mkd-stat")].map((card) => {
          const unit = card.getBoundingClientRect().width / card.offsetWidth;
          const inner = card.getBoundingClientRect().right / unit - parseFloat(getComputedStyle(card).paddingRight);
          return [...card.querySelectorAll(".mkd-stat__label, .mkd-stat__value, .mkd-stat__change")].map((part) => {
            const text = document.createRange();
            text.selectNodeContents(part);
            return [part.textContent, text.getBoundingClientRect().right / unit - inner];
          });
        }));
        expect(stats.length, id).toBe(figures);
        for (const [text, over] of stats.flat()) expect(over, `${id}: ${text}`).toBeLessThanOrEqual(0.5);
      }
    });
  }
}
