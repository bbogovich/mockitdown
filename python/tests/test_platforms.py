"""The platforms of a pack (R-PACK-047.TC-1) and those of `swiftui` (R-PACK-048.TC-1, steps 1, 2 and 5)."""

from __future__ import annotations

import io
import json
import re
import sys
import tempfile
import unittest
from contextlib import redirect_stdout
from pathlib import Path

from mockitdown import RenderOptions, render
from mockitdown.cli import main
from mockitdown.options import coerce_fence_options
from mockitdown.packs import registry

ROOT = Path(__file__).resolve().parents[1]
SHARED = ROOT.parent / "shared"
DOCS = ROOT / "examples" / "site" / "docs" / "reference"
sys.path.insert(0, str(ROOT / "tools"))

import gen_reference  # noqa: E402
from conformance_cases import build_cases  # noqa: E402
from pack_groups import LABELS  # noqa: E402

IDS = {"i": "ios", "m": "macos", "w": "watchos", "v": "visionos", "t": "tvos"}


def ids(letters: str) -> list[str]:
    return [IDS[c] for c in "imwvt" if c in letters]


def table(text: str) -> dict[str, str]:
    """`letters: name name …` per line → name → letters."""
    out = {}
    for line in text.strip().splitlines():
        letters, names = line.split(":")
        for n in names.split():
            out[n] = letters.strip()
    return out


# Apple's documentation, read 2026-12-15: the `platforms` each page of developer.apple.com/documentation lists, for the
# symbol named like the element (swiftui, and webkit, mapkit, avkit, tipkit, photosui, charts, spritekit, scenekit,
# realitykit, authenticationservices, and watchkit for NowPlayingView). i = iOS and iPadOS, m = macOS, w = watchOS, v = visionOS, t = tvOS; Mac Catalyst
# is not a platform of the pack. A view modifier's page stands for the element that draws what it presents (`popover`,
# `inspector`, `alert`, `confirmationDialog`, `sheet`).
APPLE = table("""
    imwvt: Text Label Image AsyncImage Link Button RenameButton SignInWithAppleButton Toggle Picker TextField SecureField
    imwvt: ProgressView List Form Section TabSection LabeledContent NavigationLink NavigationStack NavigationView
    imwvt: NavigationSplitView TabView Tab ToolbarItem ToolbarItemGroup Alert ConfirmationDialog Sheet TipView
    imwvt: ContentUnavailableView Map VideoPlayer SceneView SpriteView Canvas Chart BarMark LineMark AreaMark SectorMark
    imwvt: PointMark ScrollView ScrollViewReader GeometryReader ViewThatFits TimelineView AnyView EmptyView WindowGroup
    imwvt: UnevenRoundedRectangle ContainerRelativeShape ConcentricRectangle
    imwv: ShareLink PhotosPicker Slider Stepper DatePicker Gauge
    imwt: GlassEffectContainer
    iwvt: ActionSheet
    imvt: ControlGroup Menu RealityView
    imv: PasteButton TextEditor ColorPicker DisclosureGroup OutlineGroup GroupBox Table TableColumn TableRow CommandMenu
    imv: CommandGroup WebView Popover DisclosureTableRow
    iv: EditButton MultiDatePicker
    im: ToolbarSpacer Inspector
    m: HelpLink SettingsLink MenuBarExtra HSplitView VSplitView Settings UtilityWindow
    w: TextFieldLink NowPlayingView WKNotificationScene
""")

#: The same, for the styles (`ButtonStyle.glass`, `PickerStyle.wheel`, …); a style not named here is on all five, or
#: wherever its element is.
APPLE_STYLES = {
    "Button": {"glass": "imwt", "glassProminent": "imwt", "link": "m", "accessoryBar": "m", "accessoryBarAction": "m",
               "card": "t"},
    "Toggle": {"button": "imwv", "checkbox": "m"},
    "Picker": {"menu": "imvt", "segmented": "imvt", "radioGroup": "m", "wheel": "iwv", "navigationLink": "iwvt",
               "palette": "imv"},
    "TextField": {"roundedBorder": "imv"},
    "SecureField": {"roundedBorder": "imv"},
    "DatePicker": {"compact": "imv", "graphical": "imv", "wheel": "iwv", "field": "m", "stepperField": "m"},
    "List": {"insetGrouped": "iv", "grouped": "ivt", "inset": "imv", "sidebar": "imv", "bordered": "m",
             "carousel": "w", "elliptical": "w"},
    "ControlGroup": {"navigation": "imv", "palette": "imv", "compactMenu": "imv"},
    "Table": {"bordered": "m"},
    "TabView": {"page": "iwvt", "verticalPage": "w", "sidebarAdaptable": "imvt", "tabBarOnly": "imvt"},
}

