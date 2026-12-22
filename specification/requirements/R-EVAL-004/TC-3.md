---
id: TC-3
title: Positional and labelled arguments giving the same parameter
verifies: [C2, C14, C15]
---

Conformance cases `eval-positional-label-clash` (pack mui: a title and a message, equal values, a positional
argument alone, labels alone, and a second positional argument left without a parameter, which alone warns) and
`eval-positional-label-dropped` (pack lisa: an alert whose only parameter is labelled warns, the same value does not,
`TextField("Name", text:)` fills the placeholder), with their `diag.json`, in both suites.
`python/tests/test_positional_labels.py` and `typescript/tests/unit/positional-labels.test.ts` (IT-130) hold the same
checks: `Alert("Heads up", message: …)` shows both texts in gem, mui, bootstrap and irix and keeps the message with
the warning of C15 in apple2-desktop, lisa and mac-classic; an alert with only `message:` binds as before; calls
without labels bind as before (C2); and, for every element of every pack with `params`, a call
`<Element>("POSQ", <first param>: "LABQ")` keeps the labelled value and either binds the positional one to another
attribute or reports it (C14, C15). `gen_reference.py --check`, `test_examples.py` and the pattern tests fail on a
warning of C15 in the shipped content (C10).
