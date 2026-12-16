"""The listed packs, by the group of the Reference nav each is in: the one place a new pack is listed.

Add a pack's id once, to RETRO, DESKTOP, WEB or MOBILE, at its place in the group (R-PACK-008.C9, C43). In DESKTOP
and MOBILE it is listed with what it imitates: a UI toolkit, or an operating system, today's (MODERN_SYSTEM) or an
older one that declares `period` rules (PERIOD_SYSTEM). Everything below the groups is derived. `gen_reference.py`
orders the menus by these groups; the tests read them to know which packs owe a period (R-PACK-031.C1), examples of
their system (R-PACK-008.C10, C12) and a place in the nav. Hidden packs are in no group.

A pack with platforms (R-PACK-047) is listed here once, at the place of its default platform; its other platforms stand
at the end of the groups they name, or after the pack PLATFORM_AFTER gives.
"""

TOOLKIT, MODERN_SYSTEM, PERIOD_SYSTEM = "toolkit", "modern system", "period system"

#: Alternative wireframe looks of the core vocabulary, listed after Core.
WIREFRAME = ("sketch",)

_DESKTOP = {"fluent": MODERN_SYSTEM, "appkit-classic": MODERN_SYSTEM, "catalyst": TOOLKIT, "gtk": MODERN_SYSTEM, "qt": TOOLKIT, "avalonia": TOOLKIT,
            "kde-plasma": MODERN_SYSTEM}

#: (pack, platform) → the pack its entry follows in the platform's group (R-PACK-047.C6).
PLATFORM_AFTER = {("swiftui", "macos"): "fluent"}

#: UI toolkits and design systems of the web.
WEB = ("mui", "angular-material", "sapui5", "bootstrap", "shadcn", "antd", "tailwind", "carbon", "primer", "vuetify",
       "prime", "slds", "atlassian", "fluent-web", "chakra", "mantine")

_MOBILE = {"swiftui": MODERN_SYSTEM, "android": MODERN_SYSTEM, "ionic": TOOLKIT, "flutter": TOOLKIT, "newton": PERIOD_SYSTEM, "palm": PERIOD_SYSTEM,
           "wince": PERIOD_SYSTEM, "blackberry": PERIOD_SYSTEM}

#: Operating systems of the past, by the year each first appeared; all of them period systems.
RETRO = ("nls", "xerox-alto", "perq", "xerox-star", "lisa", "visi-on", "mac-classic", "gem", "win1", "geos", "news",
         "win2", "amiga", "gsos", "nextstep", "riscos", "win31", "irix", "win95", "beos", "macos9", "cde", "aqua",
         "winxp", "vista")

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
PERIOD = RETRO + _imitating(PERIOD_SYSTEM)
#: Every operating-system pack (R-PACK-008.C12).
SYSTEM_PACKS = PERIOD + MODERN
#: Every pack `mockitdown packs` lists.
LISTED = ("base",) + WIREFRAME + KITS + RETRO
