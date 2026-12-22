"""sketch: what is particular to the pack (R-PACK-008.C4, TC-1 step 8): the Sketch, HandDrawn and Napkin imports, paper
and pencil tokens with one highlighter, the hand-lettered type, the wireframe elements of its own, the screen case
and the variant cases that cover them. Expected values from the pack's own design (R-PACK-008, Wireframe group).
"""

import json
import unittest

from tests.pack_particulars import PackParticularChecks
from tests.retro_helpers import SHARED


class SketchPackTests(PackParticularChecks, unittest.TestCase):
    """Sketch: the hand-drawn wireframe pack, its paper, pencil and highlighter, and its eight elements."""

    PACK = 'sketch'
    IDENTITY = ('Sketch', '1')
    MODULES = ('Sketch', 'HandDrawn', 'Napkin')
    TOKENS = {
        'bg': ('#fbfaf5', '#1e2723'),
        'fg': ('#2a2a2a', '#eeede4'),
        'accent': ('#2b6cd4', '#8db8ff'),
        'radius-m': ('10px', '10px'),
    }
    ELEMENTS = {
        'Annotation': 'stickynote',
        'Arrow': 'divider',
        'CrossedImage': 'placeholder',
        'Highlight': 'text',
        'Lorem': 'text',
        'Note': 'stickynote',
        'Scribble': 'skeleton',
        'Squiggle': 'skeleton',
    }
    FONTS = {
        'scribble': 'body',
        'margin': 'callout',
        'heading': 'title',
        'scrawl': 'title3',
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