# The pack's own inventions name no Apple symbol: each is judged by the part of a system it draws, as the pack draws it.
PARTS = table("""
    imwvt: Row Toolbar AppleLogo
    imv: Card
    m: Desktop DesktopIcon MenuBar AppleMenu AppMenu MenuBarMenu MenuBarClock Dock DockItem DockSeparator
    m: Window WindowToolbar AddressField FileIcon OpenPanel SavePanel
    i: HomeScreen HomeWidget HomeGrid AppIcon HomeSearch HomeDock
    w: WatchFace Complication SmartStack
    v: Ornament VolumeView
    t: Shelf PosterCard TopShelf
""")

# A core element the pack inherits is judged by its counterpart: the Apple symbol that does its job, read the same day, or
# the system app that shows it. What is only text, shapes or Swift Charts marks (Avatar, Chip, Stat, BarChart, …) can be
# made on every platform and is not named here.
COUNTERPARTS = {
    "toggleStyle checkbox": ("m", "Checkbox"),
    "pickerStyle radioGroup": ("m", "RadioButton RadioGroup"),
    "NSPathControl": ("m", "Breadcrumb"),
    "the Terminal app; the Installer's steps": ("m", "Terminal Steps"),
    "help tags, which its page gives macOS and visionOS": ("mv", "Tooltip"),
    "pickerStyle segmented; Menu": ("imvt", "SegmentedControl MenuItem"),
    "listStyle sidebar": ("imv", "Sidebar NavItem"),
    "datePickerStyle graphical": ("imv", "Calendar"),
    "dropDestination, draggable": ("imv", "Dropzone Board BoardColumn KanbanCard"),
    "DisclosureGroup, OutlineGroup": ("imv", "Accordion Tree TreeItem"),
    "Table": ("imv", "Spreadsheet"),
    "TextEditor, textSelection": ("imv", "CodeEditor CodeBlock"),
    "KeyboardShortcut": ("imv", "Kbd"),
    "ColorPicker": ("imv", "ColorSwatches"),
    "Freeform": ("imv", "StickyNote Whiteboard"),
    "Calendar's day and week views": ("imv", "Schedule Gantt"),
    "RequestReviewAction": ("imv", "Rating"),
    "badge": ("imv", "Badge"),
    "pointerStyle, UIPointerInteraction, UIBandSelectionInteraction": ("imv", "Pointer SelectionRect"),
    "Gauge": ("imwv", "GaugeChart"),
    "Messages": ("imwv", "MessageBubble"),
    "a thread of comments, which no watch app shows": ("imv", "Comment"),
    "tabViewStyle page; on the watch the TabView's own dots": ("ivt", "Pagination"),
    "ToolbarItemPlacement.bottomBar; on the watch the toolbar's own corners": ("ivt", "FloatingActionButton"),
    "alert and confirmationDialog, which have the watch's own drawing": ("imvt", "Dialog"),
    "a bar or a strip over the content, which the watch's display has no room for": ("imvt", "AppBar Banner Tabs Toast"),
    "Swift Charts, which the HIG asks to keep simple on a watch": (
        "imvt", "RadarChart FunnelChart Treemap CandlestickChart BubbleChart"),
}

ENTRIES = {
    "ios": ("SwiftUI for iOS and iPadOS", "Mobile", ["phone", "phone-landscape", "tablet", "tablet-portrait"]),
    "macos": ("SwiftUI for macOS", "Desktop", ["desktop", "wide"]),
    "watchos": ("SwiftUI for watchOS", "Watch, TV and headset", ["watch"]),
    "visionos": ("SwiftUI for visionOS", "Watch, TV and headset", ["vision"]),
    "tvos": ("SwiftUI for tvOS", "Watch, TV and headset", ["tv"]),
}

