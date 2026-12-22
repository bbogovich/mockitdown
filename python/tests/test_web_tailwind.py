"""tailwind: what is particular to the pack (R-PACK-008.C4, TC-1 step 8): the Tailwind, TailwindPlus and
TailwindCatalyst imports, the zinc neutrals (zinc-950 #09090b, zinc-900 #18181b), Catalyst's layouts (SidebarLayout,
StackedLayout, AuthLayout) and components, the marketing sections and Tailwind's text sizes. Expected values from
catalyst.tailwindui.com/docs and tailwindcss.com/docs.
"""

import unittest

from tests.pack_particulars import PackParticularChecks


class TailwindPackTests(PackParticularChecks, unittest.TestCase):
    """Tailwind Catalyst: the Catalyst kit's layouts and components, zinc neutrals and the text scale."""

    PACK = 'tailwind'
    IDENTITY = ('Tailwind Catalyst', 'Catalyst 2025 · Tailwind CSS 4.1')
    MODULES = ('Tailwind', 'TailwindPlus', 'TailwindCatalyst')
    TOKENS = {
        'bg': ('#ffffff', '#18181b'),
        'fg': ('#09090b', '#ffffff'),
        'accent': ('#18181b', '#ffffff'),
        'on-accent': ('#ffffff', '#09090b'),
        'radius-m': ('8px', '8px'),
    }
    ELEMENTS = {
        'SidebarLayout': 'hstack',
        'StackedLayout': 'vstack',
        'AuthLayout': 'vstack',
        'NavbarItem': 'navitem',
        'SidebarHeading': 'text',
        'Listbox': 'select',
        'Combobox': 'select',
        'SwitchField': 'toggle',
        'DescriptionList': 'grid',
        'Alert': 'dialog',
        'DropdownShortcut': 'kbd',
        'PricingTier': 'card',
        'Hero': 'vstack',
    }
    FONTS = {
        'xs': 'caption',
        'sm': 'body',
        'base': 'callout',
        '2xl': 'title',
        '4xl': 'display',
    }
    MODIFIERS = (
        ('Button("Cancel").outline()', 'data-variant="outline"'),
        ('Button("Skip").plain()', 'data-variant="plain"'),
    )


if __name__ == "__main__":
    unittest.main()
