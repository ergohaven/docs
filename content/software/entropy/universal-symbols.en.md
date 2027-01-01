---
title: Universal Symbols
weight: 3
layout_lightbox: true
---

Universal Symbols are intended to produce the same punctuation in English and Russian OS layouts — unlike a regular symbol, a supported firmware action selects the required combination

## Without Entropy

On a supported firmware, Universal Symbols work without Entropy running when layouts are switched with assigned `Universal Toggle`, `Universal EN`, or `Universal RU` keycodes

Entropy is required to configure the layout through the configurator and synchronize the operating system input language. When changing language through the OS, keep Entropy running in the background and enable **Config → Live Features → Layout sync**

| Scenario | Entropy running |
| --- | --- |
| Switching with assigned keycodes | Not required |
| Synchronizing an OS language change | Required, including in the background |

Universal Symbols may be unavailable on unsupported firmware even when Entropy is not running

{{< callout type="important" >}}
The tab and available actions depend on firmware — Entropy 0.7 provides Universal Symbols categories for compatible QMK and RMK devices, but does not add this capability to every keyboard
{{< /callout >}}

<span id="assignment"></span>

{{< details title="Adding symbols" closed="true" >}}

1. Connect the device and select a layer
2. Click the intended key
3. Open **Universal**
4. Choose an available punctuation action

The **Symbols** tab contains regular symbols whose output depends on the active input layout. Do not confuse them with universal symbols

{{< /details >}}

<span id="control-actions"></span>

{{< details title="Switching layouts" closed="true" >}}

You can switch layouts through the operating system or with the `Universal Toggle`, `Universal EN`, and `Universal RU` keycodes

To switch layouts from the keyboard, assign the keycodes you need and press the corresponding key once:

- `Universal Toggle` — switch between English and Russian layouts
- `Universal EN` — switch to the English layout
- `Universal RU` — switch to the Russian layout

If you switch layouts through the operating system, keep Entropy running in the background with **Config → Live Features → Layout sync** enabled

If universal symbols come out wrong after switching input languages, sync the operating system and firmware layouts: assign `Universal Sync` to any key and press it

{{< /details >}}

{{< details title="PC/macOS modes" closed="true" >}}

The mode for universal symbols depends on the operating system: use **PC mode** on Windows and Linux, and **macOS mode** on macOS

To switch modes, use the `Universal macOS` keycode

{{< /details >}}

<span id="testing"></span>

{{< details title="macOS: ANSI/ISO keyboard types" closed="true" >}}

On a Mac, the keyboard type must match in macOS and Entropy for the backtick (`` ` ``) and tilde (`~`) to work correctly:

- Set the keyboard type (ANSI or ISO) in Keyboard Setup Assistant: open **System Settings → Keyboard**, then choose **Change Keyboard Type** or **Identify Keyboard**
- In Entropy, select the same keyboard type (ANSI or ISO): **Config → Live Features → Keyboard type for Universal Symbols**

{{< layout-lightbox src="/images/entropy-0.7/universal-keyboard-type-en.jpg" alt="Selecting the ANSI or ISO keyboard type in Entropy" width="900" >}}

{{< /details >}}

## Combos and Tap Dance

Use a Universal action as a Combo output or Tap Dance action only if that firmware's corresponding picker offers it

Universal Symbols support on regular keys does not by itself guarantee support in every additional editor

## If the tab is missing

Check firmware capabilities and version, then reconnect — a missing tab on unsupported firmware is not an Entropy error

The Russian legend profile in [App settings](../settings/#russian-legend-profiles) changes labels, not the input language or Universal Symbols support
