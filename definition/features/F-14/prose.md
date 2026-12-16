**Problem.** A renderer for seven frameworks regresses easily; users need to see what each pack
can do before adopting it.

**Change.** `examples/site` is both the user guide and the end-to-end fixture: an Installation page, one page per pack, a
language tour and a custom-components page, all checked by the test suite.

**Order of the groups (SRC-33).** The Web packs are listed alphabetically, so that a reader finds a framework by
name. The Desktop packs follow the share of the system they belong to — Windows, then macOS, then Linux — and the
toolkits for several systems come last; the figures behind this (StatCounter, November 2026) are kept with the
specification. The four handhelds of the past (Newton, Palm OS, Windows CE, BlackBerry) leave Mobile for a Retro
Mobile group that reads like Retro: in order of time, each with its year.
