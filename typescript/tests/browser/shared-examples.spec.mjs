// The shared examples in every pack (R-PACK-008 C45, TC-2 step 24): what the pack renders of dashboard, admin-console,
// calendar, list-detail, wizard, sign-in and data-table stays readable and on its screen. Geometry only, read in the pack's own
// pixels, and where the width depends on the text also in "wider letters": a Linux reader's (DejaVu Sans or Verdana in
// every pack, R-WEB-005.C7), set .06em apart as a margin. Never the spacing on this machine's own letters: on a Mac that is
// narrower than what Linux draws, and a number cut there passed here (#220).
import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { CHUNKS, open, PACKS, PATTERNS } from "./gallery-helpers.mjs";
import { allWide, wideLetters, wideLettersLoaded } from "./wide-fonts.mjs";

const IDS = ["dashboard", "admin-console", "calendar", "list-detail", "wizard", "sign-in", "data-table"];
const NO_WIDE = "neither DejaVu Sans nor Verdana is installed";
const TABLET = ["swiftui", "android", "ionic", "flutter"]; // packs whose gallery draws a desktop example on a tablet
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
    window.widen(root.querySelector(".mkd-frame"));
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

/**
 * What of the drawn mockup a reader loses (R-PACK-008 C47), in the frame's own pixels: text past its card, or past the
 * box or screen that clips it, two texts on each other, and cards past the screen. `scrolls` leaves out what is past the
 * lower edge of a scroll view, which a reader reaches by scrolling. Text that ends in an ellipsis is listed apart.
 */
