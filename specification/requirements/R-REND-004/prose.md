Modifiers are how SwiftUI code says "16 points of padding, title font, secondary colour". The style
builder turns them into inline CSS that uses the same frame unit and tokens as the packs, so the
result stays in proportion and follows light and dark mode.

**A `Color` view by its parts (#216).** `Color(red:green:blue:)`, with or without an opacity, was accepted as a style but drawn
as a view with a warning and the accent colour. The view and the style now read a colour the same way, so the view is drawn in that
colour without a warning (C6).
