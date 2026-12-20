"""The retro pack magic-cap, R-PACK-056 TC-1; the shared checks are in retro_helpers.py.

Expected values are written by hand from the requirement's clauses and from the sources the pack page cites
(General Magic's annual report for 1996, Sony's Magic Link PIC-1000 User's Guide of 1994 and MacTech's "Making
Magic" of May 1995), never read back from the pack.
"""

import json
import re
import unittest

from tests.helpers import ROOT  # noqa: F401  (puts src on sys.path)
from tests.retro_helpers import SHARED, RetroPackChecks, _pack_json
from mockitdown import RenderOptions, render
from mockitdown.packs import PackRegistry

DOCS = ROOT / "examples" / "site" / "docs"
#: The control bar from left to right, as MacTech's "Making Magic" names it (the out box sits on the desk).
TOOLS = ("Desk", "Stamper", "Magic lamp", "Tote bag", "Tool holder", "Keyboard", "Trash truck")
#: The screen's four levels of grey, the pack's own evenly spaced values (the sources give the count only).
GREYS = ["#000000", "#555555", "#aaaaaa", "#ffffff"]


class MagicCapPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-056 TC-1: Magic Cap 1.0 (1994) on the Magic Link, its 480 x 320 four-grey screen at two points a pixel."""

    PACK = "magic-cap"
    #: C3: the elements the pack must define, with the role each is drawn through.
    ROLES = {"MagicCapScreen": "canvas", "NameBar": "hstack", "SceneName": "label", "Destination": "label",
             "ControlBar": "hstack", "Tool": "label", "Desk": "hstack", "DeskObject": "label",
             "Hallway": "hstack", "Door": "label", "Downtown": "hstack", "Building": "label",
             "SceneArrow": "label", "Drawer": "card", "Stamp": "label", "LessonBox": "card",
             "MagicButton": "button", "StopButton": "button", "Window": "card", "NameCard": "card",
             "CardField": "textfield", "LetterTabs": "hstack", "ButtonColumn": "vstack", "MessageRow": "hstack",
             "PostCard": "card", "MagicSwitch": "toggle"}
    SAMPLED = tuple(ROLES)
    EXAMPLE_NEEDLES = ("MagicCapScreen", "NameBar", 'SceneName("Desk")', 'Destination("Hallway")', "Desk {",
                       'DeskObject("In box", icon: "inbox").wall()', 'DeskObject("Phone", icon: "phone")',
                       "ControlBar", 'Tool("Stamper", icon: "stamper")')
    NOTICE = ("Magic Cap and General Magic were trademarks of General Magic, Inc., which was wound up in bankruptcy "
              "from December 2002; in 2000 Icras, Inc. named Magic Cap among its own trademarks. No current owner "
              "is known.")
    #: C3: white paper and black ink, the two greys between.
    LIGHT = {"paper": "#ffffff", "ink": "#000000", "lcd-1": "#aaaaaa", "lcd-2": "#555555", "bg": "#ffffff",
             "fg": "#000000"}
    #: C4: the screen inverted.
    DARK = {"paper": "#000000", "ink": "#ffffff", "lcd-1": "#555555", "lcd-2": "#aaaaaa", "bg": "#000000",
            "fg": "#ffffff"}

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("magic-cap")
        cls.css = (SHARED / "packs" / "magic-cap" / "pack.css").read_text(encoding="utf-8")

    def render(self, src):
        res = render(src, RenderOptions(pack="magic-cap", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [], src)
        return res.html

    def test_identity_and_framework(self):  # C1
        self.assertEqual(self.pack["id"], "magic-cap")
        self.assertEqual(self.pack["version"], "Magic Cap 1.0")
        for needle in ("Magic Cap 1.0", "General Magic", "Magic Link", "Envoy", "480 × 320"):
            self.assertIn(needle, self.pack["framework"])
        self.assertEqual(self.pack["modules"], ["MagicCap", "GeneralMagic"])
        self.assertEqual(self.pack["name"], "Magic Cap 1.0 (1994)")
        self.assertTrue(PackRegistry().get("magic-cap"))

    def test_import_selects_the_pack(self):  # C1, V1
        for module in ("MagicCap", "GeneralMagic"):
            res = render(f'import {module}\nText("Hello")')
            self.assertIn('data-pack="magic-cap"', res.html, module)
            self.assertEqual([str(d) for d in res.diagnostics], [], module)

    def test_label_and_group_place(self):  # C1, R-PACK-012.C10: September 1994, after psion (1993), before newton
        from tools.pack_groups import LABELS, RETRO_MOBILE
        self.assertEqual(LABELS["magic-cap"], "Magic Cap 1.0 (1994)")
        self.assertEqual(list(RETRO_MOBILE[:3]), ["psion", "magic-cap", "newton"])
        index = json.loads((SHARED / "reference" / "index.json").read_text(encoding="utf-8"))
        mobile = next(g["packs"] for g in index["groups"] if g["title"] == "Retro Mobile")
        self.assertEqual(mobile[:3], ["psion", "magic-cap", "newton"])
        nav = (ROOT / "examples" / "site" / "mkdocs.yml").read_text(encoding="utf-8")
        self.assertIn("- Magic Cap 1.0 (1994): packs/magic-cap.md", nav)
        self.assertIn("- Magic Cap 1.0 (1994): reference/magic-cap.md", nav)
        self.assertLess(nav.index("packs/psion.md"), nav.index("packs/magic-cap.md"))
        self.assertLess(nav.index("packs/magic-cap.md"), nav.index("packs/newton.md"))

    def test_device_sizes_and_chrome(self):  # C2: the 480 x 320 screen at two points a pixel, every form
        self.assertEqual(self.pack["device"], "phone")
        for form in ("phone", "tablet", "desktop", "wide"):
            self.assertEqual(self.pack["sizes"][form], [960, 640], form)
            self.assertEqual(self.pack["chrome"][form], "none", form)

    def test_light_tokens(self):  # C3
        self.assertEqual({k: self.pack["tokens"]["light"].get(k, "").lower() for k in self.LIGHT}, self.LIGHT)

    def test_dark_tokens_invert_the_screen(self):  # C4: every grey turned round
        self.assertEqual({k: self.pack["tokens"]["dark"].get(k, "").lower() for k in self.DARK}, self.DARK)
        turned = dict(zip(GREYS, reversed(GREYS)))
        for key, value in self.pack["tokens"]["light"].items():
            light = re.findall(r"#[0-9a-fA-F]{6}\b", value)
            with self.subTest(token=key):
                self.assertEqual(re.findall(r"#[0-9a-fA-F]{6}\b", self.pack["tokens"]["dark"][key].lower()),
                                 [turned[c.lower()] for c in light])

    def test_greys_only(self):  # C2, C5: every colour a token names is one of the four greys
        for mode in ("light", "dark"):
            for key, value in self.pack["tokens"][mode].items():
                for colour in re.findall(r"#[0-9a-fA-F]{6}\b", value):
                    self.assertIn(colour.lower(), GREYS, f"{mode} {key}")

    def test_period(self):  # C5, R-PACK-031.C1
        period = self.pack["period"]
        self.assertEqual(period["palette"], GREYS)
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "dither-palette")
        for core, own in (("envelope", "postcard"), ("tray", "inbox"), ("paperplane", "outbox"), ("phone", "phone"),
                          ("calendar", "datebook"), ("person", "cards"), ("note.text", "notebook"),
                          ("folder", "cabinet"), ("trash", "truck"), ("keyboard", "keys"), ("house", "desk"),
                          ("clock", "clock"), ("chevron.right", "arrow-right"), ("chevron.left", "arrow-left")):
            self.assertEqual(period["icons"].get(core), own, core)
        self.assertNotIn("magnifyingglass", period["icons"])  # a search field shows no magnifier (R-PACK-031.C5)
        for glyph in ("desk", "stamper", "lamp", "tote", "toolbox", "keys", "truck", "hand", "door", "building"):
            self.assertIn(glyph, self.pack["glyphs"], glyph)

    def test_no_logo_and_trademarks(self):  # C7, ADR-16: the notice, and no logo or rabbit drawn
        self.assertEqual(self.pack["trademarks"], self.NOTICE)
        names = list(self.pack["glyphs"]) + list(self.pack["elements"])
        self.assertFalse([n for n in names if re.search(r"[Ll]ogo|[Rr]abbit|[Hh]at$", n)], names)

    def test_font_is_a_stand_in(self):  # C5, ADR-16: no font of Magic Cap's copied or downloaded
        fonts = " ".join(v for k, v in self.pack["tokens"]["light"].items() if k.startswith("font"))
        self.assertIn("Geneva", fonts)
        self.assertNotIn("@font-face", self.css)
        self.assertNotIn("url(http", self.css)

    def test_elements(self):  # C3
        elements = self.pack["elements"]
        self.assertEqual({k: elements[k]["role"] for k in self.ROLES if k in elements}, self.ROLES)

    def test_name_bar(self):  # C3: the scene's name after the circled question mark, the date, the way back
        html = self.render(self.pack["elements"]["NameBar"]["sample"])
        self.assertLess(html.index('data-el="SceneName"'), html.index('data-el="Destination"'))
        self.assertIn('[data-el="SceneName"] > .mkd-label__title::before', self.css)
        self.assertIn("border-radius: 50%", self.css)
        self.assertIn('content: "?"', self.css)

    def test_control_bar_tools_in_order(self):  # C3 as built: the tools MacTech names, left to right
        self.assertIn(", ".join(TOOLS), self.pack["elements"]["ControlBar"]["doc"])
        src = (SHARED / "patterns" / "magic-cap-desktop.mockitdown").read_text(encoding="utf-8")
        found = [src.index(f'Tool("{name}"') for name in TOOLS]
        self.assertEqual(found, sorted(found))
        html = self.render(src)
        self.assertEqual(html.count('data-el="Tool"'), len(TOOLS))

    def test_scenes(self):  # C3: the desk, the hallway and downtown, with their objects
        desk = self.render((SHARED / "patterns" / "magic-cap-desktop.mockitdown").read_text(encoding="utf-8"))
        self.assertGreaterEqual(desk.count('data-el="DeskObject"'), 8)
        self.assertIn('data-kind="wall"', desk)
        hall = self.render((SHARED / "patterns" / "magic-cap-hallway.mockitdown").read_text(encoding="utf-8"))
        self.assertGreaterEqual(hall.count('data-el="Door"'), 4)
        self.assertIn('data-el="SceneArrow"', hall)
        self.assertIn('data-el="LessonBox"', hall)
        self.assertIn('data-el="StopButton"', hall)
        town = self.render(self.pack["elements"]["Downtown"]["sample"])
        self.assertGreaterEqual(town.count('data-el="Building"'), 2)
        for rule in ('[data-el="Desk"]', '[data-el="Hallway"]', '[data-el="Downtown"]', '[data-kind="wall"]',
                     '[data-el="Door"]', '[data-el="Building"]', '[data-el="StopButton"]'):
            self.assertIn(rule, self.css, rule)

    def test_window_and_drawer(self):  # C3: a window's close box at its top right, a tool's drawer above the bar
        html = self.render(self.pack["elements"]["Window"]["sample"])
        self.assertIn('data-el="Window"', html)
        self.assertIn('[data-el="Window"] > .mkd-card__header::after', self.css)
        running = self.render((SHARED / "patterns" / "magic-cap-running.mockitdown").read_text(encoding="utf-8"))
        self.assertEqual(running.count('data-el="Drawer"'), 1)
        self.assertGreaterEqual(running.count('data-el="Stamp"'), 4)
        self.assertIn('data-el="PostCard"', running)
        self.assertIn('data-el="ButtonColumn"', running)

    #: C6, R-PACK-008.C10: the pack's own examples, in gallery order.
    EXAMPLES = ("magic-cap-desktop", "magic-cap-running", "magic-cap-hallway")
    NEEDLES = {
        "magic-cap-desktop": EXAMPLE_NEEDLES,
        "magic-cap-running": ('SceneName("Postcard")', "PostCard(", 'Drawer("Stamps")', "Stamp(",
                              'Tool("Stamper", icon: "stamper").selected()', "ButtonColumn", "MagicButton("),
        "magic-cap-hallway": ('SceneName("Hallway")', 'Door("Library"', 'Door("Storeroom"', "SceneArrow(",
                              "LessonBox(", "StopButton(", "step 2 of 4"),
    }
    MIMIC_TITLES = {"magic-cap-running": "postcard", "magic-cap-hallway": "hallway"}

    def test_system_examples(self):  # C6, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "magic-cap" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        ids = [p["id"] for p in index]
        self.assertLess(ids.index("psion-data"), ids.index("magic-cap-desktop"))  # in the group's order
        self.assertLess(ids.index("magic-cap-hallway"), ids.index("newton-desktop"))
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["magic-cap"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("phone", "none"))
                self.assertTrue(entry["title"].startswith("Magic Cap: "), entry["title"])
                if entry["id"] in self.MIMIC_TITLES:
                    self.assertIn(self.MIMIC_TITLES[entry["id"]], entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="magic-cap", device="phone", chrome="none",
                                                    appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_name_bar_and_control_bar_in_every_example(self):  # C3: the top line and the tools on every scene
        for pid in self.EXAMPLES:
            html = render((SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8"),
                          RenderOptions(pack="magic-cap", device="phone", chrome="none")).html
            self.assertEqual(html.count('data-el="NameBar"'), 1, pid)
            self.assertEqual(html.count('data-el="ControlBar"'), 1, pid)

    def test_no_shared_example_is_left_out(self):  # C5: every shared example in the pack's own forms
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        for entry in index:
            if "packs" in entry:
                continue
            with self.subTest(pattern=entry["id"]):
                self.assertNotIn("magic-cap", entry.get("omit", []))
                file = entry.get("variants", {}).get("magic-cap", entry["file"])
                src = (SHARED / "patterns" / file).read_text(encoding="utf-8")
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="magic-cap", device=entry.get("device", "phone"),
                                                    appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_no_partial(self):  # R-PACK-018.C9: no built pack shares Magic Cap's look
        self.assertNotIn("@import", self.css)

    def test_generated_reference(self):  # C8, V1
        ref = json.loads((SHARED / "reference" / "magic-cap.json").read_text(encoding="utf-8"))
        self.assertEqual(ref["trademarks"], self.NOTICE)
        page = (DOCS / "reference" / "magic-cap.md").read_text(encoding="utf-8")
        self.assertIn("Magic Cap 1.0", page)

    def test_pack_page(self):  # C1-C4, C7, C8, R-PACK-008.C10
        page = (DOCS / "packs" / "magic-cap.md").read_text(encoding="utf-8")
        for pid in self.EXAMPLES:
            body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
            self.assertIn(body, page, pid)
        flat = " ".join(page.split())
        for needle in ("September 1994", "480 × 320", "960 × 640", "four levels of grey", "no dark mode",
                       "stand-in", ", ".join(TOOLS), self.NOTICE):
            self.assertIn(needle, flat, needle)
        for mode in ("light", "dark"):  # every colour a token names, stated on the page
            for key, value in self.pack["tokens"][mode].items():
                for colour in re.findall(r"#[0-9a-fA-F]{6}\b", value):
                    self.assertIn(f"`{colour.lower()}`", page.lower(), f"{mode} {key}")
        self.assertIn("../history/handhelds.md#general-magic-and-magic-cap", page)
        for note in ("gm-10k", "sony-guide", "mactech", "icras"):
            self.assertRegex(page, rf"\[\^{note}\]:")

    def test_history(self):  # C8, R-PACK-049 C2, C8, C10
        overview = (DOCS / "history" / "index.md").read_text(encoding="utf-8")
        row = next((line for line in overview.splitlines() if "../packs/magic-cap.md" in line), "")
        self.assertTrue(row.startswith("| 1994"), row)
        self.assertRegex(row, r"\[\^[\w-]+\]")
        self.assertIn("handhelds.md#general-magic-and-magic-cap", row)
        rows = overview.splitlines()
        self.assertIn("../packs/psion.md", rows[rows.index(row) - 1])
        self.assertIn("../packs/newton.md", rows[rows.index(row) + 1])
        era = (DOCS / "history" / "handhelds.md").read_text(encoding="utf-8")
        section = era[era.index("## General Magic and Magic Cap"):]
        section = section[:section.index("\n## ")]
        self.assertIn('pack="magic-cap"', section)
        self.assertIn("../packs/magic-cap.md", section)
        for needle in ("Apple", "Telescript", "Desk", "Hallway", "Downtown", "Magic Link", "Envoy"):
            self.assertIn(needle, section, needle)
        self.assertRegex(section, r"\[\^[\w-]+\]")
        self.assertNotIn("It has no pack", section)
        # in the order the systems appeared: after the Simon, before the first Palm
        self.assertLess(era.index("## The IBM Simon"), era.index("## General Magic and Magic Cap"))
        self.assertLess(era.index("## General Magic and Magic Cap"), era.index("## Palm OS and Graffiti"))


if __name__ == "__main__":
    unittest.main()
