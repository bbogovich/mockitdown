"""lcars: what is particular to the pack (R-PACK-008.C4, R-PACK-010, TC-1 step 8): the LCARS, Console and
StarshipConsole imports, that it is hidden, its console palette (amber #ff9900 on black in dark), the condensed
type, its elbows, bars, pills and sensor displays, the screen case and the variant cases that cover them. Expected
values from the pack's own design.
"""

import json
import unittest

from tests.pack_particulars import PackParticularChecks
from tests.retro_helpers import SHARED


class LcarsPackTests(PackParticularChecks, unittest.TestCase):
    """Starship Console (lcars): the elbow-framed console homage, hidden, and its own elements."""

    PACK = 'lcars'
    IDENTITY = ('Starship Console', 'Stardate-free edition 1')
    MODULES = ('LCARS', 'Console', 'StarshipConsole')
    HIDDEN = True
    TOKENS = {
        'bg': ('#d6d2ca', '#000000'),
        'fg': ('#1f1a14', '#ffcc99'),
        'accent': ('#e58a00', '#ff9900'),
        'radius-m': ('12px', '12px'),
    }
    ELEMENTS = {
        'Elbow': 'shape',
        'Bar': 'shape',
        'Pill': 'button',
        'SidebarButton': 'button',
        'ConsoleFrame': 'card',
        'Cascade': 'text',
        'RedAlert': 'alert',
        'SensorSweep': 'map',
        'SensorGrid': 'map',
        'SensorTable': 'table',
        'StatusLight': 'badge',
        'SegmentedBar': 'progress',
        'ConsoleTabs': 'tabs',
        'ConsoleToggle': 'toggle',
        'ConsoleLog': 'code',
        'Readout': 'stat',
    }
    FONTS = {
        'readout': 'display',
        'header': 'largeTitle',
        'panelTitle': 'title2',
        'label': 'footnote',
        'code': 'caption',
    }

    def test_conformance_cases(self):  # TC-1 step 8: the screen and the variants of every element with variants
        cases = json.loads((SHARED / "conformance" / "index.json").read_text(encoding="utf-8"))["cases"]
        index = {c["name"] for c in cases}
        self.assertIn(f"{self.PACK}-screen", index)
        screen = (SHARED / "conformance" / f"{self.PACK}-screen.mockitdown").read_text(encoding="utf-8")
        covered = ""
        for name in sorted(index):
            if name.startswith(f"pack-{self.PACK}-variants-"):
                covered += (SHARED / "conformance" / f"{name}.mockitdown").read_text(encoding="utf-8")
        for name, el in self.pack["elements"].items():
            with self.subTest(element=name):
                self.assertRegex(screen, rf"\b{name}\(")
                for variant in el.get("variants", {}):
                    self.assertRegex(covered, rf'\b{name}\(.*\.variant\("{variant}"\)')


if __name__ == "__main__":
    unittest.main()
