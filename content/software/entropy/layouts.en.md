---
title: Layout
weight: 2
layout_lightbox: true
---

Start with a connected device — its firmware determines the available actions and number of layers

![Entropy 0.7 — key-picker](/images/entropy-0.7/key-picker-en.jpg)

## Key assignment

1. Select the required layer
2. Click a key or available encoder action on the layout
3. Choose an action in the picker or find it using search
4. Wait for writing to finish and test the physical press

For example, searching `caps` finds **Caps Lock** across categories — **Undo** reverses the last supported change

## Picker categories

| Category | Contents |
| --- | --- |
| Basic | Letters, digits, navigation, function keys and numpad |
| Symbols | Regular symbols whose output depends on the OS layout |
| Universal | Punctuation and control actions on supported firmware |
| Mods | Modifiers and layer actions |
| Special | System, media and other supported actions |
| Macros / Tap Dance | Slots provided by firmware |
| Custom | Custom codes from the connected firmware |

Not every category or action is available on every device

## Layers

A layer is a set of assignments for the same physical positions — layer `0` usually serves as the base

Selecting a layer in the editor changes what you edit, not the keyboard's active layer while typing

### Navigation and names

- Use the arrows beside the layer name, the mouse wheel over the layout, or `Left` and `Right`
- Click the layer name to rename it
- Enable layer hover preview in App settings to preview the target of a layer key

### Layer actions

| Action | Purpose |
| --- | --- |
| `MO` | Activate a layer while held |
| `TG` | Toggle a layer |
| `TO` | Move to a specified layer |
| `LT` | Send a key on tap, activate a layer on hold |
| `Inherit` | Skip this position and use a lower active layer's assignment |
| `None` | Perform no action at this position |

Use actions offered by your firmware's picker and keep a way back to the base layer

## Layer operations

**Layout → Layer operations** offers copy, paste, mirror and filling the current layer with **None** or **Inherit**

Export `.entlayout` before bulk changes — filling with **None** disables actions on the selected layer, while **Inherit** keeps lower active layer assignments accessible

<span id="show-and-hide-keys"></span>

## Show/Hide Keys

You can change which keys appear in the main Entropy window. Hiding a key does not disable its assigned action on the keyboard

{{< layout-lightbox src="/images/entropy-0.7/key-visibility-supplied-en.jpg" alt="Show/Hide Keys: key visibility edit mode in Entropy" width="900" >}}

1. Click **Show/Hide Keys** in the **Layout** menu
2. Click the positions you want to hide or show again
3. Press Esc or right-click to finish

## Import and export `.entlayout`

An `.entlayout` file backs up assignments and supported layout settings — it is neither firmware nor an image

### Export

1. Select **Layout → Export layout**
2. Save the file with a recognizable name, such as the device model and date
3. Keep a separate copy before importing or updating firmware

Contents depend on device capabilities — do not treat the file as a universal complete backup of every keyboard setting

### Import

1. Connect the target device
2. Open **Layout → Import layout** and select `.entlayout`
3. Wait for completion without disconnecting the device
4. Read the report for applied, skipped and incompatible sections
5. Check assignments, layer switching and supported additional actions

Entropy creates an automatic backup of the current layout before applying an import

The same model uses exact mapping — transfers between different devices are limited by geometry, action and firmware-setting compatibility

## Image and PDF export

Save your layout as an image or a PDF document

1. Open **Layout → Export layout image**

   {{< layout-lightbox src="/images/entropy-0.7/export-options-supplied-en.jpg" alt="Export layout image: format, theme, key legends and layer settings" width="900" >}}

2. Choose PNG, SVG or PDF: PNG is convenient for sharing as an image, SVG for editing in a graphics editor, and PDF for printing
3. Set the theme, key legends and layer names
4. Select the layers you need and save the file

{{< layout-lightbox src="/images/entropy-0.7/export-result-supplied-en.jpg" alt="Exported Base and Num + Nav layers with English legends" width="900" >}}

An image cannot restore keyboard assignments — use `.entlayout` for restoration

Russian legend profiles affect the editor, picker and exported images, see [Settings](../settings/#russian-legend-profiles)

## Layout Indicator

Highlights keypresses in real time and shows the active layer when you switch layers

Open **Layout → Layout Indicator** to see the active layer and keypresses without returning to the main Entropy window

{{< layout-lightbox src="/images/entropy-0.7/layout-indicator-supplied-en.jpg" alt="Layout Indicator: active layer, pressed keys, pin and opacity controls" width="900" >}}

Adjust the window size and opacity. Pinning keeps it above other applications

Click the pin icon in the top-right corner to keep the window above other windows

To resize **Layout Indicator**, unpin it and drag the window edge to the size you need

Use the **Opacity** menu in the bottom-left corner to adjust visibility and enable **Pressed only**, which hides the full layout and shows only keypresses

## About device

Open **Layout → About device** to inspect the model and firmware information

Supported firmware update profiles provide installed and latest versions, update status, package name and **Check**, **Download**, **Changelog** controls

If the update profile is unsupported, these rows are not guaranteed on every Vial device

**Download** opens a package download, not automatic flashing — save `.entlayout` and follow your model's instructions on the [Firmware](/firmware/) page

Application updates are separate, under [About Entropy](../settings/about/)