CONTROLS = 'Button("Save").buttonStyle(.bordered); Toggle("Wi-Fi", isOn: true); Picker("Sort", selection: "Date") { Text("Date") }'


def reference(name: str) -> dict:
    return json.loads((SHARED / "reference" / f"{name}.json").read_text(encoding="utf-8"))


def draw(source: str, **options):
    return render(source, RenderOptions(**{"pack": "swiftui", **options}))


def frame(html: str) -> str:
    return re.search(r'<div class="mkd-frame"[^>]*>', html)[0]


def screen(html: str) -> str:
    """The views, without the frame and its chrome; the anchors are numbered by the source, the same in each."""
    return re.search(r'<div class="mkd-screen">.*', html, re.S)[0]


class Loading(unittest.TestCase):
    """R-PACK-047.TC-1 step 1."""

    def test_platforms_in_order_the_first_the_default(self):
        p = registry().get("swiftui")
        self.assertEqual([x.id for x in p.platforms], list(ENTRIES))
        self.assertEqual({x.id: (x.name, x.group, list(x.devices)) for x in p.platforms}, ENTRIES)
        self.assertEqual(p.platform("macos").name, "SwiftUI for macOS")
        self.assertIsNone(p.platform("beos"))

    def test_the_shared_examples_are_for_ios_and_macos(self):
        """R-PACK-048.C6: offered unless pack.json's `sharedExamples` is false."""
        p = registry().get("swiftui")
        self.assertEqual([x.id for x in p.platforms if x.shared_examples], ["ios", "macos"])

    def test_availability_of_elements_and_variants(self):
        p = registry().get("swiftui")
        self.assertEqual(p.availability("Dock"), ("macos",))
        self.assertEqual(p.availability("Text"), tuple(ENTRIES))
        self.assertEqual(p.availability("Checkbox"), ("macos",))  # an inherited element the others leave out
        self.assertEqual(p.availability("Picker", "wheel"), ("ios", "watchos", "visionos"))
        self.assertEqual(p.availability("Picker", "inline"), tuple(ENTRIES))
        # a variant is nowhere its element is not
        self.assertEqual(p.availability("DatePicker", "automatic"), ("ios", "macos", "watchos", "visionos"))

    def test_a_child_has_none_and_a_pack_without_platforms_is_as_before(self):
        for pid in ("catalyst", "fluent", "base"):
            p = registry().get(pid)
            self.assertEqual(p.platforms, (), pid)
            self.assertEqual(p.availability("Checkbox"), (), pid)
        self.assertNotIn("platforms", reference("catalyst"))
        self.assertFalse([e["name"] for e in reference("catalyst")["elements"] if "platforms" in e])

    def test_a_site_pack_may_name_platforms(self):
        with tempfile.TemporaryDirectory() as d:
            (Path(d) / "two").mkdir()
            (Path(d) / "two" / "pack.json").write_text(json.dumps({
                "id": "two", "name": "Two", "device": "phone", "elements": {},
                "platforms": {"b": {"name": "Two B", "group": "Desktop", "devices": ["desktop"]},
                              "a": {"name": "Two A", "group": "Mobile", "devices": ["phone"], "omits": ["Text"],
                                    "sharedExamples": False}}}))
            reg = registry((d,))
            self.assertEqual([x.id for x in reg.get("two").platforms], ["b", "a"])
            self.assertEqual(reg.get("two").availability("Text"), ("b",))
            self.assertEqual([x.shared_examples for x in reg.get("two").platforms], [True, False])
            html = render('Text("x")', RenderOptions(pack="two", platform="a", pack_paths=(d,)))
            self.assertEqual(html.diagnostics, [])


