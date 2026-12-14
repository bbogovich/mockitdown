// The retro pack perq in a browser, as its requirement's test cases name it: the pack's example and its element
// samples are rendered through the gallery page (pages/packs.html) and checked through computed styles and
// geometry. Expected colours are written by hand from the requirement's clauses (R-PACK-037).
import { expect, test } from "@playwright/test";
import { open, renderPack } from "./gallery-helpers.mjs";
import { inside, overlap } from "./retro-helpers.mjs";

const BLACK = "rgb(0, 0, 0)";
const WHITE = "rgb(255, 255, 255)";

/** Geometry and computed styles of perq-desktop, read in the page; boxes count from the screen's corner. */
function readDesktop() {
  const r = document.querySelector('.pattern[data-pattern="perq-desktop"] mockitdown-mockup').shadowRoot;
  const frame = r.querySelector(".mkd-frame");
  const screen = frame.querySelector(".mkd-screen");
  const o = screen.getBoundingClientRect();
  const k = frame.clientWidth / o.width; // the gallery scales a frame that is wider than its column
  const box = (e) => { const b = e.getBoundingClientRect(); return { left: (b.left - o.left) * k, right: (b.right - o.left) * k, top: (b.top - o.top) * k, bottom: (b.bottom - o.top) * k, width: b.width * k, height: b.height * k }; };
  const style = (e, pseudo) => getComputedStyle(e, pseudo);
  const title = r.querySelector('[data-el="TitleLine"]');
  const menu = r.querySelector('[data-el="PopUpMenu"]');
  const body = menu.querySelector(".mkd-card__body");
  const band = menu.querySelector(".mkd-card__header");
  const foot = style(menu, "::before");
  const cursor = style(menu, "::after");
  const painted = new Set();
  for (const e of [screen, ...screen.querySelectorAll("*")]) for (const s of [style(e), style(e, "::before"), style(e, "::after")]) {
    for (const p of ["color", "backgroundColor", "borderTopColor", "borderLeftColor", "outlineColor"]) if (s[p] && !/^rgba.*, 0\)$/.test(s[p])) painted.add(s[p]);
    for (const c of s.backgroundImage.match(/rgba?\([^)]*\)/g) ?? []) if (!/^rgba.*, 0\)$/.test(c)) painted.add(c);
  }
  const line = (e) => ({ text: e.textContent, variant: e.dataset.variant, before: style(e, "::before").content, after: style(e, "::after").content,
    arrow: style(e, "::before").backgroundImage, ...box(e) });
  return {
    frame: { clientWidth: frame.clientWidth, clientHeight: frame.clientHeight, chrome: frame.dataset.chrome },
    screen: { ...box(screen), bg: style(screen).backgroundColor },
    hairline: (({ borderTopWidth, borderTopColor, left, top }) => ({ borderTopWidth, borderTopColor, left, top }))(style(r.querySelector('[data-el="PerqScreen"]'), "::before")),
    title: { ...box(title), bg: style(title).backgroundColor, parts: [".mkd-card__title", ".mkd-card__subtitle", ".mkd-card__status"].map((s) => title.querySelector(s)).map((e) => ({ text: e.textContent, fg: style(e).color, ...box(e) })) },
    lines: [...r.querySelectorAll('[data-el="ShellLine"]')].map(line),
    font: style(r.querySelector('[data-el="ShellLine"]')).fontFamily,
    menu: { ...box(menu), bg: style(menu).backgroundColor, side: [parseFloat(style(menu).borderLeftWidth), style(menu).borderLeftColor],
      band: { ...box(band), bg: style(band).backgroundColor, fg: style(band.querySelector(".mkd-card__title")).color, text: band.textContent },
      body: box(body), rule: style(body, "::before").maskImage || style(body, "::before").webkitMaskImage,
      foot: { height: parseFloat(foot.height), bg: foot.backgroundColor, image: foot.backgroundImage },
      cursor: { top: parseFloat(cursor.top), height: parseFloat(cursor.height), image: cursor.backgroundImage },
      items: [...menu.querySelectorAll('[data-el="MenuItem"]')].map((i) => ({ text: i.textContent, label: box(i.querySelector(".mkd-menuitem__label")), bg: style(i).backgroundColor, fg: style(i).color, ...box(i) })) },
    painted: [...painted].sort(),
  };
}

