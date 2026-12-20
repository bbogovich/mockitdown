"""The retro pack ms-bob, R-PACK-057 TC-1; the shared checks are in retro_helpers.py.

Expected values are written by hand from the requirement's clauses and from the sources the pack page cites
(Microsoft's support lifecycle list of obsolete products, Bob 1.00a's README of 16 August 1995, the New York Times of
17 January 1995, PC World's "The Bob Chronicles" and the screenshots of Nathan Lineback's Toasty Tech pages, measured),
never read back from the pack.
"""

import json
import re
import unittest

from tests.helpers import ROOT  # noqa: F401  (puts src on sys.path)
from tests.retro_helpers import SHARED, RetroPackChecks, _pack_json
from mockitdown import RenderOptions, render
from mockitdown.packs import PackRegistry

DOCS = ROOT / "examples" / "site" / "docs"
#: C5: the 216 colours of the colour cube the screenshots' pictures are drawn in, each channel one of these.
CUBE = ("00", "31", "63", "9c", "ce", "ff")


class MsBobPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-057 TC-1: Microsoft Bob 1.0 (1995), its rooms, its guide and its programs, 640 x 480 in 256 colours."""

    PACK = "ms-bob"
    #: C3: the elements the pack must define, with the role each is drawn through.
    ROLES = {"Room": "canvas", "RoomObject": "label", "Ornament": "label", "Guide": "label", "GuideBalloon": "card",
             "BalloonOption": "button", "BalloonButton": "button", "ExitSign": "button", "ProgramScreen": "canvas",
             "BalloonBar": "card", "StyleButton": "button", "LetterPage": "card", "CalendarBook": "card",
             "BookTabs": "hstack", "DayLine": "hstack", "AccountBook": "card", "CheckForm": "card",
             "CheckField": "textfield", "ShelfButton": "button", "AddressBook": "card", "FrontDoor": "canvas",
             "DoorKnocker": "button"}
    SAMPLED = tuple(ROLES)
    EXAMPLE_NEEDLES = ("Room {", 'RoomObject("Letter Writer"', 'RoomObject("Calendar"', ".wall()", "GuideBalloon(",
                       "BalloonOption(", 'Guide("Tilly")', "ExitSign(", ".names()")
    NOTICE = ("Microsoft is a trademark of the Microsoft group of companies. Microsoft Bob was a product of Microsoft "
              "Corporation; Microsoft's current trademark list does not include Bob.")
    #: C3: the colours measured in the Toasty Tech screenshots of Bob 1.0 (the balloon, the family room's wall,
    #: trim and floor, the guide's ledge, the exit sign, the front door, the calendar's blue and the check's tints).
    LIGHT = {"balloon": "#ffffce", "ink": "#000000", "wall": "#ce6331", "trim": "#ffce63", "trim-2": "#ff9c31",
             "floor": "#ce9c31", "wood": "#ce9c63", "sky": "#639cff", "rug": "#63639c", "leaf": "#639c63",
             "ledge": "#310000", "exit": "#630031", "door": "#ce0031", "door-dark": "#9c0000",
             "calendar-bg": "#003163", "check": "#ceffff", "check-2": "#ceffce", "gold": "#ffce31",
             "gold-dark": "#ce9c31"}
    #: C4: the room at night, every colour one step down the cube (written out for the main ones); the guide's
    #: ledge stays dark red, so the guide's black outline does not vanish into a black plate.
    DARK = {"balloon": "#cece9c", "ink": "#000000", "wall": "#9c3100", "floor": "#9c6300", "ledge": "#310000",
            "door": "#9c0000", "calendar-bg": "#000031", "paper": "#cecece"}

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("ms-bob")
        cls.css = (SHARED / "packs" / "ms-bob" / "pack.css").read_text(encoding="utf-8")

    def render(self, src, **options):
        res = render(src, RenderOptions(pack="ms-bob", device=options.pop("device", "fit"), **options))
        self.assertEqual([str(d) for d in res.diagnostics], [], src)
        return res.html

    def test_identity_and_framework(self):  # C1
        self.assertEqual(self.pack["id"], "ms-bob")
        self.assertEqual(self.pack["version"], "Microsoft Bob 1.0")
        for needle in ("Microsoft Bob 1.0", "social interface", "guide", "letter writer", "front door"):
            self.assertIn(needle, self.pack["framework"])
        self.assertEqual(self.pack["modules"], ["MicrosoftBob", "Bob"])
        self.assertEqual(self.pack["name"], "Microsoft Bob (1995)")
        self.assertTrue(PackRegistry().get("ms-bob"))

    def test_import_selects_the_pack(self):  # C1, V1
        for module in ("MicrosoftBob", "Bob"):
            res = render(f'import {module}\nText("Hello")')
            self.assertIn('data-pack="ms-bob"', res.html, module)
            self.assertEqual([str(d) for d in res.diagnostics], [], module)

    def test_label_and_group_place(self):  # C1, R-PACK-008.C9: 1995 (10 March), after irix (1993), before win95 (August)
        from tools.pack_groups import RETRO
        self.assertEqual(RETRO[RETRO.index("irix") + 1], "ms-bob")
        self.assertEqual(RETRO[RETRO.index("ms-bob") + 1], "win95")
        index = json.loads((SHARED / "reference" / "index.json").read_text(encoding="utf-8"))
        retro = next(g["packs"] for g in index["groups"] if g["title"] == "Retro")
        self.assertEqual(retro[retro.index("irix") + 1], "ms-bob")
        self.assertEqual(retro[retro.index("ms-bob") + 1], "win95")
        nav = (ROOT / "examples" / "site" / "mkdocs.yml").read_text(encoding="utf-8")
        self.assertIn("- Microsoft Bob (1995): retro/ms-bob.md", nav)
        self.assertIn("- Microsoft Bob (1995): reference/ms-bob.md", nav)
        self.assertLess(nav.index("retro/irix.md"), nav.index("retro/ms-bob.md"))
        self.assertLess(nav.index("retro/ms-bob.md"), nav.index("retro/win95.md"))

    def test_device_sizes_and_chrome(self):  # C2: the 640 x 480 screen on every device, no window chrome
        self.assertEqual(self.pack["device"], "desktop")
        for device in ("desktop", "wide", "tablet", "screen", "phone"):
            with self.subTest(device=device):
                self.assertEqual(self.pack["sizes"][device], [640, 480])
                self.assertEqual(self.pack["chrome"][device], "none")

    def test_light_tokens(self):  # C3
        self.assertEqual({k: self.pack["tokens"]["light"].get(k, "").lower() for k in self.LIGHT}, self.LIGHT)

    def test_dark_tokens_dim_the_room(self):  # C4: one step down the cube, black stays black
        self.assertEqual({k: self.pack["tokens"]["dark"].get(k, "").lower() for k in self.DARK}, self.DARK)
        down = {b: CUBE[max(i - 1, 0)] for i, b in enumerate(CUBE)}
        for key, value in self.pack["tokens"]["light"].items():
            m = re.fullmatch(r"#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})", value.lower())
            if not m or key == "ledge":  # the guide's plate keeps its dark red (DARK above)
                continue
            with self.subTest(token=key):
                self.assertEqual(self.pack["tokens"]["dark"][key].lower(), "#" + "".join(down[c] for c in m.groups()))

    def test_period(self):  # C5, R-PACK-031.C1: 256 colours, the cube's 216 the palette
        period = self.pack["period"]
        self.assertEqual(len(period["palette"]), 216)
        self.assertEqual({c.lower() for c in period["palette"]},
                         {f"#{r}{g}{b}" for r in CUBE for g in CUBE for b in CUBE})
        self.assertEqual(period["iconFallback"], "text")
        for core in ("calendar", "doc", "envelope", "person", "dollarsign", "globe", "clock", "house"):
            self.assertIn(period["icons"].get(core), self.pack["glyphs"], core)
        for mode in ("light", "dark"):  # every token colour one of the cube's
            for key, value in self.pack["tokens"][mode].items():
                for colour in re.findall(r"#[0-9a-fA-F]{6}\b", value):
                    with self.subTest(mode=mode, token=key):
                        self.assertIn(colour.lower(), {c.lower() for c in period["palette"]})

    def test_glyphs_are_the_packs_own(self):  # C5, ADR-16: drawn for the pack, 16 x 16, nothing embedded
        for name in ("teapot", "letter", "calendar", "checkbook", "addressbook", "household", "door", "knocker"):
            self.assertIn(name, self.pack["glyphs"], name)
        for name, body in self.pack["glyphs"].items():
            with self.subTest(glyph=name):
                self.assertNotRegex(body, r"<image|href=|data:")

    def test_no_logo_and_trademarks(self):  # C7, ADR-16: no smiling face, no Microsoft logo, none of Bob's guides
        self.assertEqual(self.pack["trademarks"], self.NOTICE)
        names = list(self.pack["glyphs"]) + list(self.pack["elements"])
        self.assertFalse([n for n in names if re.search(r"[Ll]ogo|[Ss]mil|[Rr]over|[Dd]og", n)], names)
        self.assertNotIn("Rover", json.dumps(self.pack["elements"]))

    def test_font_is_a_stand_in(self):  # C3 as built: no font copied or downloaded; Bob's balloons used Times New Roman
        fonts = " ".join(v for k, v in self.pack["tokens"]["light"].items() if k.startswith("font"))
        self.assertIn("Times New Roman", fonts)
        self.assertNotIn("Comic Sans", fonts)
        self.assertNotIn("@font-face", self.css)

    def test_elements(self):  # C3, C5
        elements = self.pack["elements"]
        self.assertEqual({k: elements[k]["role"] for k in self.ROLES if k in elements}, self.ROLES)

    def test_guide_is_the_packs_own(self):  # C3, SRC-37#reading: a character of the pack's own invention
        self.assertEqual(self.pack["elements"]["Guide"]["defaults"]["icon"], "teapot")
        self.assertIn("own", self.pack["elements"]["Guide"]["doc"])
        html = self.render('Guide("Tilly")')
        self.assertIn('data-icon="ms-bob:teapot"', html)

    def test_room_names_and_balloon(self):  # C3: names shown as F1 showed them; the balloon's choices are buttons
        html = self.render(self.pack["elements"]["Room"]["sample"])
        self.assertIn('data-kind="names"', html)
        self.assertIn('data-kind="wall"', html)
        for rule in ('.mkd-canvas[data-el="Room"][data-kind="names"]', "visibility: hidden", "var(--mkd-balloon)",
                     "var(--mkd-ledge)"):
            self.assertIn(rule, self.css, rule)
        html = self.render(self.pack["elements"]["GuideBalloon"]["sample"])
        self.assertRegex(html, r'class="mkd-button[^"]*"[^>]*data-el="BalloonOption"|data-el="BalloonOption"[^>]*class="mkd-button')
        html = self.render('BalloonButton("Cancel", variant: "cancel")')
        self.assertIn('data-variant="cancel"', html)

    def test_programs(self):  # C3: the letter writer, the calendar, the checkbook, the address book, the front door
        for name, needle in (("LetterPage", "Dear Ben,"), ("CalendarBook", "Dentist"), ("CheckForm", "Pay to"),
                             ("AddressBook", "Ben Okafor"), ("FrontDoor", 'data-el="DoorKnocker"')):
            with self.subTest(element=name):
                self.assertIn(needle, self.render(self.pack["elements"][name]["sample"]))
        self.assertEqual(self.pack["elements"]["DoorKnocker"]["defaults"]["icon"], "knocker")

    #: C6, R-PACK-008.C10: the pack's own examples, in gallery order.
    EXAMPLES = ("ms-bob-desktop", "ms-bob-running", "ms-bob-front-door")
    NEEDLES = {
        "ms-bob-desktop": EXAMPLE_NEEDLES,
        "ms-bob-running": ("ProgramScreen {", "LetterPage(", "BalloonBar(", "StyleButton(", "BalloonOption(",
                           'Guide("Tilly")', "ExitSign("),
        "ms-bob-front-door": ("FrontDoor {", "DoorKnocker(", "GuideBalloon(", "BalloonOption(", 'Guide("Tilly")'),
    }

    def test_system_examples(self):  # C6, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "ms-bob" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        ids = [p["id"] for p in index]
        self.assertLess(ids.index("ms-bob-front-door"), ids.index("win95-desktop"))  # in the group's order
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["ms-bob"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("desktop", "none"))
                self.assertTrue(entry["title"].startswith("Microsoft Bob: "), entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="ms-bob", device="desktop", chrome="none",
                                                    appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_no_shared_example_is_left_out(self):  # C5: every shared example in the pack's own forms
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        for entry in index:
            if "packs" in entry:
                continue
            with self.subTest(pattern=entry["id"]):
                self.assertNotIn("ms-bob", entry.get("omit", []))
                file = entry.get("variants", {}).get("ms-bob", entry["file"])
                src = (SHARED / "patterns" / file).read_text(encoding="utf-8")
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="ms-bob", device=entry.get("device", "desktop"),
                                                    appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_generated_reference(self):  # C8, V1
        ref = json.loads((SHARED / "reference" / "ms-bob.json").read_text(encoding="utf-8"))
        self.assertEqual(ref["trademarks"], self.NOTICE)
        page = (DOCS / "reference" / "ms-bob.md").read_text(encoding="utf-8")
        self.assertIn("Microsoft Bob 1.0", page)

    def test_pack_page(self):  # C1-C5, C7, C8, R-PACK-008.C10
        page = (DOCS / "retro" / "ms-bob.md").read_text(encoding="utf-8")
        for pid in self.EXAMPLES:
            body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
            self.assertIn(body, page, pid)
        flat = " ".join(page.split())
        for needle in ("10 March 1995", "31 March 1995", "640 × 480", "256 colours", "no dark mode", "stand-in",
                       "Times New Roman", "teapot", "Rover", "F1", "knocker", "RoomObject", "GuideBalloon",
                       self.NOTICE):
            self.assertIn(needle, flat, needle)
        for mode in ("light", "dark"):  # every colour a token names, stated on the page
            for key, value in self.pack["tokens"][mode].items():
                for colour in re.findall(r"#[0-9a-fA-F]{6}\b", value):
                    self.assertIn(f"`{colour.lower()}`", page.lower(), f"{mode} {key}")
        self.assertIn("../history/mainstream-desktop.md#microsoft-bob-and-the-social-interface", page)
        for note in ("lifecycle", "readme", "nyt95", "pcw", "toasty"):
            self.assertRegex(page, rf"\[\^{note}\]:")

    def test_history(self):  # C8, R-PACK-049 C2, C8, C10
        overview = (DOCS / "history" / "index.md").read_text(encoding="utf-8")
        row = next((line for line in overview.splitlines() if "../retro/ms-bob.md" in line), "")
        self.assertTrue(row.startswith("| 1995"), row)
        self.assertRegex(row, r"\[\^[\w-]+\]")
        self.assertIn("mainstream-desktop.md#microsoft-bob-and-the-social-interface", row)
        rows = overview.splitlines()
        self.assertIn("../retro/irix.md", rows[rows.index(row) - 1])
        self.assertIn("../retro/win95.md", rows[rows.index(row) + 1])
        era = (DOCS / "history" / "mainstream-desktop.md").read_text(encoding="utf-8")
        section = era[era.index("## Microsoft Bob and the social interface"):]
        section = section[:section.index("\n## ")]
        self.assertIn('pack="ms-bob"', section)
        self.assertIn("../retro/ms-bob.md", section)
        for needle in ("social interface", "Windows 3.1", "guide", "Office Assistant", "1995", "Melinda French"):
            self.assertIn(needle, section, needle)
        self.assertRegex(section, r"\[\^[\w-]+\]")
        self.assertLess(era.index("## IRIX and Indigo Magic"), era.index("## Microsoft Bob and the social interface"))
        self.assertLess(era.index("## Microsoft Bob and the social interface"), era.index("## Windows 95"))


if __name__ == "__main__":
    unittest.main()
