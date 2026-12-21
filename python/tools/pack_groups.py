"""The listed packs, by the group of the Reference nav each is in: the one place a new pack is listed, and the one
order of the groups and of the packs in them (R-PACK-012.C5, C9, C11).

Add a pack's id once, to RETRO, RETRO_MOBILE, DESKTOP, WEB or MOBILE (R-PACK-008.C9, C43). DESKTOP, MOBILE, RETRO and
RETRO_MOBILE are explicit orders, so a pack goes at its place: Desktop by the desktop market share of the system a pack
belongs to, Retro and Retro Mobile by year. WEB is a set: the menus sort its group by the name each entry shows,
case ignored (BY_LABEL, `label_key`), so a new web pack takes its place by itself. In DESKTOP and MOBILE a pack is
listed with what it imitates: a UI toolkit, or an operating system, today's (MODERN_SYSTEM) or an older one that
declares `period` rules (PERIOD_SYSTEM). Everything below the groups is derived. `gen_reference.py` orders the menus,
the Reference and `shared/reference/index.json` by these groups, and the gallery and the designer read that index;
the tests read them to know which packs owe a period (R-PACK-031.C1), examples of their system (R-PACK-008.C10, C12)
and a place in the nav. Hidden packs are in no group.

A pack with platforms (R-PACK-047) is listed here once, at the place of its default platform; its other platforms stand
at the end of the groups they name, or after the pack PLATFORM_AFTER gives.
"""

TOOLKIT, MODERN_SYSTEM, PERIOD_SYSTEM = "toolkit", "modern system", "period system"

#: The groups in the order of every menu (R-PACK-012.C5). A group only platforms name and this list does not know
#: stands before Retro.
GROUPS = ("Core", "Wireframe", "Desktop", "Web", "Mobile", "Watch, TV and headset", "Retro", "Retro Mobile")

#: The groups whose entries stand in alphabetical order of the label the menu shows, case ignored (R-PACK-012.C9).
BY_LABEL = ("Web",)


def label_key(label: str) -> str:
    """The sort key of a label in a BY_LABEL group: the label without regard to case."""
    return label.casefold()


#: Alternative wireframe looks of the core vocabulary, listed after Core.
WIREFRAME = ("sketch",)

#: By the desktop market share of the system each pack belongs to (R-PACK-012.C9; StatCounter Global Stats, desktop
#: operating systems worldwide, November 2026, checked 2026-12-16: Windows 76 %, macOS 16.1 %, Linux 6.12 %):
#: Windows, macOS (with `swiftui`'s macOS entry, PLATFORM_AFTER), Linux, then the toolkits that run on several systems.
#: Within a system, and among the toolkits, no reliable figure exists, so their order stays as it was.
_DESKTOP = {"fluent": MODERN_SYSTEM,                                          # Windows
            "appkit-classic": MODERN_SYSTEM, "catalyst": TOOLKIT,              # macOS
            "gtk": MODERN_SYSTEM, "kde-plasma": MODERN_SYSTEM,                 # Linux
            "qt": TOOLKIT, "avalonia": TOOLKIT}                                # several systems

#: (pack, platform) → the pack its entry follows in the platform's group (R-PACK-047.C6).
PLATFORM_AFTER = {("swiftui", "macos"): "fluent"}

#: UI toolkits and design systems of the web, in any order: the menus sort them by label (BY_LABEL).
WEB = ("mui", "angular-material", "sapui5", "bootstrap", "shadcn", "antd", "tailwind", "carbon", "primer", "vuetify",
       "prime", "slds", "atlassian", "fluent-web", "chakra", "mantine")

_MOBILE = {"swiftui": MODERN_SYSTEM, "android": MODERN_SYSTEM, "ionic": TOOLKIT, "flutter": TOOLKIT}

#: Operating systems of the past, by the year each first appeared; all of them period systems.
RETRO = ("nls", "xerox-alto", "perq", "xerox-star", "lisa", "visi-on", "mac-classic", "gem", "win1", "geos", "news",
         "apple2-desktop", "win2", "amiga", "gsos", "nextstep", "riscos", "win31", "irix", "ms-bob", "win95", "beos",
         "cde", "globalview", "os2", "openstep", "macos9", "aqua", "winxp", "qnx-photon", "vista")

#: Handheld systems of the past, by the year of the version each imitates; all of them period systems (R-PACK-012.C10):
#: Psion Series 3a (1993), Magic Cap 1.0 (1994), Newton OS 2.1 (1997), Palm OS 3.5 (2000), Pocket PC 2002 (2001),
#: BlackBerry OS 5 (2009).
RETRO_MOBILE = ("psion", "magic-cap", "newton", "palm", "wince", "blackberry")

#: The label the menus, the gallery and the designer show for a pack whose name alone does not say it: each handheld
#: with the version it imitates and its year, as the User guide's Retro labels have it (R-PACK-012.C10).
LABELS = {"psion": "Psion Series 3a (1993)", "magic-cap": "Magic Cap 1.0 (1994)",
          "newton": "Apple Newton (Newton OS 2.1, 1997)", "palm": "Palm OS 3.5 (2000)",
          "wince": "Windows CE (Pocket PC 2002, 2001)", "blackberry": "BlackBerry OS 5 (2009)"}

# Derived: nothing to edit below this line for a new pack.

DESKTOP = tuple(_DESKTOP)
MOBILE = tuple(_MOBILE)
#: The framework and handheld packs in the order of the menus.
KITS = DESKTOP + WEB + MOBILE


def _imitating(what: str) -> tuple[str, ...]:
    return tuple(pid for group in (_DESKTOP, _MOBILE) for pid, kind in group.items() if kind == what)


#: Today's operating systems, which need no period (ADR-25.C2).
MODERN = _imitating(MODERN_SYSTEM)
#: The operating systems that declare a period (R-PACK-031.C1).
PERIOD = RETRO + RETRO_MOBILE + _imitating(PERIOD_SYSTEM)
#: Every operating-system pack (R-PACK-008.C12).
SYSTEM_PACKS = PERIOD + MODERN
#: Every pack `mockitdown packs` lists.
LISTED = ("base",) + WIREFRAME + KITS + RETRO + RETRO_MOBILE
