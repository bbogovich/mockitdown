# Touch

The [handhelds](handhelds.md) of the 1990s and 2000s were driven by a pen, a small keyboard for the thumbs
or a wheel. In January 2007 Apple showed a phone driven by the fingers alone, and within a few years most
phones worked like it.[^iphone07][^chm-pocket] This page follows the touch screen from the iPhone to
Android, the iPad, the watch, the television and the headset, and the toolkits that let one program run
on several of them.

Each of these devices asked for a different interface. A phone is held in one hand and used in short
moments. A watch is a foot from the eye and used for less than a minute at a time. A television is read
from across the room with a remote in the hand. A headset puts windows in the room and sees where its
wearer looks.[^hig-watch][^hig-tv][^hig-vision] Each section shows its system in a mockup drawn with
its pack.

## Words used on this page

- **Touch screen**: a display that senses where it is touched. Most touch screens since the iPhone are
  **capacitive**: they sense the small electrical charge of a finger rather than the pressure of a
  pen.[^buxton][^ipad]
- **Multi-touch**: a touch screen that senses several fingers at once, so that two fingers can do what
  one cannot.[^buxton]
- **Gesture**: a movement of the fingers that the system reads as a command: a **tap** to choose, a
  **flick** or **swipe** to scroll or move on, a **pinch** with two fingers to zoom.[^iphone-ship]
- **Direct manipulation**: moving what is on the screen by touching it, instead of moving a pointer to
  it first.
- **Soft keyboard**: a keyboard drawn on the screen and typed on with the fingers.[^iphone07]
- **App**: a program for a phone, tablet, watch or television. An **app store** is the program, run by
  the system's maker, that sells and installs them.[^sdk]
- **Design language**: a maker's rules for how its programs look and move, with a name of its own:
  Holo, Material Design, Liquid Glass.
- **Focus**: on a television, the one item the remote acts on, drawn larger than the others.[^hig-focus]
- **Haptics**: taps a device makes on the skin, to be felt rather than heard.[^watch]
- **Spatial computing**: Apple's name for a computer whose windows are placed in the room around its
  wearer.[^vision]
- **Cross-platform toolkit**: a way of writing one program that runs on several systems. A **hybrid
  app** is built with web technologies and packaged as an app.[^ionic-year]

## The iPhone and multi-touch

Apple introduced the iPhone at Macworld San Francisco on 9 January 2007: a phone, an iPod and an Internet
device in one, with no keys below its 3.5-inch screen. Steve Jobs called the fingers "the ultimate
pointing device".[^iphone07] Apple's announcement described the ways in:

- a **flick** of the finger to scroll through songs, photos and lists;
- a **keyboard drawn on the screen**, which predicted words and corrected mistakes, in place of the small
  plastic keys of other smartphones;
- a **tap** on a web page to zoom in on one part of it;
- **sensors** that turned the picture when the phone was turned on its side, switched the screen off
  when the phone was held to the ear, and set its brightness to the light around it.[^iphone07]

It went on sale in the United States on 29 June 2007, at $499 and $599, and Apple summed up its
interface as "a tap, flick or pinch" of the fingers.[^iphone-ship] Twelve years later Apple announced
SwiftUI, a way of writing an interface by describing it, for the iPhone, the iPad and the other systems
on this page.[^swiftui]

Multi-touch was not new. The designer and researcher Bill Buxton traces capacitive touch screens to E. A.
Johnson's of 1965, and multi-touch to a thesis at the University of Toronto in 1982 and a screen at Bell
Labs in 1984.[^buxton] John Elias and Wayne Westerman of the University of Delaware founded FingerWorks
in 1998 to sell keyboards and pads read with gestures; Apple bought the company in 2005, and Buxton
writes that this led to capacitive multi-touch in the iPhone.[^buxton] What the iPhone changed was how
many people used it: the Computer History Museum writes that it brought mobile web browsing and a touch
interface to a far larger audience.[^chm-pocket]

The finger is less precise than a pen, and covers what it points at: Buxton notes that on a small screen
a finger hides its target, where a stylus does not.[^buxton] The iPhone's answer was large targets and
gestures that need no precision, like flicking a list or pinching a page.[^iphone07][^iphone-ship]

```mockitdown pack="swiftui" platform="ios" device="phone" appearance="both" title="iOS 26: the iPhone Home Screen"
// The iPhone home screen on iOS 26: the Weather and Calendar widgets, the system's apps in rows of four, the Search
// capsule and the glass Dock over the wallpaper, which runs behind the status bar.
import SwiftUI

HomeScreen {
  HStack(spacing: 18) {
    HomeWidget("Weather") {
      Text("Porto").font(.subheadline).bold()
      Text("18°").font(.largeTitle).fontWeight(.light)
      Spacer()
      Image(systemName: "apple.weather.partly.cloudy")
      Text("Partly Cloudy").font(.footnote).bold()
      Text("H:20° L:12°").font(.footnote).bold()
    }
    .variant(.weather)
    HomeWidget("Calendar") {
      Text("MONDAY").font(.caption2).bold().foregroundStyle(.red)
      Text("23").font(.largeTitle).fontWeight(.regular)
      Spacer()
      Text("Design review").font(.footnote).bold()
      Text("11:00 – 11:45 AM").font(.caption).foregroundStyle(.secondary)
    }
  }
  Spacer()
  HomeGrid {
    AppIcon("FaceTime", systemImage: "apple.facetime")
    AppIcon("Calendar", systemImage: "apple.calendar")
    AppIcon("Photos", systemImage: "apple.photos")
    AppIcon("Camera", systemImage: "apple.camera")
    AppIcon("Mail", systemImage: "apple.mail").badge(3)
    AppIcon("Notes", systemImage: "apple.notes")
    AppIcon("Reminders", systemImage: "apple.reminders")
    AppIcon("Clock", systemImage: "apple.clock")
    AppIcon("News", systemImage: "apple.news")
    AppIcon("TV", systemImage: "apple.tv")
    AppIcon("Games", systemImage: "apple.games")
    AppIcon("App Store", systemImage: "apple.app.store")
    AppIcon("Maps", systemImage: "apple.maps")
    AppIcon("Health", systemImage: "apple.health")
    AppIcon("Wallet", systemImage: "apple.wallet")
    AppIcon("Settings", systemImage: "apple.system.settings")
  }
  Spacer()
  HomeSearch()
  Spacer()
  HomeDock {
    AppIcon("Phone", systemImage: "apple.phone")
    AppIcon("Safari", systemImage: "apple.safari")
    AppIcon("Messages", systemImage: "apple.messages").badge(2)
    AppIcon("Music", systemImage: "apple.music")
  }
}
```

