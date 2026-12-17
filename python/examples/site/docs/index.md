# mockitdown User guide

mockitdown draws user-interface mockups from a few lines of SwiftUI-style code written in your
Markdown. Every picture on this site is HTML generated at build time from such a block — a fenced
block whose language is `mockitdown` — in the style of a **pack**, the UI framework it imitates.

- [Installation](installation.md) sets up a Zensical or MkDocs site with the Python package, or an
  HTML page with the TypeScript web components, and lists every option and fence attribute.
- The [Language tour](tour.md) explains the code; [Custom components](components.md) your own
  reusable views, libraries and templates.
- The pack pages show the same notation rendered as SwiftUI, Fluent (WinUI 3), Material UI, Angular
  Material, SAPUI5, Bootstrap, shadcn/ui, Ant Design, Tailwind Catalyst, IBM Carbon, GitHub Primer and
  more — or go back in time with the **Retro** section, in chronological order from Engelbart's 1968
  NLS to Windows Vista, and the **Retro Mobile** section, from the 1997 Apple Newton to the 2009
  BlackBerry. The [Reference](reference/index.md) lists every element of every pack.

The block below, with `source="true"` on its fence, shows its code under the picture:

```mockitdown source="true"
@Screen(title: "Hello", device: .fit)
VStack(alignment: .leading, spacing: 12) {
  Text("Hello, mockitdown").font(.title2)
  Text("A mockup is a fenced block of SwiftUI-style code.").foregroundStyle(.secondary)
  HStack { Button("Primary").buttonStyle(.borderedProminent); Button("Secondary") }
}
.padding()
```
