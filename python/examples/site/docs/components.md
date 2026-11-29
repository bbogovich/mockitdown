# Custom components

Apps have their own controls. Declare them once as SwiftUI-style `struct` views — inside a block,
or in a `.mockitdown` file that any block can `import` — and use them like built-in elements.

## Declaring a component

A component is a `struct … : View` with properties and a `body`. Properties with defaults are
optional; a property typed `Content`/`some View` (or marked `@ViewBuilder`) receives the trailing
closure, and the body places it by naming it.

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

## Importing a component library

Put shared components in a file the import map reaches (this site maps every path to `docs/mockups`
with the extension's `imports: {"": docs/mockups}`) and import it by path; `.mockitdown` is appended
when missing:

```swift
import "shared/kpi"      // docs/mockups/shared/kpi.mockitdown
```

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
Swift qualifies a type by its module:

```swift
import "acme/cards"
import "contoso/cards" as Co

acme.Card(title: "Vendor")
Co.Card(title: "Ours")
Row()                 // only acme declares Row: no prefix needed
```

A plain `Card()` here is an error naming both libraries. A library name must be an identifier, so a
path such as `kde-plasma/components` is imported with `as` (`import "kde-plasma/components" as plasma`);
without it its components are still reachable by their plain names. Inside a library's own components,
a plain name means that library's component first, so a library keeps working when another library
with overlapping names is imported beside it. A `./` or `../` import belongs to the library of the file
that imports it.

## Resolution rules

- `import "path"` is resolved against the directory of the file that contains the import (for
  libraries importing libraries), then through the import map (`imports`).
- Libraries may import other libraries; each file is loaded once (cycles are ignored).
- A plain name is, in order: a struct declared in the block, the calling component's own library's,
  then the one library that declares it.
- A struct declared in the block replaces an imported one of the same name; within one library, a later
  file's struct replaces an earlier one's (with a warning); across libraries nothing is replaced.
- Top-level views in a library file are ignored (with a warning) — libraries only declare.
- Packs can be added the same way: a site can ship its own design pack in a directory listed in
  the extension's `pack_paths` (`<dir>/<id>/pack.json` + `pack.css`).
