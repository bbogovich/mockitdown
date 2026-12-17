# Ionic (iOS and Material)

The **ionic** pack imitates apps built with the **Ionic Framework 9**, which draws one source in two modes: the **iOS
mode**, close to UIKit (a centred 17-point title over a translucent grey bar with a hairline, a large title that
condenses into it, 44-point list rows with inset separators, the 51-point switch, 14-point button corners, the grouped
action sheet), and the **Material mode**, Ionic's Material Design (a 56-point toolbar with its title at the start and a
shadow below, 48-point rows, capitals on 4-point buttons, the 36-point switch track, an underlined segment). The device
form chooses the mode as Ionic does on the platform: `phone`, `phone-landscape`, `tablet` and `tablet-portrait` draw the
iOS mode in iOS and iPadOS chrome; `phone-android` (412 × 915, a form this pack adds), `desktop` and `wide` draw the
Material mode, the first in Android chrome, the others in a browser. `.mode(.ios)` or `.mode(.md)` on the screen
overrides the form, as `mode=` does on `<ion-app>`. Colours are Ionic's default palette from `@ionic/core` — `primary`,
`secondary`, `tertiary`, `success`, `warning`, `danger`, `light`, `medium` and `dark`, named with `color:` — and each
mode's own surfaces, in light and dark. Its icons are **Ionicons**, copied unchanged from the `ionicons` package under
the MIT licence (the licence text is beside them in the package): the outline form in the iOS mode, the sharp form in
the Material mode. [Select it](../tour.md#choosing-a-pack) with

```swift
import Ionic      // or: import IonicReact, import IonicAngular, import IonicVue
```

How Ionic began as a way to build phone apps with web technologies is told on the History page
[Touch](../history/touch.md#ionic).

Elements carry Ionic's component names: `IonApp`, `IonHeader` (`collapse: .condense`, `translucent: true`),
`IonToolbar` (its title, `start:` and `end:` buttons), `IonTitle` (`size: .large | .small`), `IonButtons`,
`IonBackButton`, `IonMenuButton`, `IonContent`, `IonFooter`, `IonTabs` with `IonTabButton` (its `icon:` and `badge:`),
`IonTabBar`, `IonMenu`, `IonSplitPane`, `IonGrid` with `IonRow` and `IonCol` (`size:` of 12), `IonList` (`inset: true`,
`lines:`), `IonListHeader`, `IonItem` (`detail:`, `note:`, `start:`, `end:`), `IonItemDivider`, `IonItemSliding` with
`IonItemOption`, `IonLabel`, `IonNote`, `IonCard` with `IonCardHeader`, `IonCardTitle`, `IonCardSubtitle` and
`IonCardContent`, `IonButton` (`fill: .solid | .outline | .clear`, `expand: .block | .full`, `shape: .round`,
`size:`), `IonFab` with `IonFabButton`, `IonInput`, `IonTextarea`, `IonSearchbar`, `IonSelect`, `IonCheckbox`,
`IonRadioGroup` with `IonRadio`, `IonToggle`, `IonRange`, `IonSegment` with `IonSegmentButton`, `IonDatetime`,
`IonChip`, `IonBadge`, `IonAvatar`, `IonThumbnail`, `IonImg`, `IonIcon`, `IonProgressBar`, `IonSpinner`,
`IonSkeletonText`, `IonRefresher`, `IonAccordionGroup` with `IonAccordion`, `IonBreadcrumbs`, `IonAlert`,
`IonActionSheet`, `IonModal`, `IonPopover`, `IonToast` and `IonLoading`. Ionicons names (`"compass"`, `"airplane"`,
`"notifications-outline"`) work wherever an icon is accepted.

## One source, iOS mode

A travel app's Explore tab on an iPhone: the large title in the content, which the toolbar above takes over when the
page scrolls, a search bar, a segment, a card per trip and the tab bar.

```mockitdown source="true" appearance="both" device="phone" title="Wayfarer"
// A travel app built with Ionic: the Explore tab with a large title that condenses into the toolbar, a search bar,
// a segment, a card per trip and the tab bar. The same source draws the iOS mode on an iPhone (ionic-tabs-ios) and
// the Material mode on an Android phone (ionic-tabs-md). Content is invented.
import Ionic
@Screen(title: "Wayfarer")

IonApp {
  IonTabs(selection: "Explore") {
    IonTabButton("Explore", icon: "compass") {
      IonHeader(translucent: true) {
        IonToolbar("Explore", end: { IonButton(icon: "notifications-outline") })
      }
      IonContent(fullscreen: true) {
        IonHeader(collapse: .condense) {
          IonToolbar { IonTitle("Explore", size: .large) }
        }
        IonSearchbar("Cities, stays, trains")
        IonSegment(value: "Upcoming") {
          IonSegmentButton("Upcoming")
          IonSegmentButton("Ideas")
          IonSegmentButton("Past")
        }
        IonCard {
          IonCardHeader {
            IonCardSubtitle("12 – 16 May · 4 nights")
            IonCardTitle("Lisbon")
          }
          IonCardContent {
            Text("Seven hills, tiled streets and the river at the end of every one.")
          }
          IonItem("Hotel Azulejo", start: { IonIcon("bed") }, note: "Confirmed", lines: .none)
          IonItem("TP 1351 · 08:40", start: { IonIcon("airplane") }, detail: true, lines: .none)
        }
        IonCard {
          IonCardHeader {
            IonCardSubtitle("2 – 9 June · 7 nights")
            IonCardTitle("Kyoto")
          }
          IonCardContent {
            Text("Temples at dawn, a ryokan by the river and the bullet train to Osaka.")
          }
          IonItem("Shinkansen pass", start: { IonIcon("train") }, note: "To book", lines: .none)
        }
      }
    }
    IonTabButton("Trips", icon: "airplane")
    IonTabButton("Saved", icon: "bookmark", badge: 3)
    IonTabButton("Profile", icon: "person")
  }
}
```

## The same source, Material mode

The same source on an Android phone: the condensed header gives way to the 56-point toolbar with the title at its start,
the segment is underlined in capitals, the cards are raised with 4-point corners and the icons are Ionicons' sharp forms.

```mockitdown source="true" appearance="both" device="phone-android" title="Wayfarer"
// A travel app built with Ionic: the Explore tab with a large title that condenses into the toolbar, a search bar,
// a segment, a card per trip and the tab bar. The same source draws the iOS mode on an iPhone (ionic-tabs-ios) and
// the Material mode on an Android phone (ionic-tabs-md). Content is invented.
import Ionic
@Screen(title: "Wayfarer")

IonApp {
  IonTabs(selection: "Explore") {
    IonTabButton("Explore", icon: "compass") {
      IonHeader(translucent: true) {
        IonToolbar("Explore", end: { IonButton(icon: "notifications-outline") })
      }
      IonContent(fullscreen: true) {
        IonHeader(collapse: .condense) {
          IonToolbar { IonTitle("Explore", size: .large) }
        }
        IonSearchbar("Cities, stays, trains")
        IonSegment(value: "Upcoming") {
          IonSegmentButton("Upcoming")
          IonSegmentButton("Ideas")
          IonSegmentButton("Past")
        }
        IonCard {
          IonCardHeader {
            IonCardSubtitle("12 – 16 May · 4 nights")
            IonCardTitle("Lisbon")
          }
          IonCardContent {
            Text("Seven hills, tiled streets and the river at the end of every one.")
          }
          IonItem("Hotel Azulejo", start: { IonIcon("bed") }, note: "Confirmed", lines: .none)
          IonItem("TP 1351 · 08:40", start: { IonIcon("airplane") }, detail: true, lines: .none)
        }
        IonCard {
          IonCardHeader {
            IonCardSubtitle("2 – 9 June · 7 nights")
            IonCardTitle("Kyoto")
          }
          IonCardContent {
            Text("Temples at dawn, a ryokan by the river and the bullet train to Osaka.")
          }
          IonItem("Shinkansen pass", start: { IonIcon("train") }, note: "To book", lines: .none)
        }
      }
    }
    IonTabButton("Trips", icon: "airplane")
    IonTabButton("Saved", icon: "bookmark", badge: 3)
    IonTabButton("Profile", icon: "person")
  }
}
```

## Settings in both modes

A settings page with a back button, an inset list with a toggle and a block button; `.mode(.md)` on the screen draws the
Material mode on the same iPhone.

```mockitdown pack="ionic" appearance="light" device="phone" title="iOS mode"
IonApp {
  IonHeader { IonToolbar("Settings", start: { IonBackButton() }) }
  IonContent(color: .light) {
    IonList(inset: true) {
      IonItem("Price alerts", end: { IonToggle(isOn: true) })
      IonItem("Currency", detail: true, note: "EUR")
      IonItem("Seat", detail: true, note: "Window")
    }
    IonButton("Sign out", color: .danger, expand: .block)
  }
}
```

```mockitdown pack="ionic" appearance="light" device="phone" title="Material mode"
IonApp {
  IonHeader { IonToolbar("Settings", start: { IonBackButton() }) }
  IonContent(color: .light) {
    IonList(inset: true) {
      IonItem("Price alerts", end: { IonToggle(isOn: true) })
      IonItem("Currency", detail: true, note: "EUR")
      IonItem("Seat", detail: true, note: "Window")
    }
    IonButton("Sign out", color: .danger, expand: .block)
  }
}
.mode(.md)
```

The gallery also shows both examples and every shared example in this pack.
