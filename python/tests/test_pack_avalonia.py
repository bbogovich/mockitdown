"""The `avalonia` pack as Avalonia 12 (R-PACK-008 C1, C4, C6; issue #236).

Expected values are written by hand from Avalonia's own sources at the tags v11.3.24 and v12.2.2
(src/Avalonia.Themes.Fluent: Accents/BaseColorsPalette.xaml, Accents/BaseResources.xaml,
Accents/FluentControlResources.xaml and the Controls/*.xaml templates) and from the release notes and blog posts the
pack page cites, never read back from the pack.
"""

import json
import re
import unittest

from tests.helpers import ROOT
from tests.retro_helpers import SHARED
from mockitdown import RenderOptions, render

PACK = "avalonia"
FOLDER = SHARED / "packs" / PACK
PAGE = ROOT / "examples" / "site" / "docs" / "packs" / "avalonia.md"

#: Controls Avalonia 12 added to the default themes, and the role each is drawn through.
NEW_IN_12 = {"GroupBox": "section", "PipsPager": "pagination", "CommandBar": "toolbar",
             "CommandBarButton": "button", "CommandBarToggleButton": "button", "CommandBarSeparator": "divider",
             "TableView": "table", "TableViewColumn": "tablecolumn", "FlexPanel": "hstack"}
#: Names 11 had that stay (Watermark is obsolete in 12 but still accepted; TitleBar is kept so 11's documents render).
KEPT_FROM_11 = ("TextBox", "AutoCompleteBox", "ComboBox", "CalendarDatePicker", "TabControl", "TabItem",
                "TabStrip", "TabStripItem", "DataGrid", "DataGridTextColumn", "NumericUpDown", "TitleBar")


def _rules(css: str, needle: str) -> list[str]:
    """The declaration blocks of the rules whose selector contains every part of `needle` (split on '|')."""
    found = []
    for sel, body in re.findall(r"([^{}]+)\{([^{}]*)\}", css):
        if all(part in sel for part in needle.split("|")):
            found.append(body)
    return found


class AvaloniaTwelveTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.pack = json.loads((FOLDER / "pack.json").read_text(encoding="utf-8"))
        cls.css = (FOLDER / "pack.css").read_text(encoding="utf-8")

    def render(self, src: str, **options) -> str:
        res = render(src, RenderOptions(pack=PACK, device=options.pop("device", "fit"), **options))
        self.assertEqual([str(d) for d in res.diagnostics], [], src)
        return res.html

    # C1, C6: the version imitated
    def test_names_avalonia_12(self):
        self.assertEqual(self.pack["version"], "Avalonia 12.2")
        self.assertTrue(self.pack["framework"].startswith("Avalonia UI 12 · FluentTheme"), self.pack["framework"])
        self.assertIn("Avalonia.Themes.Fluent", self.pack["modules"])
        self.assertIn("Avalonia UI 12", self.css.split("*/", 1)[0])

    # C4: 11's names stay; 12's renamed placeholder property is accepted under both names
    def test_eleven_names_kept(self):
        for name in KEPT_FROM_11:
            self.assertIn(name, self.pack["elements"], name)
        self.assertEqual(self.pack["attrs"]["watermark"], "placeholder")
        self.assertEqual(self.pack["attrs"]["placeholderText"], "placeholder")
        html = self.render('VStack {\n  TextBox(placeholderText: "New name")\n  TextBox(watermark: "Old name")\n}')
        self.assertEqual(html.count('data-placeholder="true"'), 2)

    # C4: the controls Avalonia 12 added
    def test_new_controls(self):
        for name, role in NEW_IN_12.items():
            with self.subTest(name):
                el = self.pack["elements"].get(name)
                self.assertIsNotNone(el, name)
                self.assertEqual(el["role"], role)
                self.assertTrue(el.get("doc") or name in ("CommandBarSeparator", "TableViewColumn"), name)
        html = self.render(
            'VStack {\n'
            '  GroupBox("Account") { TextBlock("x") }\n'
            '  PipsPager(numberOfPages: 5, page: 2)\n'
            '  CommandBar {\n    CommandBarButton("Add", icon: "Add")\n    CommandBarSeparator()\n'
            '    CommandBarToggleButton("Pin", icon: "Bookmark", isChecked: true)\n  }\n'
            '  TableView(columns: ["Name", "Size"], rows: [["a", "1"]])\n'
            '  FlexPanel {\n    Button("A")\n    Button("B")\n  }\n'
            '}')
        for el, variant in (("GroupBox", "groupBox"), ("PipsPager", "pips"), ("CommandBarButton", "commandBar"),
                            ("CommandBarToggleButton", "commandBar")):
            self.assertRegex(html, rf'data-el="{el}"[^>]*data-variant="{variant}"')
        self.assertRegex(html, r'data-variant="tableView"')
        self.assertRegex(html, r'data-el="CommandBarToggleButton"[^>]*data-selected="true"')
        self.assertEqual(len(re.findall(r'class="mkd-pagination__item"(?! data-nav)', html)), 5)

    # DataGrid's and TableView's `selected: [n]` (the index of SelectedItem's row) selects that row
    def test_table_selected_row(self):
        for el in ("DataGrid", "TableView"):
            html = self.render(f'import Avalonia\n{el}(columns: ["A"], rows: [["x"], ["y"]], selected: [1])')
            self.assertEqual(re.findall(r'class="mkd-table__row" aria-selected="(\w+)"', html), ["false", "true"], el)

    # The placeholder brush 12 introduced (PlaceholderForeground, PR #20303)
    def test_placeholder_colours(self):
        tokens = self.pack["tokens"]
        # TextControlPlaceholderForeground = SystemBaseMediumColor (#99 of the base colour) at opacity 0.5
        self.assertEqual(tokens["light"]["placeholder-fg"], "rgb(0 0 0 / 0.3)")
        self.assertEqual(tokens["dark"]["placeholder-fg"], "rgb(255 255 255 / 0.3)")
        # ComboBox: ComboBoxPlaceHolderForeground = SystemControlPageTextBaseHighBrush at opacity 0.5
        self.assertEqual(tokens["light"]["combo-placeholder-fg"], "rgb(0 0 0 / 0.5)")
        self.assertEqual(tokens["dark"]["combo-placeholder-fg"], "rgb(255 255 255 / 0.5)")
        self.assertTrue(any("var(--mkd-placeholder-fg)" in b for b in _rules(self.css, "data-placeholder")))
        self.assertTrue(any("var(--mkd-combo-placeholder-fg)" in b
                            for b in _rules(self.css, "ComboBox|data-placeholder")))

    # Sizes from the 12 templates
    def test_new_control_sizes(self):
        css = self.css
        # BaseResources.xaml: PipsPagerItemWidth 12, ItemHeight 24, DotSize 4, DotSizeActive 6, NavigationButtonSize 24
        item = " ".join(_rules(css, "pips|.mkd-pagination__item"))
        self.assertIn("width: 12px", item)
        self.assertIn("height: 24px", item)
        self.assertIn("width: 4px", item)
        self.assertIn("width: 6px", item)
        self.assertIn("width: 24px", " ".join(_rules(css, "pips|data-nav")))
        # CommandBarMinHeight 48, CommandBarButtonWidth 68, CommandBarButtonMinHeight 40, label FontSize 11
        self.assertIn("min-height: 48px", " ".join(_rules(css, 'data-el="CommandBar"')))
        button = " ".join(_rules(css, '"commandBar"'))
        self.assertIn("width: 68px", button)
        self.assertIn("min-height: 40px", button)
        self.assertIn("font-size: 11px", button)
        # GroupBoxHeaderFontSize 16, header padding 3,0, ControlCornerRadius
        group = " ".join(_rules(css, '"groupBox"'))
        self.assertIn("font-size: 16px", group)
        self.assertIn("padding: 0 3px", group)
        self.assertIn("border-radius: var(--mkd-radius-s)", group)
        # TabItemHeaderSpacing 8, TabItemIconVisualMargin -2,0 (PR #22574)
        self.assertIn("gap: 8px", " ".join(_rules(css, ".mkd-tabs__tab")))
        self.assertIn("margin: 0 -2px", " ".join(_rules(css, ".mkd-tabs__icon")))

    # The page says what 12 changed, with its sources
    def test_page_names_twelve_and_its_sources(self):
        page = PAGE.read_text(encoding="utf-8")
        self.assertIn("Avalonia UI 12", page)
        self.assertIn("## What changed in Avalonia 12", page)
        for pr in ("20303", "20770", "22574", "19366", "20660", "21511", "20263", "21771"):
            self.assertIn(f"github.com/AvaloniaUI/Avalonia/pull/{pr}", page, pr)
        self.assertIn("Fluent2", page)
        for name in ("GroupBox", "PipsPager", "CommandBar", "TableView"):
            self.assertRegex(page, rf"\n\s*{name}[ (]", name)  # used in a mockup, not only named


if __name__ == "__main__":
    unittest.main()
