// The avalonia pack as Avalonia 12 in a browser (R-PACK-008 C1, C4, C6; issue #236): the placeholder brush 12 introduced
// and the controls 12 added to FluentTheme, drawn alone in both appearances and in a Linux reader's wider letters, checked
// through computed styles and geometry. Expected values are written by hand from Avalonia.Themes.Fluent at the tag 12.2.2
// (Accents/FluentControlResources.xaml and Controls/GroupBox.xaml, PipsPager.xaml, CommandBar.xaml, TableView.xaml).
import { expect, test } from "@playwright/test";
import { open } from "./gallery-helpers.mjs";
import { wideLetters, wideLettersLoaded } from "./wide-fonts.mjs";

const SOURCE = `import Avalonia

StackPanel(spacing: 16) {
  CommandBar {
    CommandBarButton("New", icon: "Add")
    CommandBarButton("Share", icon: "Share")
    CommandBarSeparator()
    CommandBarToggleButton("Starred", icon: "Star", isChecked: true)
  }
  GroupBox("Billing address") {
    TextBox(label: "Street", placeholderText: "Street and number")
    ComboBox(label: "Country", items: ["Belgium", "Portugal"], placeholderText: "Choose a country")
  }
  TabControl(selectedIndex: 0) {
    TabItem("Invoices", icon: "Document") { TextBlock("12 open") }
    TabItem("Payments", icon: "Money") { TextBlock("3 this week") }
  }
  TableView(columns: ["Invoice", "Client", "Amount"], rows: [["INV-2044", "Fennel Kitchen", "€2,400.00"], ["INV-2043", "Amsel & Co.", "€1,180.00"]], selected: [1])
  PipsPager(numberOfPages: 5, page: 2)
}
.padding(20)`;

/** SystemBaseMediumColor and SystemBaseHighColor at opacity 0.5 (PR #20303), and 12's other brushes, per appearance. */
const BRUSH = {
  light: { textPlaceholder: "rgba(0, 0, 0, 0.3)", comboPlaceholder: "rgba(0, 0, 0, 0.5)", groupFrame: "rgb(102, 102, 102)",
    barBg: "rgb(230, 230, 230)", tableBody: "rgb(242, 242, 242)", pip: "rgba(0, 0, 0, 0.45)", pipCurrent: "rgb(0, 0, 0)" },
  dark: { textPlaceholder: "rgba(255, 255, 255, 0.3)", comboPlaceholder: "rgba(255, 255, 255, 0.5)", groupFrame: "rgb(153, 153, 153)",
    barBg: "rgb(31, 31, 31)", tableBody: "rgb(43, 43, 43)", pip: "rgba(255, 255, 255, 0.55)", pipCurrent: "rgb(255, 255, 255)" },
};

/** Draws SOURCE alone at `fit` in one appearance; returns the parts' geometry and colours, read in the page. */
async function draw(page, appearance) {
  const diagnostics = await page.evaluate(async ([look, src]) => {
    const m = document.createElement("mockitdown-mockup");
    for (const [k, v] of Object.entries({ pack: "avalonia", device: "fit", appearance: look, width: "760" })) m.setAttribute(k, v);
    const script = document.createElement("script");
    script.type = "text/mockitdown";
    script.textContent = src;
    m.append(script);
    document.body.replaceChildren(m);
    await m.rendered;
    return m.diagnostics.map(String);
  }, [appearance, SOURCE]);
  expect(diagnostics).toEqual([]);
  return page.evaluate(() => {
    const root = document.querySelector("mockitdown-mockup").shadowRoot;
    const q = (s) => root.querySelector(s);
    const all = (s) => [...root.querySelectorAll(s)];
    const css = (e, p) => getComputedStyle(e, p);
    const frame = q(".mkd-frame");
    const unit = frame.getBoundingClientRect().width / frame.offsetWidth || 1;
    const box = (e) => { const r = e.getBoundingClientRect(); return { left: r.left / unit, right: r.right / unit, top: r.top / unit, bottom: r.bottom / unit, width: r.width / unit, height: r.height / unit }; };
    const bar = q('[data-el="CommandBar"]');
    const group = q('[data-el="GroupBox"]');
    const header = group.querySelector(".mkd-section__header");
    const pips = all('[data-el="PipsPager"] .mkd-pagination__item:not([data-nav])');
    const tab = q(".mkd-tabs__tab");
    return {
      cut: all(".mkd-button__label, .mkd-section__title, .mkd-tabs__label, .mkd-table th, .mkd-table td, .mkd-field__input")
        .filter((e) => e.scrollWidth > e.clientWidth + 1 && css(e).textOverflow !== "ellipsis").map((e) => e.textContent.trim()),
      textPlaceholder: css(q('[data-el="TextBox"] .mkd-field__input[data-placeholder="true"]')).color,
      comboPlaceholder: css(q('[data-el="ComboBox"] .mkd-field__input[data-placeholder="true"]')).color,
      bar: { ...box(bar), bg: css(bar).backgroundColor, right: box(bar).right },
      buttons: all('[data-el="CommandBar"] .mkd-button').map((b) => ({ ...box(b), label: box(b.querySelector(".mkd-button__label")),
        icon: box(b.querySelector(".mkd-icon")), size: css(b.querySelector(".mkd-button__label")).fontSize, bg: css(b).backgroundColor })),
      separator: box(q('[data-el="CommandBarSeparator"]')),
      group: { ...box(group), frame: css(group).borderTopColor, radius: css(group).borderTopLeftRadius },
      header: { ...box(header), size: css(header).fontSize },
      fields: box(group.querySelector('[data-el="TextBox"]')),
      tab: { gap: css(tab).columnGap, icon: box(tab.querySelector(".mkd-tabs__icon")), label: box(tab.querySelector(".mkd-tabs__label")) },
      table: { body: css(q('[data-el="TableView"]')).backgroundColor, head: css(q('[data-el="TableView"] th')).backgroundColor,
        weight: css(q('[data-el="TableView"] th')).fontWeight, rows: all('[data-el="TableView"] tbody tr').map((r) => r.getAttribute("aria-selected")) },
      pips: pips.map((p) => ({ ...box(p), dot: box(p).width && parseFloat(css(p, "::before").width), colour: css(p, "::before").backgroundColor })),
      nav: all('[data-el="PipsPager"] [data-nav]').map((p) => box(p).width),
    };
  });
}

