---
id: TC-5
title: One version, from pyproject.toml
verifies: [C11]
---

Automated by `python/tests/test_version.py`:

1. Imported from `python/src/`, `mockitdown.__version__` and `mockitdown --version` (`mockitdown <version>`) equal `version` in `python/pyproject.toml`.
2. `python/src/mockitdown/__init__.py` assigns no literal to `__version__`.
3. A wheel built from `python/` and unpacked as an installed copy (its `.dist-info` on `sys.path`, no `pyproject.toml` above it) reports the same version through `__version__` and `--version`.

Checked by hand for #221: a wheel and an sdist, each installed into a fresh virtual environment, and an editable install report the `pyproject.toml` version; after changing only that line, the editable install reports the new version without reinstalling, and a rebuilt wheel does too.
