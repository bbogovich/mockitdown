"""Shared by the retro packs' test files, test_retro_<pack>.py, one per pack: the pack and pattern readers and the
checks every retro pack's TC-1 shares. The name keeps test discovery from collecting it.
"""

import json

from tests.helpers import ROOT  # noqa: F401  (puts src on sys.path)
from mockitdown import RenderOptions, render

SHARED = ROOT.parent / "shared"


def _pack_json(pid: str) -> dict:
    return json.loads((SHARED / "packs" / pid / "pack.json").read_text(encoding="utf-8"))


def _patterns_for(pid: str) -> list[dict]:
    index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))
    return [p for p in index["patterns"] if p.get("packs") == [pid]]


class RetroPackChecks:
    """The checks every retro pack's TC-1 shares: declared samples, the gallery example and its conformance
    case. A test class mixes it in with ``unittest.TestCase`` and sets the class attributes below."""

    PACK = ""
    #: Elements that must declare a sample starting with a call of themselves.
    SAMPLED: tuple[str, ...] = ()
    #: Texts the gallery example must contain.
    EXAMPLE_NEEDLES: tuple[str, ...] = ()

    def test_samples_declared(self):
        elements = _pack_json(self.PACK)["elements"]
        for name in self.SAMPLED:
            self.assertIn("sample", elements[name], name)
            self.assertTrue(elements[name]["sample"].startswith(name + "("), name)

    def test_samples_render_clean(self):
        for name, el in _pack_json(self.PACK)["elements"].items():
            if "sample" not in el:
                continue
            with self.subTest(element=name):
                res = render(el["sample"], RenderOptions(pack=self.PACK, device="fit"))
                self.assertEqual([str(d) for d in res.diagnostics], [])

    def test_gallery_example(self):
        examples = _patterns_for(self.PACK)
        self.assertTrue(examples, f"no gallery example with packs: [{self.PACK}]")
        example = examples[0]
        src = (SHARED / "patterns" / example["file"]).read_text(encoding="utf-8")
        for needle in self.EXAMPLE_NEEDLES:
            self.assertIn(needle, src)
        for appearance in ("light", "dark"):
            res = render(src, RenderOptions(pack=self.PACK, appearance=appearance,
                                            **{k: example[k] for k in ("device", "chrome") if k in example}))
            self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_conformance_case(self):
        name = f"{self.PACK}-screen"
        index = json.loads((SHARED / "conformance" / "index.json").read_text(encoding="utf-8"))
        self.assertTrue(any(c["name"] == name for c in index["cases"]), f"no case {name}")
        example = _patterns_for(self.PACK)[0]
        options = json.loads((SHARED / "conformance" / f"{name}.json").read_text(encoding="utf-8"))
        self.assertEqual(options, {"pack": self.PACK, **{k: example[k] for k in ("device", "chrome") if k in example}})
        body = (SHARED / "patterns" / example["file"]).read_text(encoding="utf-8").strip()
        self.assertIn(body, (SHARED / "conformance" / f"{name}.mockitdown").read_text(encoding="utf-8"))