class Figure(unittest.TestCase):
    """R-PACK-047.TC-1 steps 2 and 3 (the computed style: typescript/tests/browser/platforms.spec.mjs)."""

    def test_fit_is_drawn_as_the_default_form_without_its_frame(self):
        desktop = draw(CONTROLS, device="desktop", chrome="none").html
        fit = draw(CONTROLS, device="fit", platform="macos").html
        self.assertEqual(screen(fit), screen(desktop))
        f = frame(fit)
        for part in ('data-device="desktop"', 'data-chrome="none"', 'data-platform="macos"', 'data-fit="true"'):
            self.assertIn(part, f)
        self.assertNotIn("--mkd-w", f)
        self.assertNotIn("mkd-chrome--titlebar", fit)
        self.assertIn('data-device="fit"', fit.split(">")[0])

    def test_fit_takes_the_platform_s_variants(self):
        menu = 'Picker("Size", selection: "M") { Text("S"); Text("M") }.pickerStyle(.menu)'
        self.assertEqual(screen(draw(menu, device="fit", platform="watchos").html),
                         screen(draw(menu, device="watch", chrome="none").html))

    def test_without_the_attribute_nothing_changes(self):
        f = frame(draw(CONTROLS, device="fit").html)
        self.assertIn('data-device="fit"', f)
        self.assertNotIn("data-platform", f)

    def test_the_default_device(self):
        for pid, (_, _, devices) in ENTRIES.items():
            self.assertEqual(draw(CONTROLS, platform=pid).html, draw(CONTROLS, device=devices[0]).html, pid)
        # before the site's default, after the device the source names
        self.assertEqual(draw(CONTROLS, platform="tvos", default_device="fit").html, draw(CONTROLS, device="tv").html)
        named = '@Screen(device: "tablet")\nText("x")'
        self.assertEqual(draw(named, platform="macos").html, draw(named).html)

    def test_another_device_keeps_its_form(self):
        self.assertEqual(draw(CONTROLS, platform="macos", device="phone").html, draw(CONTROLS, device="phone").html)

    def test_an_unknown_platform_warns_and_is_ignored(self):
        r = draw(CONTROLS, device="fit", platform="beos")
        self.assertEqual([(d.code, d.message) for d in r.diagnostics],
                         [("platform", "unknown platform 'beos'; ignored (known: ios, macos, watchos, visionos, tvos)")])
        self.assertEqual(r.html, draw(CONTROLS, device="fit").html)
        r = draw(CONTROLS, pack="fluent", platform="macos")
        self.assertEqual([d.message for d in r.diagnostics],
                         ["unknown platform 'macos'; ignored (pack 'fluent' has no platforms)"])
        self.assertEqual(r.html, draw(CONTROLS, pack="fluent").html)

    def test_an_element_outside_its_platforms_renders(self):
        for src in ('Dock { DockItem("Mail", systemImage: "envelope") }', 'WatchFace("10:09")', 'Checkbox("On")',
                    'Button("Go").buttonStyle(.card)'):
            r = draw(src, device="fit", platform="ios")
            self.assertEqual(r.diagnostics, [], src)
            self.assertEqual(screen(r.html), screen(draw(src, device="phone", chrome="none").html), src)

    def test_the_command_line(self):
        with tempfile.TemporaryDirectory() as d:
            f = Path(d) / "a.swift"
            f.write_text('import SwiftUI\nText("x")\n')
            out = io.StringIO()
            with redirect_stdout(out):
                self.assertEqual(main(["render", str(f), "--platform", "macos"]), 0)
            self.assertIn('data-device="desktop"', out.getvalue())

    def test_the_fence(self):
        values, problems = coerce_fence_options({"pack": "swiftui", "platform": "macos", "device": "fit"})
        self.assertEqual(problems, [])
        self.assertEqual(render(CONTROLS, RenderOptions().with_overrides(**values)).html,
                         draw(CONTROLS, device="fit", platform="macos").html)


