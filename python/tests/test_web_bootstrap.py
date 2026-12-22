"""bootstrap: what is particular to the pack (R-PACK-008.C4, TC-1 step 8): the Bootstrap and ReactBootstrap imports,
the 5.3 default colours (primary #0d6efd, body #212529, the dark mode's #212529 and #dee2e6), the components under
React-Bootstrap's names, the heading and display classes and the boolean props as modifiers. Expected values from
getbootstrap.com/docs/5.3 (Customize: Color, Color modes; Content: Typography) and react-bootstrap.github.io.
"""

import unittest

from tests.pack_particulars import PackParticularChecks


class BootstrapPackTests(PackParticularChecks, unittest.TestCase):
    """Bootstrap: its components (and React-Bootstrap's names), the 5.3 default theme and its utilities."""

    PACK = 'bootstrap'
    IDENTITY = ('Bootstrap', '5.3')
    MODULES = ('Bootstrap', 'ReactBootstrap')
    TOKENS = {
        'bg': ('#ffffff', '#212529'),
        'fg': ('#212529', '#dee2e6'),
        'accent': ('#0d6efd', '#0d6efd'),
        'radius-m': ('6px', '6px'),
        'font-size': ('16px', '16px'),
        'control-h': ('38px', '38px'),
    }
    ELEMENTS = {
        'Navbar': 'appbar',
        'NavbarBrand': 'text',
        'Offcanvas': 'dialog',
        'ListGroup': 'list',
        'FloatingLabel': 'textfield',
        'InputGroup': 'hstack',
        'FormRange': 'slider',
        'Spinner': 'badge',
        'Ratio': 'zstack',
        'AccordionItem': 'accordion',
        'Toast': 'card',
        'SplitButton': 'menu',
        'Badge': 'badge',
    }
    FONTS = {
        'h1': 'largeTitle',
        'h5': 'headline',
        'lead': 'callout',
        'display1': 'display',
        'fs6': 'body',
    }
    MODIFIERS = (
        ('Badge("New").pill()', 'data-shape="pill"'),
        ('ListGroup { ListGroupItem("One") }.flush()', 'data-variant="flush"'),
    )


if __name__ == "__main__":
    unittest.main()
