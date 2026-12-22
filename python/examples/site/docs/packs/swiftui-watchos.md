# SwiftUI for watchOS

The `swiftui` pack draws Apple Watch apps as **watchOS 26** shows them: the watch's black display with the case and the
Digital Crown around it, the time always in the corner, platters, full-width capsules and circles of glass.

Why the watch got a Digital Crown and complications is told on the History page
[Touch](../history/touch.md#apple-watch-and-watchos).

The pack's five platforms share one import, `import SwiftUI`. Choose the watch with `platform="watchos"` on
the [fence](../installation.md#fence-attributes), or with its device, `device="watch"`. The other platforms have
pages of their own: [iOS and iPadOS](swiftui.md), [macOS](swiftui-macos.md), [visionOS](swiftui-visionos.md) and [tvOS](swiftui-tvos.md). Every element and variant offered for watchOS is on the
[reference page](../reference/swiftui-watchos.md), and every example in the
[gallery](https://bbogovich.github.io/mockitdown/gallery/#pack=swiftui&platform=watchos).

The device form `watch` (208 × 248 points, the 46 mm Apple Watch) draws watchOS 26 on the watch's black display in
both appearances, the case and the Digital Crown around it: the navigation title stands under the time,
a `List`'s rows are separate platters, a `Button` is a full-width capsule, a `Toggle` a platter with its switch, a
`Picker` a wheel, a `TabView` vertical pages with their indicator beside the Digital Crown, and the text takes
watchOS's sizes (Large Title 40 · Title 38 · Title 2 30 · Title 3 20 · Headline 17 semibold · Body 17 · Caption 16 ·
Caption 2 15 · Footnote 14).

A `.borderedProminent` button is filled with the tint, watchOS's green unless `.tint(…)` sets another. The back button
(`NavigationStack(back: true)`) and the toolbar's items are glass circles in the display's corners
(`.topBarLeading`, `.topBarTrailing`, `.bottomBar`), and the time and title make room for them. Of the items placed
`.automatic` (or without a placement) and `.primaryAction`, watchOS shows only the first, beneath the navigation bar, and so does
the pack: a full-width button above the content, never over the time. Apple's documentation of
[`ToolbarItemPlacement.automatic`](https://developer.apple.com/documentation/swiftui/toolbaritemplacement/automatic) says "On
watchOS, only the first item appears, pinned beneath the navigation bar", and that of
[`.primaryAction`](https://developer.apple.com/documentation/swiftui/toolbaritemplacement/primaryaction) places it beneath the
navigation bar too; the [Human Interface Guidelines on toolbars](https://developer.apple.com/design/human-interface-guidelines/toolbars)
put a watch's toolbar buttons in the top corners or along the bottom (checked 2026-12-21). A
`NavigationSplitView` shows its sidebar alone. `.containerBackground(.blue.gradient, for: .navigation)` tints the display
behind the content.

## A workout

One of the pages of a workout app, the indicator beside the Digital Crown.

```mockitdown source="true" device="watch" title="Outdoor Run" appearance="both"
// A workout app on Apple Watch (watchOS 26): the elapsed time large in yellow, then the heart rate, the energy,
// the distance and the pace, one of the workout's pages (the indicator beside the Digital Crown). The title
// stands under the time, in the accent colour.
import SwiftUI

TabView {
  Tab("Metrics", systemImage: "figure.run") {
    NavigationStack {
      VStack(alignment: .leading, spacing: 2) {
        Text("0:24:07.15").font(.system(size: 30)).bold().foregroundStyle(.yellow)
        HStack(spacing: 4) {
          Text("142").font(.title3).bold()
          Image(systemName: "heart.fill").foregroundStyle(.red)
          Text("BPM").font(.caption2).foregroundStyle(.secondary)
        }
        HStack(spacing: 4) {
          Text("236").font(.title3).bold()
          Text("ACTIVE CAL").font(.caption2).foregroundStyle(.secondary)
        }
        HStack(spacing: 4) {
          Text("4.21").font(.title3).bold()
          Text("KM").font(.caption2).foregroundStyle(.secondary)
        }
        HStack(spacing: 4) {
          Text("5'44\"").font(.title3).bold()
          Text("/KM AVG").font(.caption2).foregroundStyle(.secondary)
        }
        Spacer()
      }
      .padding(.horizontal, 12)
      .navigationTitle("Outdoor Run")
    }
  }
  Tab("Controls", systemImage: "pause") { Text("Pause") }
  Tab("Now Playing", systemImage: "music.note") { Text("Now Playing") }
}
.tabViewStyle(.verticalPage)
```

## A list

`.listStyle(.elliptical)` narrows the rows as they turn off the display; `.carousel` draws them smaller towards its edges.

```mockitdown source="true" device="watch" title="Training"
// A list app on Apple Watch (watchOS 26): the plan for a week's training, each entry on a platter of its own, two
// lines a row, the last one narrower as the list turns off the display (.elliptical). The title stands under the
// time, and the button that adds an entry in the leading corner.
import SwiftUI

NavigationStack {
  List {
    NavigationLink {
      VStack(alignment: .leading, spacing: 0) {
        Text("Harbour Walk")
        Text("Today, 18:00").font(.footnote).foregroundStyle(.secondary)
      }
    }
    NavigationLink {
      VStack(alignment: .leading, spacing: 0) {
        Text("Pool Laps")
        Text("Thursday, 07:15").font(.footnote).foregroundStyle(.secondary)
      }
    }
    NavigationLink {
      VStack(alignment: .leading, spacing: 0) {
        Text("Evening Row")
        Text("Saturday, 17:30").font(.footnote).foregroundStyle(.secondary)
      }
    }
  }
  .listStyle(.elliptical)
  .navigationTitle("Training")
  .toolbar {
    ToolbarItem(placement: .topBarLeading) {
      Button("Add", systemImage: "plus") {}.labelStyle(.iconOnly)
    }
  }
}
```

## A question

```mockitdown source="true" device="watch" title="Ferry"
// A question pushed from a list: the close button in the top leading corner, the display tinted, the primary
// action filled with watchOS's green.
import SwiftUI

NavigationStack {
  VStack(spacing: 6) {
    Text("18:40 to Heron Island").font(.headline)
    Text("2 seats left")
    Button("Book") {}.buttonStyle(.borderedProminent)
    Button("Later sailing") {}
  }
  .toolbar {
    ToolbarItem(placement: .cancellationAction) { Button("Close", systemImage: "xmark") {} }
  }
  .containerBackground(.indigo.gradient, for: .navigation)
}
```

## A notification

`WKNotificationScene` fills the display. Its long look has the app's icon, the text, the buttons in its braces and the
system's Dismiss; `.variant(.shortLook)` is the look shown first.

```mockitdown source="true" device="watch" title="High water"
// A notification on Apple Watch (watchOS 26), its long look: the app's icon over the platter's top edge, the time it
// came, the title and the text; then the app's action and the Dismiss button the system adds under it. A longer
// notification scrolls. The short look, shown first, is .variant(.shortLook).
import SwiftUI

WKNotificationScene("High Water", body: "Slack at 10:40", systemImage: "bell.fill") {
  Button("Snooze") {}
}
.tint(.teal)
```

## Now Playing

`NowPlayingView` is the system's own view, which an app shows as one of its pages.

```mockitdown source="true" device="watch" title="Now Playing"
// The Now Playing screen on Apple Watch (watchOS 26), the system's own view in an audio or a workout app: what plays,
// the transport keys with the progress around the middle one, the output and more. It fills the display by itself:
// an app puts nothing beside it.
import SwiftUI

NowPlayingView("Low Tide", artist: "Harbour Lights", isPlaying: true, progress: 0.4)
```

## Watch faces and complications

`WatchFace`, `Complication` (`.circular`, `.rectangular`, `.corner`, `.inline`) and `SmartStack` draw the system's own
screens. A `Gauge` in a complication is drawn as watchOS draws it: `.accessoryCircular` an open arc with a marker,
`.accessoryCircularCapacity` a closed ring, `.accessoryLinearCapacity` a bar, in the colours of `.tint(…)` or
`.tint(Gradient(colors: […]))`. `WatchFace(…).variant(.infograph)` is an analogue dial with its hands at the face's time.

```mockitdown source="true" device="watch" title="Infograph face"
// The analogue face: gauges on the dial and along its corners.
import SwiftUI

WatchFace("10:09") {
  Complication("Air quality") {
    Gauge(value: 0.28, label: "AQI", currentValueLabel: "42")
      .gaugeStyle(.accessoryCircular)
      .tint(Gradient(colors: [.green, .yellow, .orange, .red, .purple]))
  }
  Complication("Battery") {
    Gauge(value: 0.8, label: "Battery", currentValueLabel: "80").gaugeStyle(.accessoryCircularCapacity).tint(.green)
  }
  Complication("UV") { Text("3") }
  Complication("Timer") {
    Gauge(value: 0.5, label: "", currentValueLabel: "14:59").gaugeStyle(.accessoryLinearCapacity).tint(.orange)
  }
  .variant(.corner)
  Complication("Temperature") {
    Text("18°")
    Gauge(value: 0.7, label: "").gaugeStyle(.accessoryLinearCapacity).tint(Gradient(colors: [.green, .yellow, .orange]))
  }
  .variant(.corner)
}
.variant(.infograph)
```