class Reference(unittest.TestCase):
    """R-PACK-047.TC-1 steps 4 and 5."""

    @classmethod
    def setUpClass(cls):
        cls.data = reference("swiftui")
        cls.by_name = {e["name"]: e for e in cls.data["elements"]}

    def offered(self, platform: str) -> list[str]:
        return [n for n, e in self.by_name.items() if platform in e.get("platforms", list(ENTRIES))]

    def test_the_data(self):
        self.assertEqual({p["id"]: (p["name"], p["group"], p["devices"]) for p in self.data["platforms"]}, ENTRIES)
        self.assertEqual({p["id"]: p["shared_examples"] for p in self.data["platforms"] if "shared_examples" in p},
                         {"watchos": False, "visionos": False, "tvos": False})  # said only where they are not offered
        self.assertEqual(self.by_name["Dock"]["platforms"], ["macos"])
        self.assertEqual(self.by_name["Checkbox"]["platforms"], ["macos"])
        self.assertNotIn("platforms", self.by_name["Text"])  # on all of them: not said
        self.assertEqual(self.by_name["Button"]["variant_platforms"]["card"], ["tvos"])
        pack = registry().get("swiftui")
        for n, e in self.by_name.items():
            self.assertEqual(tuple(e.get("platforms", ENTRIES)), pack.availability(n), n)

    def test_the_index(self):
        groups = {g["title"]: g for g in reference("index")["groups"]}
        self.assertEqual(list(groups), ["Core", "Wireframe", "Desktop", "Web", "Mobile", "Watch, TV and headset", "Retro",
                                        "Retro Mobile"])
        found = [(t, e["platform"], e["name"]) for t, g in groups.items() for e in g["entries"] if e["pack"] == "swiftui"]
        self.assertEqual(sorted(found), sorted((g, i, n) for i, (n, g, _) in ENTRIES.items()))
        self.assertEqual([e["platform"] for e in groups["Watch, TV and headset"]["entries"]],
                         ["watchos", "visionos", "tvos"])
        for t, g in groups.items():  # `packs` is what it was: each pack once, in one group
            rest = [e for e in g["entries"] if e.get("platform") in (None, "ios")]
            self.assertEqual([e["pack"] for e in rest], g["packs"], t)
            # a pack with a label of its own is named, the year of a handheld (R-PACK-012.C10)
            self.assertTrue(all(set(e) == ({"pack", "platform", "name"} if e["pack"] == "swiftui"
                                           else {"pack", "name"} if e["pack"] in LABELS else {"pack"})
                                for e in g["entries"]), t)

    def test_the_menu(self):
        nav = gen_reference.nav_yaml().splitlines()
        group, found = None, []
        for line in nav:
            if re.fullmatch(r"      - [^:]+:", line):
                group = line.strip(" -:")
            m = re.fullmatch(r"          - (.+): reference/(swiftui.*)\.md", line)
            if m:
                found.append((group, m[1], m[2]))
        self.assertEqual(sorted(found), sorted(
            (g, n, "swiftui" if i == "ios" else f"swiftui-{i}") for i, (n, g, _) in ENTRIES.items()))

    def test_each_page(self):
        address = {i: "swiftui.md" if i == "ios" else f"swiftui-{i}.md" for i in ENTRIES}
        for pid, (name, _, devices) in ENTRIES.items():
            with self.subTest(pid):
                text = (DOCS / address[pid]).read_text(encoding="utf-8")
                self.assertTrue(text.startswith(f"# {name}\n"))
                shown = re.findall(r"^### `(\w+)`$", text, re.M)
                self.assertEqual(sorted(shown), sorted(self.offered(pid)))
                only = {n for n in shown if self.by_name[n].get("platforms") == [pid]}
                self.assertEqual(set(shown[:len(only)]), only)
                self.assertEqual({o for o in ENTRIES if f"]({address[o]})" in text}, set(ENTRIES) - {pid})
                self.assertIn("`import SwiftUI`", text)
                self.assertIn("share one import", text)
                fences = re.findall(r"^```mockitdown (.*)$", text, re.M)
                self.assertEqual(len(fences), len(shown))
                self.assertEqual(set(fences), {f'pack="swiftui" platform="{pid}" device="fit" source="true"'})
                forms = next(x for x in text.splitlines() if x.startswith("**Device forms:**"))
                self.assertEqual(re.findall(r"`([\w-]+)`", forms), [*devices, "fit"])

    def test_the_variants_shown_are_the_platform_s(self):
        text = (DOCS / "swiftui-macos.md").read_text(encoding="utf-8")
        card = text[text.index("### `Button`"):]
        card = card[:card.index("</div>")]
        self.assertIn("variants <code>automatic</code>", card)
        self.assertIn('.variant("link")', card)
        self.assertNotIn('.variant("card")', card)

    def test_packs_lists_it_once_with_its_platforms(self):
        out = io.StringIO()
        with redirect_stdout(out):
            main(["packs"])
        lines = [x for x in out.getvalue().splitlines() if x.startswith("swiftui ")]
        self.assertEqual(len(lines), 1)
        self.assertIn("platforms ios, macos, watchos, visionos, tvos", lines[0])
        out = io.StringIO()
        with redirect_stdout(out):
            main(["packs", "--json"])
        rows = {r["id"]: r for r in json.loads(out.getvalue())}
        self.assertEqual(rows["swiftui"]["platforms"],
                         [{"id": i, "name": n, "group": g, "devices": d} for i, (n, g, d) in ENTRIES.items()])
        self.assertEqual(rows["fluent"]["platforms"], [])


