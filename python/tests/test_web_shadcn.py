"""shadcn: what is particular to the pack (R-PACK-008.C4, TC-1 step 8): the Shadcn, ShadcnUI and Radix imports, the
neutral base colours (primary #171717, dark #e5e5e5, background #0a0a0a in dark), the compound components (Sidebar,
Command, Menubar, InputOTP, Resizable) and the Typography helpers. Expected values from ui.shadcn.com/docs (Theming,
Components).
"""

import unittest

from tests.pack_particulars import PackParticularChecks


class ShadcnPackTests(PackParticularChecks, unittest.TestCase):
    """shadcn/ui: the new-york style on the neutral base, its compound components and the Typography helpers."""

    PACK = 'shadcn'
    IDENTITY = ('shadcn/ui', 'shadcn 3 · Tailwind CSS 4')
    MODULES = ('Shadcn', 'ShadcnUI', 'Radix')
    TOKENS = {
        'bg': ('#ffffff', '#0a0a0a'),
        'fg': ('#0a0a0a', '#fafafa'),
        'accent': ('#171717', '#e5e5e5'),
        'on-accent': ('#fafafa', '#171717'),
        'radius-m': ('8px', '8px'),
    }
    ELEMENTS = {
        'Command': 'menu',
        'CommandDialog': 'dialog',
        'InputOTP': 'segmented',
        'Sheet': 'dialog',
        'Drawer': 'dialog',
        'Menubar': 'toolbar',
        'NavigationMenu': 'toolbar',
        'HoverCard': 'card',
        'ResizablePanelGroup': 'hstack',
        'SidebarProvider': 'hstack',
        'SidebarMenuButton': 'navitem',
        'Sonner': 'toast',
        'Kbd': 'text',
        'Empty': 'vstack',
        'TypographyH1': 'text',
        'TypographyBlockquote': 'text',
    }
    FONTS = {
        'h1': 'display',
        'lead': 'title3',
        'small': 'subheadline',
        '2xl': 'title',
        'xs': 'caption',
    }
    SAME = (
        (
            'Tooltip("Copy") { Button("Copy") }.side("bottom")',
            'Tooltip("Copy", placement: "bottom") { Button("Copy") }',
        ),
    )
    MODIFIERS = (
        ('Tooltip("Copy") { Button("Copy") }.side("bottom")', 'data-placement="bottom"'),
    )


if __name__ == "__main__":
    unittest.main()
