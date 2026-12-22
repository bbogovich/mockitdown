"""phosphor: what is particular to the pack (R-PACK-008.C4, R-PACK-010, TC-1 step 8): the Phosphor, Mainframe and CRT
imports, that it is hidden, its phosphor tokens (amber #ffb000 in light, green #33ff66 in dark, with their glow),
the monospaced type, the terminal elements of its own, the screen case and the variant cases that cover them.
Expected values from the pack's own design.
"""

import json
import unittest

from tests.pack_particulars import PackParticularChecks
from tests.retro_helpers import SHARED


class PhosphorPackTests(PackParticularChecks, unittest.TestCase):
    """Phosphor Terminal: the green-screen homage, hidden, amber in light and green in dark."""

    PACK = 'phosphor'
    IDENTITY = ('Phosphor Terminal', 'Cold-boot edition 1')
    MODULES = ('Phosphor', 'Mainframe', 'CRT')
    HIDDEN = True
    TOKENS = {
        'ph': ('#ffb000', '#33ff66'),
        'ph-ink': ('#140c00', '#021006'),
        'bg': ('#120b02', '#030c05'),
        'fg': ('#ffb000', '#33ff66'),
        'radius-m': ('0px', '0px'),
    }
    ELEMENTS = {
        'Screen': 'card',
        'Console': 'card',
        'Box': 'card',
        'Banner': 'alert',
        'Priority': 'alert',
        'StatusLine': 'toolbar',
        'MenuList': 'list',
        'MenuOption': 'listitem',
        'Prompt': 'textfield',
        'CommandLine': 'textfield',
        'Cursor': 'text',
        'Ledger': 'spreadsheet',
        'LoadBar': 'progress',
        'Log': 'code',
        'VectorPlot': 'chart',
        'Wireframe': 'map',
    }
    FONTS = {
        'header': 'title2',
        'banner': 'title',
        'label': 'footnote',
        'readout': 'largeTitle',
        'fine': 'caption',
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
