// The web kit packs that have a requirement of their own, in a browser: slds (R-PACK-034 TC-1 step 5) and
// atlassian (R-PACK-035 TC-1 steps 5, 6 and 8). Their examples are rendered through the gallery page (pages/packs.html)
// and checked through computed styles and geometry. Expected values are written by hand from the clauses: the roles the
// packs' own tokens play, light and dark.
import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { lowContrastText } from "./contrast-helpers.mjs";
import { open, renderPack } from "./gallery-helpers.mjs";
import { wideLetters, wideLettersLoaded } from "./wide-fonts.mjs";

/** The second run of a test that is also made with the letters a Linux reader sees (R-WEB-005.C7). */
const WIDE = ", in a Linux reader's wider letters";

const ICONS = new URL("../../../shared/packs/slds/icons/", import.meta.url);
const SOURCES = JSON.parse(readFileSync(new URL("SOURCES.json", ICONS), "utf8")).files;
const FILE_OF = Object.fromEntries(Object.entries(SOURCES).flatMap(([file, e]) => e.draws.map((d) => [d, file])));

/** A pack's own colours (R-PACK-034.C3, R-PACK-035.C3) by role, light and dark, as the browser computes them;
 * test_web_packs.py checks the values. */
function coloursOf(pack, roles) {
  const { tokens } = JSON.parse(readFileSync(new URL(`../../../shared/packs/${pack}/pack.json`, import.meta.url), "utf8"));
  const rgb = (hex) => `rgb(${hex.match(/[0-9a-f]{2}/g).map((h) => parseInt(h, 16)).join(", ")})`;
  return Object.fromEntries(["light", "dark"].map((a) => [a,
    Object.fromEntries(Object.entries(roles).map(([k, name]) => [k, rgb(tokens[a][name])]))]));
}
const COLOURS = coloursOf("slds", { page: "page-bg", card: "surface", current: "link-active",
  stage: "inverse-bg", done: "success-bg", todo: "surface-3", glyph: "tile-fg", tile: "tile-orange" });

