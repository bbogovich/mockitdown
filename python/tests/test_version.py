"""The package version has one source, `version` in pyproject.toml (R-REPO-003.C11, TC-5)."""

import contextlib
import io
import re
import shutil
import subprocess
import sys
import tempfile
import tomllib
import unittest
import zipfile
from pathlib import Path

from tests.helpers import ROOT  # noqa: F401  (puts src/ on sys.path)
import mockitdown
from mockitdown import cli

PYPROJECT = ROOT / "pyproject.toml"
INIT = ROOT / "src" / "mockitdown" / "__init__.py"


def _pyproject_version() -> str:
    with PYPROJECT.open("rb") as f:
        return tomllib.load(f)["project"]["version"]


def _cli_version() -> str:
    out = io.StringIO()
    with contextlib.redirect_stdout(out), contextlib.suppress(SystemExit):
        cli.main(["--version"])
    return out.getvalue().strip()


class SourceVersionTests(unittest.TestCase):
    """TC-5 steps 1 and 2: imported from python/src/ without being installed, as the tests do."""

    def test_version_is_the_pyproject_version(self):
        want = _pyproject_version()
        self.assertEqual(mockitdown.__version__, want, "mockitdown.__version__ differs from pyproject.toml")
        self.assertEqual(_cli_version(), f"mockitdown {want}")

    def test_no_version_literal_in_the_package(self):
        src = INIT.read_text(encoding="utf-8")
        self.assertIsNone(re.search(r"""^__version__\s*=\s*["']""", src, re.M),
                          "__version__ is written as a literal; it must be read from pyproject.toml")


class WheelVersionTests(unittest.TestCase):
    """TC-5 step 3: a wheel built from python/ reports the pyproject version, through its metadata."""

    def test_wheel_reports_the_pyproject_version(self):
        try:
            import setuptools  # noqa: F401
            isolation = ["--no-build-isolation"]
        except ImportError:
            isolation = []  # pip fetches the build backend
        want = _pyproject_version()
        with tempfile.TemporaryDirectory() as out:
            proc = subprocess.run([sys.executable, "-m", "pip", "wheel", "--no-deps", "-q", *isolation,
                                   "-w", out, str(ROOT)], capture_output=True, text=True, timeout=600)
            self.assertEqual(proc.returncode, 0, proc.stdout + proc.stderr)
            shutil.rmtree(ROOT / "build", ignore_errors=True)
            wheel = next(Path(out).glob("mockitdown-*.whl"))
            site = Path(out) / "site"
            zipfile.ZipFile(wheel).extractall(site)
            # The unpacked wheel is an installed copy: its dist-info is first on sys.path, and no
            # pyproject.toml sits above the package. -I keeps the checkout and the cwd off sys.path.
            code = ("import sys; sys.path.insert(0, sys.argv[1]); import mockitdown, mockitdown.cli as c; "
                    "print(mockitdown.__file__); print(mockitdown.__version__); c.main(['--version'])")
            p = subprocess.run([sys.executable, "-I", "-c", code, str(site)], capture_output=True, text=True,
                               timeout=120, cwd=out)
            self.assertEqual(p.returncode, 0, p.stdout + p.stderr)
            where, version, line = p.stdout.strip().splitlines()
            self.assertTrue(Path(where).resolve().is_relative_to(site.resolve()), where)
            self.assertEqual((version, line), (want, f"mockitdown {want}"))
