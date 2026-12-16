"""What a watch app needs in `swiftui` (R-PACK-048.TC-1, steps 2 to 4, for watchOS): the request for text, the list
styles, Now Playing, a notification's two looks, and the controls and presentations in the watch's own form."""

from __future__ import annotations

import json
import re
import unittest

from mockitdown import RenderOptions, render
from mockitdown.packs import registry

from tests.helpers import ROOT
from tests.swiftui_css import swiftui_css

SHARED = ROOT.parent / "shared"
SWIFTUI_CSS = swiftui_css()


def draw(source: str, **options: object) -> str:
    result = render(source, RenderOptions(**{"pack": "swiftui", "platform": "watchos", **options}))
    assert not result.diagnostics, [str(d) for d in result.diagnostics]
    return result.html


def el(html: str, name: str) -> str:
    """The opening tag of the first element `name`."""
    found = re.search(rf'<\w+[^>]*data-el="{name}"[^>]*>', html)
    assert found, name
    return found.group(0)


def order(case: unittest.TestCase, html: str, *parts: str) -> None:
    at = [html.find(p) for p in parts]
    case.assertNotIn(-1, at, parts)
    case.assertEqual(at, sorted(at), parts)


class NewElements(unittest.TestCase):
    def test_text_field_link_is_a_button(self) -> None:
        html = draw('TextFieldLink("Add Note")')
        self.assertIn("mkd-button", el(html, "TextFieldLink"))
        self.assertIn("Add Note", html)
        html = draw('TextFieldLink(prompt: Text("Note")) { Label("Add", systemImage: "plus") } onSubmit: { text in }')
        order(self, html, 'data-icon="plus"', "Add")

    def test_list_styles(self) -> None:
        for style in ("carousel", "elliptical"):
            html = draw(f'List {{ Text("A"); Text("B") }}.listStyle(.{style})')
            self.assertIn(f'data-variant="{style}"', el(html, "List"))
            self.assertIn(f'.mkd-list[data-variant="{style}"]', SWIFTUI_CSS)

    def test_now_playing(self) -> None:
        html = draw('NowPlayingView("Low Tide", artist: "Harbour Lights", isPlaying: true, progress: 0.4)')
        order(self, html, 'data-el="NowPlayingView"', "Low Tide", "Harbour Lights", 'data-key="back"',
              'data-key="play" role="button" aria-label="Pause"', 'data-icon="pause"', 'data-key="forward"', 'data-key="output"', 'data-key="more"')
        self.assertIn('style="--mkd-played:0.4"', html)

    def test_now_playing_with_nothing_to_play(self) -> None:
        html = draw("NowPlayingView()")
        self.assertIn("Not Playing", html)
        self.assertIn('data-icon="play"', html)
        self.assertIn("--mkd-played:0\"", html)
        self.assertIn('--mkd-played:1"', draw('NowPlayingView("x", progress: 7)'))

    def test_the_long_look(self) -> None:
        html = draw('WKNotificationScene("High Water", body: "Slack at 10:40.", systemImage: "bell.fill") {'
                    ' Text("Pier 4"); Button("Snooze") {} }')
        self.assertIn('data-variant="longLook"', el(html, "WKNotificationScene"))
        order(self, html, "mkd-card__appicon", "mkd-card__platter", ">now<", "High Water", "Slack at 10:40.", "Pier 4",
              "mkd-card__actions", "Snooze", "Dismiss")

    def test_the_system_always_adds_dismiss(self) -> None:
        html = draw('WKNotificationScene("High Water", date: "5m ago")')
        order(self, html, "5m ago", "High Water", "Dismiss")

    def test_the_short_look_has_no_actions(self) -> None:
        html = draw('WKNotificationScene("High Water", body: "Slack at 10:40.") { Button("Snooze") {} }.variant(.shortLook)')
        order(self, html, "mkd-card__appicon", "High Water", "Slack at 10:40.")
        for part in ("Dismiss", "Snooze", "mkd-card__platter", ">now<"):
            self.assertNotIn(part, html)

    def test_text_is_escaped(self) -> None:
        for source in ('NowPlayingView("<b>x</b>", artist: "<i>y</i>")',
                       'WKNotificationScene("<b>x</b>", body: "<i>y</i>", date: "<u>z</u>")',
                       'Slider(value: 2, in: [0, 5]) { Text("<b>x</b>") }', 'DatePicker("<b>x</b>", selection: "2026-11-23")'):
            self.assertNotRegex(draw(source), r"<(b|i|u|s)>", source)