/** Geometry and computed styles of the record page, read in the page. */
function readRecordPage() {
  const box = (e) => (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const text = (e) => e?.textContent.trim();
  const root = document.querySelector('.pattern[data-pattern="slds-record-page"] mockitdown-mockup').shadowRoot;
  const q = (s) => root.querySelector(s);
  const bg = (e) => getComputedStyle(e).backgroundColor;
  const header = q('[data-el="GlobalHeader"]');
  const logo = getComputedStyle(header.querySelector(".mkd-appbar__leading"), "::before");
  const tab = q('[data-el="NavigationTab"][data-selected="true"]');
  const line = getComputedStyle(tab, "::after");
  const tile = q('[data-el="PageHeader"] .mkd-card__icon');
  return {
    browser: !!q('.mkd-chrome[data-chrome="browser"]'),
    screen: { ...box(q(".mkd-screen")), bg: bg(q(".mkd-screen")) },
    header: box(header), logo: { image: logo.backgroundImage, width: logo.width, height: logo.height },
    search: box(header.querySelector(".mkd-appbar__search")),
    actions: [...header.querySelectorAll('[data-el="HeaderAction"] [data-icon], .mkd-appbar__action [data-icon]')].map((i) => i.dataset.icon),
    avatar: box(header.querySelector(".mkd-avatar")),
    nav: box(q('[data-el="NavigationBar"]')), app: text(q('[data-el="NavigationBar"] .mkd-appbar__title')),
    waffle: q('[data-el="NavigationBar"] .mkd-appbar__nav [data-icon]').dataset.icon,
    tab: { label: text(tab), color: getComputedStyle(tab).color, line: line.backgroundColor, height: line.height },
    title: { text: text(q('[data-el="PageHeader"] .mkd-card__title')), ...box(q('[data-el="PageHeader"]')) },
    tile: { bg: bg(tile), radius: getComputedStyle(tile).borderTopLeftRadius, glyph: bg(tile.querySelector("svg")), width: box(tile).width },
    highlights: [...root.querySelectorAll('[data-el="Highlights"] .mkd-labeled__label')].map(text),
    stages: [...root.querySelectorAll('[data-el="Path"] .mkd-steps__step')].map((s) => ({ status: s.dataset.status, bg: bg(s),
      clip: getComputedStyle(s).clipPath.startsWith("polygon"), ...box(s) })),
    cards: [...root.querySelectorAll('.mkd-card[data-el="Card"]')].map((c) => ({ title: text(c.querySelector(".mkd-card__title")),
      bg: bg(c), radius: getComputedStyle(c).borderTopLeftRadius, ...box(c) })),
    activity: [...root.querySelectorAll('[data-el="ActivityItem"] [data-icon]')].map((i) => i.dataset.icon),
    icons: [...root.querySelectorAll(".mkd-screen svg.mkd-icon")].map((i) => {
      const s = getComputedStyle(i);
      return { icon: i.dataset.icon, mask: s.maskImage || s.webkitMaskImage, bg: s.backgroundColor, image: s.backgroundImage,
        drawn: [...i.children].some((c) => getComputedStyle(c).display !== "none") };
    }),
  };
}

test("TC-1: slds shows the Lightning Experience record page in its own Cosmos-like colours, with its logo and its own icons (R-PACK-034 C3, C4, C7, C8)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1700, height: 1100 });
  const requests = [];
  page.on("request", (r) => requests.push(r.url()));
  const errors = await open(page, "#pack=slds&tab=examples");
  const summary = await renderPack(page, "slds");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  expect(summary.patterns[0]).toBe("slds-record-page");
  await page.evaluate(() => window.packGallery.tab("examples"));
  const origin = new URL(page.url()).origin;
  for (const appearance of ["light", "dark"]) {
    const want = COLOURS[appearance];
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    const s = await page.evaluate(readRecordPage);
    // the shell: the logo at the left, the search in the centre, the actions and the user at the right (C4, C8)
    expect(s.browser).toBe(true);
    expect(s.screen.bg).toBe(want.page);
    expect(s.logo.image).toMatch(/^url\("data:image\/svg\+xml,/);
    expect(parseFloat(s.logo.width)).toBeGreaterThan(40);
    expect(Math.abs((s.search.left + s.search.right) / 2 - (s.header.left + s.header.right) / 2)).toBeLessThan(80);
    expect(s.actions).toEqual(["star.fill", "plus", "questionmark.circle", "slds:utility:setup", "bell"]);
    expect(s.avatar.right).toBeGreaterThan(s.header.right - 40);
    expect(FILE_OF[s.waffle]).toBe("utility/apps.svg");
    expect(s.app).toBe("Sales");
    expect(s.nav.top).toBeGreaterThanOrEqual(s.header.bottom - 1);
    expect(s.tab).toMatchObject({ label: "Opportunities", color: want.current, line: want.current });
    // the record: page header, highlights, path (C4, C5)
    expect(s.title.text).toBe("Tidewater Cafés: 40 espresso machines");
    expect(s.title.top).toBeGreaterThanOrEqual(s.nav.bottom);
    expect(s.tile).toMatchObject({ bg: want.tile, radius: "50%", glyph: want.glyph });
    expect(s.highlights).toEqual(["Account Name", "Close Date", "Amount", "Opportunity Owner"]);
    expect(s.stages.map((x) => [x.status, x.bg])).toEqual([["done", want.done], ["done", want.done], ["current", want.stage],
      ["todo", want.todo], ["todo", want.todo]]);
    for (const [i, x] of s.stages.entries()) {
      expect(x.clip).toBe(true);
      if (i) expect(x.left).toBeGreaterThan(s.stages[i - 1].left + 40);
    }
    // the cards on the Cosmos background, all on the screen (C4)
    expect(s.cards.map((c) => c.title ?? "")).toEqual(["Details", "Contact Roles (2)", "Products (2)", ""]);
    for (const c of s.cards) {
      expect(c.bg).toBe(want.card);
      expect(parseFloat(c.radius)).toBeGreaterThan(12);
      expect(c.bottom).toBeLessThanOrEqual(s.screen.bottom);
      expect(c.right).toBeLessThanOrEqual(s.screen.right);
    }
    expect(s.activity).toEqual(["slds:standard:task", "slds:standard:event", "slds:standard:email", "slds:standard:log_a_call"]);
    // every icon is a mask of its file's own bytes, painted in one colour (C7)
    expect(s.icons.length).toBeGreaterThan(20);
    for (const i of s.icons) {
      const file = FILE_OF[i.icon];
      expect(file, i.icon).toBeTruthy();
      const uri = /^url\("data:image\/svg\+xml,(.*)"\)$/.exec(i.mask.replace(/\\"/g, '"'));
      expect(uri, `${i.icon}: ${i.mask.slice(0, 60)}`).not.toBeNull();
      expect(decodeURIComponent(uri[1])).toBe(readFileSync(new URL(file, ICONS), "utf8"));
      expect(i.image).toBe("none");
      expect(i.drawn, i.icon).toBe(false);
      expect(i.bg, i.icon).not.toBe("rgba(0, 0, 0, 0)");
    }
  }
  // nothing fetched from elsewhere (C8, ADR-16.D4)
  expect(requests.filter((u) => !u.startsWith(origin) && !u.startsWith("data:") && !u.startsWith("blob:"))).toEqual([]);
  expect(errors).toEqual([]);
});

/** Geometry and computed styles of the list view, the home page and two shared examples, read in the page. */
function readExamples() {
  const box = (e) => (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const text = (e) => e?.textContent.trim();
  const style = (e, pseudo) => getComputedStyle(e, pseudo);
  const root = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`).shadowRoot;
  const tab = (r) => text(r.querySelector('[data-el="NavigationTab"][data-selected="true"]'));
  const screen = (r) => {
    const s = r.querySelector(".mkd-screen");
    return { ...box(s), over: s.scrollHeight - s.clientHeight };
  };
  const icons = (es) => [...es].map((i) => i.dataset.icon);
  const list = root("slds-list-view"), home = root("slds-home"), product = root("product-page"), settings = root("settings");
  const view = list.querySelector('[data-el="ListView"]');
  const named = [...product.querySelectorAll(".mkd-label")].find((e) => text(e).startsWith("In stock"));
  return {
    list: {
      tab: tab(list), screen: screen(list), view: box(view), title: text(view.querySelector(".mkd-card__title")),
      switcher: style(view.querySelector(".mkd-card__title"), "::after").borderTopWidth,
      actions: [...view.querySelectorAll(".mkd-card__header-actions .mkd-button__label")].map(text),
      search: box(view.querySelector('[data-el="ListViewFilters"] .mkd-appbar__search')),
      controls: icons(view.querySelectorAll('[data-el="ListViewFilters"] [data-el="ButtonIcon"] [data-icon]')),
      table: box(view.querySelector(".mkd-table-wrap")),
      rows: [...view.querySelectorAll("tbody tr")].map((r) => ({ name: text(r.querySelector(".mkd-link")),
        selected: r.getAttribute("aria-selected") === "true", bg: style(r.querySelector("td")).backgroundColor,
        action: !!r.querySelector('td:last-child [data-el="RowActions"]'), ...box(r) })),
    },
    home: {
      tab: tab(home), screen: screen(home),
      cards: [...home.querySelectorAll('.mkd-card[data-el="Card"]')].map((c) => ({ title: text(c.querySelector(".mkd-card__title")),
        chart: c.querySelector(".mkd-chart")?.dataset.kind, boxes: c.querySelectorAll(".mkd-checkbox").length,
        records: icons(c.querySelectorAll('[data-el="MediaObject"] [data-icon]')), ...box(c) })),
    },
    shared: {
      star: style(product.querySelector(".mkd-rating__star")).color, stock: style(named).color,
      picture: style(product.querySelector(".mkd-image--placeholder")).backgroundColor,
      crumb: style(product.querySelector(".mkd-breadcrumb__item")).color,
      danger: style([...settings.querySelectorAll(".mkd-button")].find((b) => text(b) === "Delete account")).color,
      stepper: style(settings.querySelector(".mkd-stepper__buttons")).borderTopLeftRadius,
    },
  };
}

const SHARED_COLOURS = coloursOf("slds", { star: "ink-star", stock: "ink-green", picture: "surface-3", crumb: "link", danger: "ink-red" });
const EXAMPLES = Object.fromEntries(["light", "dark"].map((a) => [a, { selected: coloursOf("slds", { row: "accent-soft" })[a].row,
  shared: { ...SHARED_COLOURS[a], stepper: "999px" } }]));

test("TC-1: slds shows its list view and Lightning home before the shared examples, and those in SLDS's style (R-PACK-034 C10)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1700, height: 1100 });
  const errors = await open(page, "#pack=slds&tab=examples");
  const summary = await renderPack(page, "slds");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  expect(summary.patterns.slice(0, 3)).toEqual(["slds-record-page", "slds-list-view", "slds-home"]);
  expect(summary.patterns).toHaveLength(15);
  await page.evaluate(() => window.packGallery.tab("examples"));
  for (const appearance of ["light", "dark"]) {
    const want = EXAMPLES[appearance];
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    const { list, home, shared } = await page.evaluate(readExamples);
    // the list view: header with the switcher and actions, the list's controls, then the table
    expect(list).toMatchObject({ tab: "Accounts", title: "All Accounts", switcher: "5px", actions: ["New", "Import", "Assign Label"] });
    expect(list.controls).toHaveLength(6);
    expect(list.controls.map((i) => FILE_OF[i]).at(-1)).toBe("utility/filterList.svg");
    expect(list.search.bottom).toBeLessThanOrEqual(list.table.top);
    expect(list.rows).toHaveLength(12);
    expect(list.rows.map((r) => r.name)).toEqual(list.rows.map((r) => r.name).toSorted());
    expect(list.rows.filter((r) => r.selected).map((r) => r.name)).toEqual(["Cobalt Catering", "Fern Hill Farm Shop"]);
    for (const r of list.rows) {
      expect(r.action, r.name).toBe(true);
      expect(r.bg === want.selected, r.name).toBe(r.selected);
      expect(r.bottom).toBeLessThanOrEqual(list.view.bottom + 1);
    }
    expect(list.view.bottom).toBeLessThan(list.screen.bottom);
    // the home page: its cards, all on the screen
    expect(home.tab).toBe("Home");
    expect(home.cards.map((c) => [c.title, c.chart, c.boxes])).toEqual([["Quarterly Performance", "line", 0], ["Open Pipeline", "bar", 0],
      ["Recent Records", undefined, 0], ["Today’s Events", undefined, 0], ["Today’s Tasks", undefined, 4]]);
    expect(home.cards[2].records).toEqual(["opportunity", "account", "contact", "case"].map((n) => `slds:standard:${n}`));
    for (const c of home.cards) expect(c.bottom, c.title).toBeLessThanOrEqual(home.screen.bottom);
    expect([list.screen.over, home.screen.over]).toEqual([0, 0]);
    // the shared examples: readable ink in both appearances, pictures that stand out from the page, joined pill buttons
    expect(shared).toEqual(want.shared);
  }
  expect(errors).toEqual([]);
});

/** Every text of every element and example of `pack`, as rendered in light and dark, keeps WCAG 2.2 AA's contrast. */
async function expectContrast(page, pack) {
  await page.setViewportSize({ width: 1700, height: 1100 });
  const errors = await open(page, `#pack=${pack}&tab=examples`);
  await renderPack(page, pack);
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    for (const tab of ["elements", "examples"]) {
      await page.evaluate((name) => window.packGallery.tab(name), tab);
      await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
      const { measured, found } = await page.evaluate(lowContrastText);
      expect(measured, `${appearance} ${tab}`).toBeGreaterThan(100);
      expect(found, `${appearance} ${tab}`).toEqual({});
    }
  }
  expect(errors).toEqual([]);
}

test("TC-1: slds keeps the contrast of its text on every element and example (R-PACK-034 C3)", async ({ page }) => {
  test.setTimeout(120_000);
  await expectContrast(page, "slds");
});

test("TC-1: atlassian keeps the contrast of its text on every element and example (R-PACK-035 C3)", async ({ page }) => {
  test.setTimeout(120_000);
  await expectContrast(page, "atlassian");
});

const ATLASSIAN = coloursOf("atlassian", { surface: "surface", column: "surface-2", card: "raised", text: "fg", selected: "selected-fg",
  selectedBg: "accent-soft", primary: "accent", story: "success-icon", task: "info-icon", bug: "danger-icon", epic: "discovery-icon" });

/** Geometry and computed styles of the Scrum board, read in the page. */
function readBoard() {
  const box = (e) => (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const text = (e) => e?.textContent.trim();
  const root = document.querySelector('.pattern[data-pattern="atlassian-board"] mockitdown-mockup').shadowRoot;
  const q = (s) => root.querySelector(s);
  const bg = (e) => getComputedStyle(e).backgroundColor;
  const mark = (e, pseudo) => {
    const s = getComputedStyle(e, pseudo);
    return { mask: s.maskImage || s.webkitMaskImage, bg: s.backgroundColor, shown: s.content !== "none" };
  };
  const top = q('[data-el="TopNavigation"]');
  const logo = top.querySelector(".mkd-appbar__logo svg");
  const create = top.querySelector('.mkd-button[data-variant="primary"]');
  const selected = [...root.querySelectorAll('.mkd-navitem[data-selected="true"] > .mkd-navitem__row')];
  const frame = q(".mkd-screen");
  return {
    browser: !!q('.mkd-chrome[data-chrome="browser"]'), screen: { ...box(frame), bg: bg(frame), over: frame.scrollHeight - frame.clientHeight },
    top: box(top), logo: { image: getComputedStyle(logo).backgroundImage, icon: logo.dataset.icon, ...box(logo) },
    product: text(top.querySelector(".mkd-appbar__title")), search: box(top.querySelector(".mkd-appbar__search")),
    create: { ...box(create), bg: bg(create), label: text(create) },
    ends: [...top.querySelectorAll('.mkd-appbar__action, [data-el="EndItem"]')].map((e) => e.querySelector("[data-icon]").dataset.icon),
    avatar: box(top.querySelector(".mkd-avatar")), help: box(top.querySelector('[data-el="EndItem"]')),
    side: box(q('[data-el="SideNavigation"]')),
    selected: selected.map((e) => ({ label: text(e), color: getComputedStyle(e).color, bg: bg(e) })),
    title: { text: text(q('[data-el="PageHeader"] .mkd-card__title')), color: getComputedStyle(q('[data-el="PageHeader"] .mkd-card__title')).color },
    columns: [...root.querySelectorAll('[data-el="BoardColumn"]')].map((c) => ({ ...box(c), bg: bg(c),
      title: text(c.querySelector(".mkd-boardcolumn__title")), count: text(c.querySelector(".mkd-boardcolumn__count")),
      cards: [...c.querySelectorAll('[data-el="IssueCard"]')].map((i) => ({ ...box(i), bg: bg(i), type: i.dataset.variant,
        key: text(i.querySelector(".mkd-kanbancard__desc")), avatar: box(i.querySelector(".mkd-kanbancard__avatar")),
        typeMark: mark(i, "::before"), priorityMark: mark(i, "::after") })) })),
  };
}

test("TC-1: atlassian shows the Scrum board in its own colours close to ADS's refresh, with its own logo and icons and nothing fetched (R-PACK-035 C3, C4, C7, C8)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1700, height: 1100 });
  const requests = [];
  page.on("request", (r) => requests.push(r.url()));
  const errors = await open(page, "#pack=atlassian&tab=examples");
  const summary = await renderPack(page, "atlassian");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  expect(summary.patterns[0]).toBe("atlassian-board");
  await page.evaluate(() => window.packGallery.tab("examples"));
  const origin = new URL(page.url()).origin;
  const svg = /^url\("data:image\/svg\+xml,/;
  for (const appearance of ["light", "dark"]) {
    const want = ATLASSIAN[appearance];
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    const s = await page.evaluate(readBoard);
    // the top navigation: Jira's logo and name, the search in the centre with Create beside it, the end items (C4, C8)
    expect(s.browser).toBe(true);
    expect(s.screen).toMatchObject({ bg: want.surface, over: 0 });
    expect(s.logo.icon).toBe("atlassian:jira");
    expect(s.logo.image).toMatch(svg);
    expect(s.logo.width).toBeGreaterThanOrEqual(20);
    expect(s.product).toBe("Jira");
    expect(Math.abs((s.search.left + s.create.right) / 2 - (s.top.left + s.top.right) / 2)).toBeLessThan(80);
    expect(s.create).toMatchObject({ label: "Create", bg: want.primary });
    expect(s.create.left - s.search.right).toBeLessThan(12);
    expect(s.ends.toSorted()).toEqual(["atlassian:bell", "atlassian:gear", "atlassian:questionmark.circle"]);
    expect(s.help.left).toBeGreaterThan(s.create.right);
    expect(s.avatar.left).toBeGreaterThan(s.help.right);
    // the side navigation below it at the left, one item selected (C4)
    expect(s.side.top).toBeGreaterThanOrEqual(s.top.bottom - 1);
    expect(s.side.bottom).toBeGreaterThan(s.screen.bottom - 2);
    expect(s.selected).toEqual([{ label: "Ferry board", color: want.selected, bg: want.selectedBg }]);
    // the board: four columns on the default surface, their cards with type, key, priority and assignee (C4, C5, C7)
    expect(s.title).toEqual({ text: "Ferry board", color: want.text });
    expect(s.columns.map((c) => [c.title, c.count, c.cards.length])).toEqual([["To do", "3", 3], ["In progress", "3", 3], ["In review", "2", 2], ["Done", "2", 2]]);
    const masks = new Map();
    for (const [i, c] of s.columns.entries()) {
      expect(c.bg).toBe(want.column);
      expect(c.left).toBeGreaterThan(i ? s.columns[i - 1].right : s.side.right);
      expect(c.right).toBeLessThanOrEqual(s.screen.right);
      for (const card of c.cards) {
        expect(card.bg, card.key).toBe(want.card);
        expect(card.key).toMatch(/^HARB-\d+$/);
        expect(card.bottom, card.key).toBeLessThanOrEqual(c.bottom);
        expect(card.avatar.right, card.key).toBeLessThanOrEqual(card.right);
        expect(card.avatar.width).toBe(24);
        for (const m of [card.typeMark, card.priorityMark]) {
          expect(m.shown, card.key).toBe(true);
          expect(m.mask, card.key).toMatch(svg);
        }
        expect(card.typeMark.bg, card.key).toBe(want[card.type] ?? want.task);
        masks.set(card.type, card.typeMark.mask);
      }
    }
    expect([...masks.keys()].toSorted()).toEqual(["bug", "epic", "story", "subtask", "task"]);
    expect(new Set(masks.values()).size).toBe(5);
  }
  // nothing fetched from elsewhere (C8, ADR-16.D4)
  expect(requests.filter((u) => !u.startsWith(origin) && !u.startsWith("data:") && !u.startsWith("blob:"))).toEqual([]);
  expect(errors).toEqual([]);
});

/** Geometry and computed styles of the Confluence page, the Jira work item and one shared example, read in the page. */
function readAtlassianExamples() {
  const box = (e) => (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const text = (e) => e?.textContent.trim();
  const style = (e, pseudo) => getComputedStyle(e, pseudo);
  const root = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`).shadowRoot;
  const texts = (r, s) => [...r.querySelectorAll(s)].map(text);
  const screen = (r) => {
    const s = r.querySelector(".mkd-screen"), main = r.querySelector('[data-el="Main"]');
    return { ...box(s), wider: s.scrollWidth - s.clientWidth, cut: s.scrollHeight - s.clientHeight - parseFloat(style(main).paddingBottom) };
  };
  const shell = (r) => ({ product: text(r.querySelector(".mkd-appbar__title")), logo: r.querySelector(".mkd-appbar__logo svg").dataset.icon,
    side: box(r.querySelector('[data-el="SideNavigation"]')), screen: screen(r) });
  const comments = (r) => [...r.querySelectorAll('[data-el="Comment"]')].map((c) => {
    const part = (n) => c.querySelector(`:scope > .mkd-message__stack > .mkd-message__${n}`);
    return { author: text(part("author")), authorBox: box(part("author")), timeBox: box(part("time")), bubble: box(part("bubble")),
      bg: style(part("bubble")).backgroundColor, colour: style(part("author")).color, avatar: box(c.querySelector(":scope > .mkd-avatar")),
      actions: [...part("bubble").querySelectorAll(":scope > .mkd-toolbar > .mkd-button")].map((b) => ({ label: text(b), colour: style(b).color,
        dot: style(b, "::before").content })),
      reply: !!c.parentElement.closest('[data-el="Comment"]'), ...box(c) };
  });
  const page = root("atlassian-page"), issue = root("atlassian-issue"), product = root("product-page");
  const table = page.querySelector('[data-el="DynamicTable"]');
  const tree = page.querySelector('[data-el="PageTreeItem"][data-selected="true"] > .mkd-treeitem__row');
  const details = [...issue.querySelectorAll('[data-el="Card"]')].find((c) => text(c.querySelector(".mkd-card__title")) === "Details");
  const summary = [...issue.querySelectorAll(".mkd-text")].find((t) => text(t) === "Show the next three departures on the pier screens");
  const status = [...issue.querySelectorAll('.mkd-button[data-selected="true"]')][0];
  return {
    page: { ...shell(page), crumbs: texts(page, ".mkd-breadcrumb__item"),
      tree: { label: text(tree), colour: style(tree).color, bg: style(tree).backgroundColor, ...box(tree) },
      open: texts(page, '[data-el="PageTreeItem"] [data-el="PageTreeItem"] .mkd-treeitem__label'),
      headings: ["Winter timetable", "What changes", "Departures", "Comments"].map((h) => {
        const e = [...page.querySelectorAll(".mkd-text")].find((t) => text(t) === h);
        return { size: style(e).fontSize, top: box(e).top, left: box(e).left };
      }),
      panel: { bg: style(page.querySelector('[data-el="SectionMessage"]')).backgroundColor, ...box(page.querySelector('[data-el="SectionMessage"]')) },
      table: { head: texts(table, "th"), headBg: style(table.querySelector("th")).backgroundColor, rule: style(table.querySelector("td")).borderRightWidth,
        rows: table.querySelectorAll("tbody tr").length, ...box(table) },
      comments: comments(page) },
    issue: { ...shell(issue), crumbs: texts(issue, ".mkd-breadcrumb__item"),
      marks: [...issue.querySelectorAll(".mkd-breadcrumb__item [data-icon]")].map((i) => [i.dataset.icon, style(i).color]),
      summary: { size: style(summary).fontSize, ...box(summary) }, children: texts(issue, "tbody tr .mkd-link"),
      activity: text(issue.querySelector('.mkd-segmented__item[aria-selected="true"]')), comments: comments(issue),
      status: { label: text(status), colour: style(status).color, bg: style(status).backgroundColor, ...box(status) },
      details: { ...box(details), rows: [...details.querySelector(".mkd-card__body").children].map((r) => ({ label: text(r.children[0]), value: text(r).slice(text(r.children[0]).length).trim(),
        left: box(r.children[1]).left })) } },
    reviews: comments(product).map((c) => [c.author, c.bg]),
  };
}

const ATLASSIAN_EXAMPLES = coloursOf("atlassian", { selected: "selected-fg", selectedBg: "accent-soft", panel: "info-bg", head: "surface-3",
  subtle: "fg-2", epic: "discovery-icon", story: "success-icon" });

for (const wide of [false, true]) test(`TC-1: atlassian shows its Confluence page and Jira work item before the shared examples, and those in ADS's style (R-PACK-035 C10)${wide ? WIDE : ""}`, async ({ page: tab }) => {
  test.setTimeout(120_000);
  await tab.setViewportSize({ width: 1700, height: 1100 });
  if (wide) await wideLetters(tab, "Atlassian Sans");
  const errors = await open(tab, "#pack=atlassian&tab=examples");
  if (wide) test.skip(!await wideLettersLoaded(tab), "neither DejaVu Sans nor Verdana is installed");
  const summary = await renderPack(tab, "atlassian");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  expect(summary.patterns.slice(0, 3)).toEqual(["atlassian-board", "atlassian-page", "atlassian-issue"]);
  expect(summary.patterns).toHaveLength(15);
  await tab.evaluate(() => window.packGallery.tab("examples"));
  const clear = "rgba(0, 0, 0, 0)";
  for (const appearance of ["light", "dark"]) {
    const want = ATLASSIAN_EXAMPLES[appearance];
    await tab.selectOption("#appearance", appearance);
    await tab.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    const { page, issue, reviews } = await tab.evaluate(readAtlassianExamples);

    // the Confluence page: its place in the tree, then title, headings, panel, table and comments, one below the other
    expect(page).toMatchObject({ product: "Confluence", logo: "atlassian:confluence", crumbs: ["Harbour handbook", "Timetables"],
      tree: { label: "Winter timetable", colour: want.selected, bg: want.selectedBg },
      open: ["Summer timetable", "Winter timetable", "Public holidays"], panel: { bg: want.panel },
      table: { head: ["Pier", "First boat", "Last boat", "Every", "Status"], headBg: want.head, rule: "1px", rows: 3 } });
    expect(page.tree.right).toBeLessThanOrEqual(page.side.right);
    expect(page.headings.map((h) => h.size)).toEqual(["28px", "20px", "20px", "16px"]);
    expect(new Set(page.headings.map((h) => Math.round(h.left))).size).toBe(1);
    expect(page.headings[0].left).toBeGreaterThan(page.side.right + 24); // the content is a centred column
    const order = [page.headings[0].top, page.headings[1].top, page.panel.top, page.headings[2].top, page.table.top, page.headings[3].top, page.comments[0].top];
    expect(order).toEqual(order.toSorted((a, b) => a - b));
    expect(page.comments.map((c) => [c.author, c.reply])).toEqual([["Chen Wu", false], ["Ana Lima", true]]);
    expect(page.comments[1].left).toBeCloseTo(page.comments[0].authorBox.left, 0);

    // the work item: key, summary, children and activity at the left of its status and details
    expect(issue).toMatchObject({ product: "Jira", logo: "atlassian:jira", crumbs: ["Projects", "Harbour app", "HARB-90", "HARB-118"],
      summary: { size: "24px" }, children: ["HARB-122", "HARB-123"], activity: "Comments",
      status: { label: "In progress", colour: want.selected, bg: want.selectedBg } });
    expect(issue.marks.slice(1)).toEqual([["atlassian:epic", want.epic], ["atlassian:story", want.story]]);
    expect(issue.details.rows.slice(0, 4).map((r) => r.label)).toEqual(["Assignee", "Reporter", "Labels", "Priority"]);
    expect(issue.details.rows[3].value).toBe("High");
    expect(new Set(issue.details.rows.map((r) => Math.round(r.left))).size).toBe(1);
    expect(issue.summary.right).toBeLessThan(issue.details.left);
    expect(issue.status.bottom).toBeLessThan(issue.details.top);
    expect(issue.comments.map((c) => c.author)).toEqual(["Ben Okafor", "Dana Park"]);

    // a comment as ADS draws it: a 32 px avatar, author and time on one line, plain text, then actions with dots
    for (const c of [...page.comments, ...issue.comments]) {
      expect([c.bg, c.colour, c.avatar.width], c.author).toEqual([clear, want.subtle, 32]);
      expect(c.timeBox.top, c.author).toBeCloseTo(c.authorBox.top, 0);
      expect(c.timeBox.left, c.author).toBeGreaterThan(c.authorBox.right);
      expect(c.bubble.top, c.author).toBeGreaterThanOrEqual(c.authorBox.bottom);
      expect(c.actions[0]).toEqual({ label: "Reply", colour: want.subtle, dot: "none" });
      for (const a of c.actions.slice(1)) expect(a.dot, a.label).toBe('"·"');
    }
    for (const e of [page, issue]) {
      // the window shows the page to its last line: where wider letters wrap the summary (Linux), the page is a line
      // longer, as in a browser, and the window's lower edge cuts off no more than the empty padding below it
      expect(e.screen.wider).toBe(0);
      expect(e.screen.cut).toBeLessThanOrEqual(0);
      for (const c of e.comments) expect(c.bottom, c.author).toBeLessThanOrEqual(e.screen.bottom);
    }
    expect(reviews).toEqual(["Ana Lima", "Ben Okafor", "Chen Wu"].map((a) => [a, clear]));
  }
  expect(errors).toEqual([]);
});

test("the current page of vuetify's pagination reads on its ground in light and dark (R-PACK-008 C48)", async ({ page }) => {
  await open(page, "#pack=vuetify&tab=elements");
  await renderPack(page, "vuetify");
  await page.evaluate(() => {
    window.packGallery.tab("elements");
    for (const e of document.querySelectorAll(".element")) if (!/Pagination/.test(e.dataset.name)) e.style.display = "none";
  });
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    const { measured, found } = await page.evaluate(lowContrastText, {});
    expect(measured).toBeGreaterThan(5);
    expect(found, appearance).toEqual({});
  }
});
