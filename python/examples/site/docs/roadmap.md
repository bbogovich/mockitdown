# Recommended next packs

mockitdown's primary targets are **macOS and iOS apps**, with a heavy emphasis on **web
development**. These are the packs that would add the most value next, in priority order. Each is a
`pack.json` (its elements and defaults) + `pack.css` (its look) extending the base pack, like the packs
on this site; a site can add its own the same way through the extension option
[`pack_paths`](installation.md#extension-options).

## Apple platforms

| Pack | Why |
|---|---|
| **visionOS and tvOS forms of `swiftui`** | The same SwiftUI vocabulary on spatial windows (glass ornaments, depth) and the focus-driven TV layout. Device forms `vision` and `tv` plus their chrome; the `watch` form has shipped ([Apple Watch](packs/swiftui.md#apple-watch)). |
| **`appkit-classic`** | macOS 13–15 (pre–Liquid Glass) for apps that still support older releases, and AppKit-only controls: `NSTableView` with sortable columns, `NSOutlineView`, source lists, inspectors, `NSToolbar` segmented controls, sheets. |
| **`catalyst`** | Mac Catalyst idioms — iPad apps scaled for the Mac — for teams shipping one codebase to both. |

## Web

| Pack | Why |
|---|---|
| **Fluent UI React v9 (`fluent-web`)** | Microsoft's *web* Fluent 2 differs from WinUI (density, radii, Teams/Office patterns); needed for Office add-ins and Teams apps. |
| **Ionic (`ionic`)** | Hybrid mobile apps; its iOS and Material modes map neatly onto device forms. |
| **Chakra UI v3 / Mantine** | Popular React kits for product teams that do not use MUI or shadcn. |
| **Salesforce Lightning (SLDS 2), Atlassian Design System** | Platform-specific kits for teams building on those ecosystems. |

## Beyond kits

- **Flutter** — Material 3 and Cupertino are already covered by the `android` and `swiftui` packs;
  a thin `flutter` pack would only add Flutter's own names.

---

<small style="opacity:.55">You read the whole thing. Thank you. As a reward, three packs that are not in the
menu: [a starship console](eggs/lcars.md), [a green-screen ship computer](eggs/phosphor.md) and
[a holographic heads-up display](eggs/hologram.md).</small>
