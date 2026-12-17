"""The retro pack nextstep, as its requirement's test cases name it; the shared checks are in retro_helpers.py.

Expected values are written by hand from the requirement's clauses, never read back from the pack.
"""

import json
import re
import unittest

from tests.helpers import ROOT  # noqa: F401  (puts src on sys.path)
from tests.retro_helpers import SHARED, RetroPackChecks, _pack_json
from mockitdown import RenderOptions, render


class NextstepPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-008 TC-2 (C10, C22, C23) and TC-3 (C11) for NeXTSTEP, which has no requirement of its own: NeXTSTEP 3.3
    on the MegaPixel display's four greys, compared with toastytech's NeXTSTEP 2.0 and 3.3 screenshots (SRC-18#refs)."""

    PACK = "nextstep"
    SAMPLED = ("Dock", "DockTile", "CategoryTile")
    EXAMPLE_NEEDLES = ('Menu("Workspace")', 'SubmenuItem("Info")', 'SubmenuItem("Services")', 'MenuItem("Hide", shortcut: "h")',
                       'MenuItem("Log Out", shortcut: "q")', 'Window("File Viewer")', "Shelf {", "available on hard disk",
                       "PathView {", 'FileIcon("/", icon: "computer")', "NXBrowser {", "BrowserColumn {",
                       'DockTile(icon: "Workspace")', 'DockTile("Recycler", icon: "Recycler")')
    #: C23: the MegaPixel display's two-bit greyscale, in both appearances.
    PALETTE = {"#000000", "#555555", "#aaaaaa", "#ffffff"}
    NOTICE = "NeXT, the NeXT logo and NeXTSTEP are trademarks of Apple Inc."

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("nextstep")
        # the pack's stylesheet with the partial it shares with openstep (R-PACK-050.C2, R-PACK-018.C9)
        cls.css = "\n".join((SHARED / "packs" / path).read_text(encoding="utf-8")
                             for path in ("nextstep/pack.css", "_partials/next-appkit.css"))

    def test_screen_size(self):  # C22: the MegaPixel display
        self.assertEqual(self.pack["sizes"]["screen"], [1120, 832])

    def test_period(self):  # C23, R-PACK-031.C1, ADR-25
        period = self.pack["period"]
        self.assertEqual(period["palette"], ["#000000", "#555555", "#aaaaaa", "#ffffff"])
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "dither-palette")
        for core, own in (("folder", "folder"), ("doc", "document"), ("doc.text", "document"), ("app", "application"),
                          ("house", "home"), ("archivebox", "disk"), ("trash", "recycler"), ("printer", "printer"),
                          ("envelope", "mail"), ("clock", "clock"), ("calendar", "calendar"), ("number", "calculator"),
                          ("book", "librarian"), ("square.and.pencil", "edit"), ("pencil", "edit"),
                          ("gear", "preferences"), ("checkmark", "check"), ("arrow.up", "arrowUp"),
                          ("arrow.down", "arrowDown"), ("photo", "picture")):
            self.assertEqual(period["icons"].get(core), own, core)
            self.assertIn(own, self.pack["glyphs"], own)

    def test_glyphs(self):  # C23, R-PACK-031.C8: the Workspace's and the applications' own icons
        for name in ("nextLogo", "folder", "document", "application", "home", "computer", "disk", "recycler", "mail",
                     "edit", "terminal", "preferences", "librarian", "improv", "deleteSign", "find", "compose", "reply",
                     "mailboxes", "arrowUp", "arrowDown"):
            self.assertIn(name, self.pack["glyphs"], name)
        for app, glyph in (("Workspace", "nextLogo"), ("Mail", "mail"), ("Edit", "edit"), ("Terminal", "terminal"),
                           ("Recycler", "recycler"), ("Improv", "improv"), ("Preferences", "preferences")):
            self.assertEqual(self.pack["icons"][app], glyph, app)
        res = render('DockTile("Mail", icon: "Mail")', RenderOptions(pack="nextstep", device="fit"))
        self.assertIn('data-icon="nextstep:mail"', res.html)
        # Mail's buttons whose glyph names the shared set would resolve elsewhere (delete → trash)
        for app, glyph in (("Delete", "deleteSign"), ("Compose", "compose")):
            self.assertEqual(self.pack["period"]["icons"][app], glyph, app)
            res = render(f'ImageButton("{app}", icon: "{app}")', RenderOptions(pack="nextstep", device="fit"))
            self.assertIn(f'data-icon="nextstep:{glyph}"', res.html)

    def test_tokens_are_the_four_greys(self):  # C23, R-PACK-031.C4
        for mode in ("light", "dark"):
            tokens = self.pack["tokens"][mode]
            colours = {c.lower() for v in tokens.values() if isinstance(v, str) for c in re.findall(r"#[0-9a-fA-F]{6}\b", v)}
            self.assertLessEqual(colours, self.PALETTE, mode)
            self.assertEqual(re.findall(r"#[0-9a-fA-F]{3}\b", " ".join(str(v) for v in tokens.values())), [], mode)
        light, dark = self.pack["tokens"]["light"], self.pack["tokens"]["dark"]
        # the light screen: a dark grey workspace, light grey windows, the key window's title black
        self.assertEqual({k: light[k] for k in ("desktop", "face", "title-key", "title-key-fg", "title-inactive", "sel")},
                         {"desktop": "#555555", "face": "#aaaaaa", "title-key": "#000000", "title-key-fg": "#ffffff",
                          "title-inactive": "#aaaaaa", "sel": "#ffffff"})
        # the dark screen defines its own desktop, map and menu colours, never base's
        for key in ("desktop", "map-land", "map-water", "map-park", "map-road", "menu-sel", "menu-bg", "callout"):
            self.assertIn(key, dark, key)
        self.assertEqual(dark["desktop"], "#000000")
        self.assertIn("filter: var(--mkd-imagery)", self.css)

    def test_logo_and_trademarks(self):  # C22, R-PACK-008.C11, ADR-16.D1: the NeXT cube tops the Dock
        self.assertEqual(self.pack["trademarks"], self.NOTICE)
        self.assertIn("nextLogo", self.pack["glyphs"])
        self.assertIn('--mkd-next-logo: url("data:image/svg+xml', self.css)
        self.assertIn("mask: var(--mkd-next-logo)", self.css)
        self.assertIn("var(--mkd-logo-cube)", self.css)
        res = render('DockTile(icon: "Workspace")', RenderOptions(pack="nextstep", device="fit"))
        self.assertIn('data-icon="nextstep:nextLogo"', res.html)

    def test_category_tile(self):  # C22: Lotus Improv's category tiles
        tile = self.pack["elements"]["CategoryTile"]
        self.assertEqual(tile["role"], "chip")
        self.assertEqual(tile["defaults"], {"variant": "category"})
        self.assertIn('.mkd-chip[data-variant="category"]', self.css)

    #: C22, R-PACK-008.C10: the pack's own examples, in gallery order.
    EXAMPLES = ("nextstep-desktop", "nextstep-running", "nextstep-improv")
    #: What each example must show (C22).
    NEEDLES = {
        "nextstep-desktop": EXAMPLE_NEEDLES,
        "nextstep-running": ('Menu("Mail")', 'SubmenuItem("Message")', 'TornOffMenu("Message")',
                             'Window("Active.mbox — ~/Mailboxes")', "ButtonRow {", 'IconButton(icon: "Previous")',
                             'IconButton(icon: "Next")', 'ImageButton("Delete", icon: "Delete")',
                             'ImageButton("Compose", icon: "Compose")', 'ImageButton("Mailboxes", icon: "Mailboxes")',
                             'ImageButton("Find", icon: "Find")', "TableView(", "SplitView {",
                             'Window("north-quay.rtf — ~/Survey")', "Ruler {", "TextView(", ".variant(.inactive)",
                             'MiniWindow(', 'DockTile(icon: "Workspace")', 'DockTile("Recycler", icon: "Recycler")'),
        "nextstep-improv": ('Menu("Improv")', 'SubmenuItem("Worksheet")', 'Window("Sales Plan: Worksheet")',
                            'CategoryTile("Year")', 'CategoryTile("Quarter")', 'CategoryTile("Product")', "TableView(",
                            'Text("Formulas")', "groupsum(", 'Window("Sales Plan: Chart")', "Chart(",
                            ".variant(.inactive)", 'DockTile(icon: "Workspace")', 'DockTile("Improv", icon: "Improv")'),
    }
    #: The application each mimic imitates, named in its title.
    MIMIC_TITLES = {"nextstep-running": ("Mail", "Edit"), "nextstep-improv": ("Lotus Improv",)}

    def test_system_examples(self):  # C22, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "nextstep" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["nextstep"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("screen", "none"))
                self.assertTrue(entry["title"].startswith("NeXTSTEP 3.3: "), entry["title"])
                for name in self.MIMIC_TITLES.get(entry["id"], ()):
                    self.assertIn(name, entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                self.assertNotIn('import "', src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="nextstep", device="screen", chrome="none", appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_examples_name_only_the_four_greys(self):  # C22, C23
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                colours = {c.lower() for c in re.findall(r"#[0-9a-fA-F]{6}\b", src)}
                self.assertLessEqual(colours, self.PALETTE)
                self.assertEqual(re.findall(r"#[0-9a-fA-F]{3}\b", src), [])
                named = set(re.findall(r"\.(?:fill|stroke|foregroundColor|foregroundStyle|background|border)\(\.([A-Za-z]+)",
                                       src))
                self.assertLessEqual(named, {"black", "white", "gray", "primary", "secondary", "background"})

    def test_one_key_window_per_screen(self):  # C22: only the key window has a black title bar
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                windows = re.findall(r"^  Window\(", src, re.M)
                other = re.findall(r"^  \.variant\(\.(?:inactive|main)\)", src, re.M)
                self.assertEqual(len(windows) - len(other), 1)

    def test_no_shared_example_is_left_out(self):  # C23: every shared example is drawn in NeXTSTEP's own forms
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        for entry in index:
            if "packs" not in entry:
                with self.subTest(pattern=entry["id"]):
                    self.assertNotIn("nextstep", entry.get("omit", []))
                    # a compact form of the same example is the only variant (R-PACK-008.C47)
                    self.assertIn(entry.get("variants", {}).get("nextstep"), (None, f"{entry['id']}-compact.mockitdown"))

    def test_example_site_page_shows_both_desktops(self):  # R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "retro" / "nextstep.md").read_text(encoding="utf-8")
        for pid in ("nextstep-desktop", "nextstep-running"):
            with self.subTest(pattern=pid):
                body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, page)


if __name__ == "__main__":
    unittest.main()
