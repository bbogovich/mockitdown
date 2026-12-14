// The retro pack xerox-alto in a browser, as its requirement's test cases name it: the pack's example and its
// element samples are rendered through the gallery page (pages/packs.html) and checked through computed styles and
// geometry. Expected colours are written by hand from the requirement's clauses (R-PACK-036).
import { expect, test } from "@playwright/test";
import { open, renderPack } from "./gallery-helpers.mjs";
import { colours, inside, overlap } from "./retro-helpers.mjs";

const BLACK = "rgb(0, 0, 0)";
const WHITE = "rgb(255, 255, 255)";

/** Geometry and computed styles of xerox-alto-desktop, read in the page. */
function readDesktop() {
  const box = (e) => (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const r = document.querySelector('.pattern[data-pattern="xerox-alto-desktop"] mockitdown-mockup').shadowRoot;
  const frame = r.querySelector(".mkd-frame");
  const screen = frame.querySelector(".mkd-screen");
  return {
    frame: { clientWidth: frame.clientWidth, clientHeight: frame.clientHeight, chrome: frame.dataset.chrome },
    screen: { ...box(screen), bg: getComputedStyle(screen).backgroundColor },
    buttons: [...r.querySelectorAll('.mkd-button[data-el="NeptuneButton"]')].map((b) => {
      const s = getComputedStyle(b);
      return { label: b.textContent.trim(), ...box(b), frame: parseFloat(s.borderTopWidth), image: s.backgroundImage, fg: s.color };
    }),
    message: box(r.querySelector('[data-el="NeptuneMessage"]')),
    messageText: r.querySelector('[data-el="NeptuneMessage"]').textContent,
    panels: [...r.querySelectorAll('[data-el="NeptunePanel"]')].map((p) => {
      const list = p.querySelector('[data-el="FileList"]');
      const cursors = [...list.querySelectorAll('[data-el="FileEntry"]')].map((e) => [e, getComputedStyle(e, "::before")])
        .filter(([, s]) => s.content !== "none").map(([e, s]) => ({ row: box(e), left: parseFloat(s.left), w: parseFloat(s.width), bg: s.backgroundColor, mask: s.maskImage || s.webkitMaskImage }));
      return {
        ...box(p), title: p.querySelector(".mkd-card__title").textContent, text: p.textContent,
        header: box(p.querySelector('[data-el="PanelHeader"]')), list: { ...box(list), border: getComputedStyle(list).borderTopColor },
        entries: [...list.querySelectorAll('[data-el="FileEntry"]')].map((e) => {
          const t = e.querySelector(".mkd-listitem__title");
          const s = getComputedStyle(t);
          return { name: t.textContent, selected: e.dataset.selected === "true", bg: s.backgroundColor, fg: s.color, ...box(e) };
        }),
        before: getComputedStyle(list, "::before").content, after: getComputedStyle(list, "::after").content, cursors,
      };
    }),
  };
}

/** The element samples TC-1 step 3 names, read in the page from the Elements tab. */
function readSamples() {
  const box = (e) => (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const all = [...document.querySelectorAll("#tab-elements mockitdown-mockup")].map((m) => m.shadowRoot);
  /** The first sample holding `selector`. */
  const find = (selector) => all.map((r) => r?.querySelector(selector)).find(Boolean);
  const style = (e, pseudo) => getComputedStyle(e, pseudo);
  const exec = find('[data-el="Executive"]');
  const lines = [...exec.querySelectorAll('[data-el="ExecutiveLine"]')];
  const bravo = find('[data-el="Bravo"]');
  const bar = bravo.querySelector('[data-el="BravoWindow"] > .mkd-card__header');
  const st = find('[data-el="SmalltalkScreen"]');
  const win = st.querySelector('[data-el="SmalltalkWindow"]');
  const tab = win.querySelector(".mkd-card__title");
  const browser = find('[data-el="SmalltalkBrowser"]');
  const menu = find('[data-el="PopUpMenu"] .mkd-menu__popup');
  const hot = menu.querySelector('[data-state="hover"]');
  const cold = menu.querySelector('.mkd-menuitem:not([data-state="hover"])');
  return {
    exec: { ...box(exec), lineHeight: parseFloat(style(lines[0]).lineHeight), bannerTop: box(exec.querySelector(".mkd-card__header")).top,
      lastBottom: Math.max(...lines.map((l) => box(l).bottom)), count: lines.length,
      prompt: style(lines.at(-1), "::before").content, caret: style(lines.at(-1), "::after").backgroundColor,
      pad: parseFloat(style(exec).paddingTop) },
    bravo: { ...box(bravo), header: bravo.querySelector(":scope > .mkd-card__header").textContent,
      bar: { ...box(bar), bg: style(bar).backgroundColor, fg: style(bar.querySelector(".mkd-card__title")).color,
        nameLeft: box(bar.querySelector(".mkd-card__title")).left } },
    st: { bg: style(st).backgroundImage, screen: box(st), win: box(win.querySelector(":scope > .mkd-card__body")),
      tab: { ...box(tab), bg: style(tab).backgroundColor, fg: style(tab).color, border: style(tab).borderTopColor,
        edges: ["Top", "Right", "Left"].map((e) => parseFloat(style(tab)[`border${e}Width`])), weight: style(tab).fontWeight },
      body: { bg: style(win.querySelector(":scope > .mkd-card__body")).backgroundColor, border: style(win.querySelector(":scope > .mkd-card__body")).borderTopColor } },
    browser: {
      panes: [...browser.querySelectorAll('[data-el="BrowserPane"]')].map((p) => ({ ...box(p),
        chosen: [...p.querySelectorAll('[data-selected="true"]')].map((i) => ({ bg: style(i).backgroundColor, fg: style(i).color })),
        ends: ["::before", "::after"].map((e) => style(p, e)).map((e) => ({ content: e.content, image: e.backgroundImage, width: parseFloat(e.width) })) })),
      code: box(browser.querySelector('[data-el="CodePane"]')),
      name: style(browser.querySelector('[data-el="CodePane"] strong')).fontWeight,
    },
    menu: { bg: style(menu).backgroundColor, border: style(menu).borderTopColor, hot: { bg: style(hot).backgroundColor, fg: style(hot).color },
      cold: { bg: style(cold).backgroundColor, fg: style(cold).color } },
  };
}

test("TC-1: xerox-alto shows Neptune, and the Executive, Bravo and Smalltalk-76 samples (R-PACK-036 C2, C4-C7, C9)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1400, height: 1000 });
  const errors = await open(page, "#pack=xerox-alto&tab=examples");
  const summary = await renderPack(page, "xerox-alto");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  // the pack's own example first (C9)
  expect(summary.patterns[0]).toBe("xerox-alto-desktop");
  for (const appearance of ["light", "dark"]) {
    await page.evaluate(() => window.packGallery.tab("examples"));
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    const d = await page.evaluate(readDesktop);
    // C2: the whole 606 x 808 portrait screen, white, no window frame; dark repeats light (C3)
    expect(d.frame).toEqual({ clientWidth: 606, clientHeight: 808, chrome: "none" });
    expect(d.screen.bg).toBe(WHITE);
    // C5: Start at the top left, the message box beside it, Quit, Clear and Type stacked at the right
    const [start, quit, clear, type] = ["Start", "Quit", "Clear", "Type"].map((l) => d.buttons.find((b) => b.label === l));
    for (const b of [start, quit, clear, type]) {
      expect(b.frame, b.label).toBeGreaterThanOrEqual(3);
      expect(b.image, b.label).toContain(BLACK);
      expect(b.fg, b.label).toBe(BLACK);
      expect(inside(b, d.screen), b.label).toBe(true);
    }
    expect(Math.abs(start.width - start.height)).toBeLessThan(1);
    expect(d.message.left).toBeGreaterThanOrEqual(start.right);
    expect(quit.left).toBeGreaterThanOrEqual(d.message.right);
    expect([quit.left, quit.width]).toEqual([clear.left, clear.width]);
    expect([clear.left, clear.width]).toEqual([type.left, type.width]);
    expect(clear.top).toBeGreaterThanOrEqual(quit.bottom);
    expect(type.top).toBeGreaterThanOrEqual(clear.bottom);
    expect(type.bottom).toBeLessThanOrEqual(start.bottom + 1);
    expect(d.messageText).toContain("Ready:");
    // two disk panels side by side below them, each its header over its file list
    expect(d.panels.length).toBe(2);
    const [left, right] = d.panels;
    expect(right.left).toBeGreaterThan(left.right);
    for (const p of d.panels) {
      expect(p.top).toBeGreaterThanOrEqual(start.bottom);
      expect(inside(p, d.screen), p.title).toBe(true);
      expect(p.header.bottom).toBeLessThanOrEqual(p.list.top);
      expect(p.list.border).toBe(BLACK);
      for (const words of ["Pages", "Files listed", "Files selected", "Delete", "Copy", "DP", "Log"]) expect(p.text, p.title).toContain(words);
      expect(p.before).toContain("BEGINNING");
      expect(p.after).toContain("END");
      for (const e of p.entries) {
        expect([e.bg, e.fg], e.name).toEqual(e.selected ? [BLACK, WHITE] : ["rgba(0, 0, 0, 0)", BLACK]);
        expect(inside(e, p.list), e.name).toBe(true);
      }
    }
    expect(left.entries.filter((e) => e.selected).length).toBe(2);
    expect(left.entries.map((e) => e.name.replace(/\.$/, ""))).toEqual(expect.arrayContaining(["Bravo.run", "Neptune.run", "Executive.run", "Laurel.run"]));
    // the double-headed scroll cursor in the scroll area left of one list
    expect(d.panels.flatMap((p) => p.cursors).length).toBe(1);
    const c = left.cursors[0];
    expect(c.left).toBeLessThan(0);
    expect(c.w).toBeGreaterThan(6);
    expect(c.bg).toBe(BLACK);
    expect(c.mask).toContain("data:image/svg+xml");

    await page.evaluate(() => window.packGallery.tab("elements"));
    const s = await page.evaluate(readSamples);
    // C4: the Executive's banner and lines within its 16 lines, the prompt and its caret last, nothing below
    expect(s.exec.count).toBeLessThanOrEqual(14);
    expect(s.exec.lastBottom - s.exec.top).toBeLessThanOrEqual(16 * s.exec.lineHeight + s.exec.pad + 0.5);
    expect(s.exec.height).toBeLessThanOrEqual(16 * s.exec.lineHeight + 2 * s.exec.pad + 0.5);
    expect(s.exec.prompt).toContain(">");
    expect(s.exec.caret).toBe(BLACK);
    // C6: the command and status lines at the top, the name bar black the full width, its name white at the left
    expect(s.bravo.header).toContain("READY: Select operand or type command");
    expect(s.bravo.header).toContain("bytes read from");
    expect([s.bravo.bar.bg, s.bravo.bar.fg]).toEqual([BLACK, WHITE]);
    expect(Math.abs(s.bravo.bar.width - s.bravo.width)).toBeLessThan(1);
    expect(s.bravo.bar.nameLeft - s.bravo.bar.left).toBeLessThan(80);
    // C7: the 50 % grey screen; a window's name in bold black in a white tab, black-framed, above its top-left corner
    expect(s.st.bg).toContain("repeating-conic-gradient");
    expect([s.st.tab.bg, s.st.tab.fg, s.st.tab.border]).toEqual([WHITE, BLACK, BLACK]);
    expect(s.st.tab.edges).toEqual([2, 2, 2]);
    expect(s.st.tab.weight).toBe("700");
    expect(Math.abs(s.st.tab.left - s.st.win.left)).toBeLessThan(2);
    expect(Math.abs(s.st.tab.bottom - s.st.win.top)).toBeLessThan(2);
    // .position() places a window from the screen's own corner: the sample's is 220 wide with its centre at x 130
    expect(Math.abs(s.st.win.left - s.st.screen.left - 20)).toBeLessThan(1);
    expect(s.st.tab.width).toBeLessThan(s.st.win.width);
    expect(s.st.body).toEqual({ bg: WHITE, border: BLACK });
    // the browser: four panes above the code pane, each list closed by a wavy rule at both ends; on its own it is the
    // active window, the item chosen in each pane inverted
    expect(s.browser.panes.length).toBe(4);
    for (const p of s.browser.panes) {
      expect(p.chosen).toEqual([{ bg: BLACK, fg: WHITE }]);
      expect(p.bottom).toBeLessThanOrEqual(s.browser.code.top + 1);
      expect(p.top).toBe(s.browser.panes[0].top);
      for (const e of p.ends) {
        expect(e.content).toBe('""');
        expect(e.image).toContain(BLACK);
        expect(e.width).toBeGreaterThan(60);
      }
    }
    expect(s.browser.name).toBe("700");
    expect(s.menu).toEqual({ bg: WHITE, border: BLACK, hot: { bg: BLACK, fg: WHITE }, cold: { bg: "rgba(0, 0, 0, 0)", fg: BLACK } });
  }
  expect(errors).toEqual([]);
});

/** The running application and the mimics, read in the page from the Examples tab. */
function readMimics() {
  const box = (e) => (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const root = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`).shadowRoot;
  const style = (e, pseudo) => getComputedStyle(e, pseudo);
  const out = {};
  for (const id of ["xerox-alto-running", "xerox-alto-executive", "xerox-alto-smalltalk"]) {
    const r = root(id);
    const frame = r.querySelector(".mkd-frame");
    const painted = new Set();
    for (const e of frame.querySelectorAll("*")) {
      for (const pseudo of [undefined, "::before", "::after"]) {
        const s = style(e, pseudo);
        if (pseudo && s.content === "none") continue;
        painted.add(s.color).add(s.backgroundColor).add(s.borderTopColor);
        for (const c of s.backgroundImage.match(/rgba?\([^)]*\)/g) ?? []) painted.add(c);
      }
    }
    out[id] = { clientWidth: frame.clientWidth, clientHeight: frame.clientHeight, chrome: frame.dataset.chrome,
      screen: box(frame.querySelector(".mkd-screen")), painted: [...painted].filter((c) => !c.startsWith("rgba")).sort(),
      icons: [...frame.querySelectorAll("[data-icon]")].map((i) => i.getAttribute("data-icon")) };
  }
  const bravo = root("xerox-alto-running").querySelector('[data-el="Bravo"]');
  const text = (e) => ({ ...box(e), weight: style(e).fontWeight, clipped: e.scrollWidth > e.clientWidth + 1 });
  out.bravo = { header: { ...box(bravo.querySelector(":scope > .mkd-card__header")), text: bravo.querySelector(":scope > .mkd-card__header").textContent },
    windows: [...bravo.querySelectorAll('[data-el="BravoWindow"]')].map((w) => {
      const bar = w.querySelector(":scope > .mkd-card__header");
      return { ...box(w), bar: { ...box(bar), bg: style(bar).backgroundColor, fg: style(bar.querySelector(".mkd-card__title")).color },
        headings: [...w.querySelectorAll('[data-el="BravoHeading"]')].map(text), paragraphs: [...w.querySelectorAll('[data-el="BravoParagraph"]')].map(text) };
    }) };
  const exec = root("xerox-alto-executive").querySelector('[data-el="Executive"]');
  out.exec = { ...box(exec), pad: parseFloat(style(exec).paddingTop), lines: [...exec.querySelectorAll('[data-el="ExecutiveLine"]')].map((l) => ({ ...box(l),
    text: l.textContent, variant: l.dataset.variant, clipped: l.scrollWidth > l.clientWidth + 1, before: style(l, "::before").content, lineHeight: parseFloat(style(l).lineHeight) })) };
  const st = root("xerox-alto-smalltalk").querySelector('[data-el="SmalltalkScreen"]');
  const browser = st.querySelector('[data-el="SmalltalkBrowser"]');
  const menu = st.querySelector('[data-el="PopUpMenu"] .mkd-menu__popup');
  out.st = { windows: [...st.querySelectorAll('[data-el="SmalltalkWindow"]')].map((w) => ({ ...box(w), title: w.querySelector(".mkd-card__title").textContent })),
    browser: box(browser), code: { ...box(browser.querySelector('[data-el="CodePane"]')), name: browser.querySelector('[data-el="CodePane"] strong').textContent },
    panes: [...browser.querySelectorAll('[data-el="BrowserPane"]')].map((p) => ({ ...box(p), items: [...p.querySelectorAll('[data-el="BrowserItem"]')].map((i) => {
      const t = i.querySelector(".mkd-listitem__title");
      return { ...box(i), name: t.textContent, clipped: t.scrollWidth > t.clientWidth + 1, selected: i.dataset.selected === "true", bg: style(i).backgroundColor, image: style(i).backgroundImage, fg: style(i).color };
    }) })),
    menu: { ...box(menu), hot: [...menu.querySelectorAll('[data-state="hover"]')].map((i) => ({ name: i.textContent, bg: style(i).backgroundColor, fg: style(i).color })) } };
  return out;
}

test("TC-2: xerox-alto shows Bravo running, the Executive and Smalltalk-76 (R-PACK-036 C7, C10, C11)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1400, height: 1000 });
  const errors = await open(page, "#pack=xerox-alto&tab=examples");
  const summary = await renderPack(page, "xerox-alto");
  expect(summary.errors).toEqual([]);
  expect(summary.patterns.slice(0, 4)).toEqual(["xerox-alto-desktop", "xerox-alto-running", "xerox-alto-executive", "xerox-alto-smalltalk"]);
  await page.evaluate(() => window.packGallery.tab("examples"));
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    const x = await page.evaluate(readMimics);
    for (const id of ["xerox-alto-running", "xerox-alto-executive", "xerox-alto-smalltalk"]) {
      const e = x[id];
      expect([e.clientWidth, e.clientHeight, e.chrome], id).toEqual([606, 808, "none"]);
      expect(e.painted, `${appearance} ${id}`).toEqual([BLACK, WHITE]);
      for (const i of e.icons) expect(i, id).toMatch(/^(xerox-alto:|text$)/);
    }
    // Bravo: the command and status lines at the top, two windows each under a black bar the screen's width
    const screen = x["xerox-alto-running"].screen;
    expect(x.bravo.header.top - screen.top).toBeLessThan(40);
    expect(x.bravo.header.text).toContain("READY: Select operand or type command");
    expect(x.bravo.header.text).toMatch(/\d+ bytes read from \S+\.bravo/);
    expect(x.bravo.windows.length).toBe(2);
    const [one, two] = x.bravo.windows;
    expect(one.bar.top).toBeGreaterThanOrEqual(x.bravo.header.bottom - 1);
    expect(two.top).toBeGreaterThanOrEqual(one.bottom - 1);
    for (const w of [one, two]) {
      expect([w.bar.bg, w.bar.fg]).toEqual([BLACK, WHITE]);
      expect(Math.abs(w.bar.width - 606)).toBeLessThan(1);
      for (const t of [...w.headings, ...w.paragraphs]) {
        expect(inside(t, w)).toBe(true);
        expect(t.clipped).toBe(false);
        expect(t.left - w.left).toBeGreaterThan(30); // the line-selection bar stays white
      }
    }
    expect(one.headings.map((h) => h.weight)).toEqual(["700"]);
    expect(one.paragraphs.length).toBe(3);
    // the Executive: *.run and its listing within the top 16 lines, the prompt last, nothing below
    const lines = x.exec.lines;
    expect(x.exec.top - x["xerox-alto-executive"].screen.top).toBeLessThan(1);
    expect(lines.find((l) => l.variant === "command").text).toContain("*.run");
    const names = lines.filter((l) => l.variant === "listing").flatMap((l) => l.text.split("\t"));
    expect(names.length).toBeGreaterThanOrEqual(15);
    for (const n of names) expect(n).toMatch(/\.run$/);
    for (const l of lines) expect(l.clipped, l.text).toBe(false);
    expect(lines.at(-1).variant).toBe("prompt");
    expect(lines.at(-1).before).toContain(">");
    expect(lines.at(-1).bottom - x.exec.top).toBeLessThanOrEqual(16 * lines[0].lineHeight + x.exec.pad + 0.5);
    // Smalltalk-76: the browser, the active window, over a workspace; its four panes over the code pane, one item inverted in each
    const st = x["xerox-alto-smalltalk"].screen;
    const workspace = x.st.windows.find((w) => w.title === "Workspace");
    expect(overlap(workspace, x.st.browser)).toBe(true);
    for (const w of [...x.st.windows, x.st.browser, x.st.menu]) expect(inside(w, st)).toBe(true);
    expect(x.st.panes.length).toBe(4);
    for (const p of x.st.panes) {
      expect(p.bottom).toBeLessThanOrEqual(x.st.code.top + 1);
      expect(p.items.filter((i) => i.selected).map((i) => [i.bg, i.fg])).toEqual([[BLACK, WHITE]]);
      for (const i of p.items) {
        expect(i.clipped, i.name).toBe(false);
        expect(inside(i, p), i.name).toBe(true);
      }
    }
    // the code pane opens with the chosen message's name in bold
    expect(x.st.code.name).toBe(x.st.panes[3].items.find((i) => i.selected).name);
    expect(overlap(x.st.menu, x.st.code)).toBe(true);
    expect(x.st.menu.hot).toEqual([{ name: "compile", bg: BLACK, fg: WHITE }]);

    // C7: behind another window the browser is not active, and what is chosen in it is shaded behind black text
    const shaded = await page.evaluate(async () => {
      const m = document.querySelector('.pattern[data-pattern="xerox-alto-smalltalk"] mockitdown-mockup').shadowRoot;
      const browser = m.querySelector('[data-el="SmalltalkBrowser"]');
      const front = m.querySelector('[data-el="SmalltalkWindow"]').cloneNode(true);
      browser.parentElement.append(front);
      const got = [...browser.querySelectorAll('[data-el="BrowserItem"][data-selected="true"]')].map((i) => getComputedStyle(i)).map((s) => [s.backgroundColor, s.color, s.backgroundImage]);
      front.remove();
      return got;
    });
    expect(shaded.length).toBe(4);
    for (const [bg, fg, image] of shaded) {
      expect([bg, fg]).toEqual([WHITE, BLACK]);
      expect(image).toContain("conic-gradient");
      expect(colours(image)).toContain(BLACK);
    }
  }
  expect(errors).toEqual([]);
});