Drawn with the [SwiftUI for iOS and iPadOS pack](../packs/swiftui.md): the iPhone's Home Screen as iOS
26 draws it, in Liquid Glass. Each icon is an app, opened with a tap; the App Store, among them, sells
and installs the others. Widgets show a little of an app without opening it. The calendar entry and the
weather are invented.

### The App Store

At first Apple offered other companies only the web: in June 2007 it announced that the iPhone would run
applications written with web standards, which looked like its own and were updated on the developers'
servers.[^webapps] In March 2008 it changed course. Anyone could download a free kit for writing native
iPhone programs, with a simulator for the Mac, and the programs would be sold through an App Store on the
phone itself. Developers set the price, free included, and kept 70 percent; every app was approved by
Apple, and the App Store was the only way to install one.[^sdk]

The App Store opened on 10 July 2008, the day before the iPhone 3G went on sale, with more than 500
apps, more than 125 of them free.[^appstore][^appstore-10] Three days later Apple counted more than 10
million downloads.[^appstore-10m] The store mattered as much as the screen. A program for a handheld had
been bought in a box or downloaded to a computer and copied across with a cable; now it was found, paid
for and installed on the phone, in a few taps.[^appstore][^sdk] Apple sold its billionth iPhone in
2016.[^billion]

### iOS 7 and flat design

