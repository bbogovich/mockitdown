---
title: Build and publish
impl_version: 0.3.228
status: draft
updated: 2026-12-18
page_id: IMPL.BUILD
---

# Build and publish

## Development setup

The Python variant lives in `python/`; the virtual environment stays at the repository root
(see [Repository layout and shared assets](repository.md)).

Python 3.11 or newer is needed: on a machine whose `python3` is older (macOS ships 3.9), name the
interpreter, e.g. `python3.14 -m venv .venv`; with 3.9 `pip install` backtracks and never finishes.

```sh
cd mockitdown
python3 -m venv .venv                                              # or python3.11+ explicitly
.venv/bin/pip install -e 'python[markdown]'                        # also copies shared/ into the package
.venv/bin/pip install -r python/examples/site/requirements.txt     # zensical, for the site build
cd python && ../.venv/bin/python -m unittest discover -s tests -t .      # 1795 tests, 3 skipped (the Zensical builds)
cd python && ZENSICAL=$PWD/../.venv/bin/zensical ../.venv/bin/python -m unittest discover -s tests -t .   # also those: 1795, none skipped
```

A checkout is also checked for generated files that went stale; each of these exits 1 when one differs, from `python/`:

```sh
../.venv/bin/python tools/gen_reference.py --check
../.venv/bin/python tools/gen_conformance.py --check
../.venv/bin/python tools/pack_colours.py --check      # the colours of slds and atlassian from their recipes
../.venv/bin/python tools/gen_slds_icons.py --check
../.venv/bin/python tools/gen_role_catalogue.py --check   # the role catalogue fixture (REF.2, read from the docs branch)
../.venv/bin/python tools/gen_fluent_web_icons.py --check      # likewise gen_ionic_icons, gen_lucide_icons, gen_tabler_icons
```

The five icon generators (A-TOOLS-1) are thin: each keeps its package record, attribution, name tables, the file naming
of a drawing and its partial's selectors, and `tools/icon_partial.py` holds the rest (`data_uri`, the SHA-256 check
against `SOURCES.json`, the header and rules of the partial, the copy of an unpacked package for `--import`, and the
`--check` / write command line). A generator puts its own folder on `sys.path` before importing it, so that it runs as
`python tools/gen_x_icons.py` and loads by path in the tests alike. A change to the percent-encoding or to the check is
made there once; ionic alone also hides `px` from the scaling (`data_uri(svg, fold_px=True)`).

The TypeScript variant (Node ≥ 22) is built and tested in `typescript/` (see
[Web development](architecture/web-dev.md)); `npm test` builds first, and its browser tests need
Playwright's Chromium (`npx playwright install chromium`, once):

```sh
cd typescript
npm ci
npm run build          # tsc, then copies shared/ into dist/shared/
npm test               # build, build:tests, node:test unit suites, Playwright (Chromium)
```

## Package

`python/pyproject.toml` (setuptools ≥ 68): name `mockitdown`, `requires-python >= 3.11`, MIT, no
dependencies, extra `markdown = ["Markdown>=3.6,<4", "pymdown-extensions>=10,<14"]`, console script
`mockitdown`, package data `page.css`, `icons.json`, `vocabulary.json`, `roles.json`, `packs/*/pack.{json,css}` and `packs/*/icons/LICENSE.md`.
The package data are copies of `shared/`, written by `python/setup.py` (which runs
`tools/sync_shared.py`) at every build from a checkout; the sdist carries them, so a wheel built
from the sdist needs no `shared/`. The repository's `LICENSE` is copied beside `pyproject.toml` the
same way. Build with `cd python && python -m build` (not a project dependency).

The version is written once, as `version` in `python/pyproject.toml` (R-REPO-003.C11); a release
changes that line and nothing else. `mockitdown.__version__`, which `mockitdown --version` prints, is
computed at import by `_package_version()` in `src/mockitdown/__init__.py`:

| Imported from | Reads | Gives |
|---|---|---|
| a source tree: `python/src/` without installing (as the tests import it), an editable install, an unpacked sdist | `pyproject.toml` two folders above the package, when its `project.name` is `mockitdown` | the version in that file, at once after an edit, without reinstalling |
| a wheel, or an sdist installed with `pip` | the installed distribution's metadata (`importlib.metadata.version`), which the build wrote from `pyproject.toml` | the version that was built |
| neither (the package folder copied on its own) | — | `0+unknown` |

`release.yml` compares the pushed tag with the same `pyproject.toml` entry (`tomllib`), so the tag,
the wheel's metadata and `--version` agree. `tests/test_version.py` (IT-112) fails when they differ.

## Repository and branches

