---
title: Settings
weight: 6
bookCollapseSection: true
---

Open **Config → App settings** — these preferences apply to Entropy on the computer, not to the device's firmware settings

![Entropy 0.7 — app-settings](/images/entropy-0.7/app-settings-en.jpg)

## Language and legends

Interface language and key labels are configured separately

- **Language** switches the interface between English and Russian
- **Primary layout** and **Secondary layout** select displayed key legends
- A Russian secondary layout shows Russian labels alongside English
- **Layout variant** selects the Russian legend profile

## Russian legend profiles

Entropy 0.7 offers **Standard**, **Engineering** and **Typewriter** — select the profile matching your Russian OS layout

Enable Russian as a primary or secondary legend layout, choose the variant, then compare punctuation labels in the editor

The profile is used in the editor, picker and exported images — it changes **displayed labels only**, not the OS input language, key assignments or Universal Symbols support

## Startup and multiple devices

- Launch at startup starts Entropy with your user session
- Launch in tray or minimized controls automatic startup presentation — the label depends on the OS
- Background operation keeps Entropy running after closing the window, which Text Expander needs
- With several keyboards connected, you can choose a preferred startup device

To stop background tools, quit the application completely rather than just closing its window

## Display and interaction

| Setting | Purpose |
| --- | --- |
| Shifted number symbols | Extra number-row labels |
| Layer hover preview | Preview a layer key's target |
| Encoder hover zoom | Enlarge an encoder on hover |
| Accent color | Color of active interface elements |
| Interactive tour | Restart the interface introduction |
| Middle click Transparent | Quickly assign a transparent position when enabled |

## Notifications and diagnostics

Settings offer application and supported firmware update notifications — notification does not mean automatic installation

Enable **Diagnostics** to reproduce an issue and disable it afterwards — remove private information before sharing logs

## Import and export settings

**Import Entropy** and **Export Entropy** transfer application preferences — this is separate from importing `.entlayout` into a keyboard

Export settings before major changes or moving to another computer — macOS permissions, IBus installation and input-source selection must be configured separately on the new computer

## Linux: Vial access

If device access is denied, install udev rules under **Vial access** and reconnect

## About Entropy

[Application version, platform and updates](about/) are under **Config → About Entropy**
