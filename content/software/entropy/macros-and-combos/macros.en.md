---
title: Macros
weight: 1
---

A macro runs a prepared sequence of actions when its assigned key is pressed

![Entropy 0.7 — macros](/images/entropy-0.7/macros-en.jpg)

{{< callout type="important" >}}
The editor, slot count and allowed actions depend on firmware — macros are not guaranteed on every Vial device
{{< /callout >}}

## Create and assign

1. Open the **Macros** editor and select an available slot, such as `M0`
2. Enter a recognizable name and optional description
3. Add actions in order
4. Click the target key on the layout and select that slot in the picker's **Macros** tab
5. Wait for writing to finish and test the physical press

## Actions

| Action | Purpose |
| --- | --- |
| `Text` | Enter text |
| `Tap` | Press and release a key |
| `Down` | Press and hold a key |
| `Up` | Release a held key |
| `Delay` | Add a pause in milliseconds |

Pair `Down` with the corresponding `Up` so the sequence does not leave a key held

## Example

Add `Text: start`, then `Tap: Enter`, then `Text: end` — running the macro in a text editor produces two lines

The editor provides copy, paste, clear and undo controls — back up the layout before clearing a macro you need

A macro is not [Text Expander](../../advanced/text-expander/): a macro is launched by a device assignment, while the expander replaces a typed trigger on the computer
