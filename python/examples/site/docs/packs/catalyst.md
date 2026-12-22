# Mac Catalyst

The **catalyst** pack imitates iPad apps brought to the Mac with **Mac Catalyst**, as **macOS 26** draws them. A
Catalyst app chooses one of two idioms, and the choice changes every control and every size, so the pack draws the
same source in both:

How iPad apps came to the Mac with Mac Catalyst is told on the History page [The modern
desktop](../history/modern-desktop.md#mac-catalyst).

- the **Mac idiom** (*Optimize Interface for Mac*), the default: the interface at 100 % with the Mac's controls —
  push buttons, pop-up buttons and check boxes in place of capsules, menus and switches, and a date field for a
  `UIDatePicker`, with `.wheels` too — and 13-point body text;
- the **iPad idiom** (*Scale Interface to Match iPad*), for the screen whose root view carries
  `.userInterfaceIdiom(.pad)`: iPadOS draws the interface, its controls included, and the Mac scales it to 77 %, so
  17-point body text is shown at 13.09 points.

Either way the window, its title bar and the menu bar are the Mac's. The pack extends `swiftui`: its
[macOS 26](swiftui-macos.md) window and controls are the Mac idiom's, its [iPadOS 26](swiftui.md) ones the iPad
idiom's.

[Select it](../tour.md#choosing-a-pack) with `import UIKit` (also `MacCatalyst`, `Catalyst`) or `pack="catalyst"` on
the fence; `import UIKit` beside `import SwiftUI` leaves the `swiftui` pack selected. Elements use UIKit's class
names: `UINavigationController`, `UINavigationBar`, `UISplitViewController`, `UITabBarController`, `UITableView`
(`.plain`, `.grouped`, `.insetGrouped`, `.sidebar`) with `UITableViewCell`, `UICollectionView` with
`UICollectionViewCell`, `UIButton` (`.plain`, `.gray`, `.tinted`, `.filled`, `.borderless`), `UIBarButtonItem`,
`UISwitch`, `UISlider`, `UIStepper`, `UISegmentedControl`, `UIPageControl`, `UITextField`, `UITextView`,
`UISearchBar`, `UILabel`, `UIImageView`, `UIStackView`, `UIProgressView`, `UIActivityIndicatorView`, `UIDatePicker`,
`UIPickerView`, `UIColorWell`, `UIAlertController` (`preferredStyle: .alert` or `.actionSheet`), `UIMenu` with
`UIAction`, `UIToolbar` and `NSToolbar` — `mockitdown elements catalyst` lists them all. The SwiftUI names work too,
as they do in a Catalyst app.

**The toolbar.** A Catalyst app has a unified toolbar only when it gives its window an `NSToolbar`. Write
`NSToolbar()` first in the screen, before the root view: the navigation bars' titles and items move into the
toolbar beside the traffic lights. Without it the navigation bar stays inside the window, below the title bar. A badge on
a button of the toolbar's glass capsule stands inside the button, after its symbol, as on an iPad and a Mac (see
[SwiftUI for iOS and iPadOS](swiftui.md)); a row's badge in a sidebar or a table is the row's grey count at its end.

## The two idioms

One recipes app, the same source and data, in each idiom. In the **Mac idiom** the sidebar, the list and the
recipe are drawn at full size, the stepper is a small − and + pair beside a text field, the oven is a pop-up
button (the Mac idiom has no picker wheel), the switches are check boxes and the button is a push button.

```mockitdown pack="catalyst" source="true" menubar="true" app="Pantry" title="Mac idiom" appearance="both"
// A recipes app built with Mac Catalyst in the Mac idiom (Optimize Interface for Mac): the sidebar, the list of
// desserts and the recipe at 100 %, with the Mac's controls — a stepper, a pop-up button, check boxes and a push
// button — and the navigation bars' titles and items in the unified toolbar (NSToolbar). Content is invented.
import UIKit
@Screen(title: "Pantry")

NSToolbar()
UISplitViewController {
  UITableView(selection: "Desserts") {
    Section("Library") {
      Label("All Recipes", systemImage: "book")
      Label("Favourites", systemImage: "star")
      Label("Recently Cooked", systemImage: "clock")
    }
    Section("Courses") {
      Label("Breads", systemImage: "birthday.cake")
      Label("Soups", systemImage: "cup.and.saucer")
      Label("Salads", systemImage: "leaf")
      Label("Desserts", systemImage: "fork.knife")
    }
  }
  .variant(.sidebar)
  .navigationTitle("Pantry")
} content: {
  UITableView(selection: "Lemon Tart") {
    UITableViewCell("Lemon Tart", detailText: "1 h 20 min · serves 8")
    UITableViewCell("Plum Galette", detailText: "1 h · serves 6")
    UITableViewCell("Hazelnut Cake", detailText: "1 h 10 min · serves 10")
    UITableViewCell("Rice Pudding", detailText: "45 min · serves 4")
    UITableViewCell("Baked Apples", detailText: "40 min · serves 4")
  }
  .navigationTitle("Desserts")
} detail: {
  Form {
    Section("Lemon Tart") {
      UILabel("A crisp shortcrust filled with a set lemon custard, baked low and slow.")
      UIStepper("Servings", value: 8)
      UIPickerView("Oven", selection: "Fan 160 °C") {
        Text("Fan 160 °C")
        Text("Conventional 180 °C")
      }
      UISwitch("Show nutrition facts", isOn: true)
      UISwitch("Remind me to chill the dough", isOn: false)
    }
    Section("Ingredients") {
      UILabel("250 g flour · 125 g butter · 4 lemons · 4 eggs · 150 g sugar")
    }
    UIButton("Add to Shopping List")
  }
  .navigationTitle("Lemon Tart")
  .toolbar {
    UIBarButtonItem("Favourite", systemImage: "star")
    UIBarButtonItem("Share", systemImage: "square.and.arrow.up")
  }
}
```

In the **iPad idiom** the only change to the source is `.userInterfaceIdiom(.pad)` on the root view. The same
recipe is now drawn as on an iPad — inset grouped rows, the green switches, the picker wheel, a borderless text
button — and everything inside the window is 77 % of its iPad size, so the text is as small as the Mac's but the
controls keep the iPad's proportions and spacing.

```mockitdown pack="catalyst" source="true" menubar="true" app="Pantry" title="iPad idiom" appearance="both"
// The same recipes app and data in the iPad idiom (Scale Interface to Match iPad): iPadOS draws the interface, its
// switches, wheels and grouped rows included, and the Mac scales it to 77 %; only the window and its toolbar are
// the Mac's. Content is invented.
import UIKit
@Screen(title: "Pantry")

NSToolbar()
UISplitViewController {
  UITableView(selection: "Desserts") {
    Section("Library") {
      Label("All Recipes", systemImage: "book")
      Label("Favourites", systemImage: "star")
      Label("Recently Cooked", systemImage: "clock")
    }
    Section("Courses") {
      Label("Breads", systemImage: "birthday.cake")
      Label("Soups", systemImage: "cup.and.saucer")
      Label("Salads", systemImage: "leaf")
      Label("Desserts", systemImage: "fork.knife")
    }
  }
  .variant(.sidebar)
  .navigationTitle("Pantry")
} content: {
  UITableView(selection: "Lemon Tart") {
    UITableViewCell("Lemon Tart", detailText: "1 h 20 min · serves 8")
    UITableViewCell("Plum Galette", detailText: "1 h · serves 6")
    UITableViewCell("Hazelnut Cake", detailText: "1 h 10 min · serves 10")
    UITableViewCell("Rice Pudding", detailText: "45 min · serves 4")
    UITableViewCell("Baked Apples", detailText: "40 min · serves 4")
  }
  .navigationTitle("Desserts")
} detail: {
  Form {
    Section("Lemon Tart") {
      UILabel("A crisp shortcrust filled with a set lemon custard, baked low and slow.")
      UIStepper("Servings", value: 8)
      UIPickerView("Oven", selection: "Fan 160 °C") {
        Text("Fan 160 °C")
        Text("Conventional 180 °C")
      }
      UISwitch("Show nutrition facts", isOn: true)
      UISwitch("Remind me to chill the dough", isOn: false)
    }
    Section("Ingredients") {
      UILabel("250 g flour · 125 g butter · 4 lemons · 4 eggs · 150 g sugar")
    }
    UIButton("Add to Shopping List")
  }
  .navigationTitle("Lemon Tart")
  .toolbar {
    UIBarButtonItem("Favourite", systemImage: "star")
    UIBarButtonItem("Share", systemImage: "square.and.arrow.up")
  }
}
.userInterfaceIdiom(.pad)
```

## A settings window

A Catalyst app's settings in the Mac idiom: the panes as toolbar items, then pop-up buttons and check boxes in two
columns, as a Mac settings window lays them out.

```mockitdown pack="catalyst" source="true" device="fit" chrome="none" title="Settings" appearance="both"
// The settings window of a Mac Catalyst app in the Mac idiom: the panes as toolbar items with their symbols and
// names, General selected, and the settings in Mac rows — check boxes, pop-up buttons, and a push button.
// Content is invented.
import UIKit
@Screen(title: "General")

Window("General") {
  VStack(spacing: 0) {
    HStack(spacing: 4) {
      Spacer()
      VStack(spacing: 2) { UIImageView(systemName: "gearshape"); UILabel("General").font(.caption) }
        .padding(.horizontal, 10).padding(.vertical, 4).background(.quaternary).cornerRadius(6)
      VStack(spacing: 2) { UIImageView(systemName: "book"); UILabel("Recipes").font(.caption) }
        .padding(.horizontal, 10).padding(.vertical, 4)
      VStack(spacing: 2) { UIImageView(systemName: "cart"); UILabel("Shopping").font(.caption) }
        .padding(.horizontal, 10).padding(.vertical, 4)
      VStack(spacing: 2) { UIImageView(systemName: "icloud"); UILabel("Sync").font(.caption) }
        .padding(.horizontal, 10).padding(.vertical, 4)
      Spacer()
    }
    .padding(.vertical, 8)
    Divider()
    Form {
      UIPickerView("Units", selection: "Metric") {
        Text("Metric")
        Text("US customary")
      }
      UIPickerView("Default servings", selection: "4") {
        Text("2")
        Text("4")
        Text("6")
      }
      UISwitch("Show cooking times in the list", isOn: true)
      UISwitch("Keep the screen awake while cooking", isOn: true)
      UISwitch("Suggest recipes from the pantry", isOn: false)
      UIPickerView("Timer sound", selection: "Kitchen Bell") {
        Text("Kitchen Bell")
        Text("Chime")
      }
    }
    .variant(.columns)
    .padding(.top, 16)
    HStack {
      Spacer()
      UIButton("Reset Shopping List…")
    }
    .padding(16)
  }
}
.frame(width: 560)
```
