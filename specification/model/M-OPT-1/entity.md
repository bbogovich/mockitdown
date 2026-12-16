---
id: M-OPT-1
title: RenderOptions
status: active
version: 0.26.13
rev: 4
page: MODEL.1
slot: entities
order: 8
level: entity
hash: c9ddb3022ccd
refs: [R-DEV-002, R-DEV-009, R-DEV-010, R-EDIT-004, R-IMP-002, R-IMP-008, R-PACK-047]
---

F1: pack: str · optional — forced pack (fence `pack`)
F2: default_pack: str — pack when nothing selects one (default `base`)
F3: device: str · optional — device form (fence `device`)
F4: appearance: str · optional — light | dark | auto | both (fence `appearance`)
F5: default_appearance: str — default `light`
F6: width: int · optional — frame width in points
F7: height: int · optional — frame height in points
F8: chrome: str — chrome kind, `auto` (default) or `none`
F9: title: str · optional — caption title
F10: id: str · optional — caption id
F11: caption: bool — show the caption (default true)
F12: elements: bool — append the Elements table (default false)
F13: source: bool — append the source disclosure (default false)
F14: url: str · optional — browser chrome address
F15: imports: map — import map, key → path, URL or list of them (R-IMP-002.C7, C8)
F16: asset_paths: list — asset directories
F17: pack_paths: list — site pack directories
F18: embed_assets: bool — inline local images (default true)
F19: max_embed_bytes: int — embed size cap (default 2000000)
F20: source_path: path · optional — file the source came from
F21: show_warnings: bool — show warnings in the page (default false)
F22: edit: bool — edit-mode rendering, `data-mkd-node` and `data-mkd-derived` on role roots (default false; R-EDIT-004)
F23: libraries: map — the page's library blocks, name → source (R-IMP-008.C9)
F24: default_device: str · optional — device form when neither the options nor `@Screen(device:)` name one (R-DEV-002.C1)
F25: window: str · optional — window kind of packs that draw window frames, emitted as `data-window` (fence `window`)
F26: windowed: bool · optional — the app drawn as an iPadOS window over a wallpaper (fence `windowed`; R-DEV-010.C4)
F27: menubar: bool or str · optional — the macOS menu bar, or the title of the menu drawn open (fence `menubar`; R-DEV-009.C1)
F28: app: str · optional — the application name in the macOS menu bar (fence `app`; R-DEV-009.C4)
F29: platform: str · optional — a platform of the pack: its default device when none is named, and the form a `fit` figure is drawn as (fence `platform`; R-PACK-047.C4)
I1: Render options MUST be immutable; overrides produce a new value.
