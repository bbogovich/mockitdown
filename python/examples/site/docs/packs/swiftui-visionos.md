# SwiftUI for visionOS

The `swiftui` pack draws Apple Vision Pro apps as **visionOS 26** shows them: a window of glass standing in the room, with
its tab bar and toolbar as ornaments at its edges.

How Apple Vision Pro is used with the eyes and hands is told on the History page
[Touch](../history/touch.md#apple-vision-pro-and-visionos).

The pack's five platforms share one import, `import SwiftUI`. Choose Apple Vision Pro with
`platform="visionos"` on the [fence](../installation.md#fence-attributes), or with its device, `device="vision"`. The other platforms have
pages of their own: [iOS and iPadOS](swiftui.md), [macOS](swiftui-macos.md), [watchOS](swiftui-watchos.md) and [tvOS](swiftui-tvos.md). Every element and variant offered for visionOS is on the
[reference page](../reference/swiftui-visionos.md), and every example in the
[gallery](https://bbogovich.github.io/mockitdown/gallery/#pack=swiftui&platform=visionos).

The device form `vision` (1280 × 720 points, visionOS's default window) draws a visionOS 26 window of glass over a
drawn room, the close button and the window bar below it, the text white in both appearances (the room is darker in
dark appearance). Controls are raised glass (buttons, the selected row) or recessed glass (text fields, a list's
rows); a `NavigationSplitView`'s sidebar is darker glass; a root `TabView` is the tab bar ornament outside the
window's leading edge, and the `.bottomBar` or `.bottomOrnament` toolbar an ornament overlapping its bottom edge.
Text takes visionOS's sizes (Large Title 29 bold · Title 26 · Title 2 22 · Title 3 19 · Body 17). `Ornament`
(`.bottom`, `.top`, `.leading`, `.trailing`) and `VolumeView` are visionOS's own; with `HomeScreen` and `HomeGrid`
the window gives way to the [Home View](#the-home-view).

## A photo library

```mockitdown source="true" device="vision" title="Library"
// A photo library on Apple Vision Pro (visionOS 26): the window of glass over the room, the tab bar as an
// ornament outside its leading edge, the library's photos in a grid, and the toolbar ornament at its bottom edge
// choosing Years, Months or All. The photos are drawn shapes.
import SwiftUI

TabView {
  Tab("Library", systemImage: "photo.on.rectangle") {
    NavigationStack {
      ScrollView {
        LazyVGrid(columns: 6, spacing: 4) {
          RoundedRectangle(cornerRadius: 6).fill(.orange).frame(height: 150)
          RoundedRectangle(cornerRadius: 6).fill(.teal).frame(height: 150)
          RoundedRectangle(cornerRadius: 6).fill(.green).frame(height: 150)
          RoundedRectangle(cornerRadius: 6).fill(.indigo).frame(height: 150)
          RoundedRectangle(cornerRadius: 6).fill(.yellow).frame(height: 150)
          RoundedRectangle(cornerRadius: 6).fill(.cyan).frame(height: 150)
          RoundedRectangle(cornerRadius: 6).fill(.pink).frame(height: 150)
          RoundedRectangle(cornerRadius: 6).fill(.blue).frame(height: 150)
          RoundedRectangle(cornerRadius: 6).fill(.mint).frame(height: 150)
          RoundedRectangle(cornerRadius: 6).fill(.brown).frame(height: 150)
          RoundedRectangle(cornerRadius: 6).fill(.purple).frame(height: 150)
          RoundedRectangle(cornerRadius: 6).fill(.red).frame(height: 150)
          RoundedRectangle(cornerRadius: 6).fill(.teal).frame(height: 150)
          RoundedRectangle(cornerRadius: 6).fill(.orange).frame(height: 150)
          RoundedRectangle(cornerRadius: 6).fill(.gray).frame(height: 150)
          RoundedRectangle(cornerRadius: 6).fill(.green).frame(height: 150)
          RoundedRectangle(cornerRadius: 6).fill(.indigo).frame(height: 150)
          RoundedRectangle(cornerRadius: 6).fill(.yellow).frame(height: 150)
        }
        .padding(.horizontal, 28)
      }
      .navigationTitle("Library")
      .toolbar {
        ToolbarItem(placement: .topBarTrailing) { Button("Select") {} }
        ToolbarItem(placement: .topBarTrailing) { Button("Search", systemImage: "magnifyingglass") {} }
        ToolbarItem(placement: .bottomOrnament) {
          Picker("Show", selection: "All Photos") { Text("Years"); Text("Months"); Text("All Photos") }.pickerStyle(.segmented)
        }
      }
    }
  }
  Tab("Collections", systemImage: "rectangle.stack") { Text("Collections") }
  Tab("Spatial", systemImage: "cube") { Text("Spatial") }
  Tab("Search", systemImage: "magnifyingglass") { Text("Search") }
}
```

## The Home View

The apps' icons float in the room without a window.

```mockitdown source="true" device="vision" title="Home View"
// The Home View of Apple Vision Pro (visionOS 26): the apps' round icons floating in staggered rows over the room,
// their names under them, without a window; the tab bar ornament at the leading side switches between Apps,
// People and Environments.
import SwiftUI

TabView {
  Tab("Apps", systemImage: "square.grid.3x3") {
    HomeScreen {
      HomeGrid {
        AppIcon("TV", systemImage: "apple.tv")
        AppIcon("Music", systemImage: "apple.music")
        AppIcon("Mindfulness", systemImage: "apple.health")
        AppIcon("Settings", systemImage: "apple.system.settings")
        AppIcon("Safari", systemImage: "apple.safari")
        AppIcon("Photos", systemImage: "apple.photos")
        AppIcon("Notes", systemImage: "apple.notes")
        AppIcon("App Store", systemImage: "apple.app.store")
        AppIcon("Mail", systemImage: "apple.mail").badge(2)
        AppIcon("Messages", systemImage: "apple.messages")
        AppIcon("Keynote", systemImage: "apple.keynote")
        AppIcon("Freeform", systemImage: "apple.pages")
        AppIcon("Files", systemImage: "apple.files")
        AppIcon("Calendar", systemImage: "apple.calendar")
        AppIcon("Podcasts", systemImage: "apple.podcasts")
        AppIcon("Maps", systemImage: "apple.maps")
        AppIcon("Tips", systemImage: "apple.books")
      }
    }
  }
  Tab("People", systemImage: "person.2.fill") { Text("People") }
  Tab("Environments", systemImage: "photo") { Text("Environments") }
}
```
