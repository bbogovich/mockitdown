---
id: R-MDX-002
title: Extension options
status: active
version: 0.19.12
rev: 4
page: MDX.1
slot: reqs
order: 2
source: [SRC-2]
realizes: [F-11]
constrained_by: [A-MDX-1, M-OPT-1]
reverse_engineered: true
hash: 128625e7d932
refs: [R-ANN-004, R-IMP-002]
pins: [specification@0.26.25]
---

C1: The Markdown extension MUST accept these options with these defaults: `default_pack` (`base`), `default_appearance` (`light`), `default_device` (empty: none), `imports` (`{"": "docs"}`), `asset_paths` (`[docs]`), `pack_paths` (`[]`), `embed_assets` (`true`), `max_embed_bytes` (`2000000`), `css` (`inline`), `strict` (`false`), `caption` (`true`), `elements` (`false`), `show_warnings` (`false`), `callout_refs` (`true`, R-ANN-004.C1).
C2: The path options `asset_paths` and `pack_paths` MUST accept one string or a list of strings; `imports` is an import map (R-IMP-002.C7, C8).
C3: If `default_appearance` is not `light`, `dark`, `auto` or `both`, then the Markdown extension MUST fail configuration with "mockitdown: default_appearance must be one of …".
C4: If `css` is not `inline` or `none`, then the Markdown extension MUST fail configuration with "mockitdown: css must be 'inline' or 'none'".
C5: The options MUST apply to every block on the site unless a fence attribute overrides them.
C6: If the option `import_paths` is given, then the Markdown extension MUST fail configuration with "mockitdown: import_paths was replaced by imports; write imports: {\"\": [<the given directories>]}", the given directories filled in as JSON strings separated by ", " (`{"": ["docs/mockups"]}`).
C7: If `imports` is not a mapping whose keys are strings and whose values are a string or a list of strings, then the Markdown extension MUST fail configuration with "mockitdown: imports must map each namespace to a path, a URL or a list of them".
V1: `- mockitdown: {default_pack: swiftui, css: none}` renders every block without a pack in SwiftUI and injects no CSS; `default_appearance: dim` fails the build at startup.
V2: `import_paths: [docs/mockups]` fails the build at startup with the message of C6 naming `docs/mockups`; `imports: {"shared/": docs/mockups/shared/}` is accepted.