class Controls(unittest.TestCase):
    """The app's own controls in the watch's form."""

    def test_slider_has_its_buttons(self) -> None:
        html = draw("Slider(value: 3, in: [0, 10])")
        order(self, html, "mkd-slider__min", 'data-icon="minus"', "mkd-slider__track", "mkd-slider__max", 'data-icon="plus"')
        html = draw('Slider(value: 0.3) { Text("Volume") } minimumValueLabel: { Image(systemName: "speaker") }'
                    ' maximumValueLabel: { Image(systemName: "bell") }')
        self.assertNotIn('data-icon="minus"', html)
        order(self, html, 'data-icon="speaker"', "mkd-slider__track", 'data-icon="bell"')

    def test_a_discrete_slider_has_its_steps(self) -> None:
        self.assertIn("--mkd-steps:5", draw("Slider(value: 2, in: [0, 5], step: 1)"))
        self.assertNotIn("--mkd-steps", draw("Slider(value: 2, in: [0, 5])"))
        self.assertNotIn("--mkd-steps", draw("Slider(value: 2, in: [0, 500], step: 1)"))  # too fine to show
        self.assertNotIn("--mkd-steps", draw("Slider(value: 2, in: [0, 5], step: 0)"))

    def test_elsewhere_the_slider_is_as_it_was(self) -> None:
        html = draw("Slider(value: 2, in: [0, 5], step: 1)", device="phone", platform=None)
        self.assertNotIn("mkd-slider__min", html)
        self.assertNotIn("--mkd-steps", html)

    def wheels(self, source: str) -> list[tuple[str, str]]:
        """Each framed wheel of a date picker: its tag and its selected value."""
        html = draw(source)
        found = re.findall(r'<span class="mkd-wheel__part"([^>]*)>(.*?)</span></span>', html, re.S)
        return [("*" + re.search(r"mkd-wheel__label\">([^<]*)", body)[1] if "data-focused" in mark else "",
                 re.search(r'aria-selected="true">([^<]*)', body)[1]) for mark, body in found]

    def test_a_date(self) -> None:
        source = 'DatePicker("Starts", selection: "2026-11-09", displayedComponents: [.date])'
        self.assertEqual(self.wheels(source), [("", "11"), ("*Day", "09"), ("", "2026")])
        self.assertIn('mkd-wheel__title">Starts<', draw(source))
        self.assertNotIn("Starts", draw(source + ".labelsHidden()"))

    def test_a_time(self) -> None:
        at = 'DatePicker("At", selection: "2026-11-09T17:05:30", displayedComponents: '
        self.assertEqual(self.wheels(at + "[.hourAndMinute])"), [("", "5"), ("*Minutes", "05"), ("", "PM")])
        self.assertEqual(self.wheels(at + "[.hourMinuteAndSecond])"), [("", "17"), ("*Minutes", "05"), ("", "30")])

    def test_a_date_and_a_time_are_two_steps(self) -> None:
        html = draw('DatePicker("Starts", selection: "2026-11-09T17:05")')
        order(self, html, "2026", ">Next<")
        self.assertNotIn("Minutes", html)

    def test_the_wheel_style_is_the_same(self) -> None:
        source = 'DatePicker("Starts", selection: "2026-11-09")'
        self.assertEqual(draw(source).replace("automatic", "wheel"), draw(source + ".datePickerStyle(.wheel)"))


class Drawing(unittest.TestCase):
    """The stylesheet parts that make these the watch's (their look: typescript/tests/browser/swiftui-watch.spec.mjs)."""

    def test_rules_stand_at_the_watch_form_alone(self) -> None:
        text = (SHARED / "packs" / "_partials" / "swiftui-watch-controls.css").read_text(encoding="utf-8")
        text = re.sub(r"/\*.*?\*/", "", text, flags=re.S)
        for rule in re.findall(r"([^{}]+)\{", text):
            if rule.strip() and not rule.strip().startswith("@"):
                for part in re.split(r",(?![^(]*\))\s*(?=\.mkd-scope)", rule.strip()):
                    self.assertRegex(part, r'data-device="watch"|data-el="(NowPlayingView|WKNotificationScene)"', part)


class Entry(unittest.TestCase):
    """R-PACK-048.C5 and C6: what the watchOS entry lists and shows."""

    @classmethod
    def setUpClass(cls) -> None:
        cls.reference = json.loads((SHARED / "reference" / "swiftui.json").read_text(encoding="utf-8"))

    def test_every_sample_is_the_watch_s_own(self) -> None:
        platform = registry().get("swiftui").platform("watchos")
        names = {e["name"] for e in self.reference["elements"] if "watchos" in e.get("platforms", ["watchos"])}
        self.assertLessEqual(set(platform.samples), names)
        for e in self.reference["elements"]:
            if e["name"] in names:
                shown = {**e, **e.get("platform_samples", {}).get("watchos", {})}["sample"]
                self.assertNotRegex(shown, r'Text\("Content"\)|Button\("Action"\)', e["name"])

    def test_the_examples(self) -> None:
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))
        rows = index["patterns"] if isinstance(index, dict) else index
        watch = [r["id"] for r in rows if r["id"].startswith("swiftui-watch-")]
        self.assertEqual(watch[:2], ["swiftui-watch-face", "swiftui-watch-workout"])
        self.assertLessEqual({"swiftui-watch-list", "swiftui-watch-notification", "swiftui-watch-now-playing"}, set(watch))


if __name__ == "__main__":
    unittest.main()
