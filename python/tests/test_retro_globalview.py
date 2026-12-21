"""The retro pack globalview, R-PACK-055 TC-1; the shared checks are in retro_helpers.py.

Expected values are written by hand from the requirement's clauses and from the sources the pack page cites (Xerox's
GlobalView 2.1 manuals of January 1996: What's New, the Release Notes, the Installation Guide and the Workspace User
Guide; Toastytech's screenshots of GlobalView 2.1), never read back from the pack.
"""

import json
import re
import unittest

from tests.helpers import ROOT  # noqa: F401  (puts src on sys.path)
from tests.retro_helpers import SHARED, RetroPackChecks, _pack_json
from mockitdown import RenderOptions, render
from mockitdown.packs import PackRegistry

DOCS = ROOT / "examples" / "site" / "docs"
#: C3: GlobalView's own names for its forms (the Workspace User Guide's words).
FORMS = {"MessageArea": "hstack", "FreeDiskPages": "text", "HelpFolder": "button", "Window": "card",
         "WindowCommand": "button", "PropertySheet": "card", "OptionSheet": "card", "PropertyField": "labeled",
         "TextBox": "textfield", "ChoiceButtons": "segmented", "ChoiceButton": "button", "ColorChoice": "button",
         "PopUpMenu": "menu", "MenuCommand": "menuitem", "ScrollBar": "slider"}


class GlobalViewPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-055 TC-1: Xerox GlobalView 2.1 (1996), the Star's ViewPoint desktop in colour on a PC."""

    PACK = "globalview"
    #: C3, C5: the elements the pack must define, with the role each is drawn through.
    ROLES = {"Workspace": "canvas", "Desktop": "canvas", "DesktopIcon": "label", "IconColumn": "vstack",
             "FolderList": "list", "FolderEntry": "listitem", "DocumentPage": "vstack", "Heading": "text",
             "Paragraph": "text", **FORMS}
    SAMPLED = ("Workspace", "MessageArea", "FreeDiskPages", "DesktopIcon", "Window", "WindowCommand",
               "PropertySheet", "OptionSheet", "PropertyField", "ChoiceButtons", "ColorChoice", "FolderList",
               "PopUpMenu", "ScrollBar", "DocumentPage", "Desktop", "IconColumn", "FolderEntry", "MenuCommand",
               "Heading", "Paragraph")
    EXAMPLE_NEEDLES = ("Workspace()", "MessageArea {", "FreeDiskPages(", "HelpFolder()", 'DesktopIcon("Inbasket"',
                       'DesktopIcon("Outbasket"', 'DesktopIcon("Floppy Drive"', 'DesktopIcon("Wastebasket"',
                       'Window("Projects"', "FolderList", "color: .violet")
    NOTICE = ("Xerox is a trademark of XRX Brandco LLC. GlobalView was a trademark of Xerox Corporation; Xerox's "
              "current trademark list does not include it.")
    #: C3: the violet workspace (the Workspace User Guide's default, measured in Toastytech's screenshot), black and
    #: white, and colours measured on named icons and windows of Toastytech's screenshots.
    LIGHT = {"desktop": "#d000d0", "gv-violet": "#d000d0", "paper": "#ffffff", "ink": "#000000",
             "selection": "#000000", "on-selection": "#ffffff", "color-yellow": "#ffff00", "color-green": "#00a800",
             "color-red": "#ff0000", "color-orange": "#ffa800", "color-purple": "#a000a0", "color-mint": "#7fd07f",
             "color-indigo": "#7f7fd0", "color-blue": "#0000a0", "color-pink": "#ff7f7f", "color-brown": "#605f00"}
    #: C4: the greys turned round, the colours kept.
    DARK = {"desktop": "#d000d0", "gv-violet": "#d000d0", "paper": "#000000", "ink": "#ffffff",
            "selection": "#ffffff", "on-selection": "#000000", "color-yellow": "#ffff00", "color-green": "#00a800"}
    # kept in dark: the white letters on the kept red callout
    KEPT_GREYS = ("on-callout",)

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("globalview")
        cls.css = (SHARED / "packs" / "globalview" / "pack.css").read_text(encoding="utf-8")

    def render(self, src, **options):
        res = render(src, RenderOptions(pack="globalview", device=options.pop("device", "fit"), **options))
        self.assertEqual([str(d) for d in res.diagnostics], [], src)
        return res.html

    def test_identity_and_framework(self):  # C1
        self.assertEqual(self.pack["id"], "globalview")
        self.assertEqual(self.pack["version"], "GlobalView 2.1")
        for needle in ("GlobalView 2.1", "ViewPoint", "message area", "property sheets"):
            self.assertIn(needle, self.pack["framework"])
        self.assertEqual(self.pack["modules"], ["GlobalView", "ViewPoint"])
        self.assertEqual(self.pack["name"], "Xerox GlobalView 2.1 (1996)")
        self.assertTrue(PackRegistry().get("globalview"))

    def test_import_selects_the_pack(self):  # C1, V1
        for module in ("GlobalView", "ViewPoint"):
            res = render(f'import {module}\nText("Hello")')
            self.assertIn('data-pack="globalview"', res.html, module)
            self.assertEqual([str(d) for d in res.diagnostics], [], module)

    def test_label_and_group_place(self):  # C1, R-PACK-008.C9: January 1996, after cde (1995), before os2 (Sep 1996)
        from tools.pack_groups import RETRO
        self.assertEqual(RETRO[RETRO.index("cde") + 1], "globalview")
        self.assertEqual(RETRO[RETRO.index("globalview") + 1], "os2")
        self.assertLess(RETRO.index("globalview"), RETRO.index("openstep"))
        index = json.loads((SHARED / "reference" / "index.json").read_text(encoding="utf-8"))
        retro = next(g["packs"] for g in index["groups"] if g["title"] == "Retro")
        self.assertEqual(retro[retro.index("cde") + 1], "globalview")
        nav = (ROOT / "examples" / "site" / "mkdocs.yml").read_text(encoding="utf-8")
        self.assertIn("- Xerox GlobalView 2.1 (1996): retro/globalview.md", nav)
        self.assertIn("- Xerox GlobalView 2.1 (1996): reference/globalview.md", nav)
        self.assertLess(nav.index("retro/cde.md"), nav.index("retro/globalview.md"))
        self.assertLess(nav.index("retro/globalview.md"), nav.index("retro/os2.md"))

    def test_device_sizes_and_chrome(self):  # C2: the 800 x 600 desktop window, the 1024 x 768 screen
        self.assertEqual(self.pack["device"], "desktop")
        self.assertEqual(self.pack["sizes"]["desktop"], [800, 600])
        self.assertEqual(self.pack["chrome"]["desktop"], "window")
        self.assertEqual(self.pack["sizes"]["screen"], [1024, 768])
        self.assertEqual(self.pack["chrome"]["screen"], "none")

    def test_light_tokens(self):  # C3
        self.assertEqual({k: self.pack["tokens"]["light"].get(k, "").lower() for k in self.LIGHT}, self.LIGHT)

    def test_dark_tokens_turn_the_greys_round(self):  # C4
        self.assertEqual({k: self.pack["tokens"]["dark"].get(k, "").lower() for k in self.DARK}, self.DARK)
        for key, value in self.pack["tokens"]["light"].items():
            m = re.fullmatch(r"#([0-9a-f]{2})\1\1", value.lower())
            if not m or key in self.KEPT_GREYS or key.startswith("map-"):  # the map has dark colours of its own
                continue
            turned = "#" + f"{255 - int(m.group(1), 16):02x}" * 3
            with self.subTest(token=key):
                self.assertEqual(self.pack["tokens"]["dark"][key].lower(), turned)
        for key, value in self.pack["tokens"]["light"].items():  # the colours are kept
            if key.startswith(("color-", "gv-")) and not re.fullmatch(r"#([0-9a-f]{2})\1\1", value.lower()):
                with self.subTest(colour=key):
                    self.assertEqual(self.pack["tokens"]["dark"][key].lower(), value.lower())

    def test_period(self):  # C5, R-PACK-031.C1
        period = self.pack["period"]
        self.assertEqual(period["palette"], "truecolor")
        self.assertEqual(period["iconFallback"], "text")
        for core in ("folder", "doc", "tray", "tray.full", "archivebox", "printer", "externaldrive", "trash",
                     "envelope"):
            self.assertIn(period["icons"].get(core), self.pack["glyphs"], core)
        for glyph in ("inbasket", "outbasket", "filedrawer", "folder", "document", "printer", "floppy", "pcdrive"):
            self.assertIn(glyph, self.pack["glyphs"], glyph)

    def test_no_logo_and_trademarks(self):  # C7, ADR-16: no Xerox logo drawn
        self.assertEqual(self.pack["trademarks"], self.NOTICE)
        names = list(self.pack["glyphs"]) + list(self.pack["elements"])
        self.assertFalse([n for n in names if re.search(r"[Ll]ogo|[Ss]park", n)], names)

    def test_font_is_a_stand_in(self):  # C3 as built: no font of GlobalView's copied or downloaded
        fonts = " ".join(v for k, v in self.pack["tokens"]["light"].items() if k.startswith("font"))
        for name in ("Helvetica", "Arial", "Courier"):
            self.assertIn(name, fonts)
        self.assertNotIn("@font-face", self.css)

    def test_elements(self):  # C3, C5
        elements = self.pack["elements"]
        self.assertEqual({k: elements[k]["role"] for k in self.ROLES if k in elements}, self.ROLES)

    def test_every_element_has_a_sample(self):  # R-PACK-013.C4, R-PACK-008.C4: a Reference sample each (#258)
        elements = self.pack["elements"]
        self.assertEqual([k for k, v in elements.items() if "sample" not in v], [])

    def test_outbasket_colours(self):  # C3: on purple, a white name in a yellow outline, as the source (#258)
        rule = re.search(r'\[data-el="DesktopIcon"\]\[data-color="purple"\] \{([^}]*)\}', self.css)
        self.assertIsNotNone(rule)
        self.assertIn("color: #ffffff", rule.group(1))
        self.assertIn("border-color: #ffff00", rule.group(1))

    def test_form_names_accepted(self):  # C3: GlobalView's names as element names
        for name in FORMS:
            with self.subTest(form=name):
                sample = self.pack["elements"][name].get("sample", f'{name}("Item")')
                self.assertIn(f'data-el="{name}"', self.render(sample))

    def test_window_header_and_corners(self):  # C3: commands in the header, a resize box in each corner, colour
        html = self.render('Window("Report", color: .green, headerAction: { WindowCommand("Close"); '
                           'WindowCommand("Edit") }) { Paragraph("Text") }.frame(width: 320, height: 160)')
        self.assertIn('data-color="green"', html)
        self.assertIn('data-el="WindowCommand"', html)
        for rule in ('.mkd-card[data-el="Window"]', '[data-color="violet"]', '[data-color="green"]',
                     "--gv-corners"):
            self.assertIn(rule, self.css, rule)
        self.assertIn("read-only until", self.pack["elements"]["Window"]["doc"])

    def test_message_area_and_choices(self):  # C3: the message area across the top; choices drawn as buttons
        self.assertIn("across the top", self.pack["elements"]["MessageArea"]["doc"])
        html = self.render(self.pack["elements"]["MessageArea"]["sample"])
        self.assertIn("Free Disk Pages", self.css)
        self.assertIn('data-el="HelpFolder"', html)
        html = self.render(self.pack["elements"]["ChoiceButtons"]["sample"])
        self.assertIn('aria-selected="true"', html)
        for rule in (".mkd-checkbox__box", ".mkd-radio__dot"):  # check boxes and radio buttons drawn as choices
            self.assertIn(rule, self.css, rule)

    #: C6, R-PACK-008.C10: the pack's own examples, in gallery order.
    EXAMPLES = ("globalview-desktop", "globalview-running", "globalview-mail")
    NEEDLES = {
        "globalview-desktop": EXAMPLE_NEEDLES,
        "globalview-running": ('WindowCommand("Save & Edit")', "DocumentPage", "PropertySheet(", "ChoiceButtons(",
                               "ColorChoice(", 'WindowCommand("Edit")', "color: .green"),
        "globalview-mail": ('Window("Inbasket"', "FolderList", 'Window("Mail Note"', "PropertyField(\"To\"",
                            "PopUpMenu(", "MenuCommand("),
    }
    MIMIC_TITLES = {"globalview-mail": "mail"}

    def test_system_examples(self):  # C6, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "globalview" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        ids = [p["id"] for p in index]
        self.assertLess(ids.index("cde-calendar"), ids.index("globalview-desktop"))  # in the group's order
        self.assertLess(ids.index("globalview-mail"), ids.index("os2-desktop"))
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["globalview"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("screen", "none"))
                self.assertTrue(entry["title"].startswith("Xerox GlobalView 2.1: "), entry["title"])
                if entry["id"] in self.MIMIC_TITLES:
                    self.assertIn(self.MIMIC_TITLES[entry["id"]], entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="globalview", device="screen", chrome="none",
                                                    appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_no_shared_example_is_left_out(self):  # C5: every shared example in the pack's own forms
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        for entry in index:
            if "packs" in entry:
                continue
            with self.subTest(pattern=entry["id"]):
                self.assertNotIn("globalview", entry.get("omit", []))
                file = entry.get("variants", {}).get("globalview", entry["file"])
                src = (SHARED / "patterns" / file).read_text(encoding="utf-8")
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="globalview", device=entry.get("device", "desktop"),
                                                    appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_xerox_star_untouched(self):  # V1: xerox-star renders as before (no partial shared with it)
        css = (SHARED / "packs" / "xerox-star" / "pack.css").read_text(encoding="utf-8")
        self.assertNotIn("@import", css)
        self.assertNotIn("@import", self.css)

    def test_generated_reference(self):  # C8, V1
        ref = json.loads((SHARED / "reference" / "globalview.json").read_text(encoding="utf-8"))
        self.assertEqual(ref["trademarks"], self.NOTICE)
        page = (DOCS / "reference" / "globalview.md").read_text(encoding="utf-8")
        self.assertIn("GlobalView 2.1", page)

    def test_pack_page(self):  # C1-C4, C7, C8, R-PACK-008.C10
        page = (DOCS / "retro" / "globalview.md").read_text(encoding="utf-8")
        for pid in self.EXAMPLES:
            body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
            self.assertIn(body, page, pid)
        flat = " ".join(page.split())
        for needle in ("January 1996", "800 × 600", "1024 × 768", "no dark mode", "stand-in", "ViewPoint",
                       "message area", "PropertySheet", "ChoiceButtons", "read-only", "Edit", self.NOTICE):
            self.assertIn(needle, flat, needle)
        for mode in ("light", "dark"):  # every colour a token names, stated on the page
            for key, value in self.pack["tokens"][mode].items():
                for colour in re.findall(r"#[0-9a-fA-F]{6}\b", value):
                    self.assertIn(f"`{colour.lower()}`", page.lower(), f"{mode} {key}")
        self.assertIn("../history/research.md#viewpoint-and-globalview", page)
        for note in ("gv-new", "gv-notes", "gv-install", "gv-ws", "gv-tt", "gv-tm"):
            self.assertRegex(page, rf"\[\^{note}\]:")

    def test_history(self):  # C8, R-PACK-049 C2, C8, C10
        overview = (DOCS / "history" / "index.md").read_text(encoding="utf-8")
        row = next((line for line in overview.splitlines() if "../retro/globalview.md" in line), "")
        self.assertTrue(row.startswith("| 1996"), row)
        self.assertRegex(row, r"\[\^[\w-]+\]")
        self.assertIn("research.md#viewpoint-and-globalview", row)
        rows = overview.splitlines()
        self.assertIn("../retro/cde.md", rows[rows.index(row) - 1])
        self.assertIn("../retro/os2.md", rows[rows.index(row) + 1])
        era = (DOCS / "history" / "research.md").read_text(encoding="utf-8")
        section = era[era.index("### ViewPoint and GlobalView"):]
        section = section[:section.index("\n## ")]
        self.assertIn('pack="globalview"', section)
        self.assertIn("../retro/globalview.md", section)
        for needle in ("ViewPoint", "GlobalView", "Windows", "1990", "1996", "colour"):
            self.assertIn(needle, section, needle)
        self.assertRegex(section, r"\[\^[\w-]+\]")
        self.assertLess(era.index("## The Xerox Star"), era.index("### ViewPoint and GlobalView"))
        self.assertLess(era.index("### ViewPoint and GlobalView"), era.index("## The Apple Lisa"))


if __name__ == "__main__":
    unittest.main()
