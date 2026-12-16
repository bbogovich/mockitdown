"""What a Mac app needs in `swiftui` (R-PACK-048.TC-1, steps 2 to 4, for macOS): the windows, the panels, the Table's
sort order and disclosure rows, the Mac's button styles, and the parts drawn as macOS 26 draws them at `desktop`."""

from __future__ import annotations

import json
import re
import unittest

from mockitdown import RenderOptions, render
from mockitdown.packs import registry

from tests.helpers import ROOT
from tests.swiftui_css import swiftui_css

SHARED = ROOT.parent / "shared"
SWIFTUI_CSS = swiftui_css()

MAC = '.mkd-frame:is([data-device="desktop"], [data-device="wide"])'
FILES = 'Table(columns: ["Name"], rows: [["Harbour.csv"]])'


def draw(source: str, **options: object) -> str:
    result = render(source, RenderOptions(**{"pack": "swiftui", "platform": "macos", **options}))
    assert not result.diagnostics, [str(d) for d in result.diagnostics]
    return result.html


def el(html: str, name: str) -> str:
    """The opening tag of the first element `name`."""
    found = re.search(rf'<\w+[^>]*data-el="{name}"[^>]*>', html)
    assert found, name
    return found.group(0)


def order(case: unittest.TestCase, html: str, *parts: str) -> None:
    at = [html.find(p) for p in parts]
    case.assertNotIn(-1, at, parts)
    case.assertEqual(at, sorted(at), parts)


class Windows(unittest.TestCase):
    def test_settings_takes_its_title_from_the_selected_pane(self) -> None:
        panes = 'TabView(selection: {sel}) {{ Tab("General", systemImage: "gear") {{ Text("a") }}; Tab("Alerts", systemImage: "bell") {{ Text("b") }} }}'
        for source, want in ((f'Settings {{ {panes.format(sel=1)} }}', "Alerts"),
                             ('Settings { ' + panes.format(sel='"Alerts"') + " }", "Alerts"),
                             ('Settings { TabView { Tab("General") { Text("a") } } }', "General"),
                             ('Settings("Tides Settings") { Text("a") }', "Tides Settings")):
            html = draw(source)
            self.assertRegex(html, r'mkd-card__title"[^>]*>' + re.escape(want) + "<", source)

    def test_a_settings_window_without_panes_has_no_title(self) -> None:
        self.assertNotIn("mkd-card__title", draw('Settings { Text("a") }'))

    def test_utility_window(self) -> None:
        html = draw('UtilityWindow("Photo Info") { Text("24 mm") }')
        order(self, html, 'data-el="UtilityWindow"', "Photo Info", "24 mm")

    def test_the_windows_lights(self) -> None:
        for name in ("Settings", "UtilityWindow"):
            self.assertRegex(SWIFTUI_CSS, rf'\.mkd-card[^{{]*\[data-el="{name}"\][^{{]*\{{[^}}]*--mkd-light-min: var\(--mkd-light-off\)')


