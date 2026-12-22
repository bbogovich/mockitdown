"""sapui5: what is particular to the pack (R-PACK-008.C4, TC-1 step 8): the eight imports (SAPUI5, OpenUI5, UI5, Fiori
and the library names sap.m, sap.f, sap.uxap, sap.tnt), the Horizon theme (brand #0064d9, text #1d2d3e, background
#f5f6f7; sap_horizon_dark), the controls under their own names and the title levels. Expected values from
ui5.sap.com (API reference, Theming) and the SAP Fiori design guidelines for Horizon.
"""

import unittest

from tests.pack_particulars import PackParticularChecks


class Sapui5PackTests(PackParticularChecks, unittest.TestCase):
    """SAPUI5: the sap.m, sap.f, sap.uxap and sap.tnt controls under their own names and the Horizon theme."""

    PACK = 'sapui5'
    IDENTITY = ('SAPUI5', '1.136')
    MODULES = ('SAPUI5', 'OpenUI5', 'UI5', 'Fiori', 'sap.m', 'sap.f', 'sap.uxap', 'sap.tnt')
    TOKENS = {
        'bg': ('#f5f6f7', '#12171c'),
        'fg': ('#1d2d3e', '#f5f6f7'),
        'accent': ('#0064d9', '#4db1ff'),
        'radius-m': ('8px', '8px'),
        'font-size': ('14px', '14px'),
    }
    ELEMENTS = {
        'ShellBar': 'appbar',
        'SideNavigation': 'sidebar',
        'FlexibleColumnLayout': 'split',
        'DynamicPage': 'vstack',
        'ObjectPageLayout': 'vstack',
        'ObjectStatus': 'badge',
        'ObjectNumber': 'labeled',
        'IconTabBar': 'tabs',
        'GenericTile': 'card',
        'MessageStrip': 'alert',
        'MessageToast': 'toast',
        'IllustratedMessage': 'dropzone',
        'StepInput': 'stepper',
        'SimpleForm': 'form',
        'UploadSet': 'dropzone',
    }
    FONTS = {
        'H1': 'display',
        'H3': 'title',
        'H6': 'headline',
        'Small': 'footnote',
    }
    SAME = (
        ('Button("Accept").type("Accept")', 'Button("Accept").variant("Accept")'),
    )


if __name__ == "__main__":
    unittest.main()
