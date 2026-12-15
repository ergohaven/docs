---
title: Combos
weight: 3
---

A Combo sends one output action when the selected input keys are pressed together

![Entropy 0.7 — combo](/images/entropy-0.7/combo-en.jpg)

{{< callout type="important" >}}
Combo support, input count, layer scope and timing controls are determined by firmware — one device's capabilities are not guaranteed on others
{{< /callout >}}

## Setup

1. Open **Advanced → Combos** and select a slot, such as `C0`
2. Enter a name and optional display color
3. Select input keys and an output action
4. Set layer scope and timeout if available
5. Wait for writing to finish and test the combined press

For example, inputs `1` and `2` can send `3` — check that pressing them together produces `3` while separate presses remain usable for normal typing

## Layers and timing

Supported firmware can offer **All layers** or a specific layer — this limits the rule rather than switching the editor layer

Timeout sets the allowed interval between input presses — tune it to your pace and check for accidental activation during normal typing

The color helps identify input positions on the layout and does not change the output

For a Universal Symbol or another special action, use only actions available in that firmware's output picker
