"""prime: what is particular to the pack (R-PACK-008.C4, TC-1 step 8): the PrimeVue, PrimeNG, PrimeReact and Prime
imports, the Aura preset (emerald primary #10b981, dark #34d399), the components the three share (Knob, Galleria,
Dock, MegaMenu, PickList, Inplace) and their prop names (header, legend, invalid, showClear, visible, model).
Expected values from primevue.org (Theming: Styled mode, Aura; the component pages).
"""

import unittest

from tests.pack_particulars import PackParticularChecks


class PrimePackTests(PackParticularChecks, unittest.TestCase):
    """PrimeVue with the Aura preset: the components of PrimeVue, PrimeNG and PrimeReact and their prop names."""

    PACK = 'prime'
    IDENTITY = ('PrimeVue · Aura', 'PrimeVue 4 · @primeuix/themes Aura')
    MODULES = ('PrimeVue', 'PrimeNG', 'PrimeReact', 'Prime')
    TOKENS = {
        'bg': ('#f8fafc', '#09090b'),
        'fg': ('#334155', '#ffffff'),
        'accent': ('#10b981', '#34d399'),
        'on-accent': ('#ffffff', '#18181b'),
        'radius-m': ('6px', '6px'),
        'control-h': ('34px', '34px'),
    }
    ELEMENTS = {
        'SplitButton': 'button',
        'SpeedDial': 'fab',
        'InputOtp': 'segmented',
        'Knob': 'progress',
        'SelectButton': 'segmented',
        'CascadeSelect': 'select',
        'PickList': 'hstack',
        'TreeTable': 'table',
        'Fieldset': 'card',
        'Inplace': 'group',
        'MegaMenu': 'toolbar',
        'Dock': 'toolbar',
        'Galleria': 'card',
        'MeterGroup': 'chart',
        'BlockUI': 'zstack',
        'Terminal': 'code',
    }
    FONTS = {
        'h1': 'largeTitle',
        'text-xs': 'caption2',
        'text-xl': 'title3',
        'text-5xl': 'display',
    }
    SAME = (
        ('Panel(header: "Details") { Text("Body") }', 'Panel(title: "Details") { Text("Body") }'),
        ('Fieldset(legend: "Address") { Text("Body") }', 'Fieldset(title: "Address") { Text("Body") }'),
    )
    MODIFIERS = (
        ('Button("Save").raised()', 'data-elevation="raised"'),
    )


if __name__ == "__main__":
    unittest.main()
