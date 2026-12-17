"""Web kit packs with an own requirement: `slds` (R-PACK-034 TC-1 steps 1, 3 and 7) and `atlassian` (R-PACK-035 TC-1
steps 1, 3 and 7). Expected values are written by hand from the clauses; the colours are the packs' own and are
checked by rule and contrast (own_colours.py).
"""

import hashlib
import importlib.util
import json
import re
import unittest
from urllib.parse import unquote_to_bytes

from tests.helpers import ROOT
from tests.own_colours import OwnColourChecks, pack_colours
from tests.retro_helpers import SHARED, RetroPackChecks, _pack_json, _patterns_for
from mockitdown import RenderOptions, render, stylesheet

ICONS = SHARED / "packs" / "slds" / "icons"
OWN_PREFIX = "slds:"


class SldsPackTests(OwnColourChecks, RetroPackChecks, unittest.TestCase):
    """R-PACK-034 TC-1 step 1 (C1 to C6, C8), its examples of step 4 (C10) and its colours, step 7 (C3)."""

    PACK = "slds"
    FORBIDDEN_NAMES = ("slds-" "g-",)
    MARKS = ("--mkd-salesforce-logo",)
    #: C3, from pack.css and the base stylesheet: what is written on what.
    TEXT_PAIRS = (
        *((ink, ground) for ink in ("fg", "fg-2", "fg-3", "heading", "link", "btn-fg", "nav-active", "danger")
          for ground in ("surface", "surface-2", "page-bg")),
        *((f"ink-{hue}", ground) for hue in ("red", "pink", "orange", "yellow", "green", "mint", "teal", "cyan", "blue")
          for ground in ("surface", "page-bg")),
        ("fg", "surface-3"), ("fg-2", "surface-3"), ("fg", "field-bg"), ("fg-2", "field-bg"),
        ("cell-fg", "surface"), ("cell-fg", "accent-soft"), ("fg", "accent-soft"), ("heading", "accent-soft"),
        ("link", "accent-soft"), ("btn-fg", "accent-soft"), ("nav-active", "accent-soft"),
        ("on-accent", "accent"), ("white", "danger-fill"), ("white", "success-fill"), ("white", "notify"),
        ("inverse-fg", "inverse-bg"), ("inverse-fg", "neutral-fill"), ("white", "tile-steel"),
        ("danger", "danger-bg"), ("danger-fg", "danger-bg"), ("warning-fg", "warning-bg"), ("success-fg", "success-bg"),
        ("info-fg", "info-bg"), ("warning", "surface"), ("success", "surface"), ("info", "surface"),
        *((f"code-{part}", "code-bg") for part in ("fg", "kw", "str", "num", "comment", "fn", "type")),
        ("term-fg", "term-bg"), ("term-prompt", "term-bg"), ("chrome-fg", "chrome-bg"), ("on-callout", "callout"),
        *(("tile-fg", f"chart-{n}") for n in range(1, 7)),  # the names in a treemap's areas
    )
    SHAPE_PAIRS = (
        *(("field-border", ground) for ground in ("surface", "page-bg", "accent-soft")),
        *((shape, "surface") for shape in ("accent", "link-active", "danger", "neutral-fill", "border-strong", "ink-star",
                                           "chart-1", "chart-2", "chart-3", "chart-4", "chart-5", "chart-6")),
        ("accent", "page-bg"), ("accent", "accent-soft"), ("white", "accent"), ("white", "neutral-fill"),
        *(("tile-fg", f"tile-{tile}") for tile in ("indigo", "plum", "orange", "blue", "pink", "green", "violet", "steel",
                                                   "gray", "teal", "navy", "purple", "forest", "wine", "ocean", "grape")),
    )
    SAMPLED = ("GlobalHeader", "NavigationBar", "AppLauncher", "PageHeader", "Card", "RecordLayout", "RecordField",
               "Highlights", "Path", "DataTable", "ListView", "Activity", "ActivityItem", "Badge", "Pill",
               "Button", "ButtonGroup", "Input", "Combobox", "DatePicker", "Modal", "Toast", "Spinner", "ProgressBar",
               "Tooltip", "Tabs")
    EXAMPLE_NEEDLES = ("GlobalHeader(", "NavigationBar(", "PageHeader(", "Highlights {", "Path(", 'Card("Details")',
                       "RecordLayout(", "Activity {", "ActivityItem(", 'footer: { Link("View All") }')
    #: C5: the elements named there and the role each stands on.
    ROLES = {"GlobalHeader": "appbar", "NavigationBar": "appbar", "AppLauncher": "card", "PageHeader": "card",
             "Card": "card", "RecordLayout": "grid", "RecordField": "labeled", "Highlights": "hstack", "Path": "steps",
             "DataTable": "table", "ListView": "card", "Activity": "timeline", "ActivityItem": "timelineitem",
             "Tabs": "tabs", "Badge": "badge", "Pill": "chip", "Avatar": "avatar", "Button": "button",
             "ButtonGroup": "toolbar", "Input": "textfield", "Combobox": "select", "Checkbox": "checkbox",
             "Toggle": "toggle", "Radio": "radio", "Textarea": "textfield", "DatePicker": "datepicker",
             "Modal": "dialog", "Toast": "toast", "Spinner": "progress", "ProgressBar": "progress",
             "Tooltip": "tooltip", "Tree": "tree", "VerticalNavigation": "sidebar"}

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("slds")

    def test_samples_declared(self):  # C6; a container's sample starts with its name and a closure
        for name in self.SAMPLED:
            self.assertRegex(self.pack["elements"][name].get("sample", ""), rf"^{name}( \{{|\()", name)

    def test_conformance_case(self):  # C12: the case carries the pattern's name
        index = json.loads((SHARED / "conformance" / "index.json").read_text(encoding="utf-8"))
        self.assertTrue(any(c["name"] == "slds-record-page" for c in index["cases"]))
        options = json.loads((SHARED / "conformance" / "slds-record-page.json").read_text(encoding="utf-8"))
        self.assertEqual(options, {"pack": "slds", "device": "desktop", "chrome": "browser"})

    def test_identity(self):  # C1, C2, C8
        p = self.pack
        self.assertEqual(p["framework"], "Salesforce Lightning Design System 2 · Cosmos theme (approximated)")
        self.assertEqual(p["version"], "2")
        self.assertEqual(p["modules"], ["SLDS", "Lightning"])
        self.assertEqual(p["device"], "desktop")
        self.assertEqual({p["chrome"][d] for d in ("desktop", "wide", "tablet")}, {"browser"})
        self.assertEqual(p["chrome"]["phone"], "ios")
        self.assertEqual(p["trademarks"], "Salesforce, the Salesforce logo, Lightning and Salesforce Lightning Design "
                                          "System are trademarks of Salesforce, Inc.")

    def test_tokens(self):  # C3: what it names is there in both appearances, in the theme's character
        light, dark = self.pack["tokens"]["light"], self.pack["tokens"]["dark"]
        self.assertEqual(set(light), set(dark))
        self.assertEqual((light["surface"], light["on-accent"], dark["on-accent"]), ("#ffffff",) * 3)
        for tokens in (light, dark):
            for token in ("accent", "link"):  # the brand's blue: far more blue than red
                r, _, b = pack_colours.rgb(tokens[token])
                self.assertGreater(b - r, 100, token)
            self.assertEqual(len({tokens[t] for t in ("danger", "warning", "success", "info")}), 4)
            self.assertNotEqual(tokens["page-bg"], tokens["surface"])
            for token, value in {"radius-s": "4px", "radius-m": "8px", "radius-l": "20px", "radius-pill": "999px",
                                 "font-size": "13px", "pad": "16px", "control-h": "32px"}.items():
                self.assertEqual(tokens[token], value, token)
            self.assertTrue(tokens["font"].startswith('"Salesforce Sans", system-ui, '))
            self.assertTrue(tokens["font"].endswith("sans-serif"))
            self.assertIn("rgba(", tokens["shadow-1"])

    def test_elements_and_roles(self):  # C5
        for name, role in self.ROLES.items():
            with self.subTest(element=name):
                el = self.pack["elements"][name]
                self.assertEqual(el["role"], role)
                self.assertTrue(el.get("doc"), name)
        self.assertLessEqual({"record", "object-home", "related-list"}, set(self.pack["elements"]["PageHeader"]["variants"]))
        self.assertLessEqual({"read", "edit"}, set(self.pack["elements"]["RecordField"]["variants"]))
        self.assertLessEqual({"default", "scoped"}, set(self.pack["elements"]["Tabs"]["variants"]))
        self.assertLessEqual({"neutral", "brand", "outline-brand", "destructive", "success", "stateful"},
                             set(self.pack["elements"]["Button"]["variants"]))

    def test_logo_in_the_stylesheet(self):  # C8, ADR-16.D4
        css = (SHARED / "packs" / "slds" / "pack.css").read_text(encoding="utf-8")
        self.assertIn('--mkd-salesforce-logo: url("data:image/svg+xml,', css)
        self.assertIn("var(--mkd-salesforce-logo)", css)
        for url in re.findall(r"url\(\"?([^\")]*)", stylesheet(["slds"])):
            self.assertTrue(url.startswith("data:"), url[:60])

    #: C10: the pack's own examples, in order, and the parts each must show.
    EXAMPLES = {
        "slds-record-page": EXAMPLE_NEEDLES,
        "slds-list-view": ("GlobalHeader(", 'NavigationTab("Accounts", selected: true', "PageBody {",
                           'ListView("All Accounts", object: "Accounts", icon: "standard:account"', "actions: {",
                           "ListViewFilters(", "DataTable(", "selectable: true", "selectedRows: [2, 4]",
                           'sortColumn: "Account Name"', "RowActions()"),
        "slds-home": ("GlobalHeader(", 'NavigationTab("Home", selected: true)', "PageBody {", "LineChart(",
                      'Card("Today’s Tasks", icon: "standard:task"', "Checkbox(", 'Card("Recent Records"',
                      "MediaObject("),
    }

    def test_own_examples(self):  # C10: listed before the shared ones, with the parts they must show
        entries = _patterns_for("slds")
        self.assertEqual([(e["id"], e["packs"], e["device"], e["chrome"]) for e in entries],
                         [(name, ["slds"], "desktop", "browser") for name in self.EXAMPLES])
        for entry in entries:
            src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
            for needle in self.EXAMPLES[entry["id"]]:
                self.assertIn(needle, src, entry["id"])

    def test_examples_render_clean(self):  # C10: its own and every shared example, light and dark
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        shown = [e for e in index if "slds" in e.get("packs", ["slds"])]
        self.assertGreaterEqual(len(shown), 15)
        for entry in shown:
            self.assertNotIn("slds", [*entry.get("omit", []), *entry.get("variants", {})], entry["id"])
            src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
            for appearance in ("light", "dark"):
                with self.subTest(pattern=entry["id"], appearance=appearance):
                    res = render(src, RenderOptions(pack="slds", appearance=appearance,
                                                    **{k: entry[k] for k in ("device", "chrome") if k in entry}))
                    self.assertEqual([str(d) for d in res.diagnostics], [])

    def test_site_page(self):  # C10, C11: the page shows the record page and the list view
        page = (ROOT / "examples" / "site" / "docs" / "packs" / "slds.md").read_text(encoding="utf-8")
        for name in ("slds-record-page", "slds-list-view"):
            self.assertIn((SHARED / "patterns" / f"{name}.mockitdown").read_text(encoding="utf-8").strip(), page, name)
        nav = (ROOT / "examples" / "site" / "mkdocs.yml").read_text(encoding="utf-8")
        self.assertRegex(nav, r"\n\s+- Salesforce Lightning: packs/slds\.md\n")  # its place in the group: test_group_order (R-PACK-012.C9)


