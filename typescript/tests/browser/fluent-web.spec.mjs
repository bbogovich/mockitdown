// The fluent-web pack in a browser (R-PACK-042 TC-1 step 3 and V1): the Teams tab rendered through the gallery page
// (pages/packs.html) in both appearances, checked through computed styles and geometry, and the same controls beside
// the fluent pack's. Expected values are written by hand from the clauses: Fluent UI's web and Teams themes.
import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { lowContrastText } from "./contrast-helpers.mjs";
import { open, renderPack } from "./gallery-helpers.mjs";

const { tokens } = JSON.parse(readFileSync(new URL("../../../shared/packs/fluent-web/pack.json", import.meta.url), "utf8"));
const rgb = (hex) => `rgb(${hex.match(/[0-9a-f]{2}/g).map((h) => parseInt(h, 16)).join(", ")})`;
/** The Teams theme's colours by role (C3), light and dark; test_fluent_web.py checks the values. */
const TEAMS = Object.fromEntries(["light", "dark"].map((a) => {
  const t = { ...tokens.light, ...(a === "dark" ? tokens.dark : {}) };
  return [a, { accent: rgb(t["teams-accent"]), brand: rgb(t["teams-brand-fg"]), compound: rgb(t["teams-compound"]),
    shell: rgb(t["teams-shell-bg"]), pane: rgb(t.surface), text: rgb(t.fg) }];
}));
const SVG = /^url\("data:image\/svg\+xml,/;

/** The Teams tab's parts, read in the page. */
function readTeamsTab() {
  const box = (e) => (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const text = (e) => e?.textContent.trim();
  const root = document.querySelector('.pattern[data-pattern="fluent-web-teams-tab"] mockitdown-mockup').shadowRoot;
  const q = (s) => root.querySelector(s);
  const css = (e, p) => getComputedStyle(e, p);
  const shell = q('[data-el="TeamsShell"]');
  const header = shell.querySelector(":scope > .mkd-card__header");
  const rail = [...shell.querySelectorAll('[data-el="RailItem"]')];
  const selected = rail.find((r) => r.dataset.selected === "true").querySelector(".mkd-navitem__row");
  const channel = q('[data-el="ChannelHeader"]');
  const tab = channel.querySelector('.mkd-tabs__tab[aria-selected="true"]');
  const grid = q('[data-el="DataGrid"]');
  const screen = q(".mkd-screen");
  return {
    browser: !!q('.mkd-chrome[data-chrome="browser"]'),
    screen: { ...box(screen), over: screen.scrollHeight - screen.clientHeight, wider: screen.scrollWidth - screen.clientWidth },
    shell: { ...box(shell), bg: css(shell).backgroundColor },
    mark: { image: css(header, "::before").backgroundImage, ...box(header) },
    search: { text: text(header.querySelector(".mkd-card__title")), mask: css(header.querySelector(".mkd-card__title"), "::before").maskImage },
    rail: rail.map((r) => ({ label: text(r.querySelector(".mkd-navitem__label")), ...box(r) })),
    selected: { label: text(selected), colour: css(selected).color, bar: css(selected, "::before").backgroundColor },
    channel: { title: text(channel.querySelector(".mkd-card__title")), ...box(channel) },
    tabs: [...channel.querySelectorAll(".mkd-tabs__tab")].map(text),
    tab: { label: text(tab), line: css(tab, "::after").backgroundColor, height: css(tab, "::after").height, width: parseFloat(css(tab, "::after").width), tabWidth: box(tab).width },
    primary: css(q('.mkd-button[data-variant="primary"]')).backgroundColor,
    grid: { ...box(grid), head: [...grid.querySelectorAll("th")].map(text).filter(Boolean), rows: grid.querySelectorAll("tbody tr").length,
      people: [...grid.querySelectorAll('[data-el="Persona"]')].map((p) => ({ name: text(p.querySelector(".mkd-listitem__title")),
        status: p.dataset.status, dot: css(p.querySelector(".mkd-listitem__leading"), "::before").maskImage,
        colour: css(p.querySelector(".mkd-listitem__leading"), "::before").backgroundColor })),
      badges: [...grid.querySelectorAll(".mkd-badge")].map(text) },
    pane: css(channel.parentElement).backgroundColor,
  };
}

test("TC-1 step 3: fluent-web shows the Teams tab with its rail, channel header, tabs and data grid in the Teams theme, nothing fetched (R-PACK-042 C3, C5, C6, C7, C9)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1700, height: 1100 });
  const requests = [];
  page.on("request", (r) => requests.push(r.url()));
  const errors = await open(page, "#pack=fluent-web&tab=examples");
  const summary = await renderPack(page, "fluent-web");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  expect(summary.patterns[0]).toBe("fluent-web-teams-tab");
  await page.evaluate(() => window.packGallery.tab("examples"));
  const origin = new URL(page.url()).origin;
  for (const appearance of ["light", "dark"]) {
    const want = TEAMS[appearance];
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    const s = await page.evaluate(readTeamsTab);
    expect(s.browser).toBe(true);
    expect(s.screen.over, appearance).toBeLessThanOrEqual(0);
    expect(s.screen.wider, appearance).toBeLessThanOrEqual(0);
    // the shell: the Teams mark and the search in the title bar, the rail at the left with Teams selected (C6)
    expect(s.shell.bg).toBe(want.shell);
    expect(s.mark.image).toMatch(SVG);
    expect(s.search.text).toBe("Search");
    expect(s.search.mask).toMatch(SVG);
    expect(s.rail.map((r) => r.label)).toEqual(["Activity", "Chat", "Teams", "Calendar", "Calls", "OneDrive", "Apps"]);
    for (const r of s.rail) {
      expect(r.left).toBeGreaterThanOrEqual(s.shell.left);
      expect(r.right).toBeLessThan(s.shell.left + 72);
      expect(r.top).toBeGreaterThanOrEqual(s.mark.bottom - 1);
    }
    expect(s.selected).toMatchObject({ label: "Teams", colour: want.brand, bar: want.compound });
    // the channel header and its tabs, the selected one over a 3-point brand underline across its label (C9)
    expect(s.channel.title).toBe("Crossings");
    expect(s.channel.left).toBeGreaterThan(s.rail[0].right);
    expect(s.tabs).toEqual(["Posts", "Files", "Crossing tracker"]);
    expect(s.tab).toMatchObject({ label: "Crossing tracker", line: want.compound, height: "3px" });
    expect(s.tab.width).toBeGreaterThan(s.tab.tabWidth / 2);
    expect(s.primary).toBe(want.accent);
    expect(s.pane).toBe(want.pane);
    // the data grid: its columns, six crossings, each captain's presence drawn by a Fluent presence icon (C4, C5)
    expect(s.grid.head).toEqual(["Crossing", "Vessel", "Captain", "Departs", "Status"]);
    expect(s.grid.rows).toBe(6);
    expect(s.grid.people.map((p) => p.status)).toEqual(["available", "busy", "away", "doNotDisturb", "offline", "available"]);
    for (const p of s.grid.people) expect(p.dot, p.name).toMatch(SVG);
    expect(new Set(s.grid.people.map((p) => p.dot)).size).toBe(5);
    expect(new Set(s.grid.people.map((p) => p.colour)).size).toBeGreaterThanOrEqual(4);
    expect(s.grid.badges).toContain("Delayed");
    expect(s.grid.right).toBeLessThanOrEqual(s.screen.right);
  }
  // nothing fetched from elsewhere (C5, ADR-16.D4)
  expect(requests.filter((u) => !u.startsWith(origin) && !u.startsWith("data:") && !u.startsWith("blob:"))).toEqual([]);
  expect(errors).toEqual([]);
});

test("TC-1 step 3: fluent-web keeps the contrast of its text on its elements and its Teams tab (R-PACK-042 C3)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1700, height: 1100 });
  const errors = await open(page, "#pack=fluent-web&tab=examples");
  await renderPack(page, "fluent-web");
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    for (const tab of ["elements", "examples"]) {
      await page.evaluate((name) => window.packGallery.tab(name), tab);
      await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
      // the shared examples are TC-2's (#175); the elements and the pack's own example are this step's. Fluent's own
      // dark red (colorStatusDangerForeground1) on the dark surface falls short, as the implementation page records.
      await page.evaluate(() => { for (const p of document.querySelectorAll('.pattern:not([data-pattern^="fluent-web-"])')) p.style.display = "none"; });
      const { measured, found } = await page.evaluate(lowContrastText, { skip: '.mkd-button[data-role="destructive"] *' });
      expect(measured, `${appearance} ${tab}`).toBeGreaterThan(40);
      expect(found, `${appearance} ${tab}`).toEqual({});
    }
  }
  expect(errors).toEqual([]);
});

