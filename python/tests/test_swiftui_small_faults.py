"""Small faults of the swiftui and catalyst packs (#233; R-PACK-014, R-PACK-048, R-PACK-009).

The markup half is checked here: a picker style on a container reaches its pickers and leaves the container's own
style alone, and a button whose label is only symbols is icon-only. The look (the badge beside its content, the Mac
form link without its destination, the centred colour well, the Mac alert's generic icon) is measured in the browser
(typescript/tests/browser/swiftui-small-faults.spec.mjs); the rules that carry it are checked to be present here.
"""

import json
import re
import unittest

from tests.helpers import ROOT, html
from tests.swiftui_css import swiftui_css

PACKS = ROOT.parent / "shared" / "packs"


def attr_of(markup: str, cls: str, name: str) -> str | None:
    m = re.search(r'<[a-z]+ class="(?:[^"]* )?' + re.escape(cls) + r'(?: [^"]*)?"[^>]*>', markup)
    if not m:
        return None
    a = re.search(r'\b' + name + r'="([^"]*)"', m.group(0))
    return a.group(1) if a else None


class PickerStyleOnAContainer(unittest.TestCase):
    """A `.pickerStyle` on a Form styles the pickers in it, not the Form (R-PACK-014)."""

    SRC = 'Form {{ Picker("Theme", selection: .constant("Light")) {{ Text("Light"); Text("Dark") }} }}{mods}'

    def test_form_keeps_its_style_and_the_picker_takes_it(self):
        out = html(self.SRC.format(mods=".pickerStyle(.segmented)"), pack="swiftui", device="phone")
        self.assertNotEqual(attr_of(out, "mkd-form", "data-variant"), "segmented")
        self.assertEqual(attr_of(out, "mkd-segmented", "data-variant"), "segmented")

    def test_grouped_form_stays_grouped(self):
        out = html(self.SRC.format(mods=".formStyle(.grouped).pickerStyle(.menu)"), pack="swiftui", device="phone")
        self.assertEqual(attr_of(out, "mkd-form", "data-variant"), "grouped")
        self.assertEqual(attr_of(out, "mkd-select", "data-variant"), "menu")

    def test_base_declares_the_modifier_for_pickers(self):
        base = json.loads((PACKS / "base" / "pack.json").read_text(encoding="utf-8"))
        self.assertIn('"pickerStyle": {"attr": "variant", "roles": ["select"]}', json.dumps(base))


class SymbolOnlyButton(unittest.TestCase):
    """`Button(action:) { Image(systemName:) }` is icon-only, as `Button(systemImage:)` is (R-PACK-014)."""

    def test_image_child_makes_the_button_icon_only(self):
        out = html('Button(action: {}) { Image(systemName: "gear") }', pack="swiftui", device="phone")
        self.assertEqual(attr_of(out, "mkd-button", "data-icon-only"), "true")
        self.assertNotIn('aria-label=""', out)

    def test_words_beside_the_image_keep_the_label(self):
        out = html('Button(action: {}) { Image(systemName: "gear"); Text("Settings") }', pack="swiftui", device="phone")
        self.assertNotEqual(attr_of(out, "mkd-button", "data-icon-only"), "true")


class PackRules(unittest.TestCase):
    """The rules behind the look, present in the packs."""

    css = swiftui_css()

    def test_badge_follows_the_content_of_a_plain_button(self):
        self.assertRegex(self.css, r"\.mkd-button > \.mkd-button__badge \{ position: relative;[^}]*align-self: flex-start")
        self.assertNotIn(".mkd-pack-swiftui .mkd-button__badge { top: -4px; right: -6px; }", self.css)

    def test_mac_form_link_hides_its_destination(self):
        self.assertIn('.mkd-form .mkd-listitem[data-el="NavigationLink"] .mkd-listitem__trailing > [data-el] { display: none; }', self.css)

    def test_mac_alert_draws_a_generic_icon(self):
        m = re.search(r'\.mkd-dialog:is\(\[data-variant="alert"\], \[data-variant="action-sheet"\]\)::before \{[^}]*\}', self.css)
        self.assertTrue(m, "the Mac alert's icon tile rule")
        self.assertIn('url("data:image/svg+xml', m.group(0))

    def test_catalyst_colour_well_takes_its_stack_alignment(self):
        css = (PACKS / "catalyst" / "pack.css").read_text(encoding="utf-8")
        rule = re.search(r'\.mkd-color\[data-el="UIColorWell"\] \{[^}]*\}', css).group(0)
        self.assertIn("align-self: auto", rule)

    def test_riscos_bell_has_no_red_marks(self):
        pack = json.loads((PACKS / "riscos" / "pack.json").read_text(encoding="utf-8"))
        self.assertNotIn("#dd0000", pack["glyphs"]["bell"])
        self.assertIn("#dd0000", pack["glyphs"]["alarm"])
        self.assertEqual(pack["period"]["icons"]["bell"], "bell")


if __name__ == "__main__":
    unittest.main()
