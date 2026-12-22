"""antd: what is particular to the pack (R-PACK-008.C4, TC-1 step 8): the Antd, AntDesign and ProComponents imports,
the default seed tokens (colorPrimary #1677ff, dark #1668dc, layout background #f5f5f5, control height 32px), antd's
and ProComponents' components, the Typography levels and antd's prop names. Expected values from ant.design
(Customize Theme, the component pages) and procomponents.ant.design.
"""

import unittest

from tests.pack_particulars import PackParticularChecks


class AntdPackTests(PackParticularChecks, unittest.TestCase):
    """Ant Design: antd and ProComponents under their own names, the default token theme and antd's props."""

    PACK = 'antd'
    IDENTITY = ('Ant Design', 'v5')
    MODULES = ('Antd', 'AntDesign', 'ProComponents')
    TOKENS = {
        'bg': ('#f5f5f5', '#000000'),
        'fg': ('rgba(0, 0, 0, 0.88)', 'rgba(255, 255, 255, 0.85)'),
        'accent': ('#1677ff', '#1668dc'),
        'radius-m': ('6px', '6px'),
        'control-h': ('32px', '32px'),
    }
    ELEMENTS = {
        'FloatButton': 'fab',
        'Sider': 'sidebar',
        'Cascader': 'select',
        'TreeSelect': 'select',
        'Transfer': 'hstack',
        'BadgeRibbon': 'badge',
        'Segmented': 'segmented',
        'Statistic': 'stat',
        'Popconfirm': 'tooltip',
        'Result': 'emptystate',
        'Tour': 'tooltip',
        'QRCode': 'placeholder',
        'ProLayout': 'hstack',
        'ProTable': 'table',
        'StatisticCard': 'stat',
        'CheckCard': 'card',
    }
    FONTS = {
        'h1': 'display',
        'heading4': 'title2',
        'strong': 'headline',
        'sm': 'footnote',
    }
    SAME = (
        ('Input("Name", allowClear: true)', 'Input("Name", clearable: true)'),
        (
            'Switch("Wi-Fi", checkedChildren: "On", unCheckedChildren: "Off")',
            'Switch("Wi-Fi", onText: "On", offText: "Off")',
        ),
    )
    MODIFIERS = (
        ('Button("Delete").danger()', 'data-color="danger"'),
    )


if __name__ == "__main__":
    unittest.main()
