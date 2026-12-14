// The retro pack news in a browser, as its requirement's test cases name it: the pack's example and its element
// samples are rendered through the gallery page (pages/packs.html) and checked through computed styles and
// geometry. Expected colours and sizes are written by hand from the requirement's clauses (R-PACK-039).
import { expect, test } from "@playwright/test";
import { open, renderPack } from "./gallery-helpers.mjs";

const BLACK = "rgb(0, 0, 0)";
const WHITE = "rgb(255, 255, 255)";
const TROUGH = "rgb(191, 191, 191)";

/** Geometry and computed styles of news-desktop, read in the page; boxes count from the screen's corner. */
function readDesktop() {
  const r = document.querySelector('.pattern[data-pattern="news-desktop"] mockitdown-mockup').shadowRoot;
  const frame = r.querySelector(".mkd-frame");
  const screen = frame.querySelector(".mkd-screen");
  const o = screen.getBoundingClientRect();
  const k = frame.clientWidth / o.width; // the gallery scales a frame that is wider than its column
  const box = (e) => { const b = e.getBoundingClientRect(); return { left: (b.left - o.left) * k, right: (b.right - o.left) * k, top: (b.top - o.top) * k, bottom: (b.bottom - o.top) * k, width: b.width * k, height: b.height * k }; };
  const style = (e, pseudo) => getComputedStyle(e, pseudo);
  const q = (s) => r.querySelector(s);
  const win = (e) => ({ ...box(e), line: style(e).borderTopWidth, pad: [style(e).paddingTop, style(e).paddingRight, style(e).paddingBottom, style(e).paddingLeft], shadow: style(e).boxShadow, title: { text: e.querySelector(".mkd-card__title").textContent, font: `${style(e.querySelector(".mkd-card__title")).fontStyle} ${style(e.querySelector(".mkd-card__title")).fontSize}`, ...box(e.querySelector(".mkd-card__title")) },
    close: { w: style(e, "::before").width, bg: style(e, "::before").backgroundImage.startsWith("url(") }, controls: style(e, "::after").backgroundImage });
  const popup = (e) => ({ ...box(e), border: `${style(e).borderTopWidth} ${style(e).borderTopColor}`, pad: style(e).paddingTop, shadow: style(e).boxShadow });
  const item = (e) => ({ text: e.textContent, after: style(e.querySelector(".mkd-menuitem__label, .mkd-button__label"), "::after").content, bg: style(e).backgroundColor, fg: style(e).color, arrow: style(e, "::before").backgroundImage.startsWith("url("), ...box(e) });
  const clock = q('[data-el="RoundClock"]');
  return {
    frame: { w: frame.clientWidth, h: frame.clientHeight }, desktop: style(q('[data-el="NewsDesktop"]')).backgroundColor,
    console: win(q('[data-el="Console"]')), load: win(q('[data-el="LoadAverage"]')),
    icon: { ...box(q('[data-el="LiteIcon"]')), name: q('[data-el="LiteIcon"] .mkd-label__title').textContent, rule: style(q('[data-el="LiteIcon"] .mkd-label__icon')).borderBottomWidth, picture: box(q('[data-el="LiteIcon"] .mkd-label__icon')).height },
    clock: { ...box(clock), radius: style(clock).borderRadius, hour: style(clock, "::before").rotate, minute: style(clock, "::after").rotate, hand: style(clock, "::before").backgroundColor, face: style(clock).backgroundImage },
    menus: [...r.querySelectorAll(".mkd-menu__popup")].map(popup), items: [...r.querySelectorAll(".mkd-menuitem, .mkd-menu__popup .mkd-menu__trigger")].map(item),
    font: style(q(".mkd-menuitem")).fontFamily,
  };
}