The iPhone's first interface imitated real things, leather, paper and felt; the move away from that is
told on [The modern desktop](modern-desktop.md#from-skeuomorphism-to-flat-design). In June 2013 Apple
announced **iOS 7**, "completely redesigned", with translucent layers, motion and refined type, and
Control Center, opened with one swipe up from the bottom of the screen. Jony Ive, who led its design,
spoke of simplicity as bringing order to complexity.[^ios7]

### Liquid Glass

In June 2025 Apple announced **Liquid Glass**, a translucent material that "reflects and refracts its
surroundings", for iOS 26 and every other Apple system at once. Apple said it was inspired by the depth
of visionOS, the headset's system, and called it its broadest software design update ever.[^liquidglass]

## Android

On 5 November 2007, ten months after the iPhone was shown, Google and 33 other companies, among them
T-Mobile, HTC, Qualcomm and Motorola, formed the **Open Handset Alliance** to make Android, a system for
phones that any maker could use. They called it the first truly open and comprehensive platform for
mobile devices, and promised the first phones for the second half of 2008.[^oha] T-Mobile announced the
first Android phone, the G1, on 23 September 2008; it went on sale on 22 October, the day after Android's
source code was released.[^g1][^android-open]

Android differed from the iPhone in who could change it. Apple made both the phone and its system.
Android's code was open, and any maker could put it on its phones and adapt it, so phones of every size
and price came to run it.[^g1][^oha] In November 2026 about 72 percent of the phones seen on the web
ran Android, and 28 percent iOS.[^statcounter-mobile]

### Android Market and Google Play

Google chose the name **Android Market**, rather than store, for an open place where developers could
offer their programs freely.[^market-name] It opened with the G1, with more than 50 apps. A developer
paid a one-time fee of $25, and apps appeared without approval; people rated them and commented, and the
ratings decided how apps were shown.[^market] In March 2012 Android Market became part of **Google
Play**, with more than 450,000 apps beside music, films and books.[^play]

### Holo

Phone makers drew Android their own ways, so an app could look different on every phone. Android 4.0, Ice
Cream Sandwich, in October 2011, brought one set of controls for phones and tablets.[^ics] Its look,
**Holo**, first seen in Android 3.0, became a requirement: from Android 4.0, every phone with
Android Market had to include Holo unchanged, so that an app's designer knew what it would look
like.[^holo]

### Material Design

In June 2014 Google announced **Material Design**, "a new, consistent design approach", for Android;
Android then had a billion users.[^material] Material Design was Google's part in the turn to flat design
told on [The modern desktop](modern-desktop.md#from-skeuomorphism-to-flat-design).

In 2021 Android 12 brought **Material You**, which Google called the biggest design change in Android's
history: the system takes its colours from the owner's wallpaper.[^material-you] **Material 3
Expressive** followed in 2025, with springier animations on phones and shapes that change to fit the
watch's small screen.[^m3e]

### Jetpack Compose

Android's own toolkit for writing apps by describing them, **Jetpack Compose**, reached version 1.0 in
July 2021, with more than 2000 apps in the Play Store already written with it.[^compose]

```mockitdown pack="android" device="phone" appearance="both" title="Android 16: the home screen"
// The Android 16 home screen on a phone: the date at the top left, a row of apps with their names, the hotseat with the
// five apps at hand and the Google search box above the gesture handle. The wallpaper runs behind the status bar.
import Compose

HomeScreen {
  AtAGlance("Mon, Nov 23")
  Spacer()
  AppGrid {
    AppIcon("Gmail", icon: "android.gmail")
    AppIcon("Maps", icon: "android.maps")
    AppIcon("Photos", icon: "android.photos")
    AppIcon("YouTube", icon: "android.youtube")
    AppIcon("Calendar", icon: "android.calendar")
  }
  Hotseat {
    AppIcon("Phone", icon: "android.phone")
    AppIcon("Messages", icon: "android.messages")
    AppIcon("Play Store", icon: "android.play")
    AppIcon("Chrome", icon: "android.chrome")
    AppIcon("Camera", icon: "android.camera")
  }
  SearchWidget {
    Icon("android.google")
    Spacer()
    Icon("android.voice")
    Icon("android.lens")
  }
}
```

Drawn with the [Android pack](../packs/android.md): the home screen of Android 16 in Material 3, with the
Play Store among the apps at hand along the bottom and Google's search box below them. The date is
invented.

## The iPad

Apple announced the **iPad** on 27 January 2010: a tablet half an inch thick with a 9.7-inch capacitive
multi-touch screen, from $499.[^ipad] It ran almost all of the App Store's more than 140,000 apps, every
app worked upright or on its side, and a nearly full-size keyboard was drawn on the screen.[^ipad] Apple
sold more than 300,000 on the first day, 3 April 2010.[^ipad-sales]

Tablets were not new: the Computer History Museum notes that they languished for decades.[^chm-shapes]
The iPad brought the iPhone's system to a larger screen, with apps people already knew.[^ipad] Apple then
made it more like a computer, one step at a time:

- in 2015 the iPad Pro, with a 12.9-inch screen, the **Apple Pencil**, which senses pressure and tilt,
  and a keyboard cover;[^ipad-pro]
- in 2019 a system of its own, **iPadOS**, with an app's windows side by side, two apps at once, and
  widgets on the Home Screen;[^ipados]
- in 2020 support for a **trackpad**, with a round pointer that changes shape to highlight the button
  beneath it, instead of the Mac's arrow.[^ipad-trackpad]

The pen came back, as a tool for drawing and writing beside the finger, not in place of it.[^ipad-pro]

```mockitdown pack="swiftui" platform="ios" device="tablet" appearance="both" title="iPadOS 26: an app in three columns"
// An iPad app (iPadOS 26): a three-column NavigationSplitView — the floating glass sidebar, the
// recipe list and the recipe — with toolbar buttons in a glass capsule and a search field.
import SwiftUI

NavigationSplitView {
  List(selection: "All Recipes") {
    Section("Library") {
      Label("All Recipes", systemImage: "book").badge(48)
      Label("Favorites", systemImage: "heart").badge(12)
      Label("Recently Cooked", systemImage: "clock")
      Label("Shopping List", systemImage: "cart").badge(7)
    }
    Section("Collections") {
      Label("Weeknight", systemImage: "folder")
      Label("Baking", systemImage: "folder")
      Label("Holiday", systemImage: "folder")
      Label("Meal Prep", systemImage: "folder")
    }
  }
  .listStyle(.sidebar)
  .navigationTitle("Recipes")
} content: {
  List {
    Row("Lemon Herb Chicken", subtitle: "Dinner · 45 min", detail: "★ 4.9").selected()
    Row("Mushroom Risotto", subtitle: "Dinner · 50 min", detail: "★ 4.7")
    Row("Shakshuka", subtitle: "Brunch · 30 min", detail: "★ 4.8")
    Row("Miso Glazed Salmon", subtitle: "Dinner · 25 min", detail: "★ 4.6")
    Row("Banana Bread", subtitle: "Baking · 1 h 10 min", detail: "★ 4.9")
    Row("Thai Green Curry", subtitle: "Dinner · 35 min", detail: "★ 4.5")
    Row("Overnight Oats", subtitle: "Breakfast · 5 min", detail: "★ 4.3")
  }
  .listStyle(.plain)
  .navigationTitle("All Recipes")
  .searchable(text: "", prompt: "Search recipes")
} detail: {
  NavigationStack {
    ScrollView {
      VStack(alignment: .leading, spacing: 16) {
        VStack(alignment: .leading, spacing: 4) {
          Text("Lemon Herb Chicken").font(.largeTitle).bold()
          Text("Roast chicken thighs with lemon, garlic and thyme over crispy potatoes.")
            .foregroundStyle(.secondary)
        }
        HStack(spacing: 12) {
          GroupBox("Prep") { Text("15 min").font(.headline) }.frame(maxWidth: .infinity)
          GroupBox("Cook") { Text("30 min").font(.headline) }.frame(maxWidth: .infinity)
          GroupBox("Calories") { Text("540 kcal").font(.headline) }.frame(maxWidth: .infinity)
          GroupBox("Rating") {
            HStack(spacing: 2) {
              Image(systemName: "star.fill").foregroundStyle(.orange)
              Text("4.9").font(.headline)
            }
          }.frame(maxWidth: .infinity)
        }
        HStack(alignment: .top, spacing: 16) {
          GroupBox("Ingredients") {
            Stepper("Servings", value: 4)
            Divider()
            Toggle("6 chicken thighs", isOn: true)
            Toggle("1 kg small potatoes", isOn: true)
            Toggle("2 lemons", isOn: false)
            Toggle("1 head of garlic", isOn: false)
            Toggle("A bunch of thyme", isOn: false)
          }.frame(maxWidth: .infinity)
          GroupBox("Nutrition") {
            SectorMark(values: [38, 42, 20], labels: ["Protein", "Carbs", "Fat"], height: 160)
            LabeledContent("Protein", value: "38 g")
            LabeledContent("Carbs", value: "42 g")
            LabeledContent("Fat", value: "20 g")
          }.frame(width: 180)
        }
        GroupBox("Method") {
          Text("1. Heat the oven to 220 °C.")
          Text("2. Toss the potatoes with oil, salt and half the thyme.")
          Text("3. Nestle in the chicken, add the lemon and garlic, and roast for 30 minutes.")
        }
      }
      .padding(24)
    }
    .toolbar {
      ToolbarItemGroup(placement: .topBarTrailing) {
        Button(systemImage: "heart")
        Button(systemImage: "cart")
        ShareLink(item: "recipe").labelStyle(.iconOnly)
      }
    }
  }
}
```

Drawn with the [SwiftUI for iOS and iPadOS pack](../packs/swiftui.md): an app on iPadOS 26 using the
larger screen for three columns side by side, the collections, the recipes and the recipe chosen, where
an iPhone would show one at a time. The recipes are invented.

## Ionic

Not every company could write its app twice, once for the iPhone and once for Android. **Ionic** offered
another way: write the app with web technologies and package it for both. Its makers began it in 2013,
built on AngularJS, and launched it at the end of that year; in 2014 more than 320,000 apps were made with
it.[^ionic4][^ionic-year] Version 1.0 came on 12 May 2015, after 14 betas.[^ionic1] Ionic 4, in January
2019, rebuilt its controls as web components that work with any web framework.[^ionic4]

Ionic draws each control in two styles, called **modes**: an iOS mode on Apple's devices and a Material
mode on Android, so that an app written once looks native where it runs.[^ionic-styles]

```mockitdown pack="ionic" device="phone" appearance="both" title="Ionic: iOS mode on an iPhone"
import Ionic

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

```mockitdown pack="ionic" device="phone-android" appearance="both" title="Ionic: Material mode on Android"
import Ionic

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

Drawn with the [Ionic pack](../packs/ionic.md): the same source twice, in the iOS mode on an iPhone and
in the Material mode on an Android phone, each with its own title bar, switch and button. The settings
are invented.

## Apple Watch and watchOS

Apple announced the **Apple Watch** on 9 September 2014, and it went on sale on 24 April
2015.[^watch][^watch-sale] A screen the size of a stamp leaves little room for fingers, so Apple added a
control of its own: the **Digital Crown**, the winder at the side, turned to scroll and zoom without
covering the screen. Apple called it its most revolutionary navigation tool since the iPod's Click Wheel
and the iPhone's multi-touch.[^watch] The screen told a tap from a firm press, and the **Taptic Engine**
tapped the wrist to announce a message. Jony Ive said the watch "blurs the boundary between physical
object and user interface".[^watch]

**watchOS 2**, in September 2015, let other companies' apps run on the watch itself, and show their
information on the watch face as **complications**, a watchmaker's word for anything a watch shows
besides the time.[^watchos2] From 2019 the watch had an App Store of its own, and apps that worked
without an iPhone.[^swiftui]

Apple's guidelines explain why the design differs from a phone's: people raise the wrist, look, and use
the other hand, in sessions of less than a minute, and they use an app's complications and notifications
more than the app itself.[^hig-watch]

```mockitdown pack="swiftui" platform="watchos" device="watch" appearance="both" title="watchOS 26: a watch face with complications"
// An Apple Watch face (watchOS 26): the time large at the top trailing corner, the date as an inline
// complication beside it, a rectangular complication with the hours of a class and a bar for how far the week's
// courses are, and three circular ones in a row: the air quality on an open gauge, the battery as a ring, the UV index.
// The face hides the status row: its own time stands there.
import SwiftUI

WatchFace("10:09") {
  Complication("FRI 23").variant(.inline)
  Complication("Pottery class") {
    Text("4:30 PM · Studio 2")
    Gauge(value: 0.6, label: "").gaugeStyle(.accessoryLinearCapacity).tint(.orange)
  }
  .variant(.rectangular)
  Complication("Air quality") {
    Gauge(value: 0.28, label: "AQI", currentValueLabel: "42")
      .gaugeStyle(.accessoryCircular)
      .tint(Gradient(colors: [.green, .yellow, .orange, .red, .purple]))
  }
  Complication("Battery") {
    Gauge(value: 0.8, label: "Battery", currentValueLabel: "80")
      .gaugeStyle(.accessoryCircularCapacity)
      .tint(.green)
  }
  Complication("UV") { Text("3") }
}
```

Drawn with the [SwiftUI for watchOS pack](../packs/swiftui-watchos.md): a watch face on watchOS 26, the
time in the corner and complications around it, each a glance at an app: a class, the air quality, the
battery and the strength of the sun. The class and readings are invented.

## Apple TV and tvOS

In September 2015 Apple announced an Apple TV with apps, on a system called **tvOS**, based on iOS, with
an App Store of its own. Apple's Eddy Cue said apps were "the future of TV".[^tv] It came with the
**Siri Remote**, whose glass touch surface handled small, accurate movements as well as big, sweeping
ones, and whose motion sensors served games.[^tv]

A television is not touched: Apple's guidelines note that people often sit eight feet or more from
it.[^hig-tv] So tvOS uses **focus**. The remote moves the focus from item to item; the item in focus is
drawn raised and larger, with a parallax effect that gives it depth; a separate press chooses
it.[^hig-focus][^hig-tv]

```mockitdown pack="swiftui" platform="tvos" device="tv" appearance="both" title="tvOS 26: a film library with one poster in focus"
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

Drawn with the [SwiftUI for tvOS pack](../packs/swiftui-tvos.md): a film library on tvOS 26, read from
across the room. One poster has the focus: it is raised, enlarged and shadowed, and a press on the remote
would open it. The posters are drawn shapes and the films are invented.

## Flutter

**Flutter**, from Google, is another way of writing one app for both kinds of phone. Ionic uses the
web; Flutter draws every control itself. Its first beta was announced at Mobile World Congress in
February 2018, after an alpha the year before, and Flutter 1.0 came on 4 December
2018.[^flutter-beta][^flutter1] Google wrote that it let developers "control every pixel on the
screen", with stateful hot reload, which shows a change to the code in the running app at
once.[^flutter1]

Flutter does not use the system's own buttons and lists: its documentation says it bypasses them for its
own widgets, drawn by its own engine.[^flutter-arch] It has two sets: **Material** widgets, and
**Cupertino** widgets that follow Apple's guidelines, so an app can look like either on either
phone.[^flutter1][^flutter-cupertino]

```mockitdown pack="flutter" device="phone" appearance="both" title="Flutter: Material 3 widgets"
// A podcast app built with Flutter's Material 3 widgets: the library's episodes under a medium app bar, with filter
// chips, the show to continue on a card and the NavigationBar. The shows are invented.
import Flutter
@Screen(title: "Earshot")

Scaffold {
  SliverAppBar("Your library", variant: .medium, leading: { IconButton(Icons.menu) }, actions: { IconButton(Icons.search); IconButton(Icons.more_vert) })
  ListView {
    Wrap {
      ChoiceChip("All").selected()
      ChoiceChip("Unplayed")
      ChoiceChip("Downloaded")
    }
    .padding(.horizontal, 16)
    .padding(.bottom, 12)
    Padding {
      Card("Salt Roads", subtitle: "Episode 12 · 23 min left", variant: .filled) {
        Text("How a harbour town kept its salt works going for four centuries.")
        LinearProgressIndicator(progress: 0.44)
        Row(mainAxisAlignment: .end, spacing: 8) {
          TextButton("Notes")
          FilledButton("Resume", icon: Icons.play_arrow)
        }
      }
    }
    .padding(.horizontal, 16)
    ListTile("The long night shift", subtitle: "Night Garden · 48 min", leading: { CircleAvatar("Night Garden") }, trailing: { IconButton(Icons.download) })
    ListTile("What the tide brought in", subtitle: "Low Tide · 31 min", leading: { CircleAvatar("Low Tide") }, trailing: { IconButton(Icons.download) })
    ListTile("A field guide to fog", subtitle: "Weather Eye · 27 min", leading: { CircleAvatar("Weather Eye") }, trailing: { IconButton(Icons.check_circle) })
    ListTile("Letters from the lighthouse", subtitle: "Low Tide · 35 min", leading: { CircleAvatar("Low Tide") }, trailing: { IconButton(Icons.download) })
  }
  NavigationBar(selectedIndex: 2) {
    NavigationDestination("Home", icon: Icons.home)
    NavigationDestination("Search", icon: Icons.search)
    NavigationDestination("Library", icon: Icons.bookmark)
    NavigationDestination("Profile", icon: Icons.person)
  }
}
```

```mockitdown pack="flutter" device="phone-ios" appearance="both" title="Flutter: Cupertino widgets"
// A reminders app built with Flutter's Cupertino widgets on an iPhone: a large title over a search field, the lists and
// the settings as inset grouped sections, and the tab bar. The content is invented.
import Flutter
@Screen(title: "Nudge")

CupertinoTabScaffold {
  CupertinoPageScaffold {
    CupertinoSliverNavigationBar("Reminders", trailing: { CupertinoButton("Edit") })
    ListView {
      CupertinoSearchTextField().padding(.horizontal, 20)
      CupertinoListSection("My lists", variant: .insetGrouped) {
        CupertinoListTile("Today", icon: CupertinoIcons.calendar, iconColor: .blue, additionalInfo: "3", chevron: true)
        CupertinoListTile("Garden", icon: CupertinoIcons.sun, iconColor: .green, additionalInfo: "4", chevron: true)
        CupertinoListTile("Errands", icon: CupertinoIcons.cart, iconColor: .orange, additionalInfo: "2", chevron: true)
        CupertinoListTile("Reading", icon: CupertinoIcons.book, iconColor: .purple, additionalInfo: "7", chevron: true)
      }
      CupertinoListSection("Today", footer: "Repeats every day at the same time.", variant: .insetGrouped) {
        CupertinoListTile("Water the tomatoes", subtitle: "Garden · 7:30", trailing: { CupertinoSwitch(value: true) })
        CupertinoListTile("Collect the parcel", subtitle: "Errands · 17:00", trailing: { CupertinoSwitch(value: false) })
      }
    }
  }
  CupertinoTabBar(currentIndex: 0) {
    BottomNavigationBarItem("Lists", icon: CupertinoIcons.list_bullet)
    BottomNavigationBarItem("Calendar", icon: CupertinoIcons.calendar)
    BottomNavigationBarItem("Settings", icon: CupertinoIcons.settings)
  }
}
```

Drawn with the [Flutter pack](../packs/flutter.md): two Flutter apps, one with the Material 3 widgets on
an Android phone, one with the Cupertino widgets on an iPhone. Flutter draws both itself, not the phone's
system. The podcasts and reminders are invented.

## Apple Vision Pro and visionOS

Apple announced **Apple Vision Pro** on 5 June 2023 and called it its first spatial computer: a headset
whose two displays, with 23 million pixels between them, show apps in the room around its wearer, on a
system called **visionOS**, controlled by the eyes, the hands and the voice.[^vision] It went on sale in
the United States on 2 February 2024, at $3,499, with more than a million iPhone and iPad apps that ran
on it.[^vision-sale][^vision]

There is no screen to touch and no pointer. A person looks at a button, which is highlighted, and taps
two fingers together to press it, or flicks the wrist to scroll; the Digital Crown sets how much of the
room stays in view.[^vision-sale][^hig-eyes] Apple's guidelines say that, to protect privacy, visionOS
does not tell an app where its user looks before they tap.[^hig-eyes] Apps open in windows that float in
the room, side by side, or in volumes holding objects in three dimensions; an app can also take the whole
view for itself.[^hig-vision] A window's controls float just in front of its edges, in
**ornaments**.[^hig-ornaments]

```mockitdown pack="swiftui" platform="visionos" device="vision" appearance="both" title="visionOS 26: a window of glass with ornaments"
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

Drawn with the [SwiftUI for visionOS pack](../packs/swiftui-visionos.md): a photo library on visionOS
26, a window of glass in a drawn room, its tabs in an ornament outside the left edge and its choice of
Years, Months or All Photos in an ornament below. The photos are drawn shapes.

## Fingers, stores and new screens

Three changes run through this page:

- **The finger replaced the pen and the pointer.** The handhelds asked for a stylus; the iPhone, then
  Android and the iPad, were made for fingers, with targets large enough for them and gestures that need
  no precision.[^iphone07][^buxton] The pen returned on the iPad as a tool for drawing, and the pointer
  as a circle that highlights what is under it.[^ipad-pro][^ipad-trackpad]
- **The store became part of the system.** The App Store and Android Market put buying and installing
  an app on the device itself, and made the system's maker its gatekeeper: Apple approved every app,
  Google none, but charged each developer a fee once.[^sdk][^market] Ten years on, the App Store served
  customers in 155 countries.[^appstore-10]
- **Each screen got its own way in.** The watch added a crown and a tap on the wrist; the television, a
  remote and focus; the headset, the eyes and a pinch of the fingers.[^watch][^hig-focus][^vision-sale]
  The Computer History Museum notes that it is hard to design usable interfaces for computers on the
  wrist or in clothing.[^chm-shapes]

The toolkits followed. Apple's SwiftUI and Google's Jetpack Compose let a program describe its interface
once for every size of screen their maker sells, and Ionic and Flutter let it run on both makers'
phones.[^swiftui][^compose][^ionic-styles][^flutter1]

## Which came first

Claims of a first are common in this story, and most need a qualification:

- **The touch screen**: Bill Buxton traces the capacitive touch screen to E. A. Johnson in 1965; the
  first personal computer sold with a touch screen, in his account, was Hewlett-Packard's HP-150 of
  1983.[^buxton]
- **Multi-touch**: the first multi-touch system for computer input Buxton knows of is a thesis at the
  University of Toronto of 1982; he calls the iPhone the first touch-screen phone to make substantial
  use of swipe gestures, beyond tapping.[^buxton]
- **The touch-screen smartphone**: IBM's Simon, on the [Handhelds](handhelds.md#the-ibm-simon) page,
  came long before the iPhone; Buxton calls it arguably the first smartphone.[^buxton]
- **An open platform**: the Open Handset Alliance called Android the first truly open and comprehensive
  platform for mobile devices, in its own announcement of 2007.[^oha]
- **Spatial operating system**: Apple called visionOS the world's first, in its own announcement of
  2023.[^vision]

## Where the sources differ

**Ionic's year.** Ionic's makers write that they launched it at the end of 2013; version 1.0 came in May
2015, the year the overview's timeline gives.[^ionic-year][^ionic1] The first is the first release, the
second the first stable one.

**Flutter's year.** Google released an alpha of Flutter in 2017, its first beta in February 2018 and 1.0
in December 2018.[^flutter-beta][^flutter1] The timeline gives 2018.

**SwiftUI and the systems' years.** The timeline dates the SwiftUI packs to 2019, the year SwiftUI was
announced.[^swiftui] The systems they draw are older: the iPhone's from 2007, the watch's and the
television's from 2015.[^iphone07][^watch-sale][^tv] The packs imitate SwiftUI, so the timeline gives its
year.

**The App Store's first day.** Apple's announcement of March 2008 planned the new iPhone software for
June; the App Store opened on 10 July 2008.[^sdk][^appstore-10]

**Who invented multi-touch.** Apple's announcements of 2007 call the iPhone's multi-touch revolutionary;
Buxton shows multi-touch in laboratories from the early 1980s, and Apple coming to it by buying
FingerWorks.[^iphone07][^buxton] This page follows Buxton for the invention, and Apple for the phone.

## Sources

Each source was opened, and the fact it supports checked, on the date given.

[^chm-pocket]: "Internet in Your Pocket", Revolution exhibition, Computer History Museum: the iPhone's popularity created a new computing platform that brought mobile web browsing and a touch interface to a larger audience; as great a success as the Newton had been a failure. <https://www.computerhistory.org/revolution/mobile-computing/18/398> (checked 2026-12-17).
[^chm-shapes]: "All Shapes, Sizes, and Places", Revolution exhibition, Computer History Museum: tablets languished for decades; as with wrist computers, it is hard to design usable interfaces for smart clothing. <https://www.computerhistory.org/revolution/mobile-computing/18/345> (checked 2026-12-17).
[^buxton]: Bill Buxton, "Multi-Touch Systems that I Have Known and Loved", version of 10 December 2025: E. A. Johnson's capacitive touch screen of 1965; the HP-150 of 1983, the first commercially available PC with a touch screen; Nimish Mehta's Flexible Machine Interface at the University of Toronto in 1982, the first multi-touch system for computer input he knows of; Bob Boie's multi-touch screen at Bell Labs in 1984; FingerWorks, founded in 1998 by John Elias and Wayne Westerman of the University of Delaware, acquired by Apple in 2005, leading to capacitive multi-touch in the iPhone; the Simon arguably the first smartphone; the iPhone the first touch-screen phone to make substantial use of swipe gestures; a finger hides what it points at on a small screen. <https://www.billbuxton.com/multitouchOverview.html> (checked 2026-12-17).
[^iphone07]: "Apple Reinvents the Phone with iPhone", Apple Newsroom, 9 January 2007: introduced at Macworld San Francisco; a phone, iPod and Internet device; the fingers the ultimate pointing device, in Steve Jobs's words; a 3.5-inch screen; a flick of the finger to scroll; a predictive touch keyboard; tapping to zoom web pages; accelerometer, proximity and ambient light sensors; in the US in June 2007. <https://www.apple.com/newsroom/2007/01/09Apple-Reinvents-the-Phone-with-iPhone/> (checked 2026-12-17).
[^iphone-ship]: "iPhone Premieres This Friday Night at Apple Retail Stores", Apple Newsroom, 28 June 2007: on sale in the US on 29 June 2007, at $499 for 4GB and $599 for 8GB; controlled with a tap, flick or pinch of the fingers. <https://www.apple.com/newsroom/2007/06/28iPhone-Premieres-This-Friday-Night-at-Apple-Retail-Stores/> (checked 2026-12-17).
[^webapps]: "iPhone to Support Third-Party Web 2.0 Applications", Apple Newsroom, 11 June 2007: third-party applications written with Web 2.0 standards, looking and behaving like the built-in ones, updated on the developers' servers. <https://www.apple.com/newsroom/2007/06/11iPhone-to-Support-Third-Party-Web-2-0-Applications/> (checked 2026-12-17).
[^sdk]: "Apple Announces iPhone 2.0 Software Beta", Apple Newsroom, 6 March 2008: iPhone 2.0 software scheduled for June; a free iPhone SDK beta with the iPhone Simulator; developers set the price, free included, and keep 70 percent; apps approved by Apple and available only through the App Store. <https://www.apple.com/newsroom/2008/03/06Apple-Announces-iPhone-2-0-Software-Beta/> (checked 2026-12-17).
[^appstore]: "iPhone 3G on Sale Tomorrow", Apple Newsroom, 10 July 2008: more than 500 native applications on the App Store, more than 125 of them free; the iPhone 3G on sale on 11 July. <https://www.apple.com/newsroom/2008/07/10iPhone-3G-on-Sale-Tomorrow/> (checked 2026-12-17).
[^appstore-10m]: "iPhone App Store Downloads Top 10 Million in First Weekend", Apple Newsroom, 14 July 2008: more than 10 million downloads in three days. <https://www.apple.com/newsroom/2008/07/14iPhone-App-Store-Downloads-Top-10-Million-in-First-Weekend/> (checked 2026-12-17).
[^appstore-10]: "The App Store turns 10", Apple Newsroom, 5 July 2018: introduced on 10 July 2008 with 500 apps; customers in 155 countries. <https://www.apple.com/newsroom/2018/07/app-store-turns-10/> (checked 2026-12-17).
[^billion]: "Apple celebrates one billion iPhones", Apple Newsroom, July 2016. <https://www.apple.com/newsroom/2016/07/apple-celebrates-one-billion-iphones/> (checked 2026-12-17).
[^ios7]: "Apple Unveils iOS 7", Apple Newsroom, 10 June 2013: completely redesigned, with translucency, motion and refined typography; Control Center, a swipe from the bottom of the screen; Jony Ive on simplicity as bringing order to complexity. <https://www.apple.com/newsroom/2013/06/10Apple-Unveils-iOS-7/> (checked 2026-12-17).
[^liquidglass]: "Apple introduces a delightful and elegant new software design", Apple Newsroom, 9 June 2025: Liquid Glass, a translucent material that reflects and refracts its surroundings, across iOS 26 and Apple's other systems; inspired by visionOS; the broadest software design update ever. <https://www.apple.com/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/> (checked 2026-12-17).
[^swiftui]: "Apple unveils groundbreaking new technologies for app development", Apple Newsroom, 3 June 2019: SwiftUI, a declarative framework across Apple's platforms; watchOS 6 and the App Store on Apple Watch, with apps that work without an iPhone. <https://www.apple.com/newsroom/2019/06/apple-unveils-groundbreaking-new-technologies-for-app-development/> (checked 2026-12-17).
[^oha]: "Industry Leaders Announce Open Platform for Mobile Devices", Open Handset Alliance, 5 November 2007: thirty-four companies, among them Google, T-Mobile, HTC, Qualcomm and Motorola; Android, called the first truly open and comprehensive platform for mobile devices; the first phones in the second half of 2008. Internet Archive copy. <https://web.archive.org/web/20071230132745/http://www.openhandsetalliance.com:80/press_110507.html> (checked 2026-12-17).
[^g1]: Erick Tseng, "The first Android-powered phone", Official Google Blog, 23 September 2008: T-Mobile announced the first Android phone; the Android Market beta; the platform to be open source. <https://googleblog.blogspot.com/2008/09/first-android-powered-phone.html> (checked 2026-12-17).
[^android-open]: "Android is now Open Source", Android Developers Blog, Google, 21 October 2008: the T-Mobile G1 on sale the next day; Android's source code released. <https://android-developers.googleblog.com/2008/10/android-is-now-open-source.html> (checked 2026-12-17).
[^market-name]: "Android Market: a user-driven content distribution system", Android Developers Blog, Google, 28 August 2008: the term market chosen rather than store, for an open and unobstructed environment. <https://android-developers.googleblog.com/2008/08/android-market-user-driven-content.html> (checked 2026-12-17).
[^market]: "Android Market: Now available for users", Android Developers Blog, Google, 22 October 2008: launched with the T-Mobile G1 and over 50 apps; ratings and comments; a one-time $25 fee and no approval. <https://android-developers.googleblog.com/2008/10/android-market-now-available-for-users.html> (checked 2026-12-17).
[^ics]: "Android 4.0 Platform and Updated SDK Tools", Android Developers Blog, Google, October 2011: Ice Cream Sandwich, one UI toolkit for phones and tablets. <https://android-developers.googleblog.com/2011/10/android-40-platform-and-updated-sdk.html> (checked 2026-12-17).
[^holo]: Adam Powell, "Holo Everywhere", Android Developers Blog, Google, 3 January 2012: Holo, first in Android 3.0; the unmodified Holo themes a compatibility requirement from Android 4.0 on devices with Android Market. <https://android-developers.googleblog.com/2012/01/holo-everywhere.html> (checked 2026-12-17).
[^play]: "Introducing Google Play: All your entertainment, anywhere you go", Official Google Blog, 6 March 2012: more than 450,000 Android apps and games, with music, films and books. <https://googleblog.blogspot.com/2012/03/introducing-google-play-all-your.html> (checked 2026-12-17).
[^material]: "Google I/O 2014: The keynote", Google, 25 June 2014: one billion Android users; a new, consistent design approach called material design. <https://blog.google/products-and-platforms/platforms/android/google-io-2014-keynote/> (checked 2026-12-17).
[^material-you]: "Android 12 beta", Google, 18 May 2021: the biggest design change in Android's history; colours taken from the wallpaper; Material You. <https://blog.google/products-and-platforms/platforms/android/android-12-beta/> (checked 2026-12-17).
[^m3e]: "Material 3 Expressive", Google, 13 May 2025: springy animations on the phone; shape-morphing elements that adapt to the watch's smaller screen. <https://blog.google/products-and-platforms/platforms/android/material-3-expressive-android-wearos-launch/> (checked 2026-12-17).
[^compose]: "Jetpack Compose is now 1.0", Android Developers Blog, Google, 28 July 2021: Android's modern, native UI toolkit, declarative; over 2000 apps in the Play Store using it. <https://android-developers.googleblog.com/2021/07/jetpack-compose-announcement.html> (checked 2026-12-17).
[^statcounter-mobile]: "Mobile Operating System Market Share Worldwide", StatCounter Global Stats, November 2026: Android 72.06%, iOS 27.92%. <https://gs.statcounter.com/os-market-share/mobile/worldwide> (checked 2026-12-17).
[^ipad]: "Apple Launches iPad", Apple Newsroom, 27 January 2010: a 9.7-inch display; a capacitive Multi-Touch display; 0.5 inches thick; almost all of the more than 140,000 App Store apps; every app in portrait and landscape; a nearly full-size soft keyboard; from $499. <https://www.apple.com/newsroom/2010/01/27Apple-Launches-iPad/> (checked 2026-12-17).
[^ipad-sales]: "Apple Sells Over 300,000 iPads First Day", Apple Newsroom, 5 April 2010: over 300,000 sold in the US by midnight on Saturday 3 April. <https://www.apple.com/newsroom/2010/04/05Apple-Sells-Over-300-000-iPads-First-Day/> (checked 2026-12-17).
[^ipad-pro]: "Apple Introduces iPad Pro Featuring Epic 12.9-inch Retina Display", Apple Newsroom, 9 September 2015: the Apple Pencil, measuring pressure and tilt; the Smart Keyboard. <https://www.apple.com/newsroom/2015/09/09Apple-Introduces-iPad-Pro-Featuring-Epic-12-9-inch-Retina-Display/> (checked 2026-12-17).
[^ipados]: "The new iPadOS powers unique experiences designed for iPad", Apple Newsroom, 3 June 2019: apps in multiple windows, Split View and Slide Over, a Home screen with widgets, Apple Pencil. <https://www.apple.com/newsroom/2019/06/the-new-ipados-powers-unique-experiences-designed-for-ipad/> (checked 2026-12-17).
[^ipad-trackpad]: "Apple unveils new iPad Pro with LiDAR Scanner and trackpad support in iPadOS", Apple Newsroom, 18 March 2020: trackpad support reimagined for iPad, the pointer transforming to highlight interface elements. <https://www.apple.com/newsroom/2020/03/apple-unveils-new-ipad-pro-with-lidar-scanner-and-trackpad-support-in-ipados/> (checked 2026-12-17).
[^ionic-year]: Max Lynch, "Ionic: One Year in Review", Ionic Blog, 15 December 2014: launched at the end of 2013; hybrid apps; over 320,000 apps created in 2014. <https://ionic.io/blog/ionic-one-year-review> (checked 2026-12-17).
[^ionic1]: Ben Sperry, "Announcing Ionic 1.0!", Ionic Blog, 12 May 2015: the final release of 1.0 after 14 betas and 5 release candidates. <https://ionic.io/blog/announcing-ionic-1-0> (checked 2026-12-17).
[^ionic4]: Max Lynch, "Introducing Ionic 4: Ionic for Everyone", Ionic Blog, 23 January 2019: Ionic began in 2013, built on AngularJS directives; Ionic 4 rebuilt as web components for any framework. <https://ionic.io/blog/introducing-ionic-4-ionic-for-everyone> (checked 2026-12-17).
[^ionic-styles]: "Platform Styles", Ionic Framework documentation: the iOS and Material Design modes, so that apps look native on the device they run on. <https://ionicframework.com/docs/theming/platform-styles> (checked 2026-12-17).
[^watch]: "Apple Unveils Apple Watch—Apple's Most Personal Device Ever", Apple Newsroom, 9 September 2014: the Digital Crown to scroll, zoom and navigate without obstructing the display, the most revolutionary navigation tool since the iPod's Click Wheel and the iPhone's Multi-Touch; Force Touch, telling a tap from a press; the Taptic Engine; Jony Ive on the boundary between physical object and user interface. <https://www.apple.com/newsroom/2014/09/09Apple-Unveils-Apple-Watch-Apples-Most-Personal-Device-Ever/> (checked 2026-12-17).
[^watch-sale]: "Apple Watch Available in Nine Countries on April 24", Apple Newsroom, 9 March 2015. <https://www.apple.com/newsroom/2015/03/09Apple-Watch-Available-in-Nine-Countries-on-April-24/> (checked 2026-12-17).
[^watchos2]: "Apple Introduces watchOS 2 with Native Apps", Apple Newsroom, 9 September 2015: native third-party apps; third-party complications on the watch face. <https://www.apple.com/newsroom/2015/09/09Apple-Introduces-watchOS-2-with-Native-Apps-and-New-Gold-Rose-Gold-Aluminum-Apple-Watch-Sport-Models/> (checked 2026-12-17).
[^hig-watch]: "Designing for watchOS", Human Interface Guidelines, Apple: people usually no more than a foot from the display, raising the wrist and using the opposite hand; interactions of less than a minute; complications, notifications and Siri used more than the app itself. <https://developer.apple.com/design/human-interface-guidelines/designing-for-watchos> (checked 2026-12-17).
[^tv]: "Apple Brings Innovation Back to Television with The All-New Apple TV", Apple Newsroom, 9 September 2015: tvOS, based on iOS; the Apple TV App Store; Eddy Cue on apps as the future of TV; the Siri Remote's glass touch surface for small, accurate and big, sweeping movements; an accelerometer and gyroscope for games. <https://www.apple.com/newsroom/2015/09/09Apple-Brings-Innovation-Back-to-Television-with-The-All-New-Apple-TV/> (checked 2026-12-17).
[^hig-tv]: "Designing for tvOS", Human Interface Guidelines, Apple: people often 8 feet or more from the TV; the focus system. <https://developer.apple.com/design/human-interface-guidelines/designing-for-tvos> (checked 2026-12-17).
[^hig-focus]: "Focus and selection", Human Interface Guidelines, Apple: on tvOS people move focus from item to item and choose with a separate gesture; the parallax effect gives the focused item depth. <https://developer.apple.com/design/human-interface-guidelines/focus-and-selection> (checked 2026-12-17).
[^flutter-beta]: Seth Ladd, "Announcing Flutter beta 1: Build beautiful native apps", Google Developers Blog, 27 February 2018: the first beta, at Mobile World Congress 2018, after an alpha the year before. <https://developers.googleblog.com/2018/02/announcing-flutter-beta-1.html> (checked 2026-12-17).
[^flutter1]: Tim Sneath, "Flutter 1.0: Google's Portable UI Toolkit", Google Developers Blog, 4 December 2018: the first stable release, for iOS and Android from one codebase; control every pixel on the screen; widgets pixel-perfect on both; Material Design; stateful hot reload. <https://developers.googleblog.com/en/flutter-10-googles-portable-ui-toolkit/> (checked 2026-12-17).
[^flutter-arch]: "Flutter architectural overview", Flutter documentation: Flutter bypasses the system UI widget libraries in favour of its own widget set. <https://docs.flutter.dev/resources/architectural-overview> (checked 2026-12-17).
[^flutter-cupertino]: "Cupertino widgets", Flutter documentation: widgets that align with Apple's Human Interface Guidelines for iOS. <https://docs.flutter.dev/ui/widgets/cupertino> (checked 2026-12-17).
[^vision]: "Introducing Apple Vision Pro: Apple's first spatial computer", Apple Newsroom, 5 June 2023: controlled by the eyes, hands and voice; visionOS, called the world's first spatial operating system; 23 million pixels across two displays; $3,499. <https://www.apple.com/newsroom/2023/06/introducing-apple-vision-pro/> (checked 2026-12-17).
[^vision-sale]: "Apple Vision Pro available in the U.S. on February 2", Apple Newsroom, 8 January 2024: on sale on 2 February; look at an app, tap the fingers to select, flick the wrist to scroll; the Digital Crown controls immersion; more than a million compatible apps. <https://www.apple.com/newsroom/2024/01/apple-vision-pro-available-in-the-us-on-february-2/> (checked 2026-12-17).
[^hig-vision]: "Designing for visionOS", Human Interface Guidelines, Apple: windows and volumes in the Shared Space, side by side, or one app in a Full Space; passthrough; looking at an object and an indirect gesture. <https://developer.apple.com/design/human-interface-guidelines/designing-for-visionos> (checked 2026-12-17).
[^hig-ornaments]: "Ornaments", Human Interface Guidelines, Apple: an ornament floats parallel to its window and slightly in front of it, on any edge, holding controls such as toolbars and tab bars. <https://developer.apple.com/design/human-interface-guidelines/ornaments> (checked 2026-12-17).
[^hig-eyes]: "Eyes", Human Interface Guidelines, Apple: visionOS highlights the element a person looks at; to preserve privacy it gives no direct information on where people look before they tap. <https://developer.apple.com/design/human-interface-guidelines/eyes> (checked 2026-12-17).
