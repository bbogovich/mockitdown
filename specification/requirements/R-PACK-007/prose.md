Scoping lets several packs share one page — a Fluent and a Material mockup side by side — and
keeps mockitdown's CSS from leaking into the documentation theme. Writing plain `px` keeps pack
CSS ordinary; scaling is applied when the stylesheet is assembled.

**As built (audit 2026-12-16).** The `swiftui` pack's `pack.css` is now a list of includes of its partials, so C1 and C2 read the stylesheet after they are resolved, and the contract test reads `pack.css` and the partials resolved into it. C3 named only role and part classes; the packs' CSS also selects the frame (`.mkd-frame` and its `data-device`, `data-chrome`, `data-idiom`), modifier classes (`mkd-chrome--window`) and `data-el`, and C3 now lists them.

**Re-checked at specification 0.10.7.** Its prerequisites were re-checked after the renderer split (#48, #49) and the gallery spec split (#50) without any change to an obligation; neither is this item changed.
