"""mui: what is particular to the pack (R-PACK-008.C4, TC-1 step 8): the MaterialUI and MUI imports, the default
theme's palette (primary #1976d2, the dark background #121212), MUI X's pickers, grid and charts, Typography's
variants and MUI's props as modifiers. Expected values from mui.com/material-ui/customization/default-theme and the
component API pages.
"""

import unittest

from tests.pack_particulars import PackParticularChecks


class MuiPackTests(PackParticularChecks, unittest.TestCase):
    """Material UI: MUI Core and MUI X under their own names, the default theme, the variants of Typography."""

    PACK = 'mui'
    IDENTITY = ('Material UI', 'v9')
    MODULES = ('MaterialUI', 'MUI')
    TOKENS = {
        'bg': ('#ffffff', '#121212'),
        'accent': ('#1976d2', '#90caf9'),
        'fg': ('rgba(0, 0, 0, 0.87)', '#ffffff'),
        'radius-m': ('4px', '4px'),
        'font-size': ('16px', '16px'),
    }
    ELEMENTS = {
        'Typography': 'text',
        'Paper': 'card',
        'Fab': 'fab',
        'SpeedDial': 'fab',
        'ToggleButtonGroup': 'segmented',
        'Autocomplete': 'select',
        'DateCalendar': 'calendar',
        'SwipeableDrawer': 'sidebar',
        'Snackbar': 'toast',
        'DataGrid': 'table',
        'LinearProgress': 'progress',
        'SparkLineChart': 'chart',
        'Masonry': 'grid',
    }
    FONTS = {
        'h4': 'largeTitle',
        'h6': 'title2',
        'subtitle1': 'headline',
        'body2': 'callout',
        'overline': 'overline',
    }
    MODIFIERS = (
        ('List { Text("Inbox") }.dense()', 'data-density="compact"'),
        ('Paper { Text("Note") }.square()', 'data-shape="square"'),
    )


if __name__ == "__main__":
    unittest.main()
