The core vocabulary is SwiftUI's own names plus the cross-framework components SwiftUI lacks
(`Card`, `Chip`, `Breadcrumb`, `Table`, `Toast` …). A block written with it renders in every pack —
which is what makes imported component libraries portable (F-4.C6).

**Re-checked at specification 0.10.7.** Its prerequisites were re-checked after the renderer split (#48, #49) and the gallery spec split (#50) without any change to an obligation; neither is this item changed.

**Re-checked at 0.11.0.** Its cited items A-PACK-2 changed with SRC-18 (all packs recorded, stylesheet partials, gallery home page and easter eggs, TypeScript release builds, new packs); no obligation of this item changed.

**A style on a container (#216).** In SwiftUI `.datePickerStyle(.graphical)` written on a `Form` or a stack styles every date picker
inside it. It used to set only the container's own `variant`, so the pickers stayed compact. The modifier now lists the role it styles
(`"roles": ["datepicker"]`), and each `DatePicker` inside the container without a style of its own, or from a nearer container, takes it;
a view of another role that has nothing inside it, as android's `DatePicker`, still takes the style written on it (C2).
