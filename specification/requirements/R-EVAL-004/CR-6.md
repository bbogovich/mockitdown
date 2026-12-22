---
id: R-EVAL-004.CR-6
target: R-EVAL-004
kind: correction
version: 0.31.9
date: 2026-12-21
issue: "#259"
summary: "as built (#259): C2 positional arguments fill the params no label gives; C14 a positional argument's attribute through the aliases; C15 one left without a parameter is dropped and warned unless equal; C10 covers C15; V4; TC-3 (IT-130)"
from: bcbad9de4b75
to: f22d3ae46c50
---

## Clauses

@ C2 edit
~ The evaluator MUST assign positional arguments {+in order +}to{+ those of+} the element definition's `params` [-in-]{+whose+} [-order;-]{+attribute no labelled argument of the call sets;+} positional arguments beyond [-them-]{+the number of `params`+} MUST be kept as extra arguments.
@ C10 edit
~ The shipped design patterns, the reference samples and the example site MUST render without a warning of [-C9.-]{+C9 or C15.+}
@ C14 insert after C13
+ The attribute a positional argument sets MUST be its parameter's name renamed as a label of that name would be (the element's argument aliases, then its pack's, R-PACK-011), so that a labelled argument and a positional one giving the same attribute meet in C2 and the labelled one is kept.
@ C15 insert after C14
+ If a positional argument within the number of `params` finds no parameter left (C2), then the evaluator MUST drop it and report the warning "argument <n> of <Element> is dropped in pack '<id>': a labelled argument gives its parameter" with code `argument`, at the argument's location, unless the parameter at its own position is set by a labelled argument to an equal value.
@ V4 insert after V3
+ In `mui`, whose `Alert` has params `["message", "title"]`, `Alert("Heads up", message: "The import finished.")` yields `title="Heads up"`, `message="The import finished."` without a warning; in `lisa`, whose `Alert` has params `["message"]`, the same call keeps the message and warns "argument 1 of Alert is dropped in pack 'lisa': a labelled argument gives its parameter"; `Alert("Same", message: "Same")` warns nothing; `TextField("Name", text: "Ana Lima")` with params `["text", "placeholder"]` yields `text="Ana Lima"`, `placeholder="Name"`.

## Files

```diff
--- /dev/null
+++ b/TC-3.md
@@ -0,0 +1,17 @@
+---
+id: TC-3
+title: Positional and labelled arguments giving the same parameter
+verifies: [C2, C14, C15]
+---
+
+Conformance cases `eval-positional-label-clash` (pack mui: a title and a message, equal values, a positional
+argument alone, labels alone, and a second positional argument left without a parameter, which alone warns) and
+`eval-positional-label-dropped` (pack lisa: an alert whose only parameter is labelled warns, the same value does not,
+`TextField("Name", text:)` fills the placeholder), with their `diag.json`, in both suites.
+`python/tests/test_positional_labels.py` and `typescript/tests/unit/positional-labels.test.ts` (IT-130) hold the same
+checks: `Alert("Heads up", message: …)` shows both texts in gem, mui, bootstrap and irix and keeps the message with
+the warning of C15 in apple2-desktop, lisa and mac-classic; an alert with only `message:` binds as before; calls
+without labels bind as before (C2); and, for every element of every pack with `params`, a call
+`<Element>("POSQ", <first param>: "LABQ")` keeps the labelled value and either binds the positional one to another
+attribute or reports it (C14, C15). `gen_reference.py --check`, `test_examples.py` and the pattern tests fail on a
+warning of C15 in the shipped content (C10).
--- a/prose.md
+++ b/prose.md
@@ -31 +31,17 @@
 steps, a text or a value alone a number stepper.
+
+**A positional argument never silently replaces a labelled one (#259).** Labelled arguments are bound first;
+positional arguments then fill, in order, the parameters no label has given. A pack whose element has a title and a
+message (MUI's, Bootstrap's and IRIX's `Alert`, params `["message", "title"]`) thus reads
+`Alert("Heads up", message: "The import finished.")` as SwiftUI does, title first, while `Alert("Saved")` stays a
+message. Before, the positional argument was bound after the labels and replaced the message without a word, in six
+packs besides gem (fixed by its own params in #251). Where nothing is left for a positional argument — the classic Mac,
+Lisa and Apple II alerts have no title — it is dropped and warned, unless it repeats the labelled value:
+
+```text
+Alert("Heads up", message: "The import finished.")      // in pack lisa
+warning [argument] argument 1 of Alert is dropped in pack 'lisa': a labelled argument gives its parameter
+```
+
+Two labelled arguments that a pack's aliases rename to the same attribute (`title:` and `message:` on the
+classic Mac alert) are not covered: the last one wins, as any repeated label does.
```
