// The retro pack visi-on in a browser, as its requirement's test cases name it: the pack's example and its element
// samples are rendered through the gallery page (pages/packs.html) and checked through computed styles and
// geometry. Expected colours and sizes are written by hand from the requirement's clauses (R-PACK-038).
import { expect, test } from "@playwright/test";
import { open, renderPack } from "./gallery-helpers.mjs";
import { inside, overlap } from "./retro-helpers.mjs";

const BLACK = "rgb(0, 0, 0)";
const WHITE = "rgb(255, 255, 255)";
const CLEAR = "rgba(0, 0, 0, 0)";

/** Geometry and computed styles of visi-on-desktop, read in the page; boxes count from the screen's corner. */
function readDesktop() {
  const r = document.querySelector('.pattern[data-pattern="visi-on-desktop"] mockitdown-mockup').shadowRoot;
  const frame = r.querySelector(".mkd-frame");
  const screen = frame.querySelector(".mkd-screen");
  screen.scrollIntoView({ block: "center" }); // before any box is read: elementFromPoint sees the window only
  const o = screen.getBoundingClientRect();
  const k = frame.clientWidth / o.width; // the gallery scales a frame that is wider than its column
  const box = (e) => { const b = e.getBoundingClientRect(); return { left: (b.left - o.left) * k, right: (b.right - o.left) * k, top: (b.top - o.top) * k, bottom: (b.bottom - o.top) * k, width: b.width * k, height: b.height * k }; };
  const style = (e, pseudo) => getComputedStyle(e, pseudo);
  const painted = new Set();
  for (const e of [screen, ...screen.querySelectorAll("*")]) for (const s of [style(e), style(e, "::before"), style(e, "::after")]) {
    for (const p of ["color", "backgroundColor", "borderTopColor", "borderLeftColor", "outlineColor", "boxShadow", "backgroundImage"]) for (const c of s[p].match(/rgba?\([^)]*\)/g) ?? []) if (!/^rgba.*, 0\)$/.test(c)) painted.add(c);
  }
  const mark = (e) => { const s = style(e, "::before"); return s.content === "none" ? null : { w: parseFloat(s.width), h: parseFloat(s.height), bg: s.backgroundColor, mask: s.maskImage || s.webkitMaskImage }; };
  const win = (e) => {
    const header = e.querySelector(":scope > .mkd-card__header");
    const body = e.querySelector(":scope > .mkd-card__body");
    return { ...box(e), state: e.dataset.state ?? null, border: [parseFloat(style(e).borderTopWidth), parseFloat(style(e).borderLeftWidth), style(e).borderTopColor], pad: parseFloat(style(e).paddingTop), rings: (style(e).boxShadow.match(/inset/g) ?? []).length,
      header: { ...box(header), bg: style(header).backgroundColor, v: mark(header) }, title: { text: e.querySelector(".mkd-card__title").textContent, fg: style(e.querySelector(".mkd-card__title")).color, ...box(e.querySelector(".mkd-card__title")) },
      body: { ...box(body), bg: style(body).backgroundColor }, prompt: { text: e.querySelector(".mkd-card__subtitle").textContent, fg: style(e.querySelector(".mkd-card__subtitle")).color, ...box(e.querySelector(".mkd-card__subtitle")) },
      foot: { h: parseFloat(style(e, "::before").height), bg: style(e, "::before").backgroundColor }, words: style(e, "::after").content, wordsFg: style(e, "::after").color };
  };
  const row = (e) => ({ text: e.querySelector(".mkd-listitem__title").textContent, fg: style(e.querySelector(".mkd-listitem__title")).color, bg: style(e).backgroundColor, v: mark(e), ...box(e) });
  const global = r.querySelector('[data-el="GlobalCommands"]');
  const root = r.querySelector('[data-el="VisiOnScreen"]');
  const archives = r.querySelector('[data-el="Archives"]');
  const a = archives.getBoundingClientRect();
  return {
    frame: { clientWidth: frame.clientWidth, clientHeight: frame.clientHeight, chrome: frame.dataset.chrome },
    stripes: style(root).backgroundImage, painted: [...painted].sort(),
    global: { ...box(global), bg: style(global).backgroundColor, rule: [parseFloat(style(global).borderTopWidth), style(global).borderTopColor], words: [...global.querySelectorAll('[data-el="Command"]')].map((e) => ({ text: e.textContent, fg: style(e).color, bg: style(e).backgroundColor, left: box(e.querySelector(".mkd-menuitem__label")).left })) },
    services: win(r.querySelector('[data-el="ServicesWindow"]')), archives: win(archives),
    onTop: archives.contains(r.elementFromPoint(a.left + 40, a.bottom - 60)),
    apps: [...r.querySelectorAll('[data-el="ServiceItem"]')].map(row), files: [...r.querySelectorAll('[data-el="ArchiveItem"]')].map(row),
    path: { text: archives.querySelector(".mkd-card__status").textContent, bar: style(archives.querySelector(".mkd-card__body"), "::before").backgroundColor, fg: style(archives.querySelector(".mkd-card__status")).color },
    font: style(r.querySelector('[data-el="ServiceItem"] .mkd-listitem__title')).fontFamily,
  };
}