/** What 12 draws, in either appearance and either letters. */
function check(s, appearance, label) {
  const c = BRUSH[appearance];
  expect(s.cut, label).toEqual([]);
  // PlaceholderForeground (PR #20303)
  expect(s.textPlaceholder, label).toBe(c.textPlaceholder);
  expect(s.comboPlaceholder, label).toBe(c.comboPlaceholder);
  // CommandBar: 48 high on ChromeMedium, commands to the right, 68 x 40 buttons, the 11px label under the icon
  expect(s.bar.height, label).toBeGreaterThanOrEqual(47.5);
  expect(s.bar.bg, label).toBe(c.barBg);
  const last = s.buttons.at(-1);
  expect(s.bar.right - last.right, label).toBeCloseTo(4, 0);
  for (const b of s.buttons) {
    expect(b.width, label).toBeCloseTo(68, 0);
    expect(b.height, label).toBeGreaterThanOrEqual(39.5);
    expect(b.size, label).toBe("11px");
    expect(b.label.top, label).toBeGreaterThanOrEqual(b.icon.bottom);
    expect(b.label.right, label).toBeLessThanOrEqual(b.right + 0.5);
  }
  expect(last.bg, label).toBe("rgb(0, 120, 215)");
  expect(s.separator.width, label).toBeCloseTo(1, 0);
  // GroupBox: the 16px header in a gap of the top edge, the frame BaseMedium at ControlCornerRadius
  expect(s.header.size, label).toBe("16px");
  expect(s.group.frame, label).toBe(c.groupFrame);
  expect(s.group.radius, label).toBe("3px");
  expect(s.header.top, label).toBeLessThan(s.group.top);
  expect(s.header.bottom, label).toBeGreaterThan(s.group.top);
  expect(s.header.left - s.group.left, label).toBeCloseTo(7, 0); // 1px border + 6
  expect(s.fields.top, label).toBeGreaterThanOrEqual(s.header.bottom);
  // TabItem.Icon 8 from the header text (PR #22574)
  expect(s.tab.gap, label).toBe("8px");
  expect(s.tab.label.left - s.tab.icon.right, label).toBeCloseTo(6, 0);
  // TableView: header row on ChromeMedium in SemiBold, body on ChromeMediumLow, the selected row
  expect(s.table.head, label).toBe(c.barBg);
  expect(s.table.body, label).toBe(c.tableBody);
  expect(s.table.weight, label).toBe("600");
  expect(s.table.rows, label).toEqual(["false", "true"]);
  // PipsPager: 12 x 24 pips, 4px dots, the current one 6px in the foreground, 24px previous and next buttons
  expect(s.pips.map((p) => Math.round(p.width)), label).toEqual([12, 12, 12, 12, 12]);
  expect(s.pips.map((p) => Math.round(p.height)), label).toEqual([24, 24, 24, 24, 24]);
  expect(s.pips.map((p) => p.dot), label).toEqual([4, 6, 4, 4, 4]);
  expect(s.pips[0].colour, label).toBe(c.pip);
  expect(s.pips[1].colour, label).toBe(c.pipCurrent);
  expect(s.nav.map(Math.round), label).toEqual([24, 24]);
}

test("avalonia draws Avalonia 12's placeholders and its new controls in light and dark (R-PACK-008 C1, C4; #236)", async ({ page }) => {
  await page.setViewportSize({ width: 1000, height: 900 });
  await open(page);
  for (const appearance of ["light", "dark"]) check(await draw(page, appearance), appearance, appearance);
});

test("avalonia's new controls keep their parts in place in a Linux reader's wider letters (R-WEB-005.C7; #236)", async ({ page }) => {
  await page.setViewportSize({ width: 1000, height: 900 });
  await wideLetters(page, "Inter");
  await open(page);
  test.skip(!(await wideLettersLoaded(page)), "neither DejaVu Sans nor Verdana on this machine");
  for (const appearance of ["light", "dark"]) check(await draw(page, appearance), appearance, `${appearance}, wide letters`);
});