class SldsIconTests(unittest.TestCase):
    """R-PACK-034 TC-1 step 3 (C7, ADR-26.D2): Salesforce's own icon files, unmodified and attributed."""

    @classmethod
    def setUpClass(cls):
        cls.sources = json.loads((ICONS / "SOURCES.json").read_text(encoding="utf-8"))
        cls.pack = _pack_json("slds")

    def test_every_file_is_the_original(self):
        files = {p.relative_to(ICONS).as_posix() for p in ICONS.rglob("*") if p.is_file()}
        self.assertEqual(files - {"LICENSE.md", "SOURCES.json"}, set(self.sources["files"]))
        for name, entry in self.sources["files"].items():
            with self.subTest(icon=name):
                self.assertEqual(hashlib.sha256((ICONS / name).read_bytes()).hexdigest(), entry["sha256"])
                self.assertTrue(entry["source"].endswith("/salesforce-lightning-design-system-icons/" + name))
        self.assertEqual((self.sources["package"], self.sources["version"], self.sources["licence"]),
                         ("@salesforce-ux/icons", "10.18.1", "CC-BY-ND-4.0"))
        self.assertTrue(self.sources["url"].startswith("https://registry.npmjs.org/@salesforce-ux/icons/"))

    def test_files_hold_shapes_only(self):  # nothing that runs or fetches
        for name in self.sources["files"]:
            text = (ICONS / name).read_text(encoding="utf-8")
            self.assertNotRegex(text, r"(?i)<(script|style|image|use|foreignObject|a)\b|\bon\w+\s*=|href|url\(|<!", name)

    def test_attribution(self):
        text = " ".join((ICONS / "LICENSE.md").read_text(encoding="utf-8").split())
        for needle in ("Salesforce Lightning Design System icon set", "Salesforce, Inc.",
                       "Creative Commons Attribution-NoDerivatives 4.0",
                       "https://creativecommons.org/licenses/by-nd/4.0/", "unmodified"):
            self.assertIn(needle, text)
        css = stylesheet(["slds"])  # the rendered page carries it too: minifying drops comments
        for needle in ("Salesforce Inc.", "CC BY-ND 4.0", "https://creativecommons.org/licenses/by-nd/4.0/", "unmodified"):
            self.assertIn(needle, css)

    def test_stylesheet_holds_the_same_bytes(self):  # no rule, scaling or minifying alters an icon
        spec = importlib.util.spec_from_file_location("gen_slds_icons", ROOT / "tools" / "gen_slds_icons.py")
        tool = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(tool)
        self.assertEqual(tool.PARTIAL.read_text(encoding="utf-8"), tool.partial())
        uris = re.findall(r'--mkd-slds-svg:\s*url\("data:image/svg\+xml,([^"]*)"\)', stylesheet(["slds"]))
        self.assertEqual([unquote_to_bytes(u) for u in uris], [(ICONS / n).read_bytes() for n in self.sources["files"]])

    def test_named_icons_show_slds_files(self):  # C7's list, by name
        drawn = {icon: name for name, entry in self.sources["files"].items() for icon in entry["draws"]}
        expected = {"account": "account", "contact": "contact", "opportunity": "opportunity", "lead": "lead",
                    "case": "case", "task": "task", "event": "event", "home": "home", "search": "search",
                    "settings": "settings", "notification": "notification", "help": "help", "add": "add",
                    "close": "close", "edit": "edit", "delete": "delete", "chevrondown": "chevrondown",
                    "chevronright": "chevronright", "filter": "filterList", "refresh": "refresh", "apps": "apps"}
        names = {**{n: f"utility/{f}.svg" for n, f in expected.items()},
                 **{f"standard:{n}": f"standard/{n}.svg" for n in ("account", "contact", "opportunity", "lead", "case",
                                                                    "task", "event")}}
        for name, file in names.items():
            with self.subTest(icon=name):
                res = render(f'Icon("{name}")', RenderOptions(pack="slds", device="fit"))
                self.assertEqual([str(d) for d in res.diagnostics], [])
                self.assertEqual(drawn.get(re.search(r'data-icon="([^"]*)"', res.html)[1]), file)

    def test_core_vocabulary(self):  # C7: the icons the core vocabulary names, bar those SLDS has no icon for
        core = set(json.loads((SHARED / "icons" / "icons.json").read_text(encoding="utf-8"))["glyphs"])
        drawn = {icon for entry in self.sources["files"].values() for icon in entry["draws"]}
        self.assertEqual(core - drawn, {"battery", "cellularbars", "circle", "square", "apple.logo", "sun", "moon"})
        self.assertEqual({d[len(OWN_PREFIX):] for d in drawn - core}, set(self.pack["glyphs"]))


