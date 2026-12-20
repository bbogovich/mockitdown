"""The retro pack openstep, R-PACK-050 TC-1; the shared checks are in retro_helpers.py.

Expected values are written by hand from the requirement's clauses and from the sources the pack page cites
(OPENSTEP 4.2's NSColor reference and screenshots of OPENSTEP 4.2 on a colour display), never read back from
the pack.
"""

import json
import re
import unittest

from tests.helpers import ROOT  # noqa: F401  (puts src on sys.path)
from tests.retro_helpers import SHARED, RetroPackChecks, _pack_json
from mockitdown import RenderOptions, render

#: The MegaPixel display's four greys: OPENSTEP drew its frames, menus and controls in them on a colour display (C4).
GREYS = {"#000000", "#555555", "#aaaaaa", "#ffffff"}
HEX = re.compile(r"#[0-9a-fA-F]{6}\b")


def _structure(html: str) -> list[str]:
    """The element tree of a rendering without what a pack may draw differently: SVG content (glyphs and the
    imagery filter), inline styles, the label and the period's imagery."""
    html = re.sub(r'<svg class="mkd-imagery".*?</svg>', "", html, flags=re.S)  # the dither of nextstep's period
    html = re.sub(r"<svg\b.*?</svg>", "<svg>", html, flags=re.S)
    out = []
    for tag, attrs in re.findall(r"<([a-z][a-z0-9-]*)([^>]*)>", html):
        keep = re.findall(r'\b(class|data-el|data-variant|data-role|role)="([^"]*)"', attrs)
        out.append(tag + "".join(f" {k}={v}" for k, v in keep))
    return out


class OpenstepPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-050 TC-1: OPENSTEP 4.2 for Mach on a colour display, beside the greyscale nextstep."""

    PACK = "openstep"
    SAMPLED = ("Dock", "DockTile", "CategoryTile")
    EXAMPLE_NEEDLES = ('Menu("Workspace")', 'Window("File Viewer")', "Shelf {", "available on hard disk", "PathView {",
                       'FileIcon("/", icon: "computer")', 'DockTile(icon: "Workspace")',
                       'DockTile("Recycler", icon: "Recycler")')
    NOTICE = "NeXT, the NeXT logo and NeXTSTEP are trademarks of Apple Inc."

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("openstep")
        cls.next = _pack_json("nextstep")
        cls.css = (SHARED / "packs" / "openstep" / "pack.css").read_text(encoding="utf-8")
        cls.next_css = (SHARED / "packs" / "nextstep" / "pack.css").read_text(encoding="utf-8")

    def test_definition(self):  # C1
        self.assertEqual(self.pack["name"], "OPENSTEP 4.2 (1997)")
        self.assertEqual(self.pack["version"], "OPENSTEP 4.2")
        self.assertIn("OPENSTEP 4.2 for Mach", self.pack["framework"])
        self.assertIn("colour", self.pack["framework"])
        self.assertEqual(self.pack["modules"], ["OpenStep"])  # matched in any case: import OPENSTEP too
        self.assertEqual(self.next["modules"], ["NeXTSTEP", "AppKitNeXT"])

    def test_import_selects_the_pack(self):  # C1, V1: import OpenStep moved from nextstep to openstep
        for module in ("OPENSTEP", "OpenStep"):
            res = render(f'import {module}\nButton("OK")')
            self.assertIn('data-pack="openstep"', res.html, module)
            self.assertEqual([str(d) for d in res.diagnostics], [], module)
        for module in ("NeXTSTEP", "AppKitNeXT"):
            self.assertIn('data-pack="nextstep"', render(f'import {module}\nButton("OK")').html, module)

    def test_retro_group_place(self):  # C1: in 1997's place, after os2 (1996) and before macos9 (1999)
        from tools.pack_groups import RETRO
        retro = list(RETRO)
        i = retro.index("openstep")
        self.assertEqual(retro[i - 1:i + 2], ["os2", "openstep", "macos9"])
        nav = (ROOT / "examples" / "site" / "mkdocs.yml").read_text(encoding="utf-8")
        self.assertIn("- OPENSTEP 4.2 (1997): retro/openstep.md", nav)
        self.assertIn("- OPENSTEP 4.2 (1997): reference/openstep.md", nav)

    def test_everything_nextstep_offers(self):  # C2, C3
        for key in ("elements", "icons", "glyphs", "sizes", "chrome"):
            self.assertEqual(set(self.pack[key]), set(self.next[key]), key)
        self.assertEqual(set(self.pack["period"]["icons"]), set(self.next["period"]["icons"]))
        self.assertEqual(set(self.pack.get("options", {})), set(self.next.get("options", {})))
        for name, el in self.next["elements"].items():
            mine = self.pack["elements"][name]
            self.assertEqual((mine.get("role"), mine.get("defaults"), mine.get("params"), mine.get("variants")),
                             (el.get("role"), el.get("defaults"), el.get("params"), el.get("variants")), name)
        self.assertEqual(self.pack["device"], "desktop")
        self.assertEqual(self.pack["sizes"]["desktop"], [640, 480])
        self.assertEqual(self.pack["sizes"]["screen"], [1120, 832])  # the NeXTstation Color's screen

    def test_same_structure_as_nextstep(self):  # C2, V1: every element sample, drawn the same way
        for name, el in self.next["elements"].items():
            if "sample" not in el:
                continue
            with self.subTest(element=name):
                mine = render(el["sample"], RenderOptions(pack="openstep", device="fit"))
                theirs = render(el["sample"], RenderOptions(pack="nextstep", device="fit"))
                self.assertEqual([str(d) for d in mine.diagnostics], [])
                self.assertEqual(_structure(mine.html), _structure(theirs.html.replace("nextstep", "openstep")))

    def test_shared_partial(self):  # C2, R-PACK-018.C9: the Application Kit's drawing comes from one partial
        for css in (self.css, self.next_css):
            self.assertIn('@import "../_partials/next-appkit.css";', css)
        partial = (SHARED / "packs" / "_partials" / "next-appkit.css").read_text(encoding="utf-8")
        for rule in ('.mkd-chip[data-variant="category"]', 'data-el="Dock"', 'data-el="Shelf"',
                     "filter: var(--mkd-imagery)"):
            self.assertIn(rule, partial, rule)
        self.assertNotIn(".mkd-pack-", partial)

    def test_frames_stay_grey(self):  # C4: frames, menus and controls in OPENSTEP's greys
        for mode in ("light", "dark"):
            tokens = self.pack["tokens"][mode]
            for key in ("face", "hi", "lo", "fg", "title-key", "title-key-fg", "title-inactive", "sel", "menu-bg",
                        "field-bg", "surface"):
                if key in tokens:
                    self.assertLessEqual({c.lower() for c in HEX.findall(tokens[key])}, GREYS, f"{mode} {key}")

    def test_colour_where_openstep_showed_it(self):  # C4, C5: icons, workspace, pictures and charts in colour
        period = self.pack["period"]
        self.assertEqual(period["palette"], "truecolor")
        self.assertEqual(period["imagery"], "photo")
        for mode in ("light", "dark"):
            tokens = self.pack["tokens"][mode]
            # the colours OPENSTEP 4.2's NSColor names (NSColor.rtfd, 1997)
            self.assertEqual({k: tokens[k] for k in ("color-red", "color-green", "color-blue", "color-yellow",
                                                     "color-cyan", "color-orange", "color-purple", "color-brown")},
                             {"color-red": "#ff0000", "color-green": "#00ff00", "color-blue": "#0000ff",
                              "color-yellow": "#ffff00", "color-cyan": "#00ffff", "color-orange": "#ff8000",
                              "color-purple": "#800080", "color-brown": "#996633"}, mode)
            # the workspace's default colour, read from the 4.2 File Viewer screenshot
            self.assertEqual(tokens["desktop"], "#555577", mode)
        # dark turns the greys round as nextstep does (C5)
        for mode in ("light", "dark"):
            for key in ("face", "fg", "title-key", "title-key-fg", "sel"):
                self.assertEqual(self.pack["tokens"][mode][key], self.next["tokens"][mode][key], f"{mode} {key}")

    def test_colour_icons(self):  # C4: a colour version of every icon nextstep draws
        # black as OPENSTEP drew its button glyphs, and Improv's, for which no colour source was found (as built)
        same = {n for n, svg in self.pack["glyphs"].items() if svg == self.next["glyphs"][n]}
        self.assertEqual(same, {"check", "arrowUp", "arrowDown", "reply", "forward", "improv"})
        coloured = {n for n, svg in self.pack["glyphs"].items() if {c.lower() for c in HEX.findall(svg)} - GREYS}
        # the application and file icons are in colour; a few control arrows stay black as OPENSTEP drew them
        for name in ("nextLogo", "folder", "document", "application", "mail", "edit", "terminal", "preferences",
                     "recycler", "clock", "picture", "librarian", "computer", "disk"):
            self.assertIn(name, coloured, name)

    def test_logo_and_trademarks(self):  # C8, R-PACK-008.C11, ADR-16.D1
        self.assertEqual(self.pack["trademarks"], self.NOTICE)
        logo = self.pack["glyphs"]["nextLogo"].lower()
        # the cube's letters in their colours: N red, e yellow, X green, T magenta
        for colour in ("#ff3322", "#ffee11", "#11ff22", "#ff00dd"):
            self.assertIn(colour, logo)
        self.assertEqual(self.pack["icons"]["Workspace"], "nextLogo")
        res = render('DockTile(icon: "Workspace")', RenderOptions(pack="openstep", device="fit"))
        self.assertIn('data-icon="openstep:nextLogo"', res.html)
        self.assertIn("#ff3322", res.html.lower())

    #: C7: the pack's own examples, in gallery order.
    EXAMPLES = ("openstep-desktop", "openstep-running", "openstep-project-builder")
    NEEDLES = {
        "openstep-desktop": EXAMPLE_NEEDLES,
        "openstep-running": ('Menu("Edit")', "TornOffMenu(", 'Window("estuary.rtfd — ~/Fieldwork")', "Ruler {",
                             "Canvas {", 'Window("Active.mbox — ~/Mailboxes")', "TableView(", "MiniWindow(",
                             'DockTile(icon: "Workspace")'),
        "openstep-project-builder": ('Menu("ProjectBuilder")', 'Window("Tidewatch — ~/Projects/Tidewatch")',
                                     "NXBrowser {", "TideController.m", "@implementation", 'Panel("Tidewatch — Build")',
                                     'DockTile(icon: "Workspace")'),
    }
    MIMIC_TITLES = {"openstep-running": ("Edit", "Mail"), "openstep-project-builder": ("Project Builder",)}

    def test_system_examples(self):  # C7, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "openstep" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["openstep"])
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("screen", "none"))
                self.assertTrue(entry["title"].startswith("OPENSTEP 4.2: "), entry["title"])
                for name in self.MIMIC_TITLES.get(entry["id"], ()):
                    self.assertIn(name, entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="openstep", device="screen", chrome="none",
                                                    appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_examples_show_colour(self):  # C4, V1: documents and pictures in colour, never dithered
        src = (SHARED / "patterns" / "openstep-running.mockitdown").read_text(encoding="utf-8")
        named = set(re.findall(r"\.(?:fill|foregroundColor|foregroundStyle)\(\.([A-Za-z]+)", src))
        self.assertLessEqual({"blue", "red", "green", "yellow"}, named)
        res = render(src, RenderOptions(pack="openstep", device="screen", chrome="none"))
        self.assertNotIn("mkd-imagery-openstep", res.html)
        self.assertIn('data-imagery="photo"', res.html)

    def test_no_shared_example_is_left_out(self):  # C6: every shared example in OPENSTEP's own forms
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        for entry in index:
            if "packs" not in entry:
                with self.subTest(pattern=entry["id"]):
                    self.assertNotIn("openstep", entry.get("omit", []))
                    variants = entry.get("variants", {})
                    self.assertEqual(variants.get("openstep"), variants.get("nextstep"))

    def test_generated_reference(self):  # C9, V1
        ref = json.loads((SHARED / "reference" / "openstep.json").read_text(encoding="utf-8"))
        self.assertEqual(ref["trademarks"], self.NOTICE)
        index = json.loads((SHARED / "reference" / "index.json").read_text(encoding="utf-8"))
        self.assertTrue(any("openstep" in g["packs"] and "nextstep" in g["packs"] for g in index["groups"]))
        page = (ROOT / "examples" / "site" / "docs" / "reference" / "openstep.md").read_text(encoding="utf-8")
        self.assertIn("OPENSTEP 4.2", page)

    def test_pack_page(self):  # C3, C4, C5, C9, R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "retro" / "openstep.md").read_text(encoding="utf-8")
        for pid in ("openstep-desktop", "openstep-running"):
            body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
            self.assertIn(body, page, pid)
        self.assertIn("1120 × 832", page)
        self.assertIn("no dark mode", page)
        for mode in ("light", "dark"):  # every colour a token names, stated on the page
            for key, value in self.pack["tokens"][mode].items():
                if key.startswith(("color-", "chart-")) or key in ("desktop", "tile-top", "tile-bottom"):
                    self.assertIn(f"`{value}`", page, f"{mode} {key}")
        self.assertIn("../history/mainstream-desktop.md#", page)
        self.assertIn("nextstep.md", page)

    def test_nextstep_points_to_openstep(self):  # C10
        self.assertIn("MegaPixel", self.next["framework"])
        self.assertIn("NeXTSTEP 3", self.next["framework"])
        page = (ROOT / "examples" / "site" / "docs" / "retro" / "nextstep.md").read_text(encoding="utf-8")
        self.assertIn("openstep.md", page)
        self.assertIn("greyscale", page)
        self.assertNotIn("`OpenStep`", page)
        ref = (ROOT / "examples" / "site" / "docs" / "reference" / "nextstep.md").read_text(encoding="utf-8")
        self.assertIn("MegaPixel", ref)

    def test_history(self):  # C9, R-PACK-049 C2, C8, C10
        docs = ROOT / "examples" / "site" / "docs"
        overview = (docs / "history" / "index.md").read_text(encoding="utf-8")
        row = next((line for line in overview.splitlines() if "../retro/openstep.md" in line), "")
        self.assertTrue(row.startswith("| 1997"), row)
        self.assertRegex(row, r"\[\^[\w-]+\]")
        era = (docs / "history" / "mainstream-desktop.md").read_text(encoding="utf-8")
        self.assertIn("../retro/openstep.md", era)
        section = era[era.index("## OPENSTEP"):]
        section = section[:section.index("\n## ")]
        self.assertIn('pack="openstep"', section)
        self.assertIn("../retro/openstep.md", section)
        self.assertIn("Apple", section)
        self.assertIn("[^apple-next]", section)  # the label is apple-next since #235
        page = (docs / "retro" / "openstep.md").read_text(encoding="utf-8")
        self.assertIn("../history/mainstream-desktop.md#openstep-and-the-purchase-of-next", page)


if __name__ == "__main__":
    unittest.main()