/** The element samples TC-1 step 3 names, read in the page from the Elements tab. */
function readSamples() {
  const all = [...document.querySelectorAll("#tab-elements mockitdown-mockup")].map((m) => m.shadowRoot);
  const find = (selector) => all.map((r) => r?.querySelector(selector)).find(Boolean);
  const style = (e, pseudo) => getComputedStyle(e, pseudo);
  const box = (e) => (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const desktop = find('[data-el="NewsDesktop"]');
  const terminal = find('[data-el="Terminal"]');
  const board = find('.mkd-screen > [data-el="BackgammonBoard"]');
  const button = find('.mkd-screen > [data-el="LiteButton"]');
  const array = find('.mkd-screen > [data-el="ArrayItem"]');
  const slider = find('.mkd-screen > [data-el="SliderItem"]');
  const text = find('.mkd-screen > [data-el="TextItem"] .mkd-field__control');
  const root = find('.mkd-screen > [data-el="RootMenu"] > .mkd-menu__popup');
  return {
    desktop: box(desktop), icons: [...desktop.querySelectorAll('[data-el="LiteIcon"]')].map(box),
    terminal: { title: terminal.querySelector(".mkd-code__title").textContent, font: style(terminal.querySelector(".mkd-code__text")).fontFamily, cursor: style(terminal.querySelector(".mkd-code__line:last-child .mkd-code__text"), "::after").backgroundColor },
    board: { ...box(board), bg: style(board).backgroundColor, points: [...board.querySelectorAll('[data-el="BackgammonPoint"]')].map((e) => ({ ...box(e), pieces: parseFloat(style(e, "::after").height) / 32, wedge: style(e).getPropertyValue("--news-wedge").trim() })) },
    button: { ...box(button), radius: parseFloat(style(button).borderTopLeftRadius), line: style(button).borderTopWidth },
    array: [...array.querySelectorAll(".mkd-segmented__item")].map((e) => ({ text: e.textContent, bg: style(e).backgroundColor, fg: style(e).color, mark: style(e, "::before").content })),
    slider: { value: box(slider.querySelector(".mkd-slider__value")), thumb: box(slider.querySelector(".mkd-slider__thumb")), track: box(slider.querySelector(".mkd-slider__track")) },
    text: { top: style(text).borderTopWidth, bottom: style(text).borderBottomWidth },
    cube: (style(find('[data-el="ColorCube"] > .mkd-card__header'), "::before").backgroundImage.match(/linear-gradient/g) ?? []).length,
    root: { words: style(root, "::before").content, height: box(root).height },
  };
}

test("TC-1: news shows the desktop with the root menu open through Clocks, and the toolkit's samples (R-PACK-039 C2-C9)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1500, height: 1000 });
  const foreign = [];
  page.on("request", (q) => { if (!/^(data:|blob:|http:\/\/(127\.0\.0\.1|localhost))/.test(q.url())) foreign.push(q.url()); });
  const errors = await open(page, "#pack=news&tab=examples");
  const summary = await renderPack(page, "news");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  expect(summary.patterns[0]).toBe("news-desktop"); // the pack's own example first (C9)
  for (const appearance of ["light", "dark"]) {
    await page.emulateMedia({ colorScheme: appearance });
    const d = await page.evaluate(readDesktop);
    expect(d.frame).toEqual({ w: 1152, h: 900 });
    expect(d.desktop).toBe("rgb(63, 159, 191)");
    expect(d.font).toMatch(/^Times/);
    // windows (C4): a point, fourteen white, a point; the title in italic in the middle of the top border
    for (const w of [d.console, d.load]) {
      expect(w.line).toBe("1px");
      expect(w.shadow).toBe("none");
      expect(w.title.font).toBe("italic 12px");
      expect(Math.abs((w.title.left + w.title.right) / 2 - (w.left + w.right) / 2)).toBeLessThan(1.5);
      expect(w.title.bottom - w.top).toBeLessThanOrEqual(16);
      expect(w.close).toEqual({ w: "15px", bg: true });
    }
    expect(d.load.pad).toEqual(["14px", "14px", "14px", "14px"]);
    expect([d.load.left, d.load.top, d.load.width, d.load.height].map(Math.round)).toEqual([995, 4, 152, 108]);
    // the Console (C5): two bars of sixteen in the right and the bottom border, with troughs and four arrows
    expect(d.console.title.text).toBe("Console");
    expect(d.console.pad).toEqual(["14px", "16px", "16px", "14px"]);
    expect([d.console.left, d.console.top, d.console.width, d.console.height].map(Math.round)).toEqual([2, 779, 591, 116]);
    expect(d.console.controls.match(/url\(/g)).toHaveLength(5);
    expect(d.console.controls).toContain(TROUGH);
    // the closed terminal (C7) and the clock (C8), straight on the desktop
    expect([d.icon.left, d.icon.top, d.icon.width, d.icon.height, d.icon.picture].map(Math.round)).toEqual([2, 2, 64, 64, 47]);
    expect([d.icon.name, d.icon.rule]).toEqual(["paper", "1px"]);
    expect(d.clock.radius).toBe("50%");
    expect([d.clock.hour, d.clock.minute]).toEqual(["304.5deg", "54deg"]);
    expect(d.clock.hand).toBe("rgb(127, 159, 255)");
    expect(d.clock.face).toContain("rgb(255, 255, 0)");
    // the menus (C6): each drawn right over its parent, level with the item it belongs to
    expect(d.menus).toHaveLength(3);
    for (const m of d.menus) expect([m.border, m.pad, m.shadow]).toEqual([`2px ${BLACK}`, "6px", "rgb(127, 127, 127) 8px 8px 0px 0px"]);
    const chosen = d.items.filter((i) => i.bg === BLACK);
    expect(chosen.map((i) => i.text)).toEqual(["Applications", "Clocks", "Fancy"]);
    expect(chosen.map((i) => i.fg)).toEqual([WHITE, WHITE, WHITE]);
    expect(d.items.filter((i) => i.arrow).map((i) => i.text)).toEqual(["Fancy"]);
    expect(d.items.filter((i) => /=>/.test(i.after))).toHaveLength(9);
    for (const n of [1, 2]) {
      const [up, sub] = [d.menus[n - 1], d.menus[n]];
      expect(sub.left).toBeLessThan(up.right);
      expect(sub.right).toBeGreaterThan(up.right);
      expect(Math.abs(sub.top - chosen[n - 1].top)).toBeLessThanOrEqual(6);
    }
    for (const i of d.items) expect(i.height).toBeCloseTo(17, 0);
  }
  await page.evaluate(() => window.packGallery.tab("elements"));
  const s = await page.evaluate(readSamples);
  // closed windows line up along the bottom edge from the left (C7)
  for (const i of s.icons) expect(Math.abs(s.desktop.bottom - i.bottom)).toBeLessThanOrEqual(3);
  expect(s.icons[1].left).toBeGreaterThanOrEqual(s.icons[0].right);
  expect(s.terminal.title).toBe("h19 terminal emulator");
  expect(s.terminal.font).toMatch(/^Courier/);
  expect(s.terminal.cursor).toBe(BLACK);
  expect(s.root.words).toContain("Exit NeWS =>");
  expect(s.root.height).toBeCloseTo(7 * 17 + 16, 0);
  // Backgammon (C8): 24 points in four rows of six about the bar, brown and black in turn, the pieces on them
  expect([s.board.width, s.board.height].map(Math.round)).toEqual([602, 402]);
  expect(s.board.bg).toBe("rgb(191, 159, 127)");
  expect(s.board.points).toHaveLength(24);
  expect(s.board.points.map((p) => p.pieces).reduce((a, b) => a + b)).toBe(30);
  expect(Math.round(s.board.points[6].left - s.board.points[5].right)).toBe(40);
  expect(s.board.points[12].left).toBeCloseTo(s.board.points[0].left, 0);
  expect(s.board.points[0].wedge).not.toBe(s.board.points[1].wedge);
  expect(s.board.points[0].wedge).not.toBe(s.board.points[12].wedge);
  // the items: a capsule, choices inverted with no marks, the value over the mark on its line, text on a rule
  expect(Math.round(s.button.height)).toBe(19);
  expect(s.button.radius).toBeGreaterThanOrEqual(9.5);
  expect(s.array.map((i) => [i.text, i.bg === BLACK, i.mark])).toEqual([["Thin", false, "none"], ["Thick", true, "none"], ["Grid", false, "none"]]);
  expect(s.slider.value.bottom).toBeLessThanOrEqual(s.slider.track.top + 1);
  expect(Math.abs((s.slider.value.left + s.slider.value.right - s.slider.thumb.left - s.slider.thumb.right) / 2)).toBeLessThan(2);
  expect(s.text).toEqual({ top: "0px", bottom: "1px" });
  expect(s.cube).toBe(10);
  expect(foreign).toEqual([]);
  expect(errors).toEqual([]);
});

/** The running applications and the mimics, read in the page from the Examples tab; boxes count from the screen's corner. */
function readMimics() {
  const out = {};
  for (const id of ["news-running", "news-backgammon", "news-terminal"]) {
    const r = document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`).shadowRoot;
    const frame = r.querySelector(".mkd-frame");
    const screen = frame.querySelector(".mkd-screen");
    screen.scrollIntoView({ block: "center" });
    const o = screen.getBoundingClientRect();
    const k = frame.clientWidth / o.width;
    const box = (e) => { const b = e.getBoundingClientRect(); return { left: (b.left - o.left) * k, right: (b.right - o.left) * k, top: (b.top - o.top) * k, bottom: (b.bottom - o.top) * k, width: b.width * k, height: b.height * k }; };
    const style = (e, pseudo) => getComputedStyle(e, pseudo);
    const painted = new Set();
    for (const e of [screen, ...screen.querySelectorAll("*")].filter((x) => x.checkVisibility())) for (const s of [style(e), style(e, "::before"), style(e, "::after")]) {
      for (const p of ["color", "backgroundColor", "borderTopColor", "borderLeftColor", "boxShadow", "backgroundImage"]) for (const c of s[p].match(/rgba?\([^)]*\)/g) ?? []) if (!/^rgba.*, 0\)$/.test(c)) painted.add(c);
    }
    const all = (selector, f = box) => [...r.querySelectorAll(selector)].map(f);
    const things = [...r.querySelector('[data-el="NewsDesktop"]').children];
    const last = things.at(-1).getBoundingClientRect();
    out[id] = {
      size: [frame.clientWidth, frame.clientHeight, frame.dataset.chrome], painted: [...painted],
      icons: all("[data-icon]", (e) => e.dataset.icon),
      things: things.map((e) => ({ el: e.dataset.el, title: e.querySelector(".mkd-card__title, .mkd-code__title, .mkd-label__title")?.textContent ?? null, ...box(e) })),
      onTop: [[0.02, 0.02], [0.5, 0.5], [0.98, 0.98]].every(([x, y]) => things.at(-1).contains(r.elementFromPoint(last.left + last.width * x, last.top + last.height * y))),
      buttons: all('[data-el="LiteButton"]', (e) => ({ text: e.textContent, radius: parseFloat(style(e).borderTopLeftRadius), ...box(e) })),
      panel: all('[data-el="BackgammonPanel"]')[0], board: all('[data-el="BackgammonBoard"]')[0],
      texts: all('[data-el="BackgammonPanel"] > .mkd-text', (e) => ({ text: e.textContent, ...box(e) })),
      players: all('[data-el="BackgammonBoard"] :is(.mkd-card__title, .mkd-card__subtitle)', (e) => ({ text: e.textContent, fits: e.scrollHeight <= e.clientHeight })),
      points: all('[data-el="BackgammonPoint"]', (e) => ({ side: e.dataset.variant, pieces: Math.round(parseFloat(style(e, "::after").height) / 32), ...box(e) })),
      client: all('[data-el="Terminal"] > .mkd-code__body')[0], font: all('[data-el="Terminal"] .mkd-code__text', (e) => style(e).fontFamily)[0],
      lines: all('[data-el="Terminal"] .mkd-code__text', (e) => { const g = document.createRange(); g.selectNodeContents(e); return { text: e.textContent, solid: [e, ...e.querySelectorAll("*")].every((x) => style(x).opacity === "1"), ...box(g) }; }),
      petals: all('[data-shape="circle"]', (e) => ({ turn: style(e).rotate + style(e).transform, line: style(e, "::before").borderTopWidth, ink: style(e, "::before").borderTopColor, fill: style(e, "::before").backgroundColor, ...box(e) })),
      window: all('[data-el="LiteWindow"] > .mkd-card__body')[0],
    };
  }
  return out;
}

const inside = (a, b) => a.left >= b.left - 0.5 && a.top >= b.top - 0.5 && a.right <= b.right + 0.5 && a.bottom <= b.bottom + 0.5;
const overlap = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
const RED_BLUE = [0x00, 0x3f, 0x7f, 0xbf, 0xff];
const GREEN = [0x00, 0x1f, 0x3f, 0x5f, 0x7f, 0x9f, 0xbf, 0xdf, 0xff];

test("TC-2: news shows a terminal in front of Backgammon, a game of it, and a psh session with its window (R-PACK-039 C10, C11)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1500, height: 1000 });
  const errors = await open(page, "#pack=news&tab=examples");
  const summary = await renderPack(page, "news");
  expect(summary.errors).toEqual([]);
  expect(summary.patterns.slice(0, 4)).toEqual(["news-desktop", "news-running", "news-backgammon", "news-terminal"]);
  for (const appearance of ["light", "dark"]) {
    await page.evaluate(() => window.packGallery.tab("examples"));
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    const all = await page.evaluate(readMimics);
    for (const [id, d] of Object.entries(all)) {
      expect(d.size, id).toEqual([1152, 900, "none"]);
      for (const c of d.painted) {
        const [r, g, b] = c.match(/\d+/g).map(Number);
        expect(RED_BLUE.includes(r) && GREEN.includes(g) && RED_BLUE.includes(b) && !c.startsWith("rgba"), `${id} ${c}`).toBe(true);
      }
      for (const i of d.icons) expect(i, id).toMatch(/^(news:|text$)/);
      for (const t of d.things) expect(inside(t, { left: 0, top: 0, right: 1152, bottom: 900 }), `${id} ${t.el}`).toBe(true);
      expect(d.onTop, id).toBe(true); // the window in use is drawn last
    }

    // the applications where the capture has them, the terminal over the right half of Backgammon
    const run = all["news-running"];
    const at = Object.fromEntries(run.things.map((t) => [t.el, t]));
    expect(run.things.at(-1).el).toBe("Terminal");
    expect(at.Terminal.title).toBe("sun terminal emulator");
    const place = (t) => [t.left, t.top, t.width, t.height].map(Math.round);
    expect(place(at.Terminal)).toEqual([459, 221, 592, 547]);
    expect(place(at.Backgammon).slice(0, 2)).toEqual([75, 9]);
    expect(Math.abs(at.Backgammon.width - 632)).toBeLessThanOrEqual(1);
    expect(Math.abs(at.Backgammon.height - 539)).toBeLessThanOrEqual(1);
    expect(place(at.ColorCube)).toEqual([4, 586, 261, 187]);
    expect(place(at.Console)).toEqual([2, 779, 591, 116]);
    expect(place(at.LoadAverage)).toEqual([995, 4, 152, 108]);
    expect([at.RoundClock, at.LiteIcon].every(Boolean)).toBe(true);
    expect(overlap(at.Terminal, at.Backgammon)).toBe(true);
    for (const el of ["ColorCube", "Console", "LoadAverage", "LiteIcon"]) expect(overlap(at[el], at.Terminal), el).toBe(false);

    for (const id of ["news-running", "news-backgammon"]) {
      const g = all[id];
      // nine capsules in two rows, the colour after them, the message below, the panel over the board
      expect(g.buttons, id).toHaveLength(9);
      for (const b of g.buttons) { expect(b.radius, b.text).toBeGreaterThanOrEqual(9.5); expect(inside(b, g.panel), b.text).toBe(true); }
      expect(new Set(g.buttons.map((b) => Math.round(b.top))).size, id).toBe(2);
      expect(g.texts[0].text).toBe("Color: Gold");
      expect(g.texts[1].top).toBeGreaterThan(g.buttons.at(-1).bottom);
      for (const t of g.texts) expect(inside(t, g.panel), t.text).toBe(true);
      // the first line of the two under the buttons, as high as the capture has it
      expect(Math.round(g.texts[1].top - g.panel.top), id).toBe(66);
      expect([g.panel.width, g.panel.height].map(Math.round), id).toEqual([602, 93]);
      expect(Math.round(g.board.top - g.panel.bottom), id).toBe(14);
      for (const p of g.players) { expect(p.fits, p.text).toBe(true); expect(p.text).toMatch(/^\w+ \d+$/); }
      // 24 points about the bar, and fifteen pieces a side
      expect(g.points, id).toHaveLength(24);
      for (const row of [0, 12]) expect(Math.round(g.points[row + 6].left - g.points[row + 5].right), id).toBe(40);
      for (const side of ["gold", "brown"]) expect(g.points.filter((p) => p.side === side).reduce((n, p) => n + p.pieces, 0), `${id} ${side}`).toBe(15);
    }
    expect(all["news-backgammon"].things.at(-1).el).toBe("Backgammon");

    // psterm: 80 characters of the fixed-width font by 34 lines, the session inside it
    const term = all["news-terminal"];
    for (const d of [run, term]) {
      expect(d.font).toMatch(/^Courier/);
      for (const l of d.lines) { expect(l.text.length).toBeLessThanOrEqual(80); expect(l.solid, l.text).toBe(true); if (l.text) { expect(inside(l, d.client), l.text).toBe(true); expect(Math.round(l.left - d.client.left), l.text).toBe(2); } }
      const wide = d.lines.reduce((a, b) => (b.text.length > a.text.length ? b : a));
      expect(wide.width / wide.text.length).toBeCloseTo(7, 1);
    }
    expect(term.lines.map((l) => l.text)).toContain("Welcome to NeWS Version 1.1");
    // the terminal over the edge of the window its program made, whose circles all lie in it
    const made = term.things.find((t) => t.el === "LiteWindow");
    const shell = term.things.at(-1);
    expect([made.title, shell.el]).toEqual(["Rosette", "Terminal"]);
    expect(overlap(made, shell)).toBe(true);
    expect((shell.right - made.left) / made.width).toBeLessThan(0.25); // most of the drawing can be seen
    expect(term.petals).toHaveLength(12);
    expect(new Set(term.petals.map((p) => p.turn)).size).toBe(12);
    const middle = (b) => [(b.left + b.right) / 2, (b.top + b.bottom) / 2];
    for (const p of term.petals) {
      expect([p.line, p.ink]).toEqual(["1px", BLACK]);
      expect(p.fill).toMatch(/^rgba\(.*, 0\)$/);
      const [cx, cy] = middle(p); // a turned box is wider than its circle
      expect(inside({ left: cx - 90, right: cx + 90, top: cy - 90, bottom: cy + 90 }, term.window)).toBe(true);
      const [x, y] = middle(p).map((v, i) => v - middle(term.window)[i]);
      expect(Math.hypot(x, y)).toBeCloseTo(90, 0); // the radius of every arc: they all pass through the middle
    }
  }
  expect(errors).toEqual([]);
});