test("V1: Button, Input and TabList differ from the fluent pack's as C9 says (R-PACK-042 C9)", async ({ page }) => {
  const errors = await open(page, "#pack=fluent-web");
  // each kit's own names: Input and TabList in Fluent UI React, TextBox and SelectorBar in WinUI
  const SOURCES = {
    "fluent-web": 'Input(placeholder: "Vessel", state: .focused)\n  TabList(selectedValue: "Files") { Tab("Posts"); Tab("Files") }',
    fluent: 'TextBox(placeholder: "Vessel", state: .focused)\n  SelectorBar(selection: "Files") { Tab("Posts"); Tab("Files") }',
  };
  const read = (pack) => page.evaluate(async ([id, body]) => {
    const m = document.createElement("mockitdown-mockup");
    m.setAttribute("pack", id);
    m.setAttribute("device", "fit");
    const script = document.createElement("script");
    script.type = "text/mockitdown";
    script.textContent = `VStack(alignment: .leading, spacing: 12) {\n  Button("Save")\n  ${body}\n}`;
    m.append(script);
    document.body.replaceChildren(m);
    await m.rendered;
    const root = m.shadowRoot;
    const button = root.querySelector(".mkd-button");
    const control = root.querySelector(".mkd-field__control");
    const tab = root.querySelector('.mkd-tabs__tab[aria-selected="true"]');
    const marks = ["::before", "::after"].map((p) => getComputedStyle(tab, p)).filter((s) => s.content !== "none" && parseFloat(s.height) > 0);
    const under = getComputedStyle(control, "::after");
    return { diagnostics: m.diagnostics.map(String), button: button.getBoundingClientRect().height,
      underline: under.content !== "none" && under.transform === "none" ? { height: under.height, colour: under.backgroundColor } : null,
      tabMark: marks.map((s) => parseFloat(s.width)), tabWidth: tab.getBoundingClientRect().width,
      compound: getComputedStyle(root.querySelector(".mkd-frame")).getPropertyValue("--mkd-compound").trim() };
  }, [pack, SOURCES[pack]]);
  const web = await read("fluent-web");
  const winui = await read("fluent");
  expect(web.diagnostics).toEqual([]);
  expect(winui.diagnostics).toEqual([]);
  // a 32-point medium button in both
  expect(web.button).toBe(32);
  // the focused input: a 2-point underline in the compound brand colour, which WinUI's input draws otherwise
  expect(web.underline).toEqual({ height: "2px", colour: rgb(web.compound) });
  expect(winui.underline).toBeNull();
  // the selected tab: an underline across the label, where WinUI's is a short centred pill
  expect(web.tabMark).toHaveLength(1);
  expect(web.tabMark[0]).toBeGreaterThan(web.tabWidth / 2);
  expect(winui.tabMark).toHaveLength(1);
  expect(winui.tabMark[0]).toBeLessThan(web.tabMark[0]);
  expect(errors).toEqual([]);
});
