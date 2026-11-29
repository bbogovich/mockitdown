# Custom components

Apps have their own controls. Declare them once as SwiftUI-style `struct` views — inside a block,
in a [library block](#components-on-the-same-page) that the later blocks of its page import, or in a
[component file](#importing-a-component-library) (a `.mockitdown` file that only declares structs) that
any block can `import` — and use them like built-in elements. A **component** is such a struct; a
**library** is the set of components imported under one name. The blocks, fences and options used
here are introduced in [Installation](installation.md) and the [Language tour](tour.md).

## Declaring a component

A component is a `struct … : View` with properties and a `body`. Properties with defaults are
optional; a property typed `Content`/`some View` (or marked `@ViewBuilder`) receives the trailing
closure — the `{ … }` written after a call's parentheses — and the body places it by naming it.

```mockitdown source="true" title="Inline component" device="fit"
struct StatusPill: View {
  var text: String
  var color: Color = .green
  var body: some View {
    HStack(spacing: 6) {
      Circle().fill(color).frame(width: 8, height: 8)
      Text(text).font(.footnote)
    }
    .padding(.horizontal, 10).padding(.vertical, 4)
    .background(.surface).border(.separator).cornerRadius(12)
  }
}

HStack(spacing: 8) {
  StatusPill(text: "Online")
  StatusPill(text: "Degraded", color: .orange)
  StatusPill(text: "Offline", color: .red)
}
```

## Components as templates

A component can be a layout that a design fills in. Its value properties are overridable defaults
and its view properties (`@ViewBuilder var x: some View`) are content slots:

- the trailing closure fills the slot named `content` (with no `content`, the first slot without a
  default, else the first slot);
- a labelled closure (`sidebar: { … }`, or a labelled trailing closure `} sidebar: { … }`) or a
  labelled view argument (`toolbar: Button("New")`) fills the slot of that name;
- a slot left out shows its default (`= Text("Navigation")`, evaluated with the component's own
  properties), or nothing when its type is optional (`(some View)?`, `Content?`).

```mockitdown source="true" title="A layout template" device="fit"
struct AppShell: View {
  var title = "App"
  @ViewBuilder var sidebar: some View = Text("Navigation").foregroundStyle(.secondary)
  @ViewBuilder var toolbar: (some View)?
  @ViewBuilder var content: some View
  var body: some View {
    HStack(alignment: .top, spacing: 16) {
      sidebar
      VStack(alignment: .leading, spacing: 8) {
        HStack { Text(title).font(.headline); Spacer(); toolbar }
        content
      }
    }
    .padding(12).border(.separator).frame(width: 360)
  }
}

VStack(spacing: 16) {
  AppShell(title: "Orders", toolbar: Button("New order")) {
    Text("12 open orders")
  }
  AppShell {
    Text("Only the content slot is filled")
  }
}
```

## Components on the same page

A component several mockups of one page share needs no file: declare it in a **library block**, a
fence with `library="name"`, and import it in the blocks after it with `import "#name"`. A library
block renders no mockup; with `source="true"` it shows its code, as here:

```mockitdown library="tags" source="true"
struct Tag: View {
  var text: String
  var tint: Color = .blue
  var body: some View {
    Text(text).font(.caption)
      .padding(.horizontal, 8).padding(.vertical, 2)
      .foregroundStyle(tint).border(tint).cornerRadius(8)
  }
}
```

```mockitdown source="true" title="A component from a library block" device="fit"
import "#tags"

HStack(spacing: 6) {
  Tag(text: "design")
  Tag(text: "urgent", tint: .red)
  tags.Tag(text: "qualified")
}
.padding()
```

- `#name` finds only a library block **earlier on the same page**; a block before it, or on another
  page, gets the error "no library block '#name' earlier on this page". The import map is never used.
- The name must be an identifier, and it is the library's name, so `tags.Tag` qualifies its components.
- A later library block of the same name replaces the earlier one for the blocks after it (with a
  warning). A library block may itself import files or earlier library blocks.
- Its errors are reported like any block's, in the build log and, with the extension option
  [`strict: true`](installation.md#extension-options), failing the build.
- With the [render API](installation.md#rendering-from-code), pass the page's library blocks yourself:
  `render(source, libraries={"tags": src})` in Python, `render(source, { libraries: { tags: src } })` in TypeScript.
- In an HTML page, the [web components](installation.md#typescript-web-components-in-an-html-page) do the same with `<mockitdown-library name="tags">`, holding its
  code in a `<script type="text/mockitdown">` like `<mockitdown-mockup>`; the mockups after it in the
  document import it, and its attribute `source` shows its code.

## Importing a component library

Put shared components in a component file and import it by path; `.mockitdown` is appended when
missing. Paths are looked up through the **import map**, which maps the start of an import path to a
directory or URL. Where it is defined depends on the integration
([Installation: the import map](installation.md#the-import-map)); this site sets it in the `mockitdown`
entry of its `mkdocs.yml`, mapping every path (the key `""`) to `docs/mockups`:

```yaml
markdown_extensions:
  - mockitdown:
      imports: {"": docs/mockups}
```

```swift
import "shared/kpi"      // docs/mockups/shared/kpi.mockitdown
```

A key ending in `/` maps a namespace (`"acme/": vendor/acme/` sends `acme/cards` to
`vendor/acme/cards.mockitdown`), any other key one exact path, and the longest matching key wins; a
target may be a list, tried in order, or an `https://` URL.

The library on this site defines `KPI` and `PersonRow` with core elements only, so every pack can
use them — the same block renders in the style of whichever pack it is given:

```mockitdown source="true" title="Imported components" device="fit"
import "shared/kpi"

VStack(alignment: .leading, spacing: 16) {
  HStack(spacing: 12) {
    KPI(label: "Revenue", value: "$48.2k", change: "+12%", trend: [3, 4, 3.5, 5, 6, 5.5, 7])
    KPI(label: "Orders", value: "1,204", change: "+4%", trend: [5, 5.5, 5, 6, 6.2, 6, 6.8])
    KPI(label: "Refunds", value: "38", change: "-9%", positive: false)
  }
  PersonRow(name: "Ana Lima", role: "Design lead", photo: "assets/images/avatar-1.svg") {
    Button("Message")
  }
  PersonRow(name: "Ben Okafor", role: "Engineer", photo: "assets/images/avatar-2.svg") {
    Badge("On call")
  }
}
.padding()
.frame(width: 760)
```

```mockitdown pack="fluent" title="The same block, Fluent pack" device="fit"
import "shared/kpi"

HStack(spacing: 12) {
  KPI(label: "Revenue", value: "$48.2k", change: "+12%", trend: [3, 4, 3.5, 5, 6, 5.5, 7])
  KPI(label: "Orders", value: "1,204", change: "+4%", trend: [5, 5.5, 5, 6, 6.2, 6, 6.8])
}
.padding()
.frame(width: 560)
```

## Libraries and qualified names

Every import belongs to a library, named by the first segment of its path (`shared/kpi` is the library
`shared`; a leading `@` is dropped, so `@acme/cards` is `acme`) or by `as`. Two libraries may declare
components of the same name without replacing one another; write `Library.Name` to choose one, as
Swift qualifies a type by its module. This site has two such libraries,
`docs/mockups/acme/cards.mockitdown` and `docs/mockups/contoso/cards.mockitdown`, each declaring a
`Tile`; only acme declares `Meter`:

```mockitdown source="true" title="Two libraries, one component name" device="fit"
import "acme/cards"
import "contoso/cards" as Co

HStack(alignment: .top, spacing: 12) {
  acme.Tile(title: "Vendor", value: "$12.4k")
  Co.Tile(title: "Ours", value: "$9.8k")
  Meter(level: 0.4)
}
.padding()
```

`import "contoso/cards" as Co` names that library `Co`, so its `Tile` is `Co.Tile` (and no longer
`contoso.Tile`). A plain `Tile()` here is the error "'Tile' is ambiguous: declared by libraries acme,
Co; write acme.Tile or Co.Tile"; `Meter()` needs no prefix, as only one library declares it. A library name must be an identifier, so a
path such as `kde-plasma/components` is imported with `as` (`import "kde-plasma/components" as plasma`);
without it its components are still reachable by their plain names. Inside a library's own components,
a plain name means that library's component first, so a library keeps working when another library
with overlapping names is imported beside it. A `./` or `../` import belongs to the library of the file
that imports it.

## Resolution rules

- `import "path"` is resolved against the directory of the file that contains the import (for
  libraries importing libraries), then through the import map (`imports`); a path starting with `./`
  or `../` only beside that file.
- `import "#name"` is the library block `name` earlier on the page, and nothing else.
- Libraries may import other libraries; each file is loaded once (cycles are ignored).
- A plain name is, in order: a struct declared in the block, the calling component's own library's,
  then the one library that declares it.
- A struct declared in the block replaces an imported one of the same name; within one library, a later
  file's struct replaces an earlier one's (with a warning); across libraries nothing is replaced.
- Top-level views in a library file are ignored (with a warning) — libraries only declare.
- Packs can be added the same way: a site can ship its own design pack (the look an element is drawn
  in, see [Choosing a pack](tour.md#choosing-a-pack)) in a directory listed in the extension option
  [`pack_paths`](installation.md#extension-options) (`<dir>/<id>/pack.json` + `pack.css`).
