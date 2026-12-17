"""The retro pack wince, as its requirement's test cases name it; the shared checks are in retro_helpers.py.

Expected values are written by hand from the requirement's clauses, never read back from the pack.
"""

import json
import re
import unittest

from tests.helpers import ROOT  # noqa: F401  (puts src on sys.path)
from tests.retro_helpers import SHARED, RetroPackChecks, _pack_json
from mockitdown import RenderOptions, render
from mockitdown.packs import PackRegistry


class WincePackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-028 TC-1: Pocket PC 2002 on Windows CE 3.0 (2001), the 240 x 320 colour screen at two points a pixel."""

    PACK = "wince"
    #: C8: the elements the pack must define, with the role each is drawn through.
    ROLES = {"PocketPC": "canvas", "NavigationBar": "appbar", "OkButton": "button", "StartMenu": "menu",
             "RecentPrograms": "hstack", "TodayScreen": "vstack", "TodayItem": "listitem", "CommandBar": "toolbar",
             "CommandBarMenu": "menu", "NewMenu": "menu", "CommandBarButton": "button", "InputPanelButton": "button",
             "InputPanel": "kbd", "TabControl": "tabs", "ListView": "list", "TreeView": "tree",
             "MessageBox": "dialog", "Notification": "dialog", "Button": "button", "CheckBox": "checkbox",
             "RadioButton": "radio", "Edit": "textfield", "ComboBox": "select", "DateTimePicker": "datepicker",
             "ScrollBar": "slider", "DayStrip": "hstack"}
    SAMPLED = ("PocketPC", "NavigationBar", "OkButton", "StartMenu", "RecentPrograms", "TodayScreen", "TodayItem",  # C9
               "CommandBar", "CommandBarMenu", "NewMenu", "CommandBarButton", "InputPanelButton", "InputPanel",
               "TabControl", "ListView", "TreeView", "MessageBox", "Notification", "Button", "CheckBox",
               "RadioButton", "Edit", "ComboBox", "DateTimePicker", "ScrollBar", "DayStrip")
    EXAMPLE_NEEDLES = ("PocketPC", 'NavigationBar("Start")', "TodayScreen", "StartMenu", "RecentPrograms",  # C4-C6
                       'TodayItem("Tuesday, November 26, 2002"', 'icon: "calendar"', 'icon: "inbox"',
                       'icon: "tasks"', 'MenuItem("Programs"', 'MenuItem("Settings"', 'MenuItem("Find"',
                       'MenuItem("Help"', "Divider()", "CommandBar", "NewMenu()", "InputPanelButton()")
    #: C3: the Pocket PC 2002 default theme, written by hand; the dark appearance repeats it.
    LIGHT = {"bg": "#ffffff", "surface": "#ffffff", "fg": "#000000", "nav-1": "#0a246a", "nav-2": "#3a6ea5",
             "nav-fg": "#ffffff", "cmd-bg": "#d6d3ce", "cmd-fg": "#000000", "sel": "#0a246a", "on-sel": "#ffffff",
             "accent": "#0a246a", "on-accent": "#ffffff", "menu-bg": "#ffffff", "menu-sel": "#0a246a",
             "on-menu-sel": "#ffffff", "field-bg": "#ffffff", "field-border": "#000000", "face": "#d6d3ce",
             "shadow": "#808080", "case": "#2e3138"}

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("wince")
        cls.light = cls.pack["tokens"]["light"]
        cls.dark = cls.pack["tokens"]["dark"]

    def render(self, src):
        res = render(src, RenderOptions(pack="wince", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [], src)
        return res.html

    def test_identity_and_framework(self):  # C1
        self.assertEqual(self.pack["id"], "wince")
        self.assertEqual(self.pack["name"], "Windows CE (Pocket PC)")
        self.assertIn("Pocket PC 2002", self.pack["framework"])
        self.assertIn("Windows CE 3.0", self.pack["framework"])
        self.assertEqual(self.pack["version"], "Pocket PC 2002")
        self.assertEqual(self.pack["modules"], ["WindowsCE", "PocketPC", "WinCE", "WindowsMobile"])
        self.assertTrue(PackRegistry().get("wince"))

    def test_device_sizes_and_chrome(self):  # C2: the 240 x 320 screen at two points a pixel, every form
        self.assertEqual(self.pack["device"], "phone")
        for form in ("phone", "tablet", "desktop", "wide"):
            self.assertEqual(self.pack["sizes"][form], [480, 640], form)
            self.assertEqual(self.pack["chrome"][form], "none", form)

    def test_light_tokens(self):  # C3
        self.assertEqual({k: self.light.get(k, "").lower() for k in self.LIGHT}, self.LIGHT)
        self.assertTrue(self.light["font"].startswith("Tahoma"), self.light["font"])
        self.assertTrue(self.light["font"].rstrip().endswith("sans-serif"), self.light["font"])

    def test_dark_tokens_repeat_the_light_ones(self):  # C3: Pocket PC 2002 had no dark theme
        self.assertEqual(self.dark, self.light)

    def test_period(self):  # R-PACK-031.C1, ADR-25: 16-bit colour, its own icons, photographs shown
        period = self.pack["period"]
        self.assertEqual(period["palette"], "truecolor")
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "photo")
        for core, own in (("doc", "document"), ("note.text", "notes"), ("person", "contacts"),
                          ("calendar", "calendar"), ("clock", "clock"), ("checklist", "tasks"), ("envelope", "inbox"),
                          ("gear", "settings"), ("globe", "ie"), ("folder", "folder"), ("square.grid.2x2", "programs"),
                          ("play", "media"), ("arrow.triangle.2.circlepath", "activesync"),
                          ("info.circle", "alert-info"), ("questionmark.circle", "alert-question"),
                          ("exclamationmark.triangle", "alert-warning"), ("xmark.octagon", "alert-error"),
                          ("checkmark", "check"), ("chevron.up", "arrow-up"), ("chevron.down", "arrow-down"),
                          ("chevron.left", "arrow-left"), ("chevron.right", "arrow-right"), ("keyboard", "sip")):
            self.assertEqual(period["icons"].get(core), own, core)
        # R-PACK-031.C5: a search field is a plain field; Find is the Start menu's
        self.assertNotIn("magnifyingglass", period["icons"])

    def test_logo_and_trademarks(self):  # ADR-16 (revised), R-PACK-008.C11
        self.assertIn("windows-logo", self.pack["glyphs"])
        self.assertEqual(self.pack["trademarks"],
                         "Microsoft, Windows, Windows CE, Pocket PC, ActiveSync, Outlook and the Windows logo are "
                         "trademarks of the Microsoft group of companies.")
        html = self.render('NavigationBar("Today")')
        self.assertIn('data-icon="wince:windows-logo"', html)
        self.assertLess(html.index('data-icon="wince:windows-logo"'), html.index(">Today<"))

    def test_elements(self):  # C8
        elements = self.pack["elements"]
        self.assertEqual({k: elements[k]["role"] for k in self.ROLES if k in elements}, self.ROLES)

    def test_navigation_bar(self):  # C4: the flag and title at the left, then the icons, the time and ok
        html = self.render(self.pack["elements"]["NavigationBar"]["sample"])
        self.assertIn('class="mkd-appbar__title">Settings<', html)
        actions = html[html.index("mkd-appbar__actions"):]
        for needle in ('data-icon="wince:connectivity"', 'data-icon="wince:speaker"', ">4:52<",
                       'data-el="OkButton"'):
            self.assertIn(needle, actions)
        self.assertLess(actions.index(">4:52<"), actions.index('data-el="OkButton"'))
        ok = self.render("OkButton()")
        self.assertIn('data-variant="ok"', ok)
        self.assertIn(">ok<", ok)
        self.assertIn('data-kind="close"', self.render('OkButton(kind: "close")'))

    def test_start_menu(self):  # C5: recent icons, the programs, then Programs, Settings, Find, Help
        html = self.render(self.pack["elements"]["StartMenu"]["sample"])
        self.assertIn('data-open="true"', html)
        self.assertLess(html.index('data-el="RecentPrograms"'), html.index(">Today<"))
        labels = re.findall(r'class="mkd-menuitem__label">([^<]+)<', html)
        self.assertEqual(labels[-4:], ["Programs", "Settings", "Find", "Help"])
        self.assertLess(html.index('class="mkd-divider"'), html.index(">Programs<"))
        for icon in ("windows-logo", "calendar", "contacts", "inbox", "programs", "settings", "find", "help"):
            self.assertIn(f'data-icon="wince:{icon}"', html)

    def test_today_screen(self):  # C6: the date and owner, then Calendar, Inbox and Tasks with their icons
        html = self.render(self.pack["elements"]["TodayScreen"]["sample"])
        self.assertIn('data-kind="date"', html)
        order = [html.index(f'data-icon="wince:{icon}"') for icon in ("windows-logo", "contacts", "calendar",
                                                                       "inbox", "tasks")]
        self.assertEqual(order, sorted(order))

    def test_command_bar(self):  # C7: New, the menus, the buttons, the input-panel button at the right
        html = self.render(self.pack["elements"]["CommandBar"]["sample"])
        self.assertIn('data-kind="new"', html)
        self.assertIn(">Edit<", html)
        self.assertIn('data-kind="sip"', html)
        self.assertGreater(html.index('data-kind="sip"'), html.index(">Tools<"))
        menu = self.render(self.pack["elements"]["CommandBarMenu"]["sample"])
        self.assertIn('data-open="true"', menu)
        self.assertNotIn("mkd-button__caret", menu)

    def test_tabs_at_the_bottom(self):  # C7
        html = self.render(self.pack["elements"]["TabControl"]["sample"])
        self.assertIn('data-placement="bottom"', html)
        self.assertEqual(html.count('role="tab"'), 3)

    def test_message_box_and_notification(self):  # C8
        html = self.render(self.pack["elements"]["MessageBox"]["sample"])
        self.assertIn('data-variant="messagebox"', html)
        self.assertIn('data-icon="wince:alert-question"', html)
        self.assertIn('class="mkd-dialog__title">Pocket Word<', html)
        html = self.render(self.pack["elements"]["Notification"]["sample"])
        self.assertIn('data-variant="notification"', html)
        self.assertIn(">Dismiss<", html)

    def test_input_panel_keys(self):  # C8: the Pocket PC keyboard's 60 keys in five rows
        html = self.render("InputPanel()")
        keys = re.findall(r'<kbd class="mkd-kbd__key">([^<]*)</kbd>', html)
        self.assertEqual(len(keys), 60)
        for key in ("123", "q", "p", "a", "l", "z", "m", "Tab", "CAP", "Shift", "Ctl", "áü", " "):
            self.assertIn(key, keys)
        self.assertEqual((keys[0], keys[14], keys[27], keys[39], keys[51]), ("123", "Tab", "CAP", "Shift", "Ctl"))

    def test_controls(self):  # C8
        self.assertIn('data-variant="scrollbar"', self.render("ScrollBar(value: 0.2).frame(height: 160)"))
        self.assertIn('data-variant="document"', self.render(self.pack["elements"]["Edit"]["sample"]) +
                      self.render('Edit(text: "a", kind: "multiline").variant("document")'))
        self.assertIn('data-icon="wince:arrow-down"', self.render(self.pack["elements"]["ComboBox"]["sample"]))
        self.assertIn('data-el="DateTimePicker"', self.render(self.pack["elements"]["DateTimePicker"]["sample"]))

    def test_stylesheet_parts(self):  # C3-C7
        css = (SHARED / "packs" / "wince" / "pack.css").read_text(encoding="utf-8")
        for needle in ("var(--mkd-nav-1)", "var(--mkd-nav-2)", "var(--mkd-cmd-bg)", "var(--mkd-sel)",
                       "var(--mkd-case)", '[data-el="PocketPC"]', '[data-el="NavigationBar"]',
                       '[data-el="StartMenu"]', '[data-el="RecentPrograms"]', '[data-el="TodayScreen"]',
                       '[data-el="TodayItem"]', '[data-el="CommandBar"]', '[data-kind="new"]', '[data-kind="sip"]',
                       '[data-el="InputPanel"]', '[data-variant="ok"]', '[data-placement="bottom"]',
                       '[data-variant="messagebox"]', '[data-variant="notification"]', '[data-variant="scrollbar"]',
                       '[data-variant="document"]', ".mkd-checkbox__box", ".mkd-radio__dot", ".mkd-kbd__key"):
            self.assertIn(needle, css)

    def test_mobile_group_place(self):  # C1: after palm in Retro Mobile (R-PACK-012.C10)
        index = json.loads((SHARED / "reference" / "index.json").read_text(encoding="utf-8"))
        mobile = next(g["packs"] for g in index["groups"] if g["title"] == "Retro Mobile")
        self.assertEqual(mobile[mobile.index("palm") + 1], "wince")

    #: C9, R-PACK-008.C10: the pack's own examples, in gallery order.
    EXAMPLES = ("wince-desktop", "wince-running", "wince-calendar")
    #: What each example must show.
    NEEDLES = {
        "wince-desktop": EXAMPLE_NEEDLES,
        "wince-running": ('NavigationBar("Pocket Word")', 'kind: "multiline"', '.variant("document")',
                          "InputPanel()", 'CommandBarMenu("Edit")', 'CommandBarMenu("Format")',
                          'CommandBarMenu("Tools")', 'CommandBarButton(icon: "bold")', "InputPanelButton()"),
        "wince-calendar": ('NavigationBar("Calendar")', "DayStrip", "Table(", 'CommandBarMenu("Tools")',
                           'CommandBarButton(icon: "agenda")', 'CommandBarButton(icon: "day").selected()',
                           'CommandBarButton(icon: "week")', 'CommandBarButton(icon: "month")', "Notification("),
    }
    #: The application each mimic imitates, named in its title.
    MIMIC_TITLES = {"wince-running": "Pocket Word", "wince-calendar": "Calendar"}

    def test_system_examples(self):  # C9, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "wince" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["wince"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("phone", "none"))
                self.assertTrue(entry["title"].startswith("Pocket PC 2002: "), entry["title"])
                if entry["id"] in self.MIMIC_TITLES:
                    self.assertIn(self.MIMIC_TITLES[entry["id"]], entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="wince", device="phone", chrome="none",
                                                    appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_bars_frame_every_example(self):  # C4, C7: the navigation bar first, the command bar last
        for pid in self.EXAMPLES:
            html = render((SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8"),
                          RenderOptions(pack="wince", device="phone", chrome="none")).html
            root = html[html.index('data-el="PocketPC"'):]
            self.assertEqual(root.count('data-el="NavigationBar"'), 1, pid)
            self.assertEqual(root.count('data-el="CommandBar"'), 1, pid)
            self.assertLess(root.index('data-el="NavigationBar"'), root.index('data-el="CommandBar"'), pid)

    def test_shared_examples_omitted(self):  # R-PACK-031.C6: no faithful form on a 2001 handheld
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        omitted = {p["id"] for p in index if "wince" in p.get("omit", [])}
        self.assertEqual(omitted, {"admin-console", "kanban-board", "product-page", "dashboard", "data-table",
                                   "chat", "mail-client", "calendar", "list-detail"})

    def test_example_site_page_shows_both_desktops(self):  # R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "packs" / "wince.md").read_text(encoding="utf-8")
        for pid in ("wince-desktop", "wince-running"):
            with self.subTest(pattern=pid):
                body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, page)


if __name__ == "__main__":
    unittest.main()
