"""angular-material: what is particular to the pack (R-PACK-008.C4, TC-1 step 8): the AngularMaterial and Angular
imports, the Material 3 azure palette (primary #005cbb, dark #abc7ff), the Mat* components and the M3 type scale in
both spellings. Expected values from material.angular.dev (theming, typography and the component pages).
"""

import unittest

from tests.pack_particulars import PackParticularChecks


class AngularMaterialPackTests(PackParticularChecks, unittest.TestCase):
    """Angular Material: the Mat components, the Material 3 azure theme and its type scale."""

    PACK = 'angular-material'
    IDENTITY = ('Angular Material', 'Angular Material 20')
    MODULES = ('AngularMaterial', 'Angular')
    TOKENS = {
        'bg': ('#faf9fd', '#121316'),
        'fg': ('#1a1b1f', '#e3e2e6'),
        'accent': ('#005cbb', '#abc7ff'),
        'on-accent': ('#ffffff', '#002f65'),
        'radius-m': ('8px', '8px'),
        'control-h': ('40px', '40px'),
    }
    ELEMENTS = {
        'MatToolbar': 'appbar',
        'MatSidenav': 'sidebar',
        'MatNavList': 'list',
        'MatExpansionPanel': 'accordion',
        'MatTonalButton': 'button',
        'MatExtendedFab': 'fab',
        'MatButtonToggleGroup': 'segmented',
        'MatFormField': 'textfield',
        'MatSlideToggle': 'toggle',
        'MatChipListbox': 'hstack',
        'MatPaginator': 'pagination',
        'MatBottomSheet': 'dialog',
        'MatSnackBar': 'toast',
        'MatProgressSpinner': 'progress',
        'MatStepperHeader': 'steps',
    }
    FONTS = {
        'displaySmall': 'largeTitle',
        'headlineSmall': 'title2',
        'titleLarge': 'title3',
        'bodyMedium': 'body',
        'labelSmall': 'caption2',
    }
    SAME = (
        ('Text("Aa").font("body-small")', 'Text("Aa").font(.bodySmall)'),
        ('MatButton("Save").appearance("outlined")', 'MatButton("Save").variant("outlined")'),
    )


if __name__ == "__main__":
    unittest.main()