| Branch / worktree | Holds |
|---|---|
| `main` (`mockitdown/`) | `python/` (the package, tests, tools, example site `python/examples/site`), `shared/` (packs, CSS, icons, vocabulary, reference JSON), `typescript/` (web components, from issue #3), CI |
| `docs` (`mockitdown.docs/`) | this documentation: definition, specification and implementation tiers |

The documentation tiers are SpecItOut Tier A sources (`definition/`, `specification/`,
`implementation/`) compiled by `vio-docs build` into `docs/` and `mkdocs.yml` (from `site.yml`);
`vio-docs check` verifies them. Never edit `docs/` or `mkdocs.yml` by hand.

## Documentation site

Built with Zensical (ADR-14), which reads the generated `mkdocs.yml`:

```sh
cd mockitdown.docs
vio-docs build && vio-docs check
../mockitdown/.venv/bin/zensical build --clean      # → site/ (after pip install -e ../mockitdown/python)
../mockitdown/.venv/bin/zensical serve              # local preview
```

The site uses the mockitdown extension itself (live mockups in the specification), so mockitdown
must be installed in the environment that builds it (`pip install -e ../mockitdown/python`); its
`requirements.txt` names Zensical, pymdown-extensions and Markdown. Mermaid diagrams are rendered by
`specification/javascripts/mermaid-init.js` (Zensical does not inject Mermaid). The mockitdown CSS
is inlined per page (`css: inline`, the default). Zensical keeps a render cache in `.cache/`; delete
it when a rebuild seems not to pick up a mockitdown upgrade.

## Example site

```sh
cd mockitdown/python/examples/site
../../../.venv/bin/zensical build --clean
```

The example site is the **User guide** (R-PACK-030, F-14.C8): its first nav section, `User guide`,
lists Home (`index.md`), Installation (`installation.md`), Language tour (`tour.md`) and Custom
components (`components.md`) before the feature pages and the pack menus (Wireframe, Desktop, Web,
Mobile, Watch, TV and headset, Retro). It is still published at `/demos/`, so existing links keep working.

- `docs/installation.md` sets up both variants: the Python package from PyPI (with a note that the guide can be ahead of the
  latest release and the repository install for features not yet released, naming no version) in a Zensical or MkDocs site —
  a first-site `mkdocs.yml` that is a subset of the example site's own lines, a first page, the build
  and `site/index.html`, `mockitdown render` — and the TypeScript web components from the npm
  registry (`npm install mockitdown`), with its GitHub release archive and the repository as alternatives (R-WEB-007.C8) in
  a plain HTML page served over HTTP. It says where the import map is defined in each integration (the
  extension's `imports`, `-I`, the render option `imports`, `<script type="mockitdown-imports">`) with
  one map, `{"": "docs/mockups", "acme/": "vendor/acme/"}`, and holds the tables of every extension
  option (`MockitdownExtension().config`, `import_paths` listed as removed) and every fence attribute
  (`FENCE_OPTIONS` and `library`), each row linking its requirement on the specification site.
- `docs/components.md` shows the site's import map configuration, inline components, a template with
  `content`, a defaulted and an optional slot, a library block used by a later block, the `shared/kpi`
  file library, and two libraries declaring `Tile` (`docs/mockups/acme/cards.mockitdown`,
  `docs/mockups/contoso/cards.mockitdown`, the latter imported `as Co`) used qualified.
- Terms are defined where first used or linked (R-PACK-030.C7): the tour defines fence, pack, element,
  modifier, chrome and the Elements table and has a *Choosing a pack* section the pack, retro and egg
  pages link from their "Select it with" sentence; those pages link their component files to the file
  on GitHub (formerly placeholder links to `https://github.com/`) and to *Importing a component
  library*; option names link the Installation tables.
- `python/tests/test_examples.py` `UserGuideTests` (TC-1) and `InstallationBuildTests` (TC-2, with
  Zensical) check this, and `typescript/tests/browser/installation.spec.mjs` serves the page's HTML
  snippet beside `dist/` (TC-2). The page test counts no figure for a fence inside a ```` ```` ````
  listing (`OUTER_LISTING`).

### Reference pages

The Reference section (`python/examples/site/docs/reference/`), its block of the example site's
nav and the element reference JSON (`shared/reference/`, for the TypeScript pack gallery) are
generated from the pack definitions. Regenerate them after adding or changing a pack, and commit the
result; the test suite fails when they are stale (R-PACK-012, R-REPO-003.C9):

```sh
cd python
../.venv/bin/python tools/gen_reference.py          # write the pages, the nav block and shared/reference/
../.venv/bin/python tools/gen_reference.py --check  # what the test runs
```

The specification's catalogue page (pack table and each pack's element list, `specification/narrative/packs/catalogue.md` of the docs worktree) is rewritten by `python tools/gen_catalogue.py [page]`, which reads the packs through the command line; it has no `--check` (`test_swiftui_details.py` runs its `--help`, #213).

## Header tabs

Both sites enable `navigation.tabs` and list the same eight sections in the same order — User guide,
Designer, Gallery, History, Definition, Specification, Implementation, Reference (R-PACK-012.C6). Each site's own
sections are nav sections (with their own sidebar); the other site's sections, Designer (the designer
demo at `/designer/`) and Gallery (the pack gallery at `/gallery/`), built by neither site, are absolute
links to their published URLs (`https://bbogovich.github.io/mockitdown/…`), so they leave a local
preview. The Designer and Gallery entries are in `site.yml` (documentation) and
`python/examples/site/mkdocs.yml` (example site), right after User guide, in that order. History is a
section of the example site (`docs/history/`, R-PACK-049); the documentation's `site.yml` links it at
`https://bbogovich.github.io/mockitdown/demos/history/`, after Gallery.
`python/tests/test_site_nav.py` checks the example site's eight tabs, Designer second with its published
URL (R-PACK-012.TC-1).

`navigation.tabs.sticky` keeps the tabs in the header while scrolling, and a small stylesheet
(`assets/site.css` on the example site, `specification/stylesheets/tabs.css` on the documentation)
overrides the theme's rule that hides them below 1220 px. Framework packs are grouped as Desktop,
Web and Mobile in both the User guide and the Reference menus, in the order of `python/tools/pack_groups.py`. Both
menus have an entry per platform of a pack with platforms, which adds the group "Watch, TV and headset" (R-PACK-047.C6,
R-PACK-048.C7); the User guide's is written by hand, and `test_guide_groups` compares its groups and their order with the
reference data.

## The History section

The History (F-23, R-PACK-049) is a section of the example site, `python/examples/site/docs/history/`, with a nav
entry per written page under `History:` in `mkdocs.yml`, in the order of R-PACK-049.C1. `python/tools/history_pages.py`
holds that order (`PAGES`: file and title of all nine pages), the six era titles the timeline's Era column uses
(`ERAS`), the two compare pages, and the readers both checks share: footnote references and definitions, headings with
the anchors Python-Markdown's `toc` gives them, and a page's section by anchor. A page added later needs its file, its
nav entry and, on the overview, the link in *How it is organised* and the era links of its timeline rows; nothing in
the tools or tests changes.

The era pages follow the first, `research.md` (1963 to 1983, #224): a short introduction, *Words used on this page*
for the terms a reader may not know, then one level-two section per system in timeline order (its anchor is what the
overview's Era cell links), a level-three section where one system has several contributions, a closing comparison,
*Where the sources differ* giving each version of a disputed fact with its source, and *Sources*. A system with a pack
shows its contribution in a `mockitdown` fence in that pack, followed by a caption paragraph that begins
`Drawn with the [<Name> pack](../retro/<pack>.md):` (a retro pack) or `Drawn with the [<Name> pack](../packs/<pack>.md):`
(a modern or mobile pack, whose pages live under `docs/packs/`) and says what the mockup shows; the pack page carries one sentence after its introduction linking back to
the section. Footnote labels are short names of the source (`[^lampson]`), one definition per source, reused for each
fact it supports. Where a source shows a pack page wrong about history, the pack page (and the pack's docs and
reference, if they repeat it) is corrected in the same issue.

`personal-computers.md` (1984 to 1992, #225) follows it with two kinds of section more: a system no pack draws (the
X Window System) gets a text-only section in its place in the timeline, and a theme across the era's systems (Apple's
look-and-feel suits against Digital Research, Microsoft and Hewlett-Packard, and Xerox's against Apple) gets a section
of its own before the comparison, citing the court opinions. A mockup shows `appearance="both"` where its pack draws
both well; the Windows 1.0 mockup shows light only, since the pack's dark inactive caption draws its title white on
white.

`mainstream-desktop.md` (1993 to 2007, #226) adds context sections that belong to no single system: KDE and GNOME,
whose early desktops no pack draws, and drawing moving to the graphics card, both text only and placed after the
systems they explain. A section about one system may give a related one as a paragraph of context (Windows NT 4.0
under Windows 95, Copland and Apple's purchase of NeXT under Mac OS 8 and 9). Where a source the page cites shows a
year in a User guide menu label wrong, the label in `mkdocs.yml` is corrected with it: CDE reads 1995 (The Open
Group's date for its first product) and BeOS 1995 (when Be made its plans public), so the label gives the year the
system first appeared, as the other Retro labels do, while the pack page keeps the release it imitates.

`modern-desktop.md` (2007 to today, #227) is the first era page whose systems have mostly no retro pack: Windows 7
and 8 and the Macs before Sonoma are text only, and where a change of look is the point, a `history-compare` group
puts the same panel in the older pack and the newer one (Aqua beside AppKit on macOS 14). A pack drawing a toolkit
rather than one system (Avalonia) shows the same form in two window frames. Mockups with a window frame take the
window's own title (`title="Print"`), since the title is drawn in the title bar. The page also holds the desktop
market shares of R-PACK-012.C9 with their source, which explain the order of the Desktop group. Fixing the Retro
labels' years in #226 left Solaris CDE (1995) after Mac OS 8–9 (1997): `RETRO` in `pack_groups.py` and the User
guide menu now put CDE before Mac OS 8–9, `gen_reference.py` writes the Reference menu and `index.json` from it,
and `test_group_order.py` fails when a Retro or Retro Mobile label's year is earlier than the one above it, or the
Reference menu's order differs.

`handhelds.md` (pocket computers before the touch phone, #228) is the first page of the mobile era. Its four packs
(Newton, Palm OS, Windows CE, BlackBerry) live under `docs/packs/`, so their captions link `../packs/<pack>.md`, and
each mockup is drawn upright on the device (`device="phone" chrome="none"`) as the pack pages draw them. Systems
before the packs or without one (the IBM Simon, General Magic's Magic Cap, Psion's EPOC and Symbian) are text-only
sections in their place in the timeline, and a closing context section (small screens, batteries and memory) gathers
the limits the systems shared. A caption that names a release with a year in it (Pocket PC 2002) cites its source,
since the check of years reads captions too. The overview's note on Newton OS 2.1, which said no source named the
version, now cites Apple's own guidelines of October 1996 for the name.

`touch.md` (phones, tablets, watches, televisions and headsets with touch, 2007 to today, #229) closes the mobile
era. Its systems are drawn by the modern packs: SwiftUI for Apple's (`platform="ios"` for the iPhone, `platform="ios"
device="tablet"` for the iPad, since the pack knows no `ipados` platform, and `watchos`, `tvos` and `visionos`),
Android, Flutter and Ionic, so every caption links `../packs/<pack>.md`, and the mockups reuse the shared patterns the
pack pages draw (`shared/patterns/`). A cross-platform toolkit shows the same idea twice, as each platform sees it:
Ionic one settings screen in iOS mode (`device="phone"`) and in Material mode (`device="phone-android"`), Flutter
its Material and its Cupertino widgets. Level-three sections carry a system's later steps (the App Store, iOS 7,
Liquid Glass; Android Market and Google Play, Holo, Material Design, Jetpack Compose), and a context section (fingers,
stores and new screens) explains why a watch, a television and a headset need interfaces of their own. The sections
follow the overview's timeline rows, whose era links each land on the section with that row's pack.

`interaction.md` (#230) is the first theme page: it follows one thread, how people act on a computer, through all
six eras, so its sections are topics (pointing, menus, direct manipulation and drag and drop, keys for commands,
switching programs, search, pen and finger, crown, remote, eyes and hands) rather than systems, and each step links
to the era section that tells that system's story instead of retelling it, adding what the era pages leave out.
A footnote may cite a source an era page cites, under the same label and URL, its definition stating the facts this
page uses. *What drove the changes* precedes *Which came first*. Its two `history-compare` groups (choosing Copy
from a menu; opening a document) each hold four mockups of 320 pixels' width, the Alto or Star, Macintosh,
Windows 95 and Palm OS packs, without `appearance="both"`, so each follows the reader's scheme and stays legible:
the 768-pixel content column shows them two by two, a phone one under another. The caption after each group names
every pack, its pack page and the era section it belongs to, in order from left to right.

`visual-design.md` (#231), the second theme page and the last of the nine, follows the look in the same way: one-bit
screens, letters made of dots, colour and greys, bevels, themes, smooth letters, translucency, flat design, Material
and Fluent, sharper screens and dark mode, and glass again, each topic linking the era sections and citing the
makers' own reasons where they gave them. Its first `history-compare` group draws one window in packs that keep
their default chrome (Star, Macintosh with `device="window"`, since the pack's default device has no window frame,
Vista and Fluent); its second draws a save dialog with `chrome="none"` (NeXTSTEP, Windows 95, Aqua, SwiftUI with
`platform="macos"`). A mockup may leave the 320-pixel width or height when its pack needs it: Aqua's alert lets its
three buttons spill out of the panel below about 360 pixels, and SwiftUI's stacks them, so those two frames are
360 wide and 340 high. With this page every page of C1 exists, and `test_history.py` checks all nine.

Citations are footnotes (Python-Markdown's `footnotes`, enabled in `mkdocs.yml`): each definition names the source,
its publisher and date, the fact it supports, the URL and `(checked YYYY-MM-DD)`. The extension places its list at the
end of the page, which is under the page's last heading, *Sources*, so the rendered list sits there (R-PACK-049.C5)
without a placeholder. The compare pages put mockups side by side in `<div class="history-compare" markdown>`, a grid
in `assets/site.css`.

`python tools/check_history_links.py [page …]` (from `python/`; default every written page) asks each source URL
with HEAD, then GET, under a generic User-Agent, and prints `{"checked": n, "failed": [...]}`; exit 1 when one
failed, 2 for an unknown page. It is run by hand when a page is written or changed (R-PACK-049.TC-2 step 3), never
in CI, since outside servers come and go.

## GitHub Pages

`.github/workflows/pages.yml` runs on pushes to `main` and `docs` (each branch carries its own copy;
keep them identical): it checks out both branches, installs `main/python` with the `markdown` extra
and both sites' requirements, runs the tests from `main/python`, builds
the documentation site (published at `/`) and the example site (published at `/demos/`, with the
Reference section at `/demos/reference/`), builds the web components (Node 22, `npm ci` and
`npm run build` in `main/typescript`), writes a root `index.html` that redirects to the User guide
section, assembles the pack gallery at `/gallery/` and the designer demo at `/designer/`, tests the
assembled site, and deploys it with `actions/deploy-pages`.

### The published pack gallery

`node main/typescript/scripts/assemble-gallery.mjs public/gallery` (after `npm run build`) reproduces
the development server's URL layout (R-WEB-003.C5) as static files, so the test pages work unchanged
(R-WEB-004.C27–C30):

| Published | From |
|---|---|
| `/gallery/index.html` | a meta refresh and a link to `pages/index.html`, the gallery home page (C29, R-WEB-006) |
| `/gallery/pages/` | `typescript/pages/` |
| `/gallery/dist/` | `typescript/dist/` (the built package, `dist/shared/` included) |
| `/gallery/shared/reference/`, `/gallery/shared/patterns/` | the same folders of `shared/` |

Every request of the gallery is relative (`../dist/`, `../shared/`, the package's own `dist/shared/`),
so it stays under `/gallery/` (C30). The page's brand link goes to `../`: the index on the development
server, the redirect back to the gallery when published.

### The published designer demo

`node main/typescript/scripts/assemble-gallery.mjs --designer public/designer` (`assembleDesigner`, the
same copy as the gallery's) writes the same layout under `/designer/` — `pages/`, `dist/`,
`shared/reference/`, `shared/patterns/` — with an `index.html` whose meta refresh and link go to
`pages/designer-demo.html` (R-WEB-008.C9). The demo reaches `designer-help.html`, `help/*.png`,
`chrome.css`, `designer-demo.mkdesign` and `../dist/` by relative paths, so every request stays under
`/designer/` (C8). Its brand link opens `pages/index.html` beside it, the gallery home page.

**Before upload** (C31, R-WEB-004.TC-9; R-WEB-008.C10, TC-3) the step *Test the published site* installs Playwright's
Chromium, serves `public/` with `python -m http.server 8174` and runs
`GALLERY_URL=http://127.0.0.1:8174/gallery/ npx playwright test -c playwright.published.config.mjs`
(`typescript/tests/browser/published.spec.mjs`, IT-26): the gallery, the eight header tabs of both
sites (History linking `/demos/history/`) and `/designer/` — the demo reaching `window.designerDemo === "ready"` and `rendered`, the
sample's four mockups, no error diagnostic on the active mockup, its Help link opening
`designer-help.html` with its command table and every image loaded, no failed request, none outside
`/designer/`. A failure fails the build job, so nothing is
deployed. The same check locally, after building both sites and the package:

```sh
P=$(mktemp -d)/public; mkdir -p "$P/demos"
cp -R ../mockitdown.docs/site/. "$P/"; cp -R python/examples/site/site/. "$P/demos/"
(cd typescript && node scripts/assemble-gallery.mjs "$P/gallery" && node scripts/assemble-gallery.mjs --designer "$P/designer")
python3 -c "import runpy, socketserver; socketserver.TCPServer.request_queue_size = 128; runpy.run_module('http.server', run_name='__main__')" \
  8174 --bind 127.0.0.1 --directory "$P" & server=$!
sleep 1
(cd typescript && GALLERY_URL=http://127.0.0.1:8174/gallery/ npx playwright test -c playwright.published.config.mjs)
kill $server
```

The server is Python's own `http.server` with a longer queue of waiting connections. By default Python lets 5
connections wait (`socketserver.TCPServer.request_queue_size`), and the gallery opens many at once. On macOS the plain
`python3 -m http.server` then loses some of them: the check hangs or stops with `ERR_CONNECTION_RESET` ("The gallery
cannot load: Failed to fetch") in most runs. With 128 (the most macOS allows by default, `kern.ipc.somaxconn`) it passes.
On Linux, in CI, the plain server has been enough.

The regular browser suite (`npm test`) ignores `published.spec.mjs`; the published config has no
`webServer`, it needs `GALLERY_URL`.

`.github/workflows/release.yml` runs on a `v*` tag: from `python/` it checks the tag against the
version, runs the tests, builds the sdist and wheel (`python/dist/`) and publishes them through PyPI
Trusted Publishing (R-REPO-003.C4).

## TypeScript releases

The TypeScript package has its own version line (`version` in `typescript/package.json`), its own
tags `ts-vX.Y.Z` and its own workflow, `.github/workflows/release-ts.yml` (R-WEB-007, ADR-23). The
Python workflow's `v*` filter does not match `ts-v…` (GitHub tag filters are anchored), so a
TypeScript tag never starts a PyPI release, and a Python tag never starts this one.

The workflow has two jobs. `release` makes the GitHub release with the workflow's own `GITHUB_TOKEN`;
`publish` then puts the same archive on the npm registry through npm trusted publishing.

| Job, step (`release` in `typescript/`) | What it does |
|---|---|
| `release`: check the tag | `ts-v` + `version` of `package.json` must equal `GITHUB_REF_NAME`, else `exit 1` before anything is installed (C2); sets `VERSION` |
| `release`: install, audit | Node 22, `npm ci`, `npm audit --audit-level=high` (C3) |
| `release`: test | `npx playwright install --with-deps chromium`, `npm test` (C3) |
| `release`: pack | `npm pack` → `mockitdown-X.Y.Z.tgz`: `package.json`, `README.md`, `LICENSE`, `dist/` with `dist/shared/` (the `files` of `package.json`; C4) |
| `release`: GitHub release | `gh release create ts-vX.Y.Z mockitdown-X.Y.Z.tgz --title "mockitdown TypeScript X.Y.Z" --verify-tag`, with `GH_TOKEN` = the workflow's `GITHUB_TOKEN` (`permissions: contents: write`; C5) |
| `release`: hand over the archive | `actions/upload-artifact` as `npm-archive` |
| `publish` (`needs: release`, environment `npm`, `permissions: id-token: write, contents: read`, `ubuntu-latest`) | Node 24.24.0 (bundles npm 11.21.3; `npm install -g npm@11` if the npm found is older than 11.5.1); `actions/download-artifact` of `npm-archive`; if `npm view mockitdown@X.Y.Z version` prints X.Y.Z, a `::notice::` and `exit 0`; else `npm publish ./mockitdown-X.Y.Z.tgz --provenance --access public` (C7) |

The `publish` job needs no checkout and no `npm ci`: it publishes the archive the release job attached,
so the registry and the GitHub release hold the same files (F-17.AC7). npm exchanges the job's GitHub
OIDC token for a short-lived publish token; there is no `NPM_TOKEN`, `NODE_AUTH_TOKEN` or `.npmrc`
(the job sets no `registry-url`, which would write an `.npmrc` with a placeholder token). Provenance
needs `repository` in `package.json` to name this repository:
`git+https://github.com/bbogovich/mockitdown.git`, `directory: typescript`.

The notes give both install commands, `npm install mockitdown@X.Y.Z` and
`npm install https://github.com/bbogovich/mockitdown/releases/download/ts-vX.Y.Z/mockitdown-X.Y.Z.tgz`
(built from `GITHUB_REPOSITORY`), and the commits since the previous `ts-v` tag (all of them for the
first release) that touch `typescript/` or `shared/`, one `- <sha> <subject>` line each (C6, C8; the
checkout fetches full history for this). `typescript/README.md`, the top README and the example site's
Installation page give `npm install mockitdown` first, then the GitHub release archive and the
repository (C8).

### npm: the maintainer's one-time steps

Nothing is on the npm registry until these are done (R-WEB-007.C9, ADR-23.C3). npm's rules: a trusted
publisher is set on a package that already exists; it needs npm CLI 11.5.1 and Node 22.14.0 or later and
a GitHub-hosted runner; a new trusted publisher expires unless a publish through it succeeds within
2 days ([Trusted publishing](https://docs.npmjs.com/trusted-publishers/),
[Staged publishing](https://docs.npmjs.com/staged-publishing/); SRC-35).

1. **Account.** Create an account on [npmjs.com](https://www.npmjs.com/signup) and turn on two-factor
   authentication (Account → Two-Factor Authentication, an authenticator app or a security key).
2. **First publish, by hand.** On your own machine, from a clean checkout of `main` at the version to
   publish:

    ```bash
    cd typescript
    npm ci && npm run build && npm test
    npm login                         # opens the browser; two-factor authentication
    npm publish --access public       # asks for the second factor
    ```

    Or stage it and approve it: `npm stage publish`, then `npm stage approve` with two-factor
    authentication (staging a package that does not exist yet first publishes a public placeholder
    `0.0.0-stage`). `npm view mockitdown` now shows the version. Tag that version as usual afterwards
    (`ts-vX.Y.Z`): the workflow makes its GitHub release and skips the npm publish with a notice.
3. **Trusted publisher, no more than 2 days before the next tag.** On npmjs.com, package `mockitdown` →
   Settings → Trusted publishing → GitHub Actions: user `bbogovich`, repository `mockitdown`, workflow
   `release-ts.yml`, environment `npm`. Create the GitHub environment `npm` in the repository's settings
   (Settings → Environments) if it does not exist yet; it needs no secret. If the 2 days pass without a
   publish through it, add it again.
4. **Lock it.** Once a release has been published by the workflow (its npm page shows the provenance),
   set the package's Settings → Publishing access to "Require two-factor authentication and disallow
   tokens".

### Releasing

Set `version` in `typescript/package.json` (`npm version X.Y.Z --no-git-tag-version` in `typescript/`),
commit `Release TypeScript X.Y.Z` and push `main`, then
`git tag -a ts-vX.Y.Z -m "mockitdown TypeScript X.Y.Z" && git push origin ts-vX.Y.Z`, and follow the
run with `gh run watch`. Check with `npm view mockitdown@X.Y.Z version` and an install in an empty
folder. The project's `CLAUDE.md` holds the same steps as "Publish npm module". A pushed tag is never
moved or reused (ADR-23.C1): a run that fails before the GitHub release exists (tests, pack) has its tag
deleted, fixed and pushed again; a run whose `publish` job fails after the GitHub release exists (the
trusted publisher expired or missing, npm down) is followed by the next patch version, once the cause is
fixed. Before tagging, the same archive can be checked locally: `npm pack --pack-destination <dir>`,
then `npm install <dir>/mockitdown-X.Y.Z.tgz` in an empty project and import `mockitdown` or
`mockitdown/node`.

`typescript/tests/unit/package.test.ts` (IT-46) reads both release workflows and `npm pack --dry-run --json`
in `npm test`, and `python/tests/test_release_ts.py` loads `release-ts.yml` as YAML and checks the
`publish` job and `package.json`, so a change that breaks the tag filters, the step order, the publish
job or the archive's content fails CI. The workflow itself is proven only by the next `ts-v` tag.

## Continuous integration

`.github/workflows/ci.yml` (on `main` only; the `docs` branch has no code to test) runs on every push
and pull request: a `python` job (the role catalogue fixture against the `docs` branch, `gen_role_catalogue.py --check`, then the suite with the real Zensical build) and a `typescript` job
(Node 22, `npm ci`, Playwright's Chromium, `npm test`) — R-WEB-005.C3, C5. It publishes nothing; see
[Web development](architecture/web-dev.md#ci).

## Action versions

GitHub retires the Node version an action runs on and then warns in every run that uses it. The four workflows use
versions that run on Node 24, and `project-texts.test.ts` (IT-111) fails on an older one or on an action it does not know:

| Action | Version | Used by |
|---|---|---|
| `actions/checkout` | v7 | all four |
| `actions/setup-python` | v7 | `ci.yml`, `pages.yml`, `release.yml` |
| `actions/setup-node` | v7 | `ci.yml`, `pages.yml`, `release-ts.yml` |
| `actions/upload-artifact` | v7 | `ci.yml` (the Playwright report of a failed run), `release.yml`, `release-ts.yml` (the archive for the `publish` job) |
| `actions/download-artifact` | v8 | `release.yml`, `release-ts.yml`; fails when the archive's hash differs from the uploaded one |
| `actions/upload-pages-artifact` | v5 | `pages.yml`; leaves out files whose name starts with a dot (the sites have none) |
| `actions/deploy-pages` | v5 | `pages.yml` |

`pypa/gh-action-pypi-publish` follows its `release/v1` branch. The Node version the workflows install for the project
itself (22; 24.24.0 in `release-ts.yml`'s `publish` job, for npm's trusted publishing) is a separate setting.


---

<small style="opacity:.55">You have read the documentation to its last page. Thank you — here is
something not in any menu: [a starship console](../demos/eggs/lcars/),
[a green-screen ship computer](../demos/eggs/phosphor/) and
[a holographic heads-up display](../demos/eggs/hologram/).</small>

## Revision history

| Version | Date | Change |
|---|---|---|
| 0.1.0 | 2026-11-24 | Page written |
| 0.2.0 | 2026-11-24 | Demos published at /demos/; a reward for readers at the end |
| 0.3.0 | 2026-11-24 | Header tabs, generated Reference pages, root redirects to Demo |
| 0.1.1 | 2026-11-24 | Docs site back on inline CSS |
| 0.3.2 | 2026-11-25 | Python variant moved to python/, shared assets in shared/: setup, package data, example site, Reference JSON, workflows (#1) |
| 0.3.6 | 2026-11-25 | Continuous integration: ci.yml runs both variants' suites (#5) |
| 0.3.19 | 2026-11-27 | Pack gallery published at /gallery/ and tested before upload; Gallery header tab on both sites (#19) |
| 0.3.20 | 2026-11-26 | Audit: development setup covers the TypeScript build and test |
| 0.3.29 | 2026-11-27 | Audit: vio-docs replaces sio-docs; Python 3.11+ interpreter named in the setup |
| 0.3.33 | 2026-11-27 | The `/gallery/` redirect goes to the home page, `pages/index.html` (#62) |
| 0.3.34 | 2026-11-27 | TypeScript releases: `release-ts.yml`, `ts-v` tags, the `npm pack` archive on a GitHub release (#63) |
| 0.3.44 | 2026-11-28 | `roles.json` in the package data (#28) |
| 0.3.91 | 2026-11-29 | Designer demo published at /designer/ and checked before upload; Designer header tab second on both sites (#131) |
| 0.3.152 | 2026-12-14 | Audit: the build steps followed in a fresh clone (Python 3.14, `npm ci`, `npm test`); the `--check` commands of the generated files; the CI role catalogue step |
| 0.3.185 | 2026-12-15 | Audit: the build-and-run steps followed again in a fresh clone (Python 3.14, 1538 tests with only the known role catalogue failure, `npm test` 441 passed, example site built); the icon generators' `--check` |
| 0.3.191 | 2026-12-15 | The Reference menu's entry per platform and the group "Watch, TV and headset" (R-PACK-047.C6, #193) |
| 0.3.195 | 2026-12-15 | The User guide's menu: an entry per platform of a pack and the group "Watch, TV and headset" (R-PACK-048.C7, #197) |
| 0.3.205 | 2026-12-16 | Audit: the build-and-run steps followed in a fresh clone (Python 3.14, 1660 tests, 3 skipped without `ZENSICAL`; `npm test` 3335 unit and 525 browser tests passed; example site built; the published-site check passes against a Node static server, not against `python3 -m http.server`); `icons/LICENSE.md` in the package data, `gen_role_catalogue.py --check`, `gen_catalogue.py` |
| 0.3.206 | 2026-12-16 | The local published-site check passes on macOS (a longer connection queue for `http.server`); the action versions of the four workflows, all on Node 24 (#219) |
| 0.3.208 | 2026-12-16 | The version's one source, `pyproject.toml`, and how `__version__` reads it (R-REPO-003.C11, #221) |
| 0.3.212 | 2026-12-16 | Header tabs: History after Gallery on both sites; the History section, `history_pages.py` and the link script (R-PACK-049, #223) |
| 0.3.214 | 2026-12-16 | The History's first era page, `research.md`, and the pattern the era pages follow (R-PACK-049, #224) |
| 0.3.215 | 2026-12-16 | The History's second era page, `personal-computers.md`, with text-only and court sections (R-PACK-049, #225) |
| 0.3.216 | 2026-12-16 | The History's third era page, `mainstream-desktop.md`, with context sections and two menu labels corrected (R-PACK-049, #226) |
| 0.3.217 | 2026-12-16 | The History's fourth era page, `modern-desktop.md`, with compare groups for systems without a pack; the Retro menu back in year order, with a test (R-PACK-049, R-PACK-012, #227) |
| 0.3.218 | 2026-12-17 | The History's Handhelds page, `handhelds.md`, the first of the mobile era, with text-only sections for systems without a pack; the overview's Newton OS 2.1 note corrected (R-PACK-049, #228) |
| 0.3.219 | 2026-12-17 | The History's Touch page, `touch.md`, the last of the mobile era, drawn with the modern packs; the caption link of modern and mobile packs, `../packs/<pack>.md` (R-PACK-049, #229) |
| 0.3.220 | 2026-12-17 | The History's Interaction page, `interaction.md`, the first theme page, with two comparisons in four packs of different eras (R-PACK-049, #230) |
| 0.3.221 | 2026-12-17 | The History's Visual design page, `visual-design.md`, the second theme page and the last of the nine, with two comparisons in four packs of different eras (R-PACK-049, #231) |
| 0.3.222 | 2026-12-17 | The Installation page and the Python README no longer name a PyPI version; the note on features not yet released keeps the repository install (R-REPO-003, #232) |
| 0.3.224 | 2026-12-17 | TypeScript releases also on the npm registry: `release-ts.yml`'s `publish` job (trusted publishing, `npm publish --provenance`, a version already there skipped), the maintainer's one-time npm steps and the release steps (R-WEB-007.C7 to C9, #238); the Installation page's TypeScript install from npm |
| 0.3.228 | 2026-12-18 | Audit: the build-and-run steps followed in a fresh clone (Python 3.14; 1795 Python tests, 3 skipped without `ZENSICAL`, none with it; the six `--check` generators; `npm ci`, `npm run build`, `npm test` 632 browser tests passed); the TypeScript releases section checked against `release-ts.yml` |