if __name__ == "__main__":
    unittest.main()


class AtlassianPackTests(OwnColourChecks, RetroPackChecks, unittest.TestCase):
    """R-PACK-035 TC-1 step 1 (C1 to C6, C8), its examples (C10), its page (C11) and its colours, step 7 (C3)."""

    PACK = "atlassian"
    FORBIDDEN_NAMES = tuple("color." f"{part}." for part in ("text", "background", "border", "icon", "chart")) + (
        "elevation." "surface", "elevation." "shadow", "Dark" "Neutral")
    MARKS = ("--mkd-atlassian-logo", "--mkd-jira-logo", "--mkd-confluence-logo",
             *(f"--mkd-mark-{mark}" for mark in ("story", "task", "bug", "epic", "subtask", "highest", "high", "medium",
                                                 "low", "lowest", "sidebar", "flyout", "external")))
    #: C3, from pack.css, the partial and the base stylesheet: what is written on what.
    TEXT_PAIRS = (
        *((ink, ground) for ink in ("fg", "fg-2", "fg-3", "link", "danger")
          for ground in ("surface", "surface-2", "raised", "overlay", "field-bg")),
        *((f"ink-{hue}", ground) for hue in ("red", "orange", "yellow", "green", "mint", "teal", "cyan", "blue", "indigo",
                                             "purple", "pink", "brown", "gray") for ground in ("surface", "raised")),
        ("fg", "surface-3"), ("fg-2", "surface-3"), ("selected-fg", "accent-soft"), ("fg", "accent-soft"),
        *(("on-accent", fill) for fill in ("accent", "neutral-bold", "danger-fill", "success-fill", "discovery-fill",
                                           "info-fill", "bold-blue", "bold-green", "bold-orange", "bold-purple",
                                           "bold-red", "bold-teal", "bold-magenta", "bold-gray")),
        ("on-warning", "warning-fill"), ("gray-strong", "surface-3"),
        *((ink, f"{kind}-bg") for kind in ("danger", "warning", "success", "discovery", "info") for ink in ("fg", kind)),
        *((f"{kind}-strong", f"{kind}-soft") for kind in ("danger", "warning", "success", "discovery", "info")),
        *((f"code-{part}", "code-bg") for part in ("fg", "kw", "str", "num", "comment", "fn", "type")),
        ("term-fg", "term-bg"), ("term-prompt", "term-bg"), ("chrome-fg", "chrome-bg"), ("on-callout", "callout"),
        *(("tile-fg", f"chart-{n}") for n in range(1, 7)),  # the names in a treemap's areas
    )
    SHAPE_PAIRS = (
        *((shape, ground) for shape in ("field-border", "focus", "selected-line", "border-strong")
          for ground in ("surface", "raised", "field-bg")),
        ("selected-line", "accent-soft"), ("on-accent", "neutral-bold"), ("on-accent", "success-fill"),
        *((f"{kind}-icon", ground) for kind in ("danger", "warning", "success", "discovery", "info")
          for ground in ("surface", "raised", "overlay", f"{kind}-bg")),
        *((fill, "surface") for fill in ("accent", "neutral-bold", "danger-fill", "success-fill", "ink-star",
                                         *(f"chart-{n}" for n in range(1, 7)))),
        *(("white", f"tile-{tile}") for tile in ("blue", "green", "orange", "purple", "teal", "red")),  # a space's picture
    )
    SAMPLED = ("TopNavigation", "SideNavigation", "NavigationItem", "PageHeader", "Breadcrumbs", "ButtonGroup",
               "SplitButton", "Select", "DatePicker", "AvatarGroup", "Lozenge", "Badge", "Tag", "Banner", "SectionMessage",
               "Flag", "InlineMessage", "Modal", "Popup", "DropdownMenu", "Tabs", "DynamicTable", "ProgressBar", "Tooltip",
               "EmptyState", "Board", "BoardColumn", "IssueCard", "PageTree", "PageTreeItem")
    EXAMPLE_NEEDLES = ("TopNavigation(", 'product: "jira"', "SideNavigation(", 'NavigationItem("Ferry board"',
                       "PageHeader(", "Breadcrumbs(", 'Text("Sprint 14")', "AvatarGroup {", 'BoardColumn("To do"',
                       'BoardColumn("In progress"', 'BoardColumn("In review"', 'BoardColumn("Done"',
                       *(f'type: "{t}"' for t in ("story", "task", "bug", "epic", "subtask")),
                       *(f'priority: "{p}"' for p in ("highest", "high", "medium", "low", "lowest")))
    #: C5: the elements named there and the role each stands on.
    ROLES = {"TopNavigation": "appbar", "SideNavigation": "sidebar", "NavigationItem": "navitem", "PageHeader": "card",
             "Breadcrumbs": "breadcrumb", "Button": "button", "IconButton": "button", "SplitButton": "toolbar",
             "ButtonGroup": "toolbar", "Textfield": "textfield", "TextArea": "textfield", "Select": "select",
             "Checkbox": "checkbox", "Radio": "radio", "Toggle": "toggle", "DatePicker": "datepicker",
             "Avatar": "avatar", "AvatarGroup": "toolbar", "Lozenge": "badge", "Badge": "badge", "Tag": "chip",
             "Banner": "alert", "SectionMessage": "alert", "Flag": "toast", "InlineMessage": "alert", "Modal": "dialog",
             "Popup": "card", "DropdownMenu": "menu", "Tabs": "tabs", "DynamicTable": "table",
             "ProgressBar": "progress", "Spinner": "progress", "Tooltip": "tooltip", "EmptyState": "emptystate",
             "Board": "board", "BoardColumn": "boardcolumn", "IssueCard": "kanbancard", "PageTree": "tree",
             "PageTreeItem": "treeitem"}

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("atlassian")

    def test_samples_declared(self):  # C6; a container's sample starts with its name and a closure
        for name in self.SAMPLED:
            self.assertRegex(self.pack["elements"][name].get("sample", ""), rf"^{name}( \{{|\()", name)

    def test_conformance_case(self):  # C12: the case carries the pattern's name
        index = json.loads((SHARED / "conformance" / "index.json").read_text(encoding="utf-8"))
        self.assertTrue(any(c["name"] == "atlassian-board" for c in index["cases"]))
        options = json.loads((SHARED / "conformance" / "atlassian-board.json").read_text(encoding="utf-8"))
        self.assertEqual(options, {"pack": "atlassian", "device": "desktop", "chrome": "browser"})

    def test_identity(self):  # C1, C2, C8
        p = self.pack
        self.assertEqual(p["framework"], "Atlassian Design System · Atlaskit, visual refresh (approximated)")
        self.assertEqual(p["version"], "visual refresh")
        self.assertEqual(p["modules"], ["Atlassian", "Atlaskit"])
        self.assertEqual(p["device"], "desktop")
        self.assertEqual({p["chrome"][d] for d in ("desktop", "wide", "tablet")}, {"browser"})
        self.assertEqual(p["trademarks"],
                         "Atlassian, Jira, Confluence and their logos are trademarks of Atlassian Pty Ltd.")

    def test_phone_layout(self):  # C2
        self.assertEqual(self.pack["chrome"]["phone"], "ios")
        css = (SHARED / "packs" / "atlassian" / "pack.css").read_text(encoding="utf-8")
        self.assertIn('[data-device^="phone"] .mkd-hstack[data-el="PageLayout"] > .mkd-sidebar { display: none; }', css)

    def test_tokens(self):  # C3: what it names is there in both appearances, in the refresh's character
        light, dark = self.pack["tokens"]["light"], self.pack["tokens"]["dark"]
        self.assertEqual(set(light), set(dark))
        for tokens in (light, dark):
            r, g, b = pack_colours.rgb(tokens["accent"])
            self.assertTrue(b > g > r, "the brand's blue")
            self.assertEqual(tokens["selected-fg"], tokens["selected-line"])
            self.assertRegex(tokens["font"], r'^"Atlassian Sans", "Charlie Text", .*system-ui.*, sans-serif$')
        self.assertEqual((light["surface"], light["raised"], light["overlay"], light["on-accent"]), ("#ffffff",) * 4)
        shade = {t: sum(pack_colours.rgb(dark[t])) for t in ("surface-2", "surface", "raised", "overlay", "surface-3")}
        self.assertLess(shade["surface-2"], shade["surface"])  # in dark what is raised is lighter
        self.assertLess(shade["surface"], shade["raised"])
        self.assertLessEqual(shade["raised"], shade["overlay"])
        for token, want in {"radius-s": "4px", "radius-m": "6px", "radius-l": "8px", "radius-xl": "12px",
                            "font-size": "14px", "fs-title": "24px", "pad": "16px"}.items():
            self.assertEqual((light[token], dark[token]), (want, want), token)

    def test_elements_and_roles(self):  # C5
        for name, role in self.ROLES.items():
            with self.subTest(element=name):
                el = self.pack["elements"][name]
                self.assertEqual(el["role"], role)
                self.assertTrue(el.get("doc"), name)
        self.assertIn('variant: "bordered"', self.pack["elements"]["DynamicTable"]["doc"])
        for name, variants in {"Button": {"default", "primary", "subtle", "warning", "danger", "discovery"},
                               "Lozenge": {"default", "success", "removed", "inprogress", "new", "moved"},
                               "IssueCard": {"story", "task", "bug", "epic", "subtask"}}.items():
            self.assertLessEqual(variants, set(self.pack["elements"][name]["variants"]), name)

    #: C10: the pack's own examples, in order, and the parts each must show.
    EXAMPLES = {
        "atlassian-board": EXAMPLE_NEEDLES,
        "atlassian-page": ('TopNavigation("Confluence", product: "confluence"', "SideNavigation(",
                           'NavigationItem("Harbour handbook"', "PageTree {", 'PageTreeItem("Timetables") {',
                           'PageTreeItem("Winter timetable", selected: true)',
                           'Breadcrumbs(["Harbour handbook", "Timetables"])',
                           'Text("Winter timetable").font("heading-xlarge")', 'Text("By Ana Lima")',
                           'Text("Departures").font("heading-medium")', "SectionMessage(", "DynamicTable(columns:",
                           'variant: "bordered"', "Comment(", "Textfield("),
        "atlassian-issue": ('TopNavigation("Jira", product: "jira"', "SideNavigation(", '"HARB-118"',
                            'Text("Show the next three departures on the pier screens").font("heading-large")',
                            'Text("Description")', 'Text("Child work items")', 'Text("Activity")', "Comment(",
                            'Button("In progress", dropdown: true, selected: true)', 'Card("Details"',
                            *(f'Text("{f}")' for f in ("Assignee", "Reporter", "Labels", "Priority")),
                            'Avatar("Ana Lima"', 'Tag("timetable"', 'Icon("priority.high")'),
    }

    def test_own_examples(self):  # C10: listed before the shared ones, with the parts they must show
        entries = _patterns_for("atlassian")
        self.assertEqual([(e["id"], e["packs"], e["device"], e["chrome"]) for e in entries],
                         [(name, ["atlassian"], "desktop", "browser") for name in self.EXAMPLES])
        for entry in entries:
            src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
            for needle in self.EXAMPLES[entry["id"]]:
                self.assertIn(needle, src, entry["id"])

    def test_examples_render_clean(self):  # C10: its own and every shared example, light and dark
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        shown = [e for e in index if "atlassian" in e.get("packs", ["atlassian"])]
        self.assertGreaterEqual(len(shown), 15)
        for entry in shown:
            self.assertNotIn("atlassian", [*entry.get("omit", []), *entry.get("variants", {})], entry["id"])
            src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
            for appearance in ("light", "dark"):
                with self.subTest(pattern=entry["id"], appearance=appearance):
                    res = render(src, RenderOptions(pack="atlassian", appearance=appearance,
                                                    **{k: entry[k] for k in ("device", "chrome") if k in entry}))
                    self.assertEqual([str(d) for d in res.diagnostics], [])

    def test_site_page(self):  # C10, C11: the page shows the board and the Confluence page
        page = (ROOT / "examples" / "site" / "docs" / "packs" / "atlassian.md").read_text(encoding="utf-8")
        for name in ("atlassian-board", "atlassian-page"):
            self.assertIn((SHARED / "patterns" / f"{name}.mockitdown").read_text(encoding="utf-8").strip(), page, name)
        nav = (ROOT / "examples" / "site" / "mkdocs.yml").read_text(encoding="utf-8")
        self.assertRegex(nav, r"\n\s+- Atlassian: packs/atlassian\.md\n")  # its place in the group: test_group_order (R-PACK-012.C9)