/** The element samples TC-1 step 3 names, read in the page from the Elements tab. */
function readSamples() {
  const box = (e) => (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const all = [...document.querySelectorAll("#tab-elements mockitdown-mockup")].map((m) => m.shadowRoot);
  const find = (selector) => all.map((r) => r?.querySelector(selector)).find(Boolean);
  const style = (e, pseudo) => getComputedStyle(e, pseudo);
  const look = (e) => ({ text: e.textContent, bg: style(e).backgroundColor, fg: style(e).color, ...box(e) });
  const screen = find('[data-el="VisiOnScreen"]');
  const word = find('[data-el="WordWindow"]');
  const sheet = find('[data-el="CalcWindow"] [data-el="CalcSheet"]');
  const logo = find('.mkd-screen > [data-el="VisiLogo"]');
  const graph = find('[data-el="GraphWindow"]');
  const global = find('.mkd-screen > [data-el="GlobalCommands"]');
  return {
    screen: box(screen), closed: [...screen.querySelectorAll('[data-el="ClosedWindow"]')].map((e) => ({ ...look(e), v: style(e.querySelector(".mkd-card__header"), "::before").content !== "none" })),
    message: global.querySelector(".mkd-card__title").textContent, words: style(global, "::after").content,
    commands: [...find('[data-el="VisiOnWindow"]:has([data-el="Command"][data-state="hover"])').querySelectorAll('[data-el="Command"]')].map(look),
    status: { line: look(word.querySelector('[data-el="WordStatus"]')), fields: [...word.querySelectorAll('[data-el="WordStatus"] > .mkd-text')].map(look) },
    ruler: look(word.querySelector('[data-el="Ruler"]')),
    paragraphs: [...word.querySelectorAll('[data-el="WordParagraph"]')].map((e) => ({ ...look(e), end: style(e, "::before").content })), text: box(word.querySelector('[data-el="WordText"]')),
    columns: [...sheet.querySelectorAll(".mkd-spreadsheet__colhead")].map(look), rows: [...sheet.querySelectorAll(".mkd-spreadsheet__rowhead")].map(look),
    cells: [...sheet.querySelectorAll(".mkd-spreadsheet__cell")].map(look), entry: look(sheet.querySelector(".mkd-spreadsheet__formula")), grid: box(sheet.querySelector(".mkd-spreadsheet__grid")),
    graph: { areas: [...graph.querySelectorAll(".mkd-chart__area")].map((e) => style(e).fill), lines: [...graph.querySelectorAll(".mkd-chart__line")].map((e) => style(e).stroke), svg: box(graph.querySelector("svg")), legend: look(graph.querySelector(".mkd-chart__legend")) },
    logo: { ...look(logo), mask: style(logo).maskImage || style(logo).webkitMaskImage },
  };
}

test("TC-1: visi-on shows the desktop with Services and Archives, and the Word, Calc and Graph samples (R-PACK-038 C2-C8, C10)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1500, height: 1000 });
  const foreign = [];
  page.on("request", (q) => { if (!/^(data:|blob:|http:\/\/(127\.0\.0\.1|localhost))/.test(q.url())) foreign.push(q.url()); });
  const errors = await open(page, "#pack=visi-on&tab=examples");
  const summary = await renderPack(page, "visi-on");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  // the pack's own example first (C8)
  expect(summary.patterns[0]).toBe("visi-on-desktop");
  for (const appearance of ["light", "dark"]) {
    await page.evaluate(() => window.packGallery.tab("examples"));
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    const d = await page.evaluate(readDesktop);
    // C2, C3: the whole 640 x 400 screen, nothing but black and white on it; dark repeats light
    expect(d.frame).toEqual({ clientWidth: 640, clientHeight: 400, chrome: "none" });
    expect(d.painted).toEqual([BLACK, WHITE]);
    expect(d.font).toMatch(/monospace$/);
    // C4: one point black, one white, across the desktop
    expect(d.stripes).toBe(`repeating-linear-gradient(90deg, ${BLACK} 0px, ${BLACK} 1px, ${WHITE} 1px, ${WHITE} 2px)`);
    // the global command line: 20 points and its rule along the bottom, the eight words four characters apart
    expect([d.global.left, d.global.right, d.global.top, d.global.bottom].map(Math.round)).toEqual([0, 640, 378, 400]);
    expect([d.global.bg, ...d.global.rule]).toEqual([WHITE, 2, BLACK]);
    expect(d.global.words.map((w) => w.text)).toEqual(["HELP", "CLOSE", "OPEN", "FULL", "FRAME", "OPTIONS", "TRANSFER", "STOP"]);
    for (const [i, x] of [8, 72, 144, 208, 272, 344, 432, 528].entries()) expect(Math.abs(d.global.words[i].left - x), d.global.words[i].text).toBeLessThan(2);
    for (const w of d.global.words) expect([w.fg, w.bg], w.text).toEqual([BLACK, WHITE]);
    // C5: two windows, the active one over the other with its frame doubled; rules of two points either way
    for (const w of [d.services, d.archives]) {
      expect(w.border).toEqual([2, 2, BLACK]);
      expect([Math.round(w.header.height), w.header.bg, w.title.fg, w.body.bg]).toEqual([20, WHITE, BLACK, BLACK]);
      expect([w.foot.h, w.foot.bg, w.prompt.fg, w.wordsFg]).toEqual([42, WHITE, BLACK, BLACK]);
      expect(w.prompt.text).toBe(w.title.text);
      expect(w.header.v).toBeNull(); // Visi On's own windows carry no V
      expect(w.body.top).toBeGreaterThanOrEqual(w.header.bottom - 0.5);
      expect(w.prompt.top).toBeGreaterThan(w.body.bottom - 3);
      expect(inside(w, { left: 0, top: 0, right: 640, bottom: 378 })).toBe(true);
    }
    expect([d.services.state, d.services.pad, d.services.rings]).toEqual(["inactive", 2, 1]);
    expect([d.archives.state, d.archives.pad, d.archives.rings]).toEqual([null, 6, 3]);
    expect(overlap(d.services, d.archives)).toBe(true);
    expect(d.onTop).toBe(true);
    // Archives has the picture's width and place, so that its commands end inside it; Services is the one cut off
    expect([d.archives.left, d.archives.top, d.archives.right, d.archives.bottom].map(Math.round)).toEqual([40, 53, 632, 287]);
    expect([d.services.left, d.services.top, d.services.right, d.services.bottom].map(Math.round)).toEqual([10, 122, 300, 336]);
    const ends = (w, text) => w.left + 14 + 8 * text.length; // 8 points a character, from the prompt's left edge
    expect(ends(d.archives, "new-folder  copy  move  rename  split  discard  External  quit.")).toBeLessThan(d.archives.right - 8);
    expect(d.services.bottom - d.archives.bottom).toBeGreaterThan(44); // its prompt and commands
    // C6: the applications after the V, 16 points apart, then Archives after a blank line, without it
    expect(d.apps.map((a) => a.text)).toEqual(["Tutorial", "Word", "Graph", "Convert to Graph", "Calc", "Convert to Calc", "Archives"]);
    d.apps.forEach((a, i) => {
      expect(a.fg, a.text).toBe(WHITE);
      if (i) expect(a.top - d.apps[i - 1].top, a.text).toBeCloseTo(i === 6 ? 32 : 16, 0);
      if (i === 6) return expect(a.v).toBeNull();
      expect([a.v.w, a.v.bg], a.text).toEqual([16, WHITE]);
      expect(a.v.h, a.text).toBeGreaterThanOrEqual(12); // C10
      expect(a.v.mask, a.text).toContain("data:image/svg+xml");
    });
    expect(d.services.words.replaceAll(" ", " ")).toBe('"start  install  remove  Printing  Drives  messages  exit"');
    // Archives: the path inverted, then folders and documents, the selected one inverted
    expect([d.path.text, d.path.bar, d.path.fg]).toEqual(["[ARCHIVES]/", WHITE, BLACK]);
    expect(d.files[0].text).toBe("[ NEW ]");
    expect(d.files.filter((f) => f.bg === WHITE).map((f) => [f.text, f.fg])).toEqual([["Sales", BLACK]]);
    for (const f of d.files.filter((x) => x.bg !== WHITE)) expect([f.bg, f.fg], f.text).toEqual([CLEAR, WHITE]);

    await page.evaluate(() => window.packGallery.tab("elements"));
    const s = await page.evaluate(readSamples);
    // C4: the windows set aside, down the upper right corner, sharing their rules
    expect(s.closed.map((c) => [c.text, c.v, c.bg, Math.round(c.width), Math.round(c.height)])).toEqual([["Calc", true, WHITE, 94, 24], ["Budget", false, WHITE, 94, 24]]);
    for (const c of s.closed) expect(c.right).toBeCloseTo(s.screen.right, 0);
    expect(s.closed[0].top).toBeCloseTo(s.screen.top, 0);
    expect(s.closed[1].top - s.closed[0].top).toBeCloseTo(22, 0);
    expect(s.message).toBe("Lower right corner of new frame?");
    expect(s.words.replaceAll(" ", " ")).toBe('"HELP    CLOSE    OPEN    FULL    FRAME    OPTIONS    TRANSFER    STOP"');
    // C5: a chosen command inverted, the others black on white
    expect(s.commands.map((c) => [c.text, c.bg, c.fg])).toEqual([["create", BLACK, WHITE], ["revise", WHITE, BLACK]]);
    // C6: Word's status fields, white on black in a white line, above the ruler, black on white, and the text
    expect([s.status.line.bg, s.ruler.bg, s.ruler.fg]).toEqual([WHITE, WHITE, BLACK]);
    expect(s.status.fields.map((f) => f.text.split(/[ :]/)[0])).toEqual(["Overtype", "Page", "Line", "Text", "Document"]);
    for (const f of s.status.fields) { expect([f.bg, f.fg], f.text).toEqual([BLACK, WHITE]); expect(f.height).toBeCloseTo(22, 0); }
    expect(s.ruler.text).toMatch(/^L\.\.\.\+T\.\.\.1T\.\.\.\+T\.\.\.2T/);
    expect(s.ruler.top).toBeGreaterThanOrEqual(s.status.line.bottom);
    for (const p of s.paragraphs) { expect([p.fg, p.end], p.text).toEqual([WHITE, '"¶"']); expect(p.left - s.text.left).toBeCloseTo(8, 0); expect(s.text.right - p.right).toBeCloseTo(8, 0); }
    expect(s.paragraphs[0].top).toBeGreaterThanOrEqual(s.ruler.bottom - 0.5);
    // Calc: lettered columns 72 points wide, numbered rows 18 high, the selected cell, its column and row inverted
    expect(s.columns.map((c) => [c.text, c.bg])).toEqual([["A", WHITE], ["B", BLACK], ["C", WHITE], ["D", WHITE]]);
    for (const c of s.columns) expect(c.width, c.text).toBeCloseTo(72, 0);
    expect(s.rows.map((c) => [c.text, c.bg])).toEqual([["1", WHITE], ["2", BLACK], ["3", WHITE], ["4", WHITE], ["5", WHITE]]);
    for (const c of s.rows) expect(c.height, c.text).toBeCloseTo(18, 0);
    expect(s.cells.filter((c) => c.bg === WHITE).map((c) => [c.text, c.fg])).toEqual([["240", BLACK]]);
    expect([s.entry.text, s.entry.bg, s.entry.fg]).toEqual(["B2fxValue:  240", BLACK, WHITE]);
    expect(s.entry.top).toBeGreaterThanOrEqual(s.grid.bottom - 0.5);
    // Graph: three series hatched under white lines, the legend at the right
    expect(s.graph.areas.length).toBe(3);
    for (const f of s.graph.areas) expect(f).toContain("data:image/svg+xml");
    expect(s.graph.lines).toEqual([WHITE, WHITE, WHITE]);
    expect(s.graph.legend.left).toBeGreaterThanOrEqual(s.graph.svg.right);
    expect(s.graph.legend.fg).toBe(WHITE);
    // C10: the V alone, through the same mask
    expect([Math.round(s.logo.width), Math.round(s.logo.height), s.logo.bg]).toEqual([63, 54, WHITE]);
    expect(s.logo.mask).toBe(d.apps[0].v.mask);
  }
  expect(foreign).toEqual([]);
  expect(errors).toEqual([]);
});

