"""The retro pack psion, R-PACK-051 TC-1; the shared checks are in retro_helpers.py.

Expected values are written by hand from the requirement's clauses and from the sources the pack page cites (the
Series 3a User Guide of July 1993 and its service manual, and screenshots of the Series 3a's screen), never read
back from the pack.
"""

import json
import re
import unittest

from tests.helpers import ROOT  # noqa: F401  (puts src on sys.path)
from tests.retro_helpers import SHARED, RetroPackChecks, _pack_json
from mockitdown import RenderOptions, render
from mockitdown.packs import PackRegistry


def _stylesheet():
    """The pack's stylesheet with the partials it shares with palm and newton (R-PACK-018.C9)."""
    return "\n".join((SHARED / "packs" / path).read_text(encoding="utf-8")
                     for path in ("psion/pack.css", "_partials/mono-handheld.css", "_partials/mono-handheld-2x.css"))

DOCS = ROOT / "examples" / "site" / "docs"
#: The eight application buttons between the Series 3a's screen and its keyboard, as the User Guide names them.
KEYS = ("System", "Data", "Word", "Agenda", "Time", "World", "Calc", "Sheet")


class PsionPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-051 TC-1: the Psion Series 3a (1993), its 480 x 160 greyscale screen at two points a pixel."""

    PACK = "psion"
    #: C4, C5: the elements the pack must define, with the role each is drawn through.
    ROLES = {"PsionScreen": "canvas", "SystemScreen": "hstack", "AppColumn": "vstack", "AppIcon": "label",
             "FileName": "text", "MoreArrow": "label", "StatusWindow": "vstack", "StatusView": "text",
             "Drives": "hstack", "StatusClock": "label", "InfoMessage": "text", "MenuBar": "toolbar",
             "MenuTitle": "menu", "MenuItem": "menuitem", "DialogButton": "button", "ChoiceList": "select",
             "TextEditor": "textfield", "NumberEditor": "textfield", "DateEditor": "textfield",
             "DataForm": "vstack", "DataField": "textfield", "DayView": "hstack", "DiaryPage": "card",
             "Slot": "hstack"}
    SAMPLED = ("PsionScreen", "SystemScreen", "AppColumn", "AppIcon", "FileName", "MoreArrow", "StatusWindow",
               "StatusView", "Drives", "StatusClock", "InfoMessage", "MenuBar", "MenuTitle", "DialogButton",
               "ChoiceList", "TextEditor", "NumberEditor", "DateEditor", "DataForm", "DataField", "DayView",
               "DiaryPage", "Slot")
    EXAMPLE_NEEDLES = ("PsionScreen", "SystemScreen", 'AppIcon("Agenda", icon: "agenda").running()',
                       'FileName("Diary").running()', 'FileName("Letter").selected()', "StatusWindow", "Drives()",
                       "StatusClock(", 'MoreArrow(icon: "arrow-right")')
    NOTICE = "Psion and Series 3a were trademarks of Psion PLC, which Motorola Solutions acquired in 2012."
    #: C3: the screen's grey, its black and the grey plane between, the case and the printed key row.
    LIGHT = {"paper": "#b2b2b2", "ink": "#000000", "lcd-1": "#595959", "bg": "#b2b2b2", "fg": "#000000",
             "case": "#595959", "silk-ink": "#b2b2b2"}
    DARK = {"paper": "#000000", "ink": "#b2b2b2", "lcd-1": "#595959", "bg": "#000000", "fg": "#b2b2b2",
            "case": "#595959", "silk-ink": "#b2b2b2"}

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("psion")
        cls.css = _stylesheet()

    def render(self, src):
        res = render(src, RenderOptions(pack="psion", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [], src)
        return res.html

    def test_identity_and_framework(self):  # C1
        self.assertEqual(self.pack["id"], "psion")
        self.assertEqual(self.pack["version"], "Psion Series 3a")
        for needle in ("Psion Series 3a", "SIBO", "EPOC16", "480 × 160"):
            self.assertIn(needle, self.pack["framework"])
        self.assertEqual(self.pack["modules"], ["Psion", "SIBO", "EPOC16"])
        self.assertTrue(PackRegistry().get("psion"))

    def test_import_selects_the_pack(self):  # C1
        for module in ("Psion", "SIBO", "EPOC16"):
            res = render(f'import {module}\nText("Hello")')
            self.assertIn('data-pack="psion"', res.html, module)
            self.assertEqual([str(d) for d in res.diagnostics], [], module)

    def test_label_and_group_place(self):  # C1, R-PACK-012.C10: first in Retro Mobile, before magic-cap (R-PACK-056.C1)
        from tools.pack_groups import LABELS, RETRO_MOBILE
        self.assertEqual(LABELS["psion"], "Psion Series 3a (1993)")
        self.assertEqual(list(RETRO_MOBILE[:2]), ["psion", "magic-cap"])
        index = json.loads((SHARED / "reference" / "index.json").read_text(encoding="utf-8"))
        mobile = next(g["packs"] for g in index["groups"] if g["title"] == "Retro Mobile")
        self.assertEqual(mobile[:2], ["psion", "magic-cap"])
        nav = (ROOT / "examples" / "site" / "mkdocs.yml").read_text(encoding="utf-8")
        self.assertIn("- Psion Series 3a (1993): packs/psion.md", nav)
        self.assertIn("- Psion Series 3a (1993): reference/psion.md", nav)

    def test_device_sizes_and_chrome(self):  # C2: the 480 x 160 screen at two points a pixel, every form
        self.assertEqual(self.pack["device"], "phone")
        for form in ("phone", "tablet", "desktop", "wide"):
            self.assertEqual(self.pack["sizes"][form], [960, 320], form)
            self.assertEqual(self.pack["chrome"][form], "none", form)

    def test_key_row_below_the_screen(self):  # C2: drawn by the stylesheet, outside the device size
        self.assertIn("--ps-keys", self.css)
        self.assertIn('.mkd-frame[data-chrome="none"]', self.css)
        self.assertIn("::after", self.css)
        self.assertIn("var(--mkd-silk-ink)", self.css)
        for key in ("system", "data", "word", "agenda", "time", "world", "calc", "sheet"):  # one glyph each
            self.assertIn(key, self.pack["glyphs"], key)
        self.assertIn("System, Data, Word, Agenda, Time, World, Calc, Sheet", self.pack["elements"]["PsionScreen"]["doc"])

    def test_light_tokens(self):  # C3
        self.assertEqual({k: self.pack["tokens"]["light"].get(k, "").lower() for k in self.LIGHT}, self.LIGHT)

    def test_dark_tokens_swap_the_screen(self):  # C3: the same greys, swapped
        self.assertEqual({k: self.pack["tokens"]["dark"].get(k, "").lower() for k in self.DARK}, self.DARK)

    def test_greys_only(self):  # C3, C6: every colour a screen token names is one of the three greys
        screen = {"#000000", "#595959", "#b2b2b2"}
        for mode in ("light", "dark"):
            for key, value in self.pack["tokens"][mode].items():
                if key in ("case", "silk", "silk-ink"):
                    continue
                for colour in re.findall(r"#[0-9a-fA-F]{6}\b", value):
                    self.assertIn(colour.lower(), screen, f"{mode} {key}")

    def test_period(self):  # C6, R-PACK-031.C1
        period = self.pack["period"]
        self.assertEqual(period["palette"], ["#000000", "#595959", "#b2b2b2"])
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "dither-palette")
        for core, own in (("doc", "word"), ("person", "data"), ("calendar", "agenda"), ("clock", "time"),
                          ("globe", "world"), ("number", "calc"), ("tablecells", "sheet"), ("gear", "system"),
                          ("folder", "file"), ("chevron.right", "arrow-right"), ("chevron.left", "arrow-left")):
            self.assertEqual(period["icons"].get(core), own, core)

    def test_logo_and_trademarks(self):  # C8, ADR-16: the notice, and no logo drawn
        self.assertEqual(self.pack["trademarks"], self.NOTICE)
        self.assertFalse([g for g in self.pack["glyphs"] if "logo" in g.lower()])

    def test_elements(self):  # C4, C5
        elements = self.pack["elements"]
        self.assertEqual({k: elements[k]["role"] for k in self.ROLES if k in elements}, self.ROLES)

    def test_system_screen(self):  # C4: columns of icons with their files, running in bold, the highlight bar
        html = self.render(self.pack["elements"]["PsionScreen"]["sample"])
        self.assertLess(html.index('data-el="SystemScreen"'), html.index('data-el="StatusWindow"'))
        self.assertGreaterEqual(html.count('data-el="AppColumn"'), 2)
        self.assertIn('data-el="StatusClock"', html)
        desktop = self.render((SHARED / "patterns" / "psion-desktop.mockitdown").read_text(encoding="utf-8"))
        self.assertIn('data-el="Drives"', desktop)
        for rule in ('[data-el="AppColumn"]', '[data-el="FileName"]', '[data-state="running"]',
                     '[data-selected="true"]', '[data-el="StatusWindow"]', '[data-el="MoreArrow"]'):
            self.assertIn(rule, self.css, rule)

    def test_menus_with_psion_key_shortcuts(self):  # C5: one open menu, Psion+letter at the right
        html = self.render(self.pack["elements"]["MenuBar"]["sample"])
        self.assertEqual(html.count('data-open="true"'), 1)
        self.assertIn('class="mkd-menuitem__shortcut">X<', html)
        self.assertIn("--ps-key", self.css)  # the Psion key's mark before the letter
        self.assertIn('[data-kind="shift"]', self.css)

    def test_dialog_lines_and_key_buttons(self):  # C5
        html = self.render('Dialog("Set font") {\n  ChoiceList("Font", value: "Swiss").selected()\n'
                           '  TextEditor("Name", text: "Letter")\n  NumberEditor("Size", text: "12")\n'
                           '  DateEditor("Date", text: "14/03/1995")\n  HStack { DialogButton("Cancel", key: "Esc");'
                           ' DialogButton("Set", key: "Enter") }\n}')
        for el in ("ChoiceList", "TextEditor", "NumberEditor", "DateEditor", "DialogButton"):
            self.assertIn(f'data-el="{el}"', html, el)
        self.assertIn('data-kind="Enter"', html)
        self.assertIn('data-kind="Esc"', html)
        self.assertIn("attr(data-kind)", self.css)

    #: C7, R-PACK-008.C10: the pack's own examples, in gallery order.
    EXAMPLES = ("psion-desktop", "psion-running", "psion-data")
    NEEDLES = {
        "psion-desktop": EXAMPLE_NEEDLES,
        "psion-running": ("DayView", "DiaryPage(", "Slot {", 'StatusView("Day").selected()',
                          'MenuTitle("Edit", open: true)', 'MenuItem("Find", shortcut: "F")', "StatusClock("),
        "psion-data": ("DataForm", 'DataField("Name"', ".selected()", 'Kbd("Tab")', "to save entry", "StatusWindow"),
    }
    MIMIC_TITLES = {"psion-running": "Agenda", "psion-data": "Data"}

    def test_system_examples(self):  # C7, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "psion" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        ids = [p["id"] for p in index]
        self.assertLess(ids.index("psion-data"), ids.index("newton-desktop"))  # in the group's order
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["psion"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("phone", "none"))
                self.assertTrue(entry["title"].startswith("Psion Series 3a: "), entry["title"])
                if entry["id"] in self.MIMIC_TITLES:
                    self.assertIn(self.MIMIC_TITLES[entry["id"]], entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="psion", device="phone", chrome="none",
                                                    appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_status_window_in_every_example(self):  # C4: EPOC's clock, visible in almost every application
        for pid in self.EXAMPLES:
            html = render((SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8"),
                          RenderOptions(pack="psion", device="phone", chrome="none")).html
            self.assertEqual(html.count('data-el="StatusWindow"'), 1, pid)
            self.assertEqual(html.count('data-el="StatusClock"'), 1, pid)

    def test_no_shared_example_is_left_out(self):  # C6: every shared example in the pack's own forms
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        for entry in index:
            if "packs" in entry:
                continue
            with self.subTest(pattern=entry["id"]):
                self.assertNotIn("psion", entry.get("omit", []))
                file = entry.get("variants", {}).get("psion", entry["file"])
                src = (SHARED / "patterns" / file).read_text(encoding="utf-8")
                res = render(src, RenderOptions(pack="psion", device=entry.get("device", "phone")))
                self.assertEqual([str(d) for d in res.diagnostics], [])
        admin = next(p for p in index if p["id"] == "admin-console")
        self.assertEqual(admin["variants"]["psion"], "admin-console-short.mockitdown")  # as built: a low screen

    def test_generated_reference(self):  # C9, V1
        ref = json.loads((SHARED / "reference" / "psion.json").read_text(encoding="utf-8"))
        self.assertEqual(ref["trademarks"], self.NOTICE)
        page = (DOCS / "reference" / "psion.md").read_text(encoding="utf-8")
        self.assertIn("Psion Series 3a", page)

    def test_pack_page(self):  # C2, C3, C9, R-PACK-008.C10
        page = (DOCS / "packs" / "psion.md").read_text(encoding="utf-8")
        for pid in ("psion-desktop", "psion-running", "psion-data"):
            body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
            self.assertIn(body, page, pid)
        for needle in ("480 × 160", "960 × 320", "no dark mode", self.NOTICE, ", ".join(KEYS)):
            self.assertIn(needle, page, needle)
        for mode in ("light", "dark"):  # every colour a token names, stated on the page
            for key, value in self.pack["tokens"][mode].items():
                for colour in re.findall(r"#[0-9a-fA-F]{6}\b", value):
                    self.assertIn(f"`{colour.lower()}`", page.lower(), f"{mode} {key}")
        self.assertIn("../history/handhelds.md#psion-and-the-series-3", page)
        self.assertRegex(page, r"\[\^ug\]")

    def test_history(self):  # C9, R-PACK-049 C2, C8, C10
        overview = (DOCS / "history" / "index.md").read_text(encoding="utf-8")
        row = next((line for line in overview.splitlines() if "../packs/psion.md" in line), "")
        self.assertTrue(row.startswith("| 1993"), row)
        self.assertRegex(row, r"\[\^[\w-]+\]")
        self.assertIn("handhelds.md#psion-and-the-series-3", row)
        era = (DOCS / "history" / "handhelds.md").read_text(encoding="utf-8")
        section = era[era.index("## Psion and the Series 3"):]
        section = section[:section.index("\n## ")]
        self.assertIn('pack="psion"', section)
        self.assertIn("../packs/psion.md", section)
        self.assertIn("Organiser", section)
        self.assertRegex(section, r"\[\^[\w-]+\]")
        # before the Newton, as it came before it
        self.assertLess(era.index("## Psion and the Series 3"), era.index("## The Apple Newton"))


if __name__ == "__main__":
    unittest.main()
