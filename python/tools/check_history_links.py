#!/usr/bin/env python3
"""Fetch every address the History's footnotes cite and list those that fail (R-PACK-049 TC-2 step 3).

Run by hand, not in CI: it needs the network. Each address is asked for with HEAD, then with GET when HEAD is refused.
Requests carry a generic User-Agent and nothing else about who asks.

    python tools/check_history_links.py                  # every written History page
    python tools/check_history_links.py index.md touch.md

Prints one JSON object on stdout: {"checked": n, "failed": [{"page", "footnote", "url", "status" or "error"}]}.
Exit 0 when every address answers, 1 when one fails, 2 for a usage error.
"""

import argparse
import json
import sys
import urllib.error
import urllib.request
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from history_pages import HISTORY, PAGES, existing_pages, footnote_definitions, urls  # noqa: E402

USER_AGENT = "Mozilla/5.0 (compatible; link-check/1.0)"
TIMEOUT = 30


def status(url: str) -> tuple[int | None, str | None]:
    """The final HTTP status of the address (redirects followed), or the error that stopped the request."""
    last = None
    for method in ("HEAD", "GET"):
        req = urllib.request.Request(url, method=method, headers={"User-Agent": USER_AGENT, "Accept": "*/*"})
        try:
            with urllib.request.urlopen(req, timeout=TIMEOUT) as res:
                return res.status, None
        except urllib.error.HTTPError as e:
            last = (e.code, None)
        except (urllib.error.URLError, TimeoutError, OSError) as e:
            last = (None, str(getattr(e, "reason", e)))
    return last


def main(argv=None) -> int:
    parser = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    parser.add_argument("pages", nargs="*", help="History pages by file name (default: every written page)")
    args = parser.parse_args(argv)
    known = {name for name, _ in PAGES}
    pages = args.pages or existing_pages()
    unknown = [p for p in pages if p not in known or not (HISTORY / p).is_file()]
    if unknown:
        print(json.dumps({"error": f"not a written History page: {', '.join(unknown)}"}))
        return 2
    checked, failed, seen = 0, [], {}
    for page in pages:
        for footnote, text in footnote_definitions((HISTORY / page).read_text(encoding="utf-8")).items():
            for url in urls(text):
                if url not in seen:
                    seen[url] = status(url)
                    checked += 1
                code, error = seen[url]
                if error is not None or code is None or code >= 400:
                    entry = {"page": page, "footnote": footnote, "url": url}
                    entry.update({"error": error} if error is not None else {"status": code})
                    failed.append(entry)
    print(json.dumps({"checked": checked, "failed": failed}, indent=2))
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
