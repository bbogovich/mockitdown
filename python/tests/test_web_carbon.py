"""carbon: what is particular to the pack (R-PACK-008.C4, TC-1 step 8): the Carbon and CarbonReact imports, the White
and g100 themes (interactive #0f62fe and #4589ff, background #ffffff and #161616, square corners), the UI shell,
tiles, structured lists and Carbon Charts, the type tokens and Carbon's kind and boolean props. Expected values from
carbondesignsystem.com (Color tokens, Type sets, the component pages) and charts.carbondesignsystem.com.
"""

import unittest

from tests.pack_particulars import PackParticularChecks


class CarbonPackTests(PackParticularChecks, unittest.TestCase):
    """Carbon: @carbon/react's components and charts, the White and g100 themes and the type tokens."""

    PACK = 'carbon'
    IDENTITY = ('Carbon', '11')
    MODULES = ('Carbon', 'CarbonReact')
    TOKENS = {
        'bg': ('#ffffff', '#161616'),
        'fg': ('#161616', '#f4f4f4'),
        'accent': ('#0f62fe', '#4589ff'),
        'radius-m': ('0px', '0px'),
        'control-h': ('40px', '40px'),
    }
    ELEMENTS = {
        'Header': 'appbar',
        'HeaderGlobalAction': 'button',
        'SideNav': 'sidebar',
        'Switcher': 'group',
        'Tile': 'card',
        'ExpandableTile': 'card',
        'StructuredList': 'table',
        'ContentSwitcher': 'segmented',
        'ProgressIndicator': 'steps',
        'InlineNotification': 'alert',
        'ToastNotification': 'toast',
        'Toggletip': 'tooltip',
        'CodeSnippet': 'code',
        'DataTableSkeleton': 'skeleton',
        'DonutChart': 'chart',
        'MeterChart': 'progress',
    }
    FONTS = {
        'heading05': 'largeTitle',
        'productiveHeading03': 'title2',
        'bodyCompact01': 'body',
        'label01': 'caption',
        'helperText01': 'footnote',
    }
    SAME = (
        ('Button("Cancel").kind("secondary")', 'Button("Cancel").variant("secondary")'),
    )
    MODIFIERS = (
        ('InlineNotification("Saved").lowContrast()', 'data-variant="lowContrast"'),
    )


if __name__ == "__main__":
    unittest.main()