const lost = (page, scrolls = false) => page.evaluate((below) => {
  const root = document.querySelector("mockitdown-mockup").shadowRoot;
  const frame = root.querySelector(".mkd-frame");
  const screen = root.querySelector(".mkd-screen");
  const unit = frame.getBoundingClientRect().width / frame.offsetWidth;
  const found = [];
  const dots = [];
  const shown = [];
  const texts = document.createTreeWalker(screen, NodeFilter.SHOW_TEXT);
  for (let node; (node = texts.nextNode());) {
    const parent = node.parentElement;
    if (!node.data.trim() || parent.closest("title, desc, defs") || getComputedStyle(parent).visibility === "hidden") continue;
    const range = document.createRange();
    range.selectNodeContents(node);
    const text = range.getBoundingClientRect();
    if (text.width < 2 || text.height < 2) continue;
    const label = node.data.trim();
    const card = parent.closest(".mkd-card, .mkd-stat, .mkd-table-wrap");
    let whole = true;
    let scrolled = false;
    for (let box = parent; box !== frame.parentElement; box = box.parentElement) {
      const style = getComputedStyle(box);
      if (style.display === "contents" || style.display === "inline") continue;
      const clips = style.overflowX !== "visible" || box === screen;
      if (!clips && box !== card) continue;
      if (style.textOverflow === "ellipsis" && box.scrollWidth > box.clientWidth) {
        dots.push(label);
        whole = false;
        break;
      }
      const edge = box.getBoundingClientRect();
      const x = Math.max(text.right - edge.right, edge.left - text.left) / unit;
      const y = Math.max(text.bottom - edge.bottom, edge.top - text.top) / unit;
      if (y > 3 && below && box.matches(".mkd-scroll")) scrolled = true;
      if (x > 1 || (y > 3 && !scrolled)) {
        found.push(`"${label}" ${Math.round(Math.max(x, y))}px past ${box.className}`);
        whole = false;
        break;
      }
    }
    if (whole && !scrolled) shown.push([label, text]);
  }
  for (const [i, [a, p]] of shown.entries()) {
    for (const [b, q] of shown.slice(i + 1)) {
      const w = (Math.min(p.right, q.right) - Math.max(p.left, q.left)) / unit;
      const h = (Math.min(p.bottom, q.bottom) - Math.max(p.top, q.top)) / unit;
      if (w > 2 && h > 5) found.push(`"${a}" under "${b}"`);
    }
  }
  const end = screen.getBoundingClientRect().bottom;
  for (const card of below ? [] : screen.querySelectorAll(".mkd-card, .mkd-stat, .mkd-table-wrap")) {
    const past = (card.getBoundingClientRect().bottom - end) / unit;
    if (past > 1) found.push(`${card.className} ${Math.round(past)}px past the screen's lower edge`);
  }
  return { found, dots, shown: shown.map(([label]) => label) };
}, scrolls);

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
        // the compact console of the small retro screens has one chart
        expect(drawn.charts.length, `${id} ${pack}`).toBeGreaterThan(SHARED[id].variants?.[pack] ? 0 : 1);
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
    test.skip(!await allWide(page), NO_WIDE);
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
    test.skip(!await allWide(page), NO_WIDE);
    const wrongLD = [];
    for (const [pack, src] of showing("list-detail")) {
      const drawn = await draw(page, pack, "phone", src);
      expect([drawn.past, drawn.cut, drawn.columns], `list-detail ${pack}`).toEqual([0, [], 1]);
      // #235: on the pack's own screen too (mac-classic's 512 x 342 and gsos's 640 x 400 cut the last column)
      for (const wide of [false, true]) {
        const own = await draw(page, pack, "", src, wide);
        if (own.past || own.cut.length) wrongLD.push(`list-detail ${pack} own device${wide ? ", wider letters" : ""}: ${own.past}px past, cut ${own.cut.join(" ")}`);
      }
    }
    expect(wrongLD).toEqual([]);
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

  test(`TC-2: admin-console, data-table and dashboard keep their content in its card and on the screen (${chunk + 1}/${CHUNKS}) (R-PACK-008 C47)`, async ({ page }) => {
    test.setTimeout(300_000);
    await open(page);
    test.skip(!await allWide(page), NO_WIDE);
    const wrong = [];
    const look = async (id, pack, src, device, needed, scrolls = false) => {
      for (const wide of [false, true]) {
        const at = `${id} ${pack} ${device || "own device"}${wide ? ", wider letters" : ""}`;
        const drawn = await draw(page, pack, device, src, wide);
        const { found, dots, shown } = await lost(page, scrolls);
        if (drawn.past) found.push(`${drawn.past}px past the right edge`);
        found.push(...drawn.diagnostics, ...needed.filter((text) => !shown.includes(text)).map((text) => `"${text}" not shown`));
        // a placeholder may end in an ellipsis, a figure or a cell may not
        found.push(...dots.filter((text) => !text.startsWith("Search")).map((text) => `"${text}" shortened`));
        if (found.length) wrong.push(`${at}: ${found.join("; ")}`);
      }
    };
    for (const [pack, src] of showing("data-table")) {
      for (const device of ["phone", "", "desktop"]) await look("data-table", pack, src, device, ["Customers", "Name", "Status", "Plan", "Ana Lima", "Chen Wu"]);
    }
    for (const [pack, src] of showing("admin-console")) {
      const devices = TABLET.includes(pack) ? ["desktop", "tablet"] : ["desktop"];
      for (const device of devices) await look("admin-console", pack, src, device, ["$128.4k", "#10428"]);
    }
    for (const [pack, src] of showing("dashboard")) await look("dashboard", pack, src, "phone", ["Overview", "$48k", "1,284", "23"], true);
    expect(wrong).toEqual([]);
  });
}

