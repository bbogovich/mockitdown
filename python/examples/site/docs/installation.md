# Installation

mockitdown comes in two variants that read the same code and draw the same pictures:

- the **Python package** `mockitdown` — a Markdown extension for documentation sites built with
  [Zensical](https://zensical.org/) or [MkDocs](https://www.mkdocs.org/), a command line and a Python
  API. This is the main way to put mockups in documentation: they are rendered when the site is built,
  and the published pages are plain HTML and CSS;
- the **TypeScript web components** — `<mockitdown-mockup>` and its companions, which render in the
  browser, for HTML pages that are not built by a Python site generator.

A **mockup** is a block of SwiftUI-style code (the [Language tour](tour.md) explains it) that mockitdown
draws as a screen in the style of a **pack**, the design system it imitates (the
[Reference](reference/index.md) lists them).

## Python: a documentation site

### Install

You need Python 3.11 or newer. In a new folder, create a virtual environment and install the package
with its `markdown` extra (Python-Markdown and pymdown-extensions, which the extension needs) and a site
generator — Zensical, or MkDocs:

```bash
python3 -m venv .venv
.venv/bin/pip install "mockitdown[markdown]" zensical      # or: "mockitdown[markdown]" mkdocs
```

!!! note "Features not yet released"
    The package on [PyPI](https://pypi.org/project/mockitdown/) is the latest release. This guide
    describes the current source on GitHub, which can be ahead of it; if a feature described here is
    missing from the release you installed, install the package from the repository instead:
    `.venv/bin/pip install "mockitdown[markdown] @ git+https://github.com/bbogovich/mockitdown.git#subdirectory=python" zensical`

### Configure the site

Both generators read `mkdocs.yml` in the site's folder. A first site needs a name and two entries under
`markdown_extensions` (the Python-Markdown extensions the site loads): the `mockitdown` extension, and
the `pymdownx.superfences` extension with a **custom fence** named `mockitdown`, which hands every
block fenced as ```` ```mockitdown ```` to mockitdown. List `mockitdown` first:

```yaml
site_name: My product
markdown_extensions:
  - mockitdown:
      imports: {"": docs/mockups}
      strict: true
  - pymdownx.superfences:
      custom_fences:
        - name: mockitdown
          class: mockitdown
          format: !!python/name:mockitdown.fence.format
          validator: !!python/name:mockitdown.fence.validate
```

- `imports` is the [import map](#the-import-map): here, component files are looked up in
  `docs/mockups`.
- `strict: true` fails the build when a mockup has an error, instead of only logging it.
- `format` and `validator` name the two functions of `mockitdown.fence` that superfences calls for a
  block; `!!python/name:` is how `mkdocs.yml` names a Python function. `class` is the CSS class of the
  block (`mockitdown` by convention).

Every other option of the extension has a default; the [table below](#extension-options) lists them.
This site's own `mkdocs.yml` is this configuration plus a theme, navigation and the options
`default_pack`, `default_appearance` and `asset_paths`.

### Write a page

Pages are Markdown files in `docs/`; `docs/index.md` is the home page. A mockup is a fenced block whose
language is `mockitdown`; the words after it on the fence line are its
[fence attributes](#fence-attributes):

````markdown
# Sign in

The sign-in screen of the app:

```mockitdown pack="swiftui" device="phone" title="Sign in"
NavigationStack {
  Form {
    TextField("Email", text: "ana@example.com")
    SecureField("Password", text: "secret")
    Button("Sign in").buttonStyle(.borderedProminent)
  }
  .navigationTitle("Welcome")
}
```
````

### Build

```bash
.venv/bin/zensical build        # or: .venv/bin/mkdocs build
```

The site is written to `site/`; the page above is `site/index.html`, which shows the mockup as an
iPhone screen. Open it, or preview the site while you edit it with `.venv/bin/zensical serve` (or
`mkdocs serve`), which serves it at `http://localhost:8000/` and rebuilds it on every change. Problems
in a mockup are reported in the build log with the page, the block and the line; with `strict: true`
an error stops the build.

### A single file from the command line

The package also installs the `mockitdown` command. `mockitdown render` turns one file of mockup code
(conventionally `*.mockitdown`; for example the code of the block above, without its fence lines,
saved as `sign-in.mockitdown`) into HTML; `--standalone` writes a complete page with the stylesheet
included, and `-o` names the output file:

```bash
.venv/bin/mockitdown render sign-in.mockitdown --pack swiftui --standalone -o sign-in.html
.venv/bin/mockitdown check sign-in.mockitdown       # only report problems
.venv/bin/mockitdown packs                          # the installed packs
.venv/bin/mockitdown elements swiftui               # the elements of one pack
```

`mockitdown render --help` lists its options: the [fence attributes](#fence-attributes) as flags
(`--pack`, `--device`, `--appearance`, `--title`, …), `-I` for the [import map](#the-import-map), `-A`
for image directories (as `asset_paths`) and `-P` for pack directories (as `pack_paths`).

### Rendering from code

The Python API renders a mockup to an HTML fragment; its keyword arguments are the **render options**,
which have the names of the fence attributes and the extension options:

```python
from mockitdown import render, stylesheet

result = render('Text("Hello")', pack="swiftui", device="phone")
result.html            # the figure
result.diagnostics     # the problems found, if any
css = stylesheet(result.packs)   # the stylesheet of the packs the figure uses
```

## TypeScript: web components in an HTML page

### Install

Install the package from the npm registry into a project (Node 22 or later):

```bash
npm install mockitdown
```

The registry has a version only once the project's maintainer has published one. If
[its npm page](https://www.npmjs.com/package/mockitdown) shows none yet, use one of the two ways below.
Each version on npm is published by the project's release workflow with provenance: the npm page shows
the GitHub workflow run that built it.

Each release is also published on the project's
[GitHub releases](https://github.com/bbogovich/mockitdown/releases) page (tags `ts-vX.Y.Z`) as the
archive `mockitdown-X.Y.Z.tgz`, the same files. Install it into a project with npm, by its URL:

```bash
npm install https://github.com/bbogovich/mockitdown/releases/download/ts-vX.Y.Z/mockitdown-X.Y.Z.tgz
```

or download the archive, unpack it (`tar xzf mockitdown-X.Y.Z.tgz`) and copy its `package/dist/`
folder next to your page as `dist/`. `dist/` holds `mockitdown.js`, the module that defines the
elements, and `shared/`, the packs and stylesheets it loads. After `npm install`, the same folder is
`node_modules/mockitdown/dist/`.

!!! note "Before the first release, and features not yet released"
    Build `dist/` from a clone of the repository:

    ```bash
    git clone https://github.com/bbogovich/mockitdown && cd mockitdown/typescript
    npm ci && npm run build      # writes typescript/dist/; npm pack makes the archive
    ```

### Write a page

A plain HTML page loads `dist/mockitdown.js` as a module and holds a `mockitdown-mockup` element. Its
code goes in a `<script type="text/mockitdown">` child, so that `<`, `>` and `&` need no escaping;
its attributes are the [fence attributes](#fence-attributes):

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Sign in</title>
  <script type="module" src="dist/mockitdown.js"></script>
</head>
<body>
  <h1>Sign in</h1>
  <mockitdown-mockup pack="swiftui" device="phone" title="Sign in">
    <script type="text/mockitdown">
      NavigationStack {
        Form {
          TextField("Email", text: "ana@example.com")
          SecureField("Password", text: "secret")
          Button("Sign in").buttonStyle(.borderedProminent)
        }
        .navigationTitle("Welcome")
      }
    </script>
  </mockitdown-mockup>
</body>
</html>
```

### Serve it

Save it as `index.html` beside `dist/` and serve the folder over HTTP — browsers load modules and
the packs only over HTTP, not from a `file:` URL. Any static server will do, for example:

```bash
python3 -m http.server 8000
```

and open `http://localhost:8000/`. The mockup draws itself when the page loads; problems are shown
in an error box above it and in its `diagnostics` property. An element's attributes `import-base` and
`asset-base` set the URLs its imports and images are resolved against (by default the page's own).

## The import map

`import "shared/kpi"` in a mockup loads [custom components](components.md) from a **component file**,
`shared/kpi.mockitdown`. The **import map** says where such files are: it maps the start of an import
path (a **key**) to a directory or URL (a **target**). A key ending in `/` is a namespace (every path
under it), any other key one exact path, and `""` every path; the longest matching key wins. A target
may be a list, tried in order. With the map below, `import "acme/cards"` loads
`vendor/acme/cards.mockitdown` and `import "shared/kpi"` loads `docs/mockups/shared/kpi.mockitdown`.

Each integration defines the map in its own place, all with the same form. The same example map in
each:

- **Markdown extension** — the option `imports` of the `mockitdown` entry in `mkdocs.yml` (relative
  targets against the folder the site is built in):

    ```yaml
    markdown_extensions:
      - mockitdown:
          imports: {"": docs/mockups, "acme/": vendor/acme/}
    ```

- **Command line** — one `-I` per entry, `KEY=TARGET`, or a bare `TARGET` for the key `""`:

    ```bash
    mockitdown render screen.mockitdown -I docs/mockups -I acme/=vendor/acme/ -o screen.html
    ```

- **Render API** — the render option `imports` (Python here; TypeScript's `render(source, { imports })`
  takes the same object):

    ```python
    render(source, imports={"": "docs/mockups", "acme/": "vendor/acme/"})
    ```

- **Web components** — a `<script type="mockitdown-imports">` in the page holds the map as JSON for
  every mockup of the page (relative targets against each element's `import-base`); an element's own
  `imports` attribute adds entries on top:

    ```html
    <script type="mockitdown-imports">{"": "docs/mockups", "acme/": "vendor/acme/"}</script>
    ```

`import "#name"` is different: it imports a [library block](components.md#components-on-the-same-page)
of the same page and never uses the map.

## Extension options

The options of the `mockitdown` entry under `markdown_extensions`. They apply to every block of the
site; a [fence attribute](#fence-attributes) of the same meaning overrides them for one block.

| Option | Default | Meaning | Specified in |
|---|---|---|---|
| `default_pack` | `base` | The pack of a block that names none (by `pack=`, `import <Module>` or `@Screen(pack:)`) | [R-PACK-005](https://bbogovich.github.io/mockitdown/specification/packs/format/#r-pack-005-pack-selection) |
| `default_appearance` | `light` | `light`, `dark`, `auto` (follows the page's colour scheme) or `both` (side by side) | [R-APP-001](https://bbogovich.github.io/mockitdown/specification/rendering/appearance-devices/#r-app-001-appearance-selection) |
| `default_device` | none | The device of a block that names none, before the pack's own default | [R-DEV-002](https://bbogovich.github.io/mockitdown/specification/rendering/appearance-devices/#r-dev-002-device-selection) |
| `imports` | `{"": docs}` | The [import map](#the-import-map) for `import "path"` | [R-IMP-002](https://bbogovich.github.io/mockitdown/specification/imports/#r-imp-002-resolving-import-paths) |
| `import_paths` | — | Removed: a site that still sets it fails to build, with the `imports` map to write instead | [R-MDX-002](https://bbogovich.github.io/mockitdown/specification/integration/markdown/#r-mdx-002-extension-options) |
| `asset_paths` | `[docs]` | Directories searched for the local files of `Image("…")` | [R-ASSET-002](https://bbogovich.github.io/mockitdown/specification/assets/#r-asset-002-finding-local-images) |
| `pack_paths` | `[]` | Directories holding the site's own packs (`<dir>/<id>/pack.json` and `pack.css`) | [R-PACK-001](https://bbogovich.github.io/mockitdown/specification/packs/format/#r-pack-001-pack-directory-layout-and-lookup) |
| `embed_assets` | `true` | Put local images into the page as `data:` URIs, so the site needs no image files of its own | [R-ASSET-003](https://bbogovich.github.io/mockitdown/specification/assets/#r-asset-003-embedding-local-images) |
| `max_embed_bytes` | `2000000` | The largest image embedded; larger ones are linked | [R-ASSET-003](https://bbogovich.github.io/mockitdown/specification/assets/#r-asset-003-embedding-local-images) |
| `css` | `inline` | `inline` adds the stylesheet of the packs a page uses to that page; `none` adds nothing (the site links the CSS itself, from `mockitdown css`) | [R-MDX-004](https://bbogovich.github.io/mockitdown/specification/integration/markdown/#r-mdx-004-per-page-css-delivery) |
| `strict` | `false` | Fail the build on any mockup error | [R-MDX-005](https://bbogovich.github.io/mockitdown/specification/integration/markdown/#r-mdx-005-build-log-and-strict-mode) |
| `caption` | `true` | Show the caption (`id` · `title`) under each figure | [R-REND-001](https://bbogovich.github.io/mockitdown/specification/rendering/markup/#r-rend-001-figure-structure) |
| `elements` | `false` | Add the Elements table (the elements tagged with `.id` and `.ref`) under every figure | [R-REND-010](https://bbogovich.github.io/mockitdown/specification/rendering/markup/#r-rend-010-elements-table-and-source-disclosure) |
| `show_warnings` | `false` | Show warnings in the page as well as in the build log | [R-MDX-005](https://bbogovich.github.io/mockitdown/specification/integration/markdown/#r-mdx-005-build-log-and-strict-mode) |
| `callout_refs` | `true` | Turn `(#1)` in the text into the numbered circle of a [callout](annotations.md) | [R-ANN-004](https://bbogovich.github.io/mockitdown/specification/rendering/annotations/#r-ann-004-callout-references-in-prose) |

## Fence attributes

The attributes on a block's fence line (```` ```mockitdown device="phone" title="Inbox" ````), written
`name="value"`. A boolean attribute is true when its value is `true`, `yes`, `on` or `1`. They override
the extension options and the block's `@Screen(…)`; the web components take them as attributes of
`<mockitdown-mockup>`, and the command line as flags. A misspelt attribute is reported, not ignored.

| Attribute | Meaning | Specified in |
|---|---|---|
| `pack` | The pack to draw the block in (overrides `import <Module>`, `@Screen(pack:)` and `default_pack`) | [R-PACK-005](https://bbogovich.github.io/mockitdown/specification/packs/format/#r-pack-005-pack-selection) |
| `device` | The frame: `phone`, `phone-landscape`, `tablet`, `tablet-portrait`, `desktop`, `wide`, `fit` (as large as the content), or a form of the pack, as its [reference page](reference/index.md) lists them (`swiftui`: `watch`, `vision`, `tv`) | [R-DEV-001](https://bbogovich.github.io/mockitdown/specification/rendering/appearance-devices/#r-dev-001-device-forms-and-sizes) |
| `platform` | One of the pack's platforms (`swiftui`: `ios`, `macos`, `watchos`, `visionos`, `tvos`): the default device when none is named, and with `device="fit"` the controls of that platform | [R-PACK-047](https://bbogovich.github.io/mockitdown/specification/packs/retro-handheld/#r-pack-047-platforms-of-a-pack) |
| `appearance` | `light`, `dark`, `auto` or `both` | [R-APP-001](https://bbogovich.github.io/mockitdown/specification/rendering/appearance-devices/#r-app-001-appearance-selection) |
| `width` | The frame's width in points, instead of the device's | [R-DEV-001](https://bbogovich.github.io/mockitdown/specification/rendering/appearance-devices/#r-dev-001-device-forms-and-sizes) |
| `height` | The frame's height in points, instead of the device's | [R-DEV-001](https://bbogovich.github.io/mockitdown/specification/rendering/appearance-devices/#r-dev-001-device-forms-and-sizes) |
| `chrome` | The frame drawn around the screen: `auto` (the pack's for the device), `none`, or a kind such as `ios`, `macos`, `windows`, `android`, `browser` | [R-DEV-005](https://bbogovich.github.io/mockitdown/specification/rendering/appearance-devices/#r-dev-005-device-chrome) |
| `title` | The mockup's title: in its caption, and in the window or browser title of its chrome | [R-REND-001](https://bbogovich.github.io/mockitdown/specification/rendering/markup/#r-rend-001-figure-structure) |
| `id` | The mockup's identifier, shown in its caption (for example a screen ID your documents cite) | [R-REND-001](https://bbogovich.github.io/mockitdown/specification/rendering/markup/#r-rend-001-figure-structure) |
| `url` | The address shown by browser chrome | [R-DEV-005](https://bbogovich.github.io/mockitdown/specification/rendering/appearance-devices/#r-dev-005-device-chrome) |
| `library` | Makes the block a [library block](components.md#components-on-the-same-page) of that name: it declares components for the later blocks of the page and draws nothing | [R-IMP-008](https://bbogovich.github.io/mockitdown/specification/imports/#r-imp-008-library-blocks-on-a-page) |
| `window` | The kind of window drawn, for packs that draw window frames (for example `dialog` or `inactive`) | [R-DEV-007](https://bbogovich.github.io/mockitdown/specification/rendering/markup/#r-dev-007-additional-chrome-kinds) |
| `windowed` | Draw an iPad app as a window over the wallpaper (`ipados` chrome); boolean | [R-DEV-010](https://bbogovich.github.io/mockitdown/specification/rendering/appearance-devices/#r-dev-010-multi-platform-chrome-for-swiftui) |
| `menubar` | Draw the macOS menu bar (`macos` chrome): `true`, or the title of the menu drawn open | [R-DEV-009](https://bbogovich.github.io/mockitdown/specification/rendering/appearance-devices/#r-dev-009-the-macos-menu-bar) |
| `app` | The application name in the macOS menu bar (default: the title) | [R-DEV-009](https://bbogovich.github.io/mockitdown/specification/rendering/appearance-devices/#r-dev-009-the-macos-menu-bar) |
| `caption` | Show the caption under the figure; boolean (default: the option `caption`) | [R-REND-001](https://bbogovich.github.io/mockitdown/specification/rendering/markup/#r-rend-001-figure-structure) |
| `elements` | Add the Elements table under the figure; boolean | [R-REND-010](https://bbogovich.github.io/mockitdown/specification/rendering/markup/#r-rend-010-elements-table-and-source-disclosure) |
| `source` | Show the block's code under the figure, as the examples of this site do; boolean | [R-REND-010](https://bbogovich.github.io/mockitdown/specification/rendering/markup/#r-rend-010-elements-table-and-source-disclosure) |

The complete rules for the options and attributes are in the specification:
[Markdown integration](https://bbogovich.github.io/mockitdown/specification/integration/markdown/),
[Command line](https://bbogovich.github.io/mockitdown/specification/integration/cli/) and
[Web components](https://bbogovich.github.io/mockitdown/specification/web/components/).
