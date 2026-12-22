"""primer: what is particular to the pack (R-PACK-008.C4, TC-1 step 8): the Primer, PrimerReact and GitHub imports,
Primer Primitives' light and dark defaults (accent #0969da and #4493f8, the dark canvas #0d1117), the components
GitHub draws (StateLabel, BranchName, Counter, DiffFile, TimelineComment) and Primer's prop names. Expected values
from primer.style (Primitives, Primer React components).
"""

import unittest

from tests.pack_particulars import PackParticularChecks


class PrimerPackTests(PackParticularChecks, unittest.TestCase):
    """Primer: Primer React's components and GitHub's own views, the Primitives themes and type scale."""

    PACK = 'primer'
    IDENTITY = ('Primer', 'Primer React 37 · Primer Primitives 10')
    MODULES = ('Primer', 'PrimerReact', 'GitHub')
    TOKENS = {
        'bg': ('#ffffff', '#0d1117'),
        'fg': ('#1f2328', '#f0f6fc'),
        'accent': ('#0969da', '#4493f8'),
        'radius-m': ('6px', '6px'),
        'control-h': ('32px', '32px'),
    }
    ELEMENTS = {
        'PageLayout': 'vstack',
        'UnderlineNav': 'tabs',
        'NavList': 'vstack',
        'ActionList': 'list',
        'ActionMenu': 'menu',
        'SelectPanel': 'menu',
        'StateLabel': 'badge',
        'Counter': 'badge',
        'BranchName': 'text',
        'Blankslate': 'emptystate',
        'Flash': 'alert',
        'TreeView': 'tree',
        'DiffFile': 'card',
        'TimelineComment': 'card',
        'Octicon': 'icon',
        'AvatarStack': 'hstack',
    }
    FONTS = {
        'titleLarge': 'largeTitle',
        'titleMedium': 'title2',
        'bodySmall': 'footnote',
        'h6': 'footnote',
    }
    SAME = (
        ('Button("Merge").scheme("primary")', 'Button("Merge").variant("primary")'),
        ('Button("Fork", leadingVisual: "repo-forked")', 'Button("Fork", systemImage: "repo-forked")'),
    )


if __name__ == "__main__":
    unittest.main()