test("TC-2: three key figures beside each other on a phone are drawn smaller, two or a figure on a wider screen are not (R-PACK-008 C46, C47)", async ({ page }) => {
  await open(page);
  const stats = (n) => `Stat("Orders", value: "1,284", change: "+4%")\n`.repeat(n);
  const sizes = async (pack, device, src) => {
    expect((await draw(page, pack, device, src)).diagnostics).toEqual([]);
    return page.evaluate(() => {
      const frame = document.querySelector("mockitdown-mockup").shadowRoot.querySelector(".mkd-frame");
      return [...new Set([...frame.querySelectorAll(".mkd-stat__value")].map((e) => Math.round(parseFloat(getComputedStyle(e).fontSize))))];
    });
  };
  for (const [pack, own] of [["base", 26], ["gtk", 27], ["carbon", 32]]) {
    for (const row of ["HStack", "Grid(columns: 3)", "Grid(columns: [GridItem(.flexible()), GridItem(.flexible()), GridItem(.flexible())])"]) {
      expect(await sizes(pack, "phone", `${row} {\n${stats(3)}}`), `${pack} ${row}`).toEqual([20]);
      expect(await sizes(pack, "desktop", `${row} {\n${stats(3)}}`), `${pack} ${row}, desktop`).toEqual([own]);
    }
    expect(await sizes(pack, "phone", `HStack {\n${stats(2)}}`), `${pack} two`).toEqual([own]);
    expect(await sizes(pack, "phone", `Grid(columns: 2) {\n${stats(4)}}`), `${pack} two columns`).toEqual([own]);
    expect(await sizes(pack, "phone", `VStack {\n${stats(3)}}`), `${pack} a column`).toEqual([own]);
  }
});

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

test("TC-2: a table drops the columns named with a larger smallest device (R-PACK-009 C4)", async ({ page }) => {
  await open(page);
  const src = `Table(columns: ["Name", TableColumn("Email", minDevice: "tablet"), TableColumn("Joined", minDevice: .desktop)], rows: [["Ana", "ana@example.com", "May"]])`;
  const all = ["Name", "Email", "Joined", "Ana", "ana@example.com", "May"];
  for (const [pack, device, texts] of [["base", "phone", ["Name", "Ana"]], ["catalyst", "phone", ["Name", "Ana"]], ["base", "phone-landscape", all],
    ["base", "tablet", ["Name", "Email", "Ana", "ana@example.com"]], ["base", "desktop", all], ["base", "fit", all]]) {
    await draw(page, pack, device, src);
    expect((await lost(page)).shown, `${pack} ${device}`).toEqual(texts);
  }
});

test("TC-2: in swiftui a scroll view goes on under the home indicator and a list in a card has no backdrop (R-PACK-008 C47)", async ({ page }) => {
  await open(page);
  await draw(page, "swiftui", "phone", source(SHARED.dashboard, "swiftui"));
  const ends = await page.evaluate(() => {
    const root = document.querySelector("mockitdown-mockup").shadowRoot;
    const [scroll, home] = [".mkd-screen > .mkd-scroll", ".mkd-chrome--home"].map((s) => root.querySelector(s));
    return [scroll.getBoundingClientRect().bottom - home.getBoundingClientRect().bottom, getComputedStyle(home).backgroundColor];
  });
  expect(Math.abs(ends[0])).toBeLessThanOrEqual(1);
  expect(ends[1]).toBe("rgba(0, 0, 0, 0)");
  await draw(page, "swiftui", "phone", source(SHARED.wizard, "swiftui"));
  for (const scheme of ["light", "dark"]) {
    const [list, row, card] = await page.evaluate(async (appearance) => {
      const m = document.querySelector("mockitdown-mockup");
      m.setAttribute("appearance", appearance);
      await m.rendered;
      return [".mkd-card .mkd-list", ".mkd-card .mkd-listitem", ".mkd-card"].map((s) => getComputedStyle(m.shadowRoot.querySelector(s)).backgroundColor);
    }, scheme);
    expect(list, scheme).toBe("rgba(0, 0, 0, 0)");
    expect(row, scheme).not.toBe(card);
  }
});

// The figures and steps of the examples of swiftui and win95 (R-PACK-008 C46), in this machine's letters and in a Linux
// reader's (R-WEB-005.C7): the family each pack names first is the one drawn in wide letters.
for (const [pack, family] of [["swiftui", "-apple-system"], ["win95", "MS Sans Serif"]]) {
  for (const wide of [false, true]) {
    test(`TC-2: ${pack} keeps the figures of dashboard and admin-console inside their cards and wizard on its screen${wide ? ", in a Linux reader's wider letters" : ""} (R-PACK-008 C46)`, async ({ page }) => {
      if (wide) await wideLetters(page, family);
      await open(page);
      if (wide) test.skip(!await wideLettersLoaded(page), NO_WIDE);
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
