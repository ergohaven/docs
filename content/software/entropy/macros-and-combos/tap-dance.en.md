---
title: Tap Dance
weight: 2
---

Tap Dance assigns different actions to one key depending on how it is pressed

{{< callout type="important" >}}
Firmware support is required — available slots, actions and timing parameters vary between devices
{{< /callout >}}

| Field | Gesture |
| --- | --- |
| `On Tap` | Short press |
| `On Hold` | Hold |
| `On Double Tap` | Two short presses |
| `On Tap + Hold` | Short press, then hold |

## Setup

1. Open the **Tap Dance** editor and select a slot, such as `TD0`
2. Enter a name and choose actions for the gestures you need
3. If firmware offers **Tapping Term**, set the recognition window
4. Assign the slot through the picker's **Tap Dance** tab
5. Test each configured gesture separately

For a simple test, assign `1`, `2`, `3`, `4` to the four actions and perform each gesture in a text editor

Do not start with critical shortcuts — repeating a press too quickly or slowly may produce a different gesture than intended

Use Universal Symbols and other special output actions only if your firmware's picker provides them
