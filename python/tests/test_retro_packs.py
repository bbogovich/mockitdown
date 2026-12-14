"""The system examples of every operating-system pack (R-PACK-008 TC-2 step 1). Each retro pack's own tests are in
test_retro_<pack>.py, over the checks of retro_helpers.py.
"""

import json
import re
import unittest

from tests.helpers import ROOT  # noqa: F401  (puts src on sys.path)
from tests.retro_helpers import SHARED, _pack_json
from mockitdown import RenderOptions, render


class SystemExamplesTests(unittest.TestCase):
    """R-PACK-008 TC-2 step 1 (C10): a full desktop and at least two application mimics per system pack.

    Each pack issue of R-PACK-008.C8 adds its pack to PACKS."""

    PACKS = ("nls", "xerox-alto", "perq", "xerox-star", "lisa", "visi-on", "mac-classic", "gsos", "win1", "win2", "gem", "geos", "news", "amiga", "nextstep", "riscos", "win31", "irix", "win95", "beos", "macos9", "cde", "aqua", "winxp", "vista", "newton", "palm", "wince", "blackberry", "fluent", "swiftui", "android", "gtk", "kde-plasma")
    #: Packs whose full desktop is built ahead of their other examples.
    DESKTOP_ONLY = ()
    #: Packs whose desktop with running applications is built (R-PACK-008.C10).
    RUNNING = ("nls", "xerox-alto", "perq", "xerox-star", "lisa", "visi-on", "mac-classic", "gsos", "win1", "win2", "gem", "geos", "news", "amiga", "nextstep", "riscos", "win31", "irix", "win95", "beos", "macos9", "cde", "aqua", "winxp", "vista", "newton", "palm", "wince", "blackberry", "fluent", "swiftui", "android", "gtk", "kde-plasma")

    #: A pack that imitates several systems has a desktop or home screen of each (C39): the prefixes of their ids.
    SYSTEMS = {"swiftui": ("swiftui-mac", "swiftui-iphone", "swiftui-ipad")}
    #: The iPad's home screen stands alone; the Mac and the iPhone show running applications too (C39).
    RUNNING_SYSTEMS = {"swiftui": ("swiftui-mac", "swiftui-iphone")}

    @classmethod
    def setUpClass(cls):
        cls.index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]

    def _entries(self, pid):
        return [p for p in self.index if pid in p.get("packs", [])]

    def test_a_desktop_and_two_mimics(self):
        for pid in self.PACKS:
            with self.subTest(pack=pid):
                ids = [p["id"] for p in self._entries(pid)]
                self.assertGreaterEqual(len(ids), 3, ids)
                desktops = [i for i in ids if i.endswith("-desktop")]
                self.assertEqual(len(desktops), len(self.SYSTEMS.get(pid, (pid,))), ids)
                self.assertGreaterEqual(len(ids) - len(desktops), 2, ids)

    def test_a_desktop_with_running_applications(self):
        for pid in self.RUNNING:
            with self.subTest(pack=pid):
                ids = [p["id"] for p in self._entries(pid)]
                for system in self.RUNNING_SYSTEMS.get(pid, (pid,)):
                    self.assertIn(f"{system}-desktop", ids)
                    self.assertIn(f"{system}-running", ids)

    def test_a_full_desktop(self):
        for pid in self.PACKS + self.DESKTOP_ONLY:
            with self.subTest(pack=pid):
                for system in self.SYSTEMS.get(pid, (pid,)):
                    self.assertIn(f"{system}-desktop", [p["id"] for p in self._entries(pid)])

    def test_files_import_only_the_pack(self):
        for pid in self.PACKS + self.DESKTOP_ONLY:
            modules = set(_pack_json(pid)["modules"])
            for entry in self._entries(pid):
                with self.subTest(pattern=entry["id"]):
                    src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                    imported = re.findall(r"^\s*import\s+([A-Za-z_][A-Za-z0-9_]*)\s*$", src, re.M)
                    self.assertLessEqual(set(imported), modules)

    def test_render_without_errors(self):
        for pid in self.PACKS + self.DESKTOP_ONLY:
            for entry in self._entries(pid):
                with self.subTest(pattern=entry["id"]):
                    src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                    res = render(src, RenderOptions(pack=pid, device=entry.get("device"), chrome=entry.get("chrome")))
                    self.assertEqual([str(d) for d in res.diagnostics if d.severity.value == "error"], [])


if __name__ == "__main__":
    unittest.main()
