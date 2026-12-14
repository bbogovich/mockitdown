"""The retro pack cde, as its requirement's test cases name it; the shared checks are in retro_helpers.py.

Expected values are written by hand from the requirement's clauses, never read back from the pack.
"""

import json
import re
import unittest

from tests.helpers import ROOT  # noqa: F401  (puts src on sys.path)
from tests.retro_helpers import SHARED, RetroPackChecks, _pack_json
from mockitdown import RenderOptions, render


class CdePackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-008 TC-2 (C10, C30, C31) and TC-3 (C11) for CDE, which has no requirement of its own: the Common
    Desktop Environment of Solaris 8 in the Solaris default palette on a Sun's 1152 x 900 screen in 256 colours,
    compared with toastytech's Solaris 8 CDE screenshots (SRC-18#refs)."""

    PACK = "cde"
    SAMPLED = ("DtWindowIcon", "IconPath", "CalendarMonth", "CalendarDay", "SolarisLogo", "FrontPanel",
               "WorkspaceSwitch")
    EXAMPLE_NEEDLES = ("Workspace {", 'DtWindowIcon("Terminal", icon: "terminal")',
                       'DtWindowIcon("Calculator", icon: "calculator")', 'DtWindow("File Manager - dana")',
                       "XmMainWindow {", "XmMenuBar {", 'XmCascadeButton("File")', 'XmCascadeButton("Selected")',
                       'XmCascadeButton("View")', 'XmCascadeButton("Help")', "IconPath {", 'DtIcon("/", icon: "folder")',
                       'DtIcon("dana", icon: "folder")', 'XmTextField(text: "/export/home/dana")', "DtIconGrid {",
                       'DtIcon("..(go up)", icon: "goUp")', 'DtIcon("budget.txt", icon: "textFile").selected()',
                       'DtIcon("plot.pm", icon: "image")', 'DtIcon("logo.bm", icon: "bitmap")', "StatusLine {",
                       "FrontPanel {", "WorkspaceSwitch {", 'WorkspaceButton("One").selected()',
                       'WorkspaceButton("Two")', 'WorkspaceButton("Three")', 'WorkspaceButton("Four")',
                       'SwitchControl("Lock", icon: "lock")', 'SwitchControl("Busy", icon: "globe")',
                       'SwitchControl("Exit", icon: "exit")')
    #: C31: the static colours of CDE's icons (eight colours and eight greys), as the Icon Editor shows them in
    #: toastytech's screenshots (a 15-bit capture of the 256-colour screen).
    STATIC = ["#000000", "#ffffff", "#ff1042", "#39ff31", "#5252ff", "#ffff00", "#00ffff", "#ff00ff",
              "#dedede", "#bdbdbd", "#adadad", "#949494", "#737373", "#636363", "#424242", "#212121"]
    #: C31: the colour sets of the Solaris default palette (background, top and bottom shadow, select), the text
    #: background, the workspace buttons' set and the Solaris backdrop's three shades, read from the screenshots.
    LIGHT_SETS = ["#adb5c6", "#dedee7", "#5a636b", "#9494a5", "#b54a7b", "#deadc6", "#522139", "#fff7ef",
                  "#63639c", "#b5b5d6", "#29294a", "#524a8c", "#5a529c", "#31315a"]
    #: C31: the dark appearance's sets (CDE's Charcoal palette, a teal active frame) and its backdrop's shades.
    DARK_SETS = ["#5a5e62", "#8c9195", "#2c2e31", "#46494d", "#87b4b0", "#c5dddb", "#4a6a67", "#3a3d40",
                 "#2f3437", "#3a3f42", "#1e2022"]
    #: C31: the core icons drawn as the pack's own, by hand.
    PERIOD_ICONS = (("doc", "document"), ("doc.text", "textFile"), ("doc.richtext", "textFile"), ("folder", "folder"),
                    ("photo", "image"), ("archivebox", "homeFolder"), ("tray", "mailbox"), ("envelope", "letter"),
                    ("paperplane", "letter"), ("calendar", "calendar"), ("clock", "clock"), ("printer", "printer"),
                    ("questionmark.circle", "help"), ("trash", "trash"), ("lock", "lock"), ("power", "exit"),
                    ("globe", "globe"), ("terminal", "terminal"), ("square.and.pencil", "textEditor"),
                    ("pencil", "textEditor"), ("gearshape", "styleManager"), ("slider.horizontal.3", "styleManager"),
                    ("square.grid.2x2", "appManager"), ("app", "executable"), ("number", "calculator"),
                    ("checkmark", "check"), ("checkmark.circle", "check"), ("xmark.circle", "error"),
                    ("exclamationmark.triangle", "warning"), ("info.circle", "information"), ("palette", "color"),
                    ("keyboard", "keyboard"), ("speaker", "beep"), ("display", "screen"), ("hourglass", "working"),
                    ("chevron.up", "arrowUp"), ("chevron.down", "arrowDown"), ("chevron.left", "arrowLeft"),
                    ("chevron.right", "arrowRight"))
    NOTICE = "Sun, Sun Microsystems, Solaris and the Solaris logo are trademarks of Oracle and/or its affiliates."

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("cde")
        cls.css = (SHARED / "packs" / "cde" / "pack.css").read_text(encoding="utf-8")
        cls.base = _pack_json("base")["tokens"]["light"]

    def test_screen_size(self):  # C30: a Sun workstation's 1152 x 900 screen
        self.assertEqual(self.pack["sizes"]["desktop"], [1152, 900])
        self.assertEqual(self.pack["device"], "desktop")

    def test_period(self):  # C31, R-PACK-031.C1, ADR-25: the 8-colour-set palette model on a 256-colour screen
        period = self.pack["period"]
        self.assertEqual(period["palette"], {"light": self.LIGHT_SETS + self.STATIC, "dark": self.DARK_SETS + self.STATIC})
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "dither-palette")
        for core, own in self.PERIOD_ICONS:
            self.assertEqual(period["icons"].get(core), own, core)
            self.assertIn(own, self.pack["glyphs"], own)
        # C5: the search field keeps no magnifier, so the magnifier is no period icon
        self.assertNotIn("magnifyingglass", period["icons"])

    def test_glyphs(self):  # C31, R-PACK-031.C8: the Front Panel's, the File Manager's and Style Manager's icons
        for name in ("folder", "goUp", "document", "textFile", "image", "bitmap", "executable", "homeFolder",
                     "textEditor", "mailbox", "letter", "calendar", "clock", "printer", "help", "trash", "lock", "exit",
                     "globe", "terminal", "styleManager", "appManager", "calculator", "check", "error", "warning",
                     "information", "question", "working", "color", "font", "backdrop", "keyboard", "mouse", "beep",
                     "screen", "window", "startup", "arrowUp", "arrowDown", "arrowLeft", "arrowRight", "solarisLogo"):
            self.assertIn(name, self.pack["glyphs"], name)
        for alias, glyph in (("Dtfile", "homeFolder"), ("Dtpad", "textEditor"), ("Dtterm", "terminal"),
                             ("Dtmail", "mailbox"), ("Dtcm", "calendar"), ("Dtclock", "clock"), ("Dtprint", "printer"),
                             ("Dtstyle", "styleManager"), ("Dthelp", "help"), ("Dtappmgr", "appManager"),
                             ("Dttrash", "trash"), ("Dtlock", "lock"), ("Dtexit", "exit"), ("Dtbusy", "globe"),
                             ("Dtcalc", "calculator"), ("file", "document"), ("error", "error"), ("warning", "warning"),
                             ("information", "information"), ("question", "question"), ("working", "working"),
                             ("Dtcolor", "color"), ("Dtfont", "font"), ("Dtbackdrop", "backdrop"),
                             ("Dtkeyboard", "keyboard"), ("Dtmouse", "mouse"), ("Dtbeep", "beep"),
                             ("Dtscreen", "screen"), ("Dtwindow", "window"), ("Dtstartup", "startup")):
            self.assertEqual(self.pack["icons"][alias], glyph, alias)
        # every alias names one of the pack's own icons (none falls through to the shared set)
        for alias, target in self.pack["icons"].items():
            self.assertIn(target, self.pack["glyphs"], alias)
        # the icons are drawn only in CDE's static icon colours, or in the current colour
        for name, body in self.pack["glyphs"].items():
            colours = {c.lower() for c in re.findall(r'(?:fill|stroke)="(#[0-9a-fA-F]{6})"', body)}
            self.assertLessEqual(colours, set(self.STATIC), name)
        res = render('DtIcon("Mail", icon: "folder")', RenderOptions(pack="cde", device="fit"))
        self.assertIn('data-icon="cde:folder"', res.html)
        res = render('FrontPanelControl("Mail", icon: "Dtmail")', RenderOptions(pack="cde", device="fit"))
        self.assertIn('data-icon="cde:mailbox"', res.html)
        res = render('Label("Archive", systemImage: "archivebox")', RenderOptions(pack="cde", device="fit"))
        self.assertIn('data-icon="cde:homeFolder"', res.html)

    def test_light_tokens(self):  # C30: the Solaris default palette, read from toastytech's Solaris 8 screenshots
        expected = {"bg": "#adb5c6", "ts": "#dedee7", "bs": "#5a636b", "sel": "#9494a5", "fg": "#000000",
                    "act": "#b54a7b", "act-ts": "#deadc6", "act-bs": "#522139", "act-fg": "#ffffff",
                    "inact": "#adb5c6", "inact-fg": "#000000", "field-bg": "#fff7ef", "term-bg": "#fff7ef",
                    "ws-1": "#63639c", "ws-2": "#63639c", "ws-3": "#63639c", "ws-4": "#63639c", "ws-fg": "#ffffff",
                    "ws-ts": "#b5b5d6", "ws-bs": "#29294a", "backdrop": "#524a8c", "backdrop-2": "#5a529c",
                    "backdrop-3": "#31315a", "desktop": "#524a8c", "view-bg": "#9494a5"}
        got = {k: self.pack["tokens"]["light"].get(k, "").lower() for k in expected}
        self.assertEqual(got, expected)

    def test_tokens_are_palette_colours(self):  # C31, R-PACK-031.C4
        palettes = {"light": set(self.LIGHT_SETS + self.STATIC), "dark": set(self.DARK_SETS + self.STATIC)}
        for mode, palette in palettes.items():
            tokens = self.pack["tokens"][mode]
            colours = {c.lower() for v in tokens.values() if isinstance(v, str) for c in re.findall(r"#[0-9a-fA-F]{6}\b", v)}
            self.assertLessEqual(colours, palette, mode)
            self.assertEqual(re.findall(r"#[0-9a-fA-F]{3}\b", " ".join(str(v) for v in tokens.values())), [], mode)
        # every colour the stylesheet writes is one of the palettes'
        written = {c.lower() for c in re.findall(r"#[0-9a-fA-F]{6}\b", self.css)}
        self.assertLessEqual(written, palettes["light"] & palettes["dark"])
        self.assertNotIn("data-appearance", self.css)

    def test_both_appearances_define_every_colour(self):  # C31: no colour of base's leaks into either appearance
        for mode in ("light", "dark"):
            tokens = self.pack["tokens"][mode]
            for key, value in self.base.items():
                if isinstance(value, str) and value.startswith("#"):
                    self.assertIn(key, tokens, f"{mode} {key}")
        light, dark = self.pack["tokens"]["light"], self.pack["tokens"]["dark"]
        for key, value in light.items():
            if isinstance(value, str) and value.startswith("#"):
                self.assertIn(key, dark, key)

    def test_logo_and_trademarks(self):  # C30, R-PACK-008.C11, ADR-16.D1: the Solaris logo of the default backdrop
        self.assertEqual(self.pack["trademarks"], self.NOTICE)
        self.assertEqual(self.pack["elements"]["SolarisLogo"]["defaults"]["name"], "solarisLogo")
        res = render("SolarisLogo()", RenderOptions(pack="cde", device="fit"))
        self.assertIn('data-icon="cde:solarisLogo"', res.html)
        self.assertIn('--mkd-solaris-logo: url("data:image/svg+xml', self.css)
        self.assertIn("mask: var(--mkd-solaris-logo)", self.css)
        # the backdrop tiles the embossed logo over the workspace's colour
        self.assertIn("var(--mkd-solaris-logo) 0 0 / 113px 88px repeat", self.css)

    def test_new_elements(self):  # C30: the parts the examples need
        elements = self.pack["elements"]
        for name, role in (("DtWindowIcon", "label"), ("IconPath", "hstack"), ("CalendarMonth", "grid"),
                           ("CalendarDay", "card"), ("SolarisLogo", "icon")):
            self.assertEqual(elements[name]["role"], role, name)
        self.assertEqual(elements["CalendarMonth"]["defaults"]["columns"], 7)
        self.assertEqual(elements["WorkspaceSwitch"]["defaults"]["columns"], 4)

    #: C30, R-PACK-008.C10: the pack's own examples, in gallery order.
    EXAMPLES = ("cde-desktop", "cde-running", "cde-calendar")
    #: What each example must show (C30).
    NEEDLES = {
        "cde-desktop": EXAMPLE_NEEDLES,
        "cde-running": ("Workspace {", 'DtWindowIcon("File Manager", icon: "homeFolder")',
                        'DtWindow("Terminal")', "DtTerm(", 'DtWindow("Mailer - Inbox")', 'XmCascadeButton("Mailbox")',
                        'XmCascadeButton("Message")', 'XmCascadeButton("Attachments")', 'XmCascadeButton("Compose")',
                        'XmCascadeButton("Move")', 'Table(columns: ["Sender", "Subject", "Date and Time", "Size"]',
                        'XmPushButton("Reply to Sender")', 'DtWindow("Text Editor - notes.txt")',
                        'XmCascadeButton("Format")', 'XmCascadeButton("Options")', "XmScrolledText(", "FrontPanel {",
                        "WorkspaceSwitch {"),
        "cde-calendar": ("Workspace {", 'DtWindow("Style Manager")', 'DtIconButton("Color", icon: "Dtcolor")',
                         'DtIconButton("Startup", icon: "Dtstartup")', 'DtWindow("Calendar : dana@kestrel")',
                         'XmCascadeButton("Browse")', 'XmPushButton("Today")', 'XmPushButton("Month").selected()',
                         'XmLabel("November 2001")', "CalendarMonth {", 'CalendarDay("30")', "FrontPanel {",
                         "WorkspaceSwitch {"),
    }
    #: The applications each mimic imitates, named in its title.
    MIMIC_TITLES = {"cde-running": ("Text Editor", "Mailer", "Terminal"), "cde-calendar": ("Calendar", "Style Manager")}
    #: The active window of each example.
    ACTIVE = {"cde-desktop": "File Manager - dana", "cde-running": "Text Editor - notes.txt",
              "cde-calendar": "Calendar : dana@kestrel"}

    def test_system_examples(self):  # C30, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "cde" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["cde"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("desktop", "none"))
                self.assertTrue(entry["title"].startswith("CDE: "), entry["title"])
                for name in self.MIMIC_TITLES.get(entry["id"], ()):
                    self.assertIn(name, entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                self.assertNotIn('import "', src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="cde", device="desktop", chrome="none", appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_examples_write_no_colour(self):  # C30: colours come from the pack's tokens, never from the pattern
        tokens = set(self.pack["tokens"]["light"])
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                self.assertEqual(re.findall(r"#[0-9a-fA-F]{3,6}\b", src), [])
                named = set(re.findall(r"\.(?:fill|stroke|foregroundColor|foregroundStyle|background|border)\(\.([A-Za-z]+)",
                                       src))
                kebab = {re.sub(r"(?<=[a-z0-9])([A-Z])", r"-\1", n).lower() for n in named}
                self.assertLessEqual(kebab - {"black", "white", "primary", "secondary", "background"}, tokens)

    def test_one_active_window(self):  # C30: only the front window is active, its frame in the active colour set
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                tops = re.findall(r'^  DtWindow\("([^"]*)"\)', src, re.M)
                inactive = re.findall(r"^  \.variant\(\.inactive\)", src, re.M)
                self.assertGreaterEqual(len(tops), 1)
                self.assertEqual(len(tops) - len(inactive), 1)
                self.assertEqual(tops[-1], self.ACTIVE[pid])  # the active window is written last, so drawn on top

    def test_front_panel(self):  # C30: the Front Panel's controls in Solaris 8's order, the workspace switch between
        for pid in self.EXAMPLES:
            res = render((SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8"),
                         RenderOptions(pack="cde", device="desktop", chrome="none"))
            with self.subTest(pattern=pid):
                panel = re.search(r'data-el="FrontPanel".*', res.html, re.S).group(0)
                icons = re.findall(r'data-icon="cde:([A-Za-z]+)"', panel)
                self.assertEqual([i for i in icons if i not in ("lock", "exit")],
                                 ["globe", "calendar", "homeFolder", "textEditor", "mailbox", "globe", "printer",
                                  "styleManager", "appManager", "help", "trash"])
                self.assertEqual(len(re.findall(r'data-variant="workspace"', panel)), 4)

    def test_no_shared_example_is_left_out(self):  # C31: every shared example is drawn in CDE's own forms
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        for entry in index:
            if "packs" not in entry:
                with self.subTest(pattern=entry["id"]):
                    self.assertNotIn("cde", entry.get("omit", []))
                    self.assertNotIn("cde", entry.get("variants", {}))

    def test_example_site_page_shows_both_desktops(self):  # R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "retro" / "cde.md").read_text(encoding="utf-8")
        for pid in ("cde-desktop", "cde-running"):
            with self.subTest(pattern=pid):
                body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, page)


if __name__ == "__main__":
    unittest.main()
