"""The rest of the macOS entry of `swiftui` as a Mac draws it (R-PACK-048.TC-1, issue #215): the month and the clock of a
graphical DatePicker, the sample calls of the platform, and the colons a Mac's labels do not have. The geometry is read in
a browser by `typescript/tests/browser/swiftui-mac-look.spec.mjs`."""

from __future__ import annotations

import json
import re
import unittest

from mockitdown import RenderOptions, render

from tests.helpers import ROOT
from tests.swiftui_css import swiftui_css

SHARED = ROOT.parent / "shared"
SWIFTUI_CSS = swiftui_css()
REFERENCE = json.loads((SHARED / "reference" / "swiftui.json").read_text(encoding="utf-8"))
MAC = ({"device": "desktop"}, {"device": "wide"}, {"device": "fit", "platform": "macos"}, {"device": "desktop", "pack": "catalyst"})
OTHER = ({"device": "phone"}, {"device": "tablet"}, {"device": "fit", "platform": "ios"}, {"device": "fit", "platform": "visionos"})


def draw(source: str, **options: object) -> str:
    result = render(source, RenderOptions(**{"pack": "swiftui", **options}))
    assert not result.diagnostics, (source, [str(d) for d in result.diagnostics])
    return result.html


class MonthAndClock(unittest.TestCase):
    def picker(self, components: str = "", selection: str = "2026-11-23T15:30") -> str:
        more = f", displayedComponents: [{components}]" if components else ""
        return f'DatePicker("Starts", selection: "{selection}"{more}).datePickerStyle(.graphical)'

    def test_a_month_and_a_clock(self) -> None:
        for options in MAC:
            html = draw(self.picker(), **options)
            self.assertIn(">Nov 2026<", html, options)
            self.assertEqual(html.count('class="mkd-calendar__day"'), 42, options)
            self.assertEqual(re.findall(r'weekday">(\w+)<', html), ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"])
            self.assertEqual(re.findall(r'__hour">(\d+)<', html), [str(n) for n in range(1, 13)])
            self.assertIn("--mkd-hour:105.0deg;--mkd-minute:180deg", html)
            self.assertIn('mkd-calendar__period">PM<', html)

    def test_the_displayed_components(self) -> None:
        for options in MAC:
            date, time = draw(self.picker(".date"), **options), draw(self.picker(".hourAndMinute"), **options)
            self.assertIn("mkd-calendar__grid", date)
            self.assertNotIn("mkd-calendar__clock", date)
            self.assertIn("mkd-calendar__clock", time)
            self.assertNotIn("mkd-calendar__grid", time)

    def test_the_default_time_and_a_short_month(self) -> None:
        html = draw('DatePicker("Starts", selection: "2026-02-01").datePickerStyle(.graphical)', device="desktop")
        self.assertEqual(html.count('class="mkd-calendar__day"'), 42)  # four weeks, and the two after them
        self.assertIn('mkd-calendar__period">AM<', html)

    def test_the_other_forms_keep_their_month(self) -> None:
        for options in OTHER:
            html = draw(self.picker(), **options)
            self.assertIn("November 2026", html, options)
            self.assertNotIn("mkd-calendar__clock", html, options)
            self.assertEqual(html.count('class="mkd-calendar__day"'), 35, options)
        pad = draw(self.picker() + "\n.userInterfaceIdiom(.pad)", pack="catalyst", device="desktop")
        self.assertNotIn("mkd-calendar__clock", pad)
        self.assertIn("November 2026", draw('Calendar(selection: "2026-11-23")', device="desktop"))


class Labels(unittest.TestCase):
    def test_no_colon_at_the_mac_forms(self) -> None:
        """A Mac writes a form's labels without a colon: every rule that adds one leaves out the Mac forms."""
        rules = [r for r in re.findall(r"[^{}]+\{[^{}]*\}", SWIFTUI_CSS) if re.search(r'content:[^;}]*":"', r)]
        self.assertTrue(rules)
        for rule in rules:
            self.assertIn(':not([data-device="desktop"], [data-device="wide"])', rule.split("{")[0], rule)


class Samples(unittest.TestCase):
    def test_every_sample_of_the_platform_shows_what_the_mac_has(self) -> None:
        pack = json.loads((SHARED / "packs" / "swiftui" / "pack.json").read_text(encoding="utf-8"))
        samples = pack["platforms"]["macos"]["samples"]
        for name in ("CommandGroup", "CommandMenu", "TimelineView", "Tooltip", "ColorPicker", "LabeledContent", "ColorSwatches",
                     "TableColumn", "DockSeparator", "NavigationStack"):
            self.assertIn(name, samples)
        for name, source in samples.items():
            self.assertIn(f"{name}(", source.replace(" {", "("), name)
            self.assertNotIn('Button("Action")', source, name)
            html = draw(source, platform="macos", device="fit")
            self.assertTrue(re.sub(r"<[^>]+>", "", html).strip() or "<svg" in html or name in ("ColorSwatches", "Spacer"), name)

    def test_the_reference_uses_them_for_macos_only(self) -> None:
        for e in REFERENCE["elements"]:
            if e["name"] in ("CommandMenu", "NavigationStack", "LabeledContent"):
                self.assertIn("macos", e["platform_samples"], e["name"])
                self.assertNotEqual(e["platform_samples"]["macos"]["sample"], e["sample"])


if __name__ == "__main__":
    unittest.main()
