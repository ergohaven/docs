---
title: App settings
weight: 3
layout_lightbox: true
---

Open **Config → App settings**

{{< layout-lightbox src="/images/entropy-0.7/app-settings-en.jpg" alt="App settings" width="900" >}}

## Language and key legends

- **Language** — the Entropy interface language
- **Primary layout** — English key legends
- **Secondary layout** — a second set of key legends: select Russian to see EN/RU letters, or **None** to keep only English

## Russian legend profiles

Legends are the labels on the keyboard image. Select the Russian layout variant used in your operating system: Standard, Engineering, or Typewriter

{{% steps %}}

### Enable Russian legends

In **Secondary layout**, select Russian

### Select a variant

In **Layout variant**, select the Standard, Engineering, or Typewriter variant

### Check the result

Return to the layout. Punctuation labels change according to the selected variant

{{% /steps %}}

The operating system input language does not change

## Startup and multiple devices

- Launch at startup — open Entropy with the operating system
- Launch minimized — do not show the main window during automatic startup
- Background operation — keep Entropy running after the window is closed
- **Multiple devices** — show keyboard selection at startup or immediately open the selected keyboard

If a specific keyboard is selected, Entropy opens it at startup. If it is not connected, a list of devices appears

If only one keyboard is connected, Entropy opens it automatically

## Appearance and interaction

| Setting | Purpose |
| --- | --- |
| Shifted number symbols | Show symbols entered with Shift |
| Layer hover preview | Show a layer when hovering over a layer key |
| Encoder hover zoom | Enlarge the encoder image on hover |
| Accent color | Select the highlight color in the interface |
| Interactive tour | Show the interface introduction again |
| Middle click — Transparent | Assign a bottom-layer action by clicking the middle mouse button |

## Notifications and diagnostics

Enable notifications to learn about Entropy and keyboard firmware updates

If you need to record an error for support, enable **Diagnostics**, reproduce the problem, and save the log. You can then disable Diagnostics

## Saving settings

To transfer appearance, startup settings, and expander rules to another computer, click **Export Entropy**. The settings are saved to a `.entsettings` file

On another computer, open **Import Entropy** and select this file

## Device access in Linux

If the keyboard is detected but Entropy cannot open it, install access rules under **Vial access**. After installation, disconnect and reconnect the keyboard