class FilePanels(unittest.TestCase):
    def test_open_panel(self) -> None:
        html = draw('OpenPanel("Surveys", message: "Choose one.", prompt: "Import", accessoryView: { Text("Options") }) { ' + FILES + " }")
        self.assertIn('data-panel="open"', el(html, "OpenPanel"))
        order(self, html, "mkd-card__message", "Choose one.", "mkd-card__browser", "mkd-card__sidebar", "Favorites",
              "mkd-card__location", "Surveys", "mkd-card__search", "Harbour.csv", "mkd-card__accessory", "Options",
              "mkd-card__actions", ">Cancel<", 'data-variant="borderedProminent"', ">Import<")
        self.assertNotIn("Save As:", html)

    def test_open_panel_by_default(self) -> None:
        html = draw("OpenPanel()")
        order(self, html, 'mkd-card__place" data-selected="true"', "Documents", ">Cancel<", ">Open<")

    def test_the_compact_save_panel(self) -> None:
        html = draw('SavePanel("Harbour", location: "Desktop")')
        self.assertIn('data-panel="save"', el(html, "SavePanel"))
        order(self, html, "Save As:", "Harbour", "Tags:", "Where:", "Desktop", ">Cancel<", ">Save<")
        self.assertNotIn("mkd-card__browser", html)
        self.assertIn("Untitled", draw("SavePanel()"))

    def test_the_expanded_save_panel(self) -> None:
        html = draw('SavePanel("Harbour") { ' + FILES + " }")
        order(self, html, "Save As:", "mkd-card__browser", "Harbour.csv", ">New Folder<", ">Cancel<", ">Save<")
        self.assertNotIn("Where:", html)

    def test_actions_replace_the_buttons(self) -> None:
        html = draw('OpenPanel(actions: { Button("Not now"); Button("Attach") })')
        self.assertIn(">Attach<", html)
        self.assertNotIn(">Cancel<", html)

    def test_text_is_escaped(self) -> None:
        html = draw('OpenPanel("<b>x</b>", prompt: "<i>go</i>", message: "<u>m</u>")') + draw('SavePanel("<b>x</b>", location: "<s>y</s>")')
        self.assertNotRegex(html, r"<(b|i|u|s)>")


class Tables(unittest.TestCase):
    def test_the_sorted_column(self) -> None:
        table = 'Table(columns: ["Name", "Size"], rows: [["a", "1"]], sortColumn: "Size"{})'
        self.assertNotIn("aria-sort", draw(table.format("")))
        for order_, want in ((".forward", "ascending"), (".reverse", "descending")):
            html = draw(table.format(f", sortOrder: {order_}"))
            self.assertEqual(html.count("aria-sort"), 1)
            self.assertRegex(html, rf'<th[^>]*aria-sort="{want}"[^>]*>Size')

    def test_disclosure_rows(self) -> None:
        source = ('Table(columns: ["Name", "Kind"]) {{ DisclosureTableRow(["Surveys", "Folder"], isExpanded: {}) {{ '
                  'TableRow {{ Text("Harbour"); Text("CSV") }}; '
                  'DisclosureTableRow(["Old", "Folder"], isExpanded: true) {{ TableRow {{ Text("Pier"); Text("CSV") }} }} }}; '
                  'TableRow {{ Text("Notes"); Text("Text") }} }}')
        rows = re.findall(r'<tr class="mkd-table__row"([^>]*)>(.*?)</tr>', draw(source.format("true")))
        self.assertEqual([(re.search(r'data-level="(\d)"', a) or ["", "0"])[1] for a, _ in rows], ["0", "1", "1", "2", "0"])
        self.assertEqual(['data-expanded="true"' in a for a, _ in rows], [True, False, True, False, False])
        self.assertEqual(["mkd-table__disclosure" in r for _, r in rows], [True, False, True, False, False])
        html = draw(source.format("false"))
        self.assertIn('data-expanded="false"', html)
        self.assertNotIn("Harbour", html)
        self.assertIn("Notes", html)