class Swiftui(unittest.TestCase):
    """R-PACK-048.TC-1 steps 1, 2 and 5."""

    def test_the_views_are_where_apple_documents_them(self):
        p = registry().get("swiftui")
        wanted = {**APPLE, **PARTS}
        self.assertEqual(sorted(wanted), sorted(p.own_elements))  # a new element needs a line in a table
        for n, letters in wanted.items():
            self.assertEqual(list(p.availability(n)), ids(letters), n)
            for v in p.elements[n].variants:
                also = APPLE_STYLES.get(n, {}).get(v, "imwvt")
                self.assertEqual(list(p.availability(n, v)), [x for x in ids(letters) if x in ids(also)], f"{n}.{v}")
                self.assertTrue(p.availability(n, v), f"{n}.{v}")

    def test_core_elements_without_a_counterpart_are_left_out(self):
        p = registry().get("swiftui")
        wanted = {n: letters for letters, names in COUNTERPARTS.values() for n in names.split()}
        for n in set(p.elements) - set(p.own_elements):
            self.assertEqual(list(p.availability(n)), ids(wanted.pop(n, "imwvt")), n)
        self.assertEqual(wanted, {})

    def test_names_in_the_data_are_known(self):
        """A misspelt platform, element or variant would go unnoticed: availability never warns (R-PACK-047.C3)."""
        raw = json.loads((SHARED / "packs" / "swiftui" / "pack.json").read_text(encoding="utf-8"))
        p = registry().get("swiftui")
        for pid, x in raw["platforms"].items():
            self.assertLessEqual(set(x["omits"]), set(p.elements) - set(p.own_elements), pid)
            self.assertLessEqual(set(x["devices"]), set(p.forms()), pid)
        for n, e in raw["elements"].items():
            self.assertLessEqual(set(e.get("platforms", ())), set(ENTRIES), n)
            self.assertLessEqual(set(e.get("variantPlatforms", {})), set(e.get("variants", ())), n)

    def test_every_element_of_every_entry_renders(self):
        for e in reference("swiftui")["elements"]:
            for pid in e.get("platforms", ENTRIES):
                own = {**e, **e.get("platform_samples", {}).get(pid, {})}
                for key in ("sample", "variants_sample"):
                    if not own[key]:
                        continue
                    r = draw(own[key], device="fit", platform=pid)
                    self.assertEqual([str(d) for d in r.diagnostics], [], f"{pid} {e['name']} {key}")
                    if e["name"] not in ("EmptyView", "TableColumn"):  # a column draws nothing outside a Table
                        self.assertNotIn('<div class="mkd-screen"></div>', r.html, f"{pid} {e['name']}")

    def test_cases_without_a_platform_are_unchanged(self):
        """The markup of every case is kept in shared/conformance; here: none of the older ones names a platform."""
        named = [c.name for c in build_cases() if "platform" in c.options]
        self.assertTrue(named and all(re.search(r"platform|^swiftui-(mac|watch)-", n) for n in named), named)
        for f in (SHARED / "conformance").glob("*.html"):
            if f.stem not in named:
                self.assertNotIn("data-platform", f.read_text(encoding="utf-8"), f.name)


if __name__ == "__main__":
    unittest.main()