/** The element samples TC-1 step 3 names, read in the page from the Elements tab. */
function readSamples() {
  const box = (e) => (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const all = [...document.querySelectorAll("#tab-elements mockitdown-mockup")].map((m) => m.shadowRoot);
  const find = (selector) => all.map((r) => r?.querySelector(selector)).find(Boolean);
  const style = (e, pseudo) => getComputedStyle(e, pseudo);
  const pos = (s) => ({ top: parseFloat(s.top), right: parseFloat(s.right), left: parseFloat(s.left), bottom: parseFloat(s.bottom), w: parseFloat(s.width), h: parseFloat(s.height), image: s.backgroundImage });
  const dp = find('[data-el="DrawingPackage"]');
  const [back, front] = [...dp.querySelectorAll('[data-el="PerqWindow"]')];
  dp.scrollIntoView({ block: "center" }); // elementFromPoint answers only for what is in view
  const confirm = find('[data-el="ConfirmBox"]:has([data-state="hover"])');
  const option = find('[data-el="OptionBox"]:has([data-selected="true"])');
  const hot = find('[data-el="PopUpMenu"] [data-state="hover"]');
  const item = (e) => ({ text: e.textContent, bg: style(e).backgroundColor, fg: style(e).color, ...box(e) });
  const band = (e) => { const h = e.querySelector(".mkd-card__header"); return { text: h.textContent, bg: style(h).backgroundColor, fg: style(h.querySelector(".mkd-card__title")).color, ...box(h) }; };
  const pepper = find('[data-el="Pepper"]');
  const grid = find('[data-el="FontGrid"]');
  const table = find('[data-el="FontTable"]');
  return {
    window: { ...box(front), bg: style(front).backgroundImage, pad: style(front).padding, close: pos(style(front, "::before")), resize: pos(style(front, "::after")),
      split: pos(style(front.querySelector(".mkd-card__header"), "::before")), name: { ...box(front.querySelector(".mkd-card__title")), text: front.querySelector(".mkd-card__title").textContent },
      grid: style(front.querySelector(".mkd-card__status"), "::before").content },
    back: box(back), dp: box(dp),
    onTop: front.contains(front.getRootNode().elementFromPoint(box(front).left + 14, box(front).top + 14)),
    legend: { ...box(dp.querySelector('[data-el="ButtonLegend"]')), frame: parseFloat(style(dp.querySelector('[data-el="ButtonLegend"]')).borderTopWidth) },
    status: [...dp.querySelectorAll('[data-el="StatusLine"]')].map((e) => ({ text: e.textContent, ...box(e) })),
    confirm: { ...box(confirm), border: [style(confirm).borderTopColor, parseFloat(style(confirm).borderTopWidth)], band: band(confirm), items: [...confirm.querySelectorAll('[data-el="MenuItem"]')].map(item) },
    option: { band: band(option), chosen: item(option.querySelector('[data-selected="true"]')) },
    hot: item(hot),
    pepper: { band: band(pepper), text: pepper.textContent, file: style(pepper.querySelector('[data-el="PepperFile"] > .mkd-card__header')).backgroundImage, chosen: item(pepper.querySelector('[data-el="PepperLine"][data-selected="true"]')) },
    grid: { bg: style(grid).backgroundImage, pixels: [...grid.querySelectorAll('[data-el="FontPixels"]')].map((p) => ({ bg: style(p).backgroundColor, x: box(p).left - box(grid).left, y: box(p).top - box(grid).top })) },
    table: { columns: style(table).gridTemplateColumns.split(" ").length, chosen: item(table.querySelector('[data-selected="true"]')) },
  };
}

test("TC-1: perq shows POS's command screen, and the DP, Pepper, Font Editor and box samples (R-PACK-037 C2-C8)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1500, height: 1000 });
  const errors = await open(page, "#pack=perq&tab=examples");
  const summary = await renderPack(page, "perq");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  // the pack's own example first (C8)
  expect(summary.patterns[0]).toBe("perq-desktop");
  for (const appearance of ["light", "dark"]) {
    await page.evaluate(() => window.packGallery.tab("examples"));
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    const d = await page.evaluate(readDesktop);
    // C2, C3: the whole 768 x 1024 portrait screen, nothing but black and white on it; dark repeats light
    expect(d.frame).toEqual({ clientWidth: 768, clientHeight: 1024, chrome: "none" });
    expect(d.screen.bg).toBe(WHITE);
    expect(d.painted).toEqual([BLACK, WHITE]);
    expect(d.font).toMatch(/monospace$/);
    // C4: the black title line across the top, its three texts in white, at the columns POS sets them
    expect(d.hairline).toEqual({ borderTopWidth: "1px", borderTopColor: BLACK, left: "2px", top: "2px" });
    expect(d.title.bg).toBe(BLACK);
    expect([d.title.left, d.title.top, d.title.right, d.title.height].map(Math.round)).toEqual([2, 2, 766, 16]);
    expect(d.title.parts.map((p) => p.text)).toEqual(["sys:User>Guest>", "POS F.1  a-boot", expect.stringMatching(/^\d\d \w{3} \d\d \d\d:\d\d:\d\d$/)]);
    expect(d.title.parts.map((p) => p.fg)).toEqual([WHITE, WHITE, WHITE]);
    expect(d.title.parts.map((p) => Math.round(p.left))).toEqual([4, 355, 535]);
    // the log's lines below it, 13 points apart, the last the prompt: an arrowhead of the 50 % pattern
    expect(d.lines[0].top).toBeGreaterThanOrEqual(d.title.bottom);
    d.lines.forEach((l, i) => { if (i) expect(l.top - d.lines[i - 1].top, l.text).toBeCloseTo(13, 0); expect(l.right, l.text).toBeLessThanOrEqual(766); });
    expect(d.lines.at(-1).variant).toBe("prompt");
    for (const l of d.lines) expect(l.before !== "none", l.text).toBe(["command", "prompt"].includes(l.variant));
    expect(d.lines.at(-1).arrow).toContain("repeating-conic-gradient");
    // C5: the menu over the log: 2-point sides, its title in the black band, its commands centred one per line
    const m = d.menu;
    expect([m.left, m.top, m.width, m.height].map(Math.round)).toEqual([172, 203, 141, 300]);
    expect(m.side).toEqual([2, BLACK]);
    expect(m.bg).toBe(WHITE);
    expect([m.band.text, m.band.bg, m.band.fg]).toEqual(["Pick a command:", BLACK, WHITE]);
    expect(m.rule).toContain("data:image/svg+xml");
    expect(m.items.length).toBe(15);
    m.items.forEach((i, n) => {
      expect(Math.abs((i.label.left + i.label.right) / 2 - (m.left + m.right) / 2), i.text).toBeLessThan(1.5);
      expect([i.bg, i.fg], i.text).toEqual(["rgba(0, 0, 0, 0)", BLACK]);
      if (n) expect(i.top - m.items[n - 1].top, i.text).toBeCloseTo(17, 0);
    });
    // the list is cut off at the black foot, which holds the scroll bar; the scroll cursor hangs from it
    expect(m.items.at(-1).bottom).toBeGreaterThan(m.body.bottom + 1);
    expect(m.foot.height).toBe(14);
    expect(m.foot.bg).toBe(BLACK);
    expect(m.foot.image).toContain("data:image/svg+xml");
    expect(m.cursor.image).toContain("data:image/svg+xml");
    expect(m.cursor.top + m.cursor.height).toBeGreaterThan(300);

    await page.evaluate(() => window.packGallery.tab("elements"));
    const s = await page.evaluate(readSamples);
    // C6: DP's window: a 10-point border of the 50 % pattern, a close box at its upper left, the resize box at its
    // upper right, a split box at its lower left, the file's name and the grid in the lower border
    expect(s.window.bg).toContain("repeating-conic-gradient");
    expect(s.window.pad).toBe("10px");
    expect([s.window.close.top, s.window.close.left]).toEqual([0, 0]);
    expect([s.window.resize.top, s.window.resize.right, s.window.resize.w, s.window.resize.h]).toEqual([0, 0, 10, 10]);
    expect([s.window.split.bottom, s.window.split.left]).toEqual([0, 0]);
    for (const b of [s.window.close, s.window.resize, s.window.split]) expect(b.image).toContain("data:image/svg+xml");
    expect(s.window.name.text).toBe("latch.dp");
    expect(s.window.name.top).toBeGreaterThanOrEqual(s.window.bottom - 11);
    expect(s.window.grid).toBe('"grid="');
    expect(overlap(s.window, s.back)).toBe(true);
    expect(s.onTop).toBe(true);
    // the buttons' legend, unframed, at the bottom left and the status lines right of it
    expect(s.legend.frame).toBe(0);
    expect(inside(s.legend, s.dp)).toBe(true);
    expect(s.legend.left - s.dp.left).toBeLessThan(10);
    expect(s.dp.bottom - s.legend.bottom).toBeLessThan(10);
    expect(s.status.length).toBe(2);
    for (const l of s.status) { expect(l.left).toBeGreaterThanOrEqual(s.legend.right); expect(l.top).toBeGreaterThanOrEqual(s.window.bottom); }
    expect(s.status[0].bottom).toBeLessThanOrEqual(s.status[1].top);
    // the confirm box: the black band CONFIRM over YES and NO, one per line, the answer picked inverted
    expect(s.confirm.border).toEqual([BLACK, 1]);
    expect([s.confirm.band.text, s.confirm.band.bg, s.confirm.band.fg]).toEqual(["CONFIRM", BLACK, WHITE]);
    expect(s.confirm.items.map((i) => [i.text, i.bg, i.fg])).toEqual([["YES", BLACK, WHITE], ["NO", "rgba(0, 0, 0, 0)", BLACK]]);
    expect(s.confirm.items[1].top).toBeGreaterThanOrEqual(s.confirm.items[0].bottom);
    expect([s.option.band.text, s.option.chosen.text, s.option.chosen.bg, s.option.chosen.fg]).toEqual(["MODE", "TOGGLE", BLACK, WHITE]);
    expect([s.hot.bg, s.hot.fg]).toEqual([BLACK, WHITE]); // C5, C7: .highlighted()
    // C7: Pepper's status and text, its file's band in the 50 % pattern, the selection inverted
    expect(s.pepper.band.text).toContain("Pepper V1.4");
    for (const words of ["Search", "Replace", "Kill", "Select"]) expect(s.pepper.text).toContain(words);
    expect(s.pepper.file).toContain("repeating-conic-gradient");
    expect([s.pepper.chosen.bg, s.pepper.chosen.fg]).toEqual([BLACK, WHITE]);
    // the Font Editor's character: black pixels on a grid of 8-point squares, above the font 15 to a row
    expect(s.grid.bg).toContain("linear-gradient");
    for (const p of s.grid.pixels) { expect(p.bg).toBe(BLACK); expect(Math.round(p.x) % 8).toBe(0); expect(Math.round(p.y) % 8).toBe(0); }
    expect(s.table.columns).toBe(15);
    expect([s.table.chosen.text, s.table.chosen.bg, s.table.chosen.fg]).toEqual(["F", BLACK, WHITE]);
  }
  expect(errors).toEqual([]);
});