class MacLook(unittest.TestCase):
    """The rules the Mac forms add: keyed by the device form, so that a fit figure has them too."""

    def rules(self, *parts: str) -> list[str]:
        return [r for r in re.findall(r"[^{}]+\{[^}]*\}", SWIFTUI_CSS) if all(p in r for p in (MAC, *parts))]

    def test_the_mac_button_styles(self) -> None:
        for variant in ("link", "accessoryBar", "accessoryBarAction"):
            self.assertTrue(self.rules(f'.mkd-button[data-variant="{variant}"]'), variant)

    def test_a_plain_button_is_a_push_button(self) -> None:
        self.assertTrue(self.rules(".mkd-screen", "> .mkd-button:not([data-variant])", "var(--mkd-mac-control)"))
        self.assertTrue(self.rules(".mkd-popover__anchor > .mkd-button", "var(--mkd-mac-control)"))

    def test_a_toggle_is_a_check_box_outside_a_grouped_form(self) -> None:  # V1
        track = self.rules('.mkd-toggle:not([data-variant="switch"], .mkd-form[data-variant="grouped"] *) .mkd-toggle__track', "border-radius: 4px")
        self.assertTrue(track)

    def test_a_sheet_is_a_card_in_front_of_its_window(self) -> None:
        self.assertTrue(self.rules('.mkd-presented[data-kind="sheet"]', "height: auto"))
        self.assertTrue(self.rules('.mkd-layer[data-kind="sheet"] > .mkd-dialog', "border-radius: 14px"))
        self.assertTrue(self.rules(".mkd-presented__grabber", "display: none"))

    def test_tabs_are_a_segmented_control(self) -> None:
        self.assertTrue(self.rules('.mkd-tabs[data-placement="bottom"]', "height: 28px"))

    def test_form_controls_stand_in_the_controls_column(self) -> None:
        rule = self.rules("grid-column: 2; }", ".mkd-form__row >", ".mkd-menu")
        self.assertTrue(rule)
        for part in (".mkd-button", ".mkd-link", ".mkd-listitem"):
            self.assertIn(part, rule[0])

    def test_figures_at_the_mac_forms_are_the_only_ones_changed(self) -> None:
        text = (SHARED / "packs" / "_partials" / "swiftui-mac-windows.css").read_text(encoding="utf-8")
        text = re.sub(r"/\*.*?\*/", "", text, flags=re.S)
        for selector in re.findall(r"([^{}]+)\{", text):
            for s in re.split(r",\s*(?=\.mkd-scope)", selector.strip()):
                self.assertRegex(s, r'data-device|data-chrome="macos"|data-el="(Settings|UtilityWindow|OpenPanel|SavePanel)"|mkd-table__disclosure|data-level|mkd-card__', s)


class MacControls(unittest.TestCase):
    """The controls and the alerts a Mac draws otherwise than an iPhone (issue #212)."""

    LIGHT = "{ Text(\"Light\"); Text(\"Dark\") }"

    def test_a_date_is_a_field_with_a_stepper(self) -> None:
        for source in ('DatePicker("Starts", selection: "2026-11-23")', 'DatePicker("Starts", selection: "2026-11-23").datePickerStyle(.compact)'):
            for options in ({"device": "desktop"}, {"device": "wide"}, {"device": "fit"}, {"device": "desktop", "platform": None},
                            {"device": "desktop", "pack": "catalyst", "platform": None}):
                html = draw(source, **options)
                self.assertIn('data-kind="field"', html, options)
                self.assertIn("mkd-datepicker__stepper", html, options)
        for device, platform in (("phone", "ios"), ("tablet", "ios"), ("fit", "ios")):
            self.assertIn('data-kind="compact"', draw(source, device=device, platform=platform), device)

    def test_catalyst_keeps_the_fields_of_its_mac_idiom(self) -> None:
        html = draw('UIDatePicker(date: "2026-11-23")', pack="catalyst", platform=None, device="desktop")
        self.assertIn('data-kind="field"', html)
        self.assertNotIn("mkd-datepicker__stepper", html)

    def test_an_inline_picker_is_radio_buttons(self) -> None:
        source = f'Picker("Theme", selection: "Light") {self.LIGHT}.pickerStyle(.inline)'
        for options in ({"device": "desktop"}, {"device": "wide"}, {"device": "fit"}, {"device": "desktop", "pack": "catalyst", "platform": None}):
            self.assertIn('data-variant="radioGroup"', el(draw(source, **options), "Picker"), options)
        for device in ("phone", "tablet", "fit"):
            self.assertIn('data-variant="inline"', el(draw(source, device=device, platform="ios"), "Picker"), device)

    def test_the_list_look_of_a_picker_leaves_out_the_macs_radio_buttons(self) -> None:
        rules = [r for r in re.findall(r"[^{}]+\{[^}]*\}", SWIFTUI_CSS) if ".mkd-form__row) > .mkd-radiogroup" in r]
        self.assertEqual(len(rules), 6)
        for rule in rules:
            self.assertEqual(rule.count(":not(:where("), rule.split("{")[0].count("> .mkd-radiogroup"), rule)

    def test_every_menu_bar_sample_shows_its_element(self) -> None:
        elements = json.loads((SHARED / "packs" / "swiftui" / "pack.json").read_text(encoding="utf-8"))["elements"]
        for name, text in (("MenuBar", "File"), ("MenuBarClock", "9:41 AM")):
            html = draw(elements[name]["sample"], device="fit")
            self.assertIn(f'data-el="{name}"', html)
            self.assertIn('data-el="Desktop"', html)
            self.assertIn(text, html)

    def test_the_mac_rules_are_there(self) -> None:
        css = (SHARED / "packs" / "_partials" / "swiftui-mac-windows.css").read_text(encoding="utf-8")
        for part in (".mkd-datepicker__stepper", '.mkd-dialog:is([data-variant="alert"], [data-variant="action-sheet"])',
                     '.mkd-button[data-el="HelpLink"]', '.mkd-stepper:is([data-el="Stepper"], [data-el="UIStepper"])', '.mkd-labeled[data-el="ColorPicker"]'):
            self.assertIn(part, css)