class AtlassianArtworkTests(unittest.TestCase):
    """R-PACK-035 TC-1 step 3 (C7, C8, ADR-26.D3): the icons and logos are the pack's own, written in its two files."""

    #: C7's list, by the names ADS gives them where it names one.
    NAMED = ("story", "task", "bug", "epic", "subtask", "priority.highest", "priority.high", "priority.medium",
             "priority.low", "priority.lowest", "add", "search", "notification", "help", "settings", "app.switcher",
             "chevron.up", "chevron.down", "chevron.left", "chevron.right", "more", "edit", "delete", "star", "watch",
             "link", "attachment", "comment", "page", "space", "filter")

    @classmethod
    def setUpClass(cls):
        cls.folder = SHARED / "packs" / "atlassian"
        cls.pack = _pack_json("atlassian")
        cls.css = (cls.folder / "pack.css").read_text(encoding="utf-8")

    def _icon(self, name):
        res = render(f'Icon("{name}")', RenderOptions(pack="atlassian", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [], name)
        return re.search(r'data-icon="([^"]*)"', res.html)[1]

    def test_only_the_two_files(self):  # no copied icon or logo file
        self.assertEqual(sorted(p.name for p in self.folder.rglob("*")), ["pack.css", "pack.json"])

    def test_named_and_core_icons_are_the_packs(self):
        core = json.loads((SHARED / "icons" / "icons.json").read_text(encoding="utf-8"))["glyphs"]
        for name in (*self.NAMED, *core):
            if name != "apple.logo":  # Apple's mark keeps the shared drawing
                with self.subTest(icon=name):
                    self.assertTrue(self._icon(name).startswith("atlassian:"))

    def test_other_names_of_a_core_icon_draw_the_packs_glyph(self):  # the shared aliases, not only the pack's
        for alias, glyph in {"magnifyingglass": "search", "more_vert": "ellipsis.vertical", "close": "xmark"}.items():
            self.assertEqual(self._icon(alias), f"atlassian:{glyph}")

    def test_glyphs_are_svg_on_the_16_point_grid(self):
        for name, body in self.pack["glyphs"].items():
            with self.subTest(glyph=name):
                self.assertRegex(body, r"^(<(path|circle|rect|g)\b.*)$")
                self.assertNotRegex(body, r"href|url\(|<image")
        self.assertIn('.mkd-icon[data-icon^="atlassian:"] { fill: none; stroke: currentColor;', self.css)

    def test_logos_in_the_stylesheet(self):  # C8, ADR-16.D4
        for product in ("atlassian", "jira", "confluence"):
            self.assertIn(f'--mkd-{product}-logo: url("data:image/svg+xml,', self.css)
            self.assertIn(f"var(--mkd-{product}-logo)", self.css)
            html = render(f'TopNavigation("X", product: "{product}")', RenderOptions(pack="atlassian")).html
            self.assertRegex(html, rf'mkd-appbar__logo[^>]*>\s*<svg[^>]*data-icon="atlassian:{product}"')
        for url in re.findall(r"url\(\"?([^\")]*)", stylesheet(["atlassian"])):
            self.assertTrue(url.startswith("data:"), url[:60])

    def test_card_marks_are_the_glyphs(self):  # an issue card's type and priority are masks of the same drawings
        marks = {**{t: t for t in ("story", "task", "bug", "epic", "subtask")},
                 **{p: f"priority.{p}" for p in ("highest", "high", "medium", "low", "lowest")}}
        for mark, glyph in marks.items():
            uri = re.search(rf'--mkd-mark-{mark}: url\("data:image/svg\+xml,([^"]*)"\)', self.css)[1]
            paths = re.findall(r" d='([^']*)'", unquote_to_bytes(uri).decode())
            self.assertEqual(paths, re.findall(r' d="([^"]*)"', self.pack["glyphs"][glyph]), mark)