/** The running applications and the mimics, read in the page from the Examples tab; boxes count from the screen's corner. */
function readMimics() {
  const out = {};
  for (const id of ["visi-on-running", "visi-on-word", "visi-on-calc"]) {
    const r = document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`).shadowRoot;
    const frame = r.querySelector(".mkd-frame");
    const screen = frame.querySelector(".mkd-screen");
    screen.scrollIntoView({ block: "center" });
    const o = screen.getBoundingClientRect();
    const k = frame.clientWidth / o.width;
    const box = (e) => { const b = e.getBoundingClientRect(); return { left: (b.left - o.left) * k, right: (b.right - o.left) * k, top: (b.top - o.top) * k, bottom: (b.bottom - o.top) * k, width: b.width * k, height: b.height * k }; };
    const style = (e, pseudo) => getComputedStyle(e, pseudo);
    const look = (e) => ({ text: e.textContent, bg: style(e).backgroundColor, fg: style(e).color, ...box(e) });
    const painted = new Set();
    for (const e of [screen, ...screen.querySelectorAll("*")]) for (const s of [style(e), style(e, "::before"), style(e, "::after")]) {
      for (const p of ["color", "backgroundColor", "borderTopColor", "borderLeftColor", "boxShadow", "backgroundImage"]) for (const c of s[p].match(/rgba?\([^)]*\)/g) ?? []) if (!/^rgba.*, 0\)$/.test(c)) painted.add(c);
    }
    const all = (selector, f = look) => [...r.querySelectorAll(selector)].map(f);
    const windows = [...r.querySelector('[data-el="VisiOnScreen"]').children].filter((e) => /^(ServicesWindow|Archives|WordWindow|CalcWindow|GraphWindow|VisiOnWindow)$/.test(e.dataset.el));
    const last = windows.at(-1).getBoundingClientRect();
    out[id] = {
      size: [frame.clientWidth, frame.clientHeight, frame.dataset.chrome], painted: [...painted].sort(),
      icons: all("[data-icon]", (e) => e.dataset.icon), global: box(r.querySelector('[data-el="GlobalCommands"]')),
      windows: windows.map((w) => ({ el: w.dataset.el, state: w.dataset.state ?? null, rings: (style(w).boxShadow.match(/inset/g) ?? []).length, ...box(w) })),
      onTop: windows.at(-1).contains(r.elementFromPoint(last.left + last.width / 2, last.top + last.height / 2)),
      closed: all('[data-el="ClosedWindow"]'),
      status: all('[data-el="WordStatus"] > .mkd-text'), ruler: all('[data-el="Ruler"]')[0], paragraphs: all('[data-el="WordParagraph"]'), text: all('[data-el="WordText"]', box)[0],
      carets: r.querySelectorAll('[data-el="WordParagraph"][data-withHandle="true"]').length,
      lines: all(".mkd-chart__line", (e) => ({ stroke: style(e).stroke, ...box(e) })), legend: all(".mkd-chart__legend")[0],
      marks: all(".mkd-chart circle", (e) => ({ fill: style(e).fill, ...box(e) })), keys: all(".mkd-chart__swatch", (e) => ({ image: style(e).backgroundImage, border: parseFloat(style(e).borderTopWidth) })),
      axis: all(".mkd-chart__grid", (e) => ({ display: style(e).display, dash: style(e).strokeDasharray })),
      cells: all(".mkd-spreadsheet__cell"), heads: all(":is(.mkd-spreadsheet__colhead, .mkd-spreadsheet__rowhead)"), entry: all(".mkd-spreadsheet__formula")[0], grid: all(".mkd-spreadsheet__grid", box)[0],
      commands: all('.mkd-card__actions [data-el="Command"]'),
    };
  }
  return out;
}

test("TC-2: visi-on shows Word, Graph and Services running, a document in Word and a budget in Calc (R-PACK-038 C9, C11)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1500, height: 1000 });
  const errors = await open(page, "#pack=visi-on&tab=examples");
  const summary = await renderPack(page, "visi-on");
  expect(summary.errors).toEqual([]);
  expect(summary.patterns.slice(0, 4)).toEqual(["visi-on-desktop", "visi-on-running", "visi-on-word", "visi-on-calc"]);
  for (const appearance of ["light", "dark"]) {
    await page.evaluate(() => window.packGallery.tab("examples"));
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    const all = await page.evaluate(readMimics);
    for (const [id, d] of Object.entries(all)) {
      expect(d.size, id).toEqual([640, 400, "none"]);
      expect(d.painted, id).toEqual([BLACK, WHITE]);
      for (const i of d.icons) expect(i, id).toMatch(/^(visi-on:|text$)/);
      expect(Math.round(d.global.top), id).toBe(378);
      // one active window, drawn last, and every window above the global command line
      for (const w of d.windows) expect(inside(w, { left: 0, top: 0, right: 640, bottom: 378 }), `${id} ${w.el}`).toBe(true);
      expect(d.windows.map((w) => w.state), id).toEqual([...d.windows.slice(1).map(() => "inactive"), null]);
      expect(d.onTop, id).toBe(true);
    }

    // Word, Graph and Services over one another, Services active; Calc and its worksheet set aside
    const run = all["visi-on-running"];
    expect(run.windows.map((w) => [w.el, w.rings])).toEqual([["WordWindow", 1], ["GraphWindow", 1], ["ServicesWindow", 3]]);
    const [word, graph, services] = run.windows;
    for (const [a, b] of [[word, graph], [graph, services], [word, services]]) expect(overlap(a, b)).toBe(true);
    expect([run.closed[0].text, Math.round(run.closed[0].right), Math.round(run.closed[0].top)]).toEqual(["Calc", 640, 0]);
    for (const w of run.windows) for (const c of run.closed) expect(overlap(w, c)).toBe(false);
    // three lines in white, each point under its series' own symbol, as the legend shows them
    expect(run.lines.map((l) => l.stroke)).toEqual([WHITE, WHITE, WHITE]);
    expect(run.marks.length).toBe(15);
    const signs = [0, 5, 10].map((i) => run.marks[i].fill);
    expect(new Set(signs).size).toBe(3);
    run.marks.forEach((m, i) => { expect(m.fill).toBe(signs[Math.floor(i / 5)]); expect(m.fill).toContain("data:image/svg+xml"); expect(m.width).toBeGreaterThan(9); });
    expect(new Set(run.keys.map((x) => x.image)).size).toBe(3);
    for (const x of run.keys) { expect(x.border).toBe(0); expect(x.image).toContain("data:image/svg+xml"); }
    // the value axis: an upright line and a short tick at each value
    expect(run.axis.every((a) => a.display !== "none")).toBe(true);
    for (const a of run.axis) expect(parseFloat(a.dash)).toBeLessThan(8);
    for (const l of run.lines) expect(l.left).toBeGreaterThan(services.right); // the graph can be read beside Services
    expect(run.legend.text).toMatch(/^\S/);
    expect(run.legend.left).toBeGreaterThan(Math.max(...run.lines.map((l) => l.right)));
    expect(run.legend.right).toBeLessThan(graph.right);
    // Graph's command line is scrolled to its end, which can be read beside Services
    expect(run.commands.map((x) => x.text)).toEqual(["Annotate", "Edit", "Print", "erase", "rescale", "file", "quit."]);
    expect(run.commands[1].left).toBeGreaterThan(services.right);
    expect(run.commands.at(-1).right).toBeLessThan(graph.right);

    // Word, FULL: the status fields and the ruler at the top, the text between its margins, wrapped at the ruler's R
    const w = all["visi-on-word"];
    expect([w.windows[0].left, w.windows[0].top, w.windows[0].right, w.windows[0].bottom].map(Math.round)).toEqual([0, 0, 640, 378]);
    expect(w.status.map((f) => f.text.split(/[ :]/)[0])).toEqual(["Insert", "Page", "Line", "Text", "Document"]);
    for (const f of w.status) expect([f.bg, f.fg], f.text).toEqual([BLACK, WHITE]);
    expect([w.ruler.bg, w.ruler.fg]).toEqual([WHITE, BLACK]);
    expect(w.paragraphs.at(-1).bottom).toBeLessThanOrEqual(w.text.bottom + 0.5);
    expect(w.carets).toBe(1);
    const lines = Math.round((w.paragraphs.at(-1).bottom - w.paragraphs[0].top) / 22); // a line is 22 points
    expect(w.status[2].text).toBe(`Line ${lines}`); // the caret is on the last one
    const long = w.paragraphs.filter((p) => p.text.length > 65);
    expect(long.length).toBeGreaterThan(0);
    for (const p of long) expect(Math.round(p.height / 22), p.text).toBeGreaterThanOrEqual(Math.ceil(p.text.length / 65));

    // Calc: the chosen cell and its headings inverted, its formula on the entry line, every command in full
    const c = all["visi-on-calc"];
    expect(c.cells.filter((x) => x.bg === WHITE).map((x) => [x.text, x.fg])).toEqual([["262", BLACK]]);
    expect(c.heads.filter((x) => x.bg === BLACK).map((x) => x.text)).toEqual(["D", "6"]);
    expect([c.entry.text, c.entry.bg, c.entry.fg]).toEqual(["D6fxValue:   D3+D4+D5", BLACK, WHITE]);
    for (const x of [...c.cells, ...c.heads]) expect(x.bottom, x.text).toBeLessThanOrEqual(c.grid.bottom + 0.5); // no row cut off
    expect(c.entry.top).toBeGreaterThanOrEqual(c.grid.bottom - 0.5);
    expect(c.commands.map((x) => x.text)).toEqual(["value", "label", "name", "edit", "blank", "import", "replicate", "goto"]);
    for (const x of c.commands) expect(x.right, x.text).toBeLessThan(c.windows.at(-1).right - 8);
    expect(c.closed.map((x) => x.text)).toEqual(["Word", "Services"]);
    for (const x of c.closed) expect(overlap(x, c.windows[0])).toBe(false);
  }
  expect(errors).toEqual([]);
});