class Reference(unittest.TestCase):
    def test_a_platforms_page_names_its_own_version_only(self) -> None:
        site = ROOT / "examples" / "site" / "docs" / "reference"
        versions = {p.id: p.version for p in registry().get("swiftui").platforms}
        for plat, version in versions.items():
            name = "swiftui.md" if plat == "ios" else f"swiftui-{plat}.md"
            text = (site / name).read_text(encoding="utf-8")
            line = next(x for x in text.splitlines() if x.startswith("**Imitates:**"))
            self.assertTrue(line.startswith(f"**Imitates:** SwiftUI · {version} · **Pack id:**"), line)
            row = next(x for x in (site / "index.md").read_text(encoding="utf-8").splitlines() if f"({name})" in x)
            self.assertIn(f"| SwiftUI · {version} |", row)


class Examples(unittest.TestCase):
    def test_the_entry_has_examples_made_for_the_mac(self) -> None:
        entries = [e for e in json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
                   if "swiftui" in e.get("packs", []) and e.get("device") in ("desktop", "wide")]
        self.assertGreaterEqual(len(entries), 5)
        sources = [(SHARED / "patterns" / e["file"]).read_text(encoding="utf-8") for e in entries]
        self.assertTrue(any("Settings {" in s for s in sources))
        self.assertTrue(any("Table(" in s and "sortOrder" in s for s in sources))

    def test_the_settings_window_is_the_active_one(self) -> None:
        source = (SHARED / "patterns" / "swiftui-mac-settings.mockitdown").read_text(encoding="utf-8")
        self.assertLess(source.index('Window("Inbox")'), source.index("  Settings {"))
        self.assertEqual(source.count(".variant(.inactive)"), 1)

    def test_the_document_app_shows_the_mac_parts(self) -> None:
        source = (SHARED / "patterns" / "swiftui-mac-documents.mockitdown").read_text(encoding="utf-8")
        for part in ("DisclosureTableRow(", "UtilityWindow(", ".accessoryBar)", ".accessoryBarAction)", ".link)", "sortOrder: .reverse"):
            self.assertIn(part, source)

    def test_every_platform_names_its_sdk(self) -> None:
        versions = {p.id: p.version for p in registry().get("swiftui").platforms}
        self.assertEqual(versions, {"ios": "iOS 26 SDK", "macos": "macOS 26 SDK", "watchos": "watchOS 26 SDK",
                                    "visionos": "visionOS 26 SDK", "tvos": "tvOS 26 SDK"})
        index = (ROOT / "examples" / "site" / "docs" / "reference" / "index.md").read_text(encoding="utf-8")
        row = next(line for line in index.splitlines() if "(swiftui-macos.md)" in line)
        self.assertIn("macOS 26 SDK |", row)


if __name__ == "__main__":
    unittest.main()
