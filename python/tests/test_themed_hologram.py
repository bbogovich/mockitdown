"""hologram: what is particular to the pack (R-PACK-008.C4, R-PACK-010, TC-1 step 8): the Hologram, HUD and HoloHUD
imports, that it is hidden, its cyan projection tokens (#4ff0ff on #030b14 in dark), the squared type, its frames,
gauges, reticles and scanner, the screen case and the variant cases that cover them. Expected values from the pack's
own design.
"""

import json
import unittest

from tests.pack_particulars import PackParticularChecks
from tests.retro_helpers import SHARED


class HologramPackTests(PackParticularChecks, unittest.TestCase):
    """Holographic HUD: the translucent cyan heads-up display homage, hidden, and its own elements."""

    PACK = 'hologram'
    IDENTITY = ('Holographic HUD', 'Projection build 1')
    MODULES = ('Hologram', 'HUD', 'HoloHUD')
    HIDDEN = True
    TOKENS = {
        'bg': ('#eaf5f7', '#030b14'),
        'fg': ('#06343d', '#c8fbff'),
        'accent': ('#007d8c', '#4ff0ff'),
        'radius-m': ('0px', '0px'),
    }
    ELEMENTS = {
        'HUDFrame': 'card',
        'DataPanel': 'card',
        'HUDButton': 'button',
        'HexBadge': 'badge',
        'Critical': 'alert',
        'RadialGauge': 'progress',
        'Ring': 'progress',
        'SegmentBar': 'progress',
        'Reticle': 'shape',
        'TargetLock': 'shape',
        'Scanner': 'map',
        'Telemetry': 'chart',
        'Waveform': 'chart',
        'Readout': 'stat',
        'Rule': 'divider',
    }
    FONTS = {
        'readout': 'largeTitle',
        'header': 'title2',
        'label': 'caption',
        'micro': 'caption2',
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
