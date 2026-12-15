---
title: Key Overrides
weight: 3
---

A Key Override replaces a key's original action when its modifier and layer conditions match

{{< callout type="important" >}}
The editor requires firmware support for Key Overrides — available conditions and actions may differ
{{< /callout >}}

## Rule fields

| Field | Purpose |
| --- | --- |
| Trigger | Original key |
| Replacement | Action to send instead |
| Trigger modifiers | Modifiers required for activation |
| Negative modifiers | Modifiers that prevent activation |
| Suppressed modifiers | Modifiers not forwarded with the replacement |
| Enable on layers | Layers where the rule is allowed |

## Setup

1. Open **Advanced → Key Overrides** and select a rule
2. Set the trigger and replacement
3. Choose required modifiers
4. Limit layers and set negative or suppressed modifiers if needed
5. Wait for writing to finish and test in a safe text field

For example, configure **Backspace** to become **Delete** with a chosen modifier — test ordinary Backspace and the modified press separately

Change additional activation options one at a time using interface tooltips — make a simple rule work first

If the rule does not activate, check the keyboard's active layer and the modifiers actually held, not just the editor's selected layer
