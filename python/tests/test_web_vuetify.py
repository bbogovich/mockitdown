"""vuetify: what is particular to the pack (R-PACK-008.C4, TC-1 step 8): the Vuetify and Vue imports, the default theme
(primary #1867C0, dark #2196F3, the dark surface #121212), the V components under their own names, the Material 2
type classes and Vuetify's prop names (prependIcon, density, rounded). Expected values from vuetifyjs.com/en (Theme,
Typography, the component API pages).
"""

import unittest

from tests.pack_particulars import PackParticularChecks


class VuetifyPackTests(PackParticularChecks, unittest.TestCase):
    """Vuetify: the V components, the default theme and Vuetify's prop names."""

    PACK = 'vuetify'
    IDENTITY = ('Vuetify', '3.x')
    MODULES = ('Vuetify', 'Vue')
    TOKENS = {
        'bg': ('#FFFFFF', '#121212'),
        'fg': ('rgba(0, 0, 0, 0.87)', '#FFFFFF'),
        'accent': ('#1867C0', '#2196F3'),
        'radius-m': ('4px', '4px'),
        'font-size': ('16px', '16px'),
    }
    ELEMENTS = {
        'VApp': 'vstack',
        'VAppBar': 'appbar',
        'VNavigationDrawer': 'sidebar',
        'VBtn': 'button',
        'VFab': 'fab',
        'VSheet': 'card',
        'VExpansionPanel': 'accordion',
        'VBanner': 'alert',
        'VSnackbar': 'toast',
        'VDataTable': 'table',
        'VOtpInput': 'textfield',
        'VColorPicker': 'swatches',
        'VSparkline': 'chart',
        'VSkeletonLoader': 'skeleton',
        'VHotkey': 'kbd',
        'VTreeview': 'tree',
    }
    FONTS = {
        'h4': 'largeTitle',
        'subtitle1': 'body',
        'textH6': 'title2',
        'textCaption': 'caption',
    }
    SAME = (
        ('VBtn("Save", prependIcon: "check")', 'VBtn("Save", icon: "check")'),
        ('VTextField("Email", modelValue: "a@b.c")', 'VTextField("Email", value: "a@b.c")'),
    )
    MODIFIERS = (
        ('VList { VListItem("Inbox") }.density("compact")', 'data-density="compact"'),
    )


if __name__ == "__main__":
    unittest.main()