/** The running application and the mimics, read in the page from the Examples tab; boxes count from the screen's corner. */
function readMimics() {
  const root = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`).shadowRoot;
  const style = (e, pseudo) => getComputedStyle(e, pseudo);
  const reader = (r) => {
    const frame = r.querySelector(".mkd-frame");
    const o = frame.querySelector(".mkd-screen").getBoundingClientRect();
    const k = frame.clientWidth / o.width; // the gallery scales a frame that is wider than its column
    return (e) => { const b = e.getBoundingClientRect(); return { left: (b.left - o.left) * k, right: (b.right - o.left) * k, top: (b.top - o.top) * k, bottom: (b.bottom - o.top) * k, width: b.width * k, height: b.height * k }; };
  };
  const out = {};
  for (const id of ["perq-running", "perq-pepper", "perq-font-editor"]) {
    const frame = root(id).querySelector(".mkd-frame");
    const painted = new Set();
    for (const e of [...frame.querySelectorAll(".mkd-screen, .mkd-screen *")]) {
      for (const pseudo of [undefined, "::before", "::after"]) {
        const s = style(e, pseudo);
        if (pseudo && s.content === "none") continue;
        painted.add(s.color).add(s.backgroundColor).add(s.borderTopColor);
        for (const c of s.backgroundImage.match(/rgba?\([^)]*\)/g) ?? []) painted.add(c);
      }
    }
    out[id] = { clientWidth: frame.clientWidth, clientHeight: frame.clientHeight, chrome: frame.dataset.chrome,
      painted: [...painted].filter((c) => !c.startsWith("rgba")).sort(), icons: [...frame.querySelectorAll("[data-icon]")].map((i) => i.getAttribute("data-icon")) };
  }
  // DP
  let r = root("perq-running");
  r.host.scrollIntoView({ block: "start" }); // elementFromPoint answers only for what is in view
  let box = reader(r);
  const shown = (e) => ({ ...box(e), text: e.textContent, bg: style(e).backgroundColor, fg: style(e).color });
  const windows = [...r.querySelectorAll('[data-el="PerqWindow"]')];
  const front = windows[1].getBoundingClientRect();
  out.dp = {
    windows: windows.map((w) => ({ ...box(w), variant: w.dataset.variant, name: w.querySelector(".mkd-card__title").textContent,
      image: style(w).backgroundImage, resize: (({ content, width, top, right, backgroundImage }) => ({ content, width, top, right, backgroundImage }))(style(w, "::after")),
      view: box(w.querySelector(".mkd-card__body")), clip: style(w.querySelector(".mkd-card__body")).overflowX,
      chips: [...w.querySelectorAll('[data-el="CircuitChip"]')].map((c) => ({ ...box(c), name: c.querySelector(".mkd-card__title").textContent, pins: [...c.querySelectorAll('[data-el="PinRow"]')].map(shown) })),
      wires: [...w.querySelectorAll('[data-el="Wire"]')].map((e) => ({ ...box(e), blend: style(e).mixBlendMode, bg: style(e).backgroundColor })),
      gates: [...w.querySelectorAll('[data-el="LogicGate"]')].map((g) => ({ ...box(g), mask: style(g, "::before").maskImage || style(g, "::before").webkitMaskImage })),
      names: [...w.querySelectorAll('[data-el="SignalName"]')].map((n) => ({ ...shown(n), selected: n.dataset.selected === "true" })) })),
    onTop: windows[1].contains(r.elementFromPoint(front.left + 20, front.top + 5)),
    legend: shown(r.querySelector('[data-el="ButtonLegend"]')), status: [...r.querySelectorAll('[data-el="StatusLine"]')].map(shown),
  };
  // Pepper
  r = root("perq-pepper"); box = reader(r);
  const text = (e) => ({ ...box(e), text: e.textContent, selected: e.dataset.selected === "true", bg: style(e).backgroundColor, fg: style(e).color, caret: style(e, "::after").content });
  const file = r.querySelector('[data-el="PepperFile"]');
  const status = r.querySelector('[data-el="PepperStatus"]');
  out.pepper = { band: text(r.querySelector('[data-el="Pepper"] > .mkd-card__header')), mode: style(status, "::before").content, status: box(status),
    fields: [...status.querySelectorAll('[data-el="PepperField"]')].map((f) => ({ ...box(f), text: f.textContent })), body: box(file.querySelector(".mkd-card__body")),
    name: text(file.querySelector(".mkd-card__title")), lines: [...file.querySelectorAll('[data-el="PepperLine"]')].map(text) };
  // the Font Editor
  r = root("perq-font-editor"); box = reader(r);
  const grid = r.querySelector('[data-el="FontGrid"]');
  const char = [...r.querySelectorAll('[data-el="OptionBox"]')].find((b) => b.querySelector(".mkd-card__title").textContent === "CHAR");
  const pixels = (e) => [...e.querySelectorAll('[data-el="FontPixels"]')].map((p) => ({ ...box(p), bg: style(p).backgroundColor }));
  const table = r.querySelector('[data-el="FontTable"]');
  out.font = { grid: box(grid), pixels: pixels(grid), char: box(char), small: pixels(char), line: box(r.querySelector('[data-el="FontWidthLine"]')),
    panels: Object.fromEntries([...r.querySelectorAll('[data-el="OptionBox"], [data-el="ConfirmBox"], [data-el="PosWindow"]')].map((p) => {
      const h = p.querySelector(".mkd-card__header");
      return [p.querySelector(".mkd-card__title").textContent, { ...box(p), band: [style(h).backgroundColor, style(h.querySelector(".mkd-card__title")).color], body: p.querySelector(".mkd-card__body").textContent,
        items: [...p.querySelectorAll('[data-el="MenuItem"]')].map(text) }];
    })),
    arrows: box(r.querySelector('[data-el="ArrowPad"]')), labels: box(r.querySelector('[data-el="FontLabels"]')), table: box(table),
    chars: [...table.querySelectorAll('[data-el="FontChar"]')].map(text) };
  return out;
}

test("TC-2: perq shows DP running, Pepper and the Font Editor (R-PACK-037 C6, C7, C9, C10)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1500, height: 1200 });
  const errors = await open(page, "#pack=perq&tab=examples");
  const summary = await renderPack(page, "perq");
  expect(summary.errors).toEqual([]);
  expect(summary.patterns.slice(0, 4)).toEqual(["perq-desktop", "perq-running", "perq-pepper", "perq-font-editor"]);
  await page.evaluate(() => window.packGallery.tab("examples"));
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    const x = await page.evaluate(readMimics);
    const screen = { left: 0, top: 0, right: 768, bottom: 1024 };
    for (const id of ["perq-running", "perq-pepper", "perq-font-editor"]) {
      const e = x[id];
      expect([e.clientWidth, e.clientHeight, e.chrome], id).toEqual([768, 1024, "none"]);
      expect(e.painted, `${appearance} ${id}`).toEqual([BLACK, WHITE]);
      for (const i of e.icons) expect(i, id).toMatch(/^(perq:|text$)/);
    }

    // DP: two overlapping windows on one drawing, the one behind enlarged to twice the size
    const [back, front] = x.dp.windows;
    expect(x.dp.windows.length).toBe(2);
    expect(overlap(back, front)).toBe(true);
    expect(x.dp.onTop).toBe(true);
    expect(back.name).toBe(front.name);
    expect([back.variant, front.variant]).toEqual(["magnified", undefined]);
    for (const w of x.dp.windows) {
      expect(inside(w, screen)).toBe(true);
      expect(w.clip).toBe("hidden");
      expect(w.image).toContain("repeating-conic-gradient");
      expect(w.resize).toMatchObject({ content: '""', width: "10px", top: "0px", right: "0px" });
      expect(w.resize.backgroundImage).toContain("data:image/svg+xml");
    }
    const pitch = (w) => w.chips[0].pins[1].top - w.chips[0].pins[0].top;
    expect(pitch(front)).toBeCloseTo(12, 1);
    expect(pitch(back)).toBeCloseTo(24, 1);
    expect(back.chips.map((c) => c.name)).toEqual(front.chips.map((c) => c.name));
    expect(back.chips[0].width / front.chips[0].width).toBeCloseTo(2, 1);
    expect(front.chips.length).toBeGreaterThanOrEqual(5);
    expect(front.gates.length).toBeGreaterThanOrEqual(1);
    for (const g of front.gates) expect(g.mask).toContain("data:image/svg+xml");
    for (const c of front.chips) {
      expect(inside(c, front.view), c.name).toBe(true);
      expect(c.pins.length, c.name).toBeGreaterThanOrEqual(3);
      for (const p of c.pins) expect(inside(p, c), `${c.name} ${p.text}`).toBe(true);
    }
    // wires: one point thick, horizontal or vertical, every end on a chip, a gate, another wire, a symbol or a name
    expect(front.wires.length).toBeGreaterThanOrEqual(40);
    for (const w of front.wires) {
      expect(Math.min(w.width, w.height)).toBeCloseTo(1, 1);
      expect(inside(w, front.view)).toBe(true);
      expect([w.blend, w.bg]).toEqual(["difference", WHITE]); // drawn by inverting, so a crossing is left white
    }
    const near = (a, b) => a.left <= b.right + 1 && b.left <= a.right + 1 && a.top <= b.bottom + 1 && b.top <= a.bottom + 1;
    for (const c of front.chips) expect(front.wires.filter((w) => near(w, c)).length, c.name).toBeGreaterThanOrEqual(3);
    const chosen = front.names.filter((n) => n.selected);
    expect(chosen.length).toBeGreaterThanOrEqual(1);
    for (const n of chosen) expect([n.bg, n.fg]).toEqual([BLACK, WHITE]);
    for (const n of front.names) expect(inside(n, front.view), n.text).toBe(true);
    // the legend at the bottom left, the status lines right of it, below the windows
    expect(x.dp.legend.left).toBeLessThan(10);
    expect(1024 - x.dp.legend.bottom).toBeLessThan(10);
    expect(x.dp.status.map((s) => s.text)).toEqual(["c: COPY", expect.stringMatching(/^input DP file: \w+$/)]);
    for (const s of [x.dp.legend, ...x.dp.status]) expect(s.top).toBeGreaterThanOrEqual(front.bottom);
    for (const s of x.dp.status) expect(s.left).toBeGreaterThanOrEqual(x.dp.legend.right);

    // Pepper: the title line, the mode, the held texts in braces, then the program, one line of it inverted
    const p = x.pepper;
    expect([p.band.text.startsWith("Pepper V1.4"), p.band.bg]).toEqual([true, BLACK]);
    expect(p.mode).toContain("Insert Mode:");
    expect(p.fields.map((f) => f.text.match(/^[A-Z][a-z]+/)[0])).toEqual(["Search", "Kill", "Replace", "Select"]);
    expect(p.name.text).toMatch(/^1:\s+\S+\.pas$/);
    expect(p.lines[0].text).toMatch(/^program /);
    for (const l of p.lines) expect(inside(l, p.body), l.text).toBe(true);
    expect(p.lines.filter((l) => l.selected).map((l) => [l.bg, l.fg])).toEqual([[BLACK, WHITE]]);
    expect(p.lines.filter((l) => l.caret !== "none").length).toBe(1);

    // the Font Editor: the letter's pixels on the grid of 8-point squares, the same letter at its size beside it
    const f = x.font;
    expect([f.grid.left, f.grid.top, f.grid.width, f.grid.height].map(Math.round)).toEqual([17, 54, 409, 361]);
    expect(f.pixels.length).toBeGreaterThan(10);
    for (const q of f.pixels) {
      expect(q.bg).toBe(BLACK);
      expect(inside(q, f.grid)).toBe(true);
      for (const n of [q.left - f.grid.left, q.top - f.grid.top, q.width, q.height]) expect(Math.abs(n / 8 - Math.round(n / 8))).toBeLessThan(0.02);
    }
    const area = (list) => list.reduce((a, q) => a + q.width * q.height, 0);
    expect(area(f.pixels) / area(f.small)).toBeCloseTo(64, 0);
    for (const q of f.small) expect(inside(q, f.char)).toBe(true);
    // the panels stand right of the grid, each under its black band; CONFIRM between FIXED WIDTH and FONT HT, nothing picked
    for (const [name, b] of Object.entries(f.panels)) {
      expect(b.band, name).toEqual([BLACK, WHITE]);
      if (name !== "CHAR") expect(b.left, name).toBeGreaterThan(f.grid.right);
    }
    const confirm = f.panels.CONFIRM;
    expect(confirm.items.map((i) => [i.text, i.bg])).toEqual([["YES", "rgba(0, 0, 0, 0)"], ["NO", "rgba(0, 0, 0, 0)"]]);
    for (const name of ["FIXED WIDTH", "FONT HT"]) expect(Math.abs(f.panels[name].top - confirm.top)).toBeLessThan(1);
    expect(f.panels["FIXED WIDTH"].right).toBeLessThanOrEqual(confirm.left);
    expect(f.panels["FONT HT"].left).toBeGreaterThanOrEqual(confirm.right);
    expect(f.panels.MODE.items.filter((i) => i.selected).map((i) => [i.text, i.bg, i.fg])).toEqual([["TOGGLE", BLACK, WHITE]]);
    expect(f.panels.COMMAND.items.length).toBe(13);
    // the width line stands WIDTH squares from the grid's left side
    expect(Math.floor((f.line.left + f.line.right) / 2 - f.grid.left + 0.1)).toBe(8 * Number(f.panels.WIDTH.body.trim()));
    // the four arrows stand right of DIRECTION and below BASELN
    expect(f.arrows.left).toBeGreaterThan(f.panels.DIRECTION.right);
    expect(f.arrows.top).toBeGreaterThan(f.panels.BASELN.bottom);
    // the font below its labels, 15 characters to a row and 45 points a row, the one edited inverted
    expect(f.labels.top).toBeGreaterThanOrEqual(f.panels.CHAR.bottom);
    expect(f.table.top).toBeGreaterThanOrEqual(f.labels.bottom - 2);
    expect(Math.abs(f.chars[14].top - f.chars[0].top)).toBeLessThan(1);
    expect(Math.round(f.chars[15].top - f.chars[0].top)).toBe(45);
    const letter = f.chars.filter((c) => c.selected);
    expect(letter.map((c) => [c.text, c.bg, c.fg])).toEqual([[f.panels.ASC.body.trim(), BLACK, WHITE]]);
  }
  expect(errors).toEqual([]);
});
