# SwiftUI for tvOS

The `swiftui` pack draws Apple TV apps as **tvOS 26** shows them: the whole screen, seen from across the room, with one
view in focus.

Why a television is used through focus and a remote rather than by touch is told on the History page
[Touch](../history/touch.md#apple-tv-and-tvos).

The pack's five platforms share one import, `import SwiftUI`. Choose Apple TV with `platform="tvos"` on the
[fence](../installation.md#fence-attributes), or with its device, `device="tv"`. The other platforms have
pages of their own: [iOS and iPadOS](swiftui.md), [macOS](swiftui-macos.md), [watchOS](swiftui-watchos.md) and [visionOS](swiftui-visionos.md). Every element and variant offered for tvOS is on the
[reference page](../reference/swiftui-tvos.md), and every example in the
[gallery](https://bbogovich.github.io/mockitdown/gallery/#pack=swiftui&platform=tvos).

The device form `tv` (1920 × 1080 points) draws tvOS 26's full screen, without a window or status bar, its content
inset by the safe area (60 points at the top and bottom, 80 at the sides), in the mockup's appearance. Every control
is focusable: buttons are capsules and a list's rows separate rounded rows on a translucent fill, a `Toggle` a row
reading On or Off (or the words of `onText:` and `offText:`), and the one view carrying `.focused()` is drawn focused,
raised, enlarged and white with its shadow; a focused poster or app tile keeps its artwork and catches a light from
above. A `TabView` is the tab bar at the top centre, a tab's symbol beside its title, a horizontal `ScrollView` a shelf running on past the screen's
trailing edge, and text takes tvOS's sizes (Title 1 76 · Title 2 57 · Title 3 48 · Headline 38 · Body 29 · Caption
25). `Shelf`, `PosterCard` (`.poster`, `.landscape`) and `TopShelf` are tvOS's own; with `HomeScreen`, `HomeDock` and
`HomeGrid` the screen becomes the Home Screen, its wallpaper light or dark with the appearance and the apps' artwork as
wide tiles, as [below](#the-home-screen).

## A film library

```mockitdown source="true" device="tv" title="Films"
// A film library on Apple TV (tvOS 26): the tab bar at the top centre, a shelf of films to continue and a shelf of
// posters with one focused, raised and enlarged with its shadow, its title moving down with it. The posters are drawn
// shapes; the films are invented.
import SwiftUI

TabView {
  Tab("Home", systemImage: "house") {
    ScrollView {
      VStack(alignment: .leading, spacing: 0) {
        Shelf("Continue Watching") {
          PosterCard("Harbour Lights", subtitle: "S2, E4 · 18 min left") {
            Circle().fill(.orange).frame(width: 120, height: 120)
          }
          .variant(.landscape).tint(.indigo)
          PosterCard("The Long Field", subtitle: "1 h 12 min left") {
            Image(systemName: "sun.max")
          }
          .variant(.landscape).tint(.green)
          PosterCard("Night Train", subtitle: "S1, E7 · 32 min left") {
            Image(systemName: "moon")
          }
          .variant(.landscape).tint(.purple)
          PosterCard("Paper Kites", subtitle: "Start watching") {
            Image(systemName: "paperplane")
          }
          .variant(.landscape).tint(.teal)
        }
        Shelf("Films") {
          PosterCard("Northern Lights") { Image(systemName: "sparkles") }.tint(.teal)
          PosterCard("The Quiet Summit", subtitle: "Drama · 2026") { Image(systemName: "star.fill") }.tint(.orange).focused()
          PosterCard("Salt and Iron") { Image(systemName: "bolt") }.tint(.red)
          PosterCard("Weather Station") { Image(systemName: "cloud") }.tint(.blue)
          PosterCard("A Year of Rain") { Image(systemName: "globe") }.tint(.indigo)
          PosterCard("Lighthouse") { Image(systemName: "lightbulb") }.tint(.yellow)
          PosterCard("Long Way Home") { Image(systemName: "map") }.tint(.brown)
        }
      }
    }
  }
  Tab("Films", systemImage: "video") { Text("Films") }
  Tab("TV Shows", systemImage: "play") { Text("TV Shows") }
  Tab("Library", systemImage: "square.grid.2x2") { Text("Library") }
  Tab("Search", systemImage: "magnifyingglass") { Text("Search") }
}
```

## The Home Screen

The Top Shelf shows what the focused app offers.

```mockitdown source="true" device="tv" title="Home Screen" appearance="both"
// The Apple TV Home Screen (tvOS 26): the Top Shelf across the top of the screen showing what the focused app
// offers, the top row of apps on its glass shelf with the TV app focused, raised and named, and the next row of
// apps below. The artwork is drawn shapes; the show is invented.
import SwiftUI

HomeScreen {
  TopShelf("Harbour Lights", subtitle: "Season 2 · New episodes every Friday") {
    Circle().fill(.orange).frame(width: 240, height: 240)
  }
  .tint(.indigo)
  HomeDock {
    AppIcon("TV", systemImage: "apple.tv").focused()
    AppIcon("Music", systemImage: "apple.music")
    AppIcon("Photos", systemImage: "apple.photos")
    AppIcon("App Store", systemImage: "apple.app.store")
    AppIcon("Settings", systemImage: "apple.system.settings")
  }
  HomeGrid {
    AppIcon("Podcasts", systemImage: "apple.podcasts")
    AppIcon("Arcade", systemImage: "apple.games")
    AppIcon("FaceTime", systemImage: "apple.facetime")
    AppIcon("Fitness", systemImage: "apple.health")
    AppIcon("Search", systemImage: "search")
  }
}
```
