---
title: Troubleshooting
weight: 7
---

## Entropy does not start

- **Windows:** verify the x86_64 `.exe` — install Microsoft Visual C++ v14 x64 Redistributable if a required runtime is missing
- **macOS:** choose the correct architecture, move the application to **Applications**, and use **Privacy & Security → Open Anyway** if a verified build is blocked
- **Linux:** check x86_64 architecture and glibc 2.35 or newer — allow AppImage execution, and launch from a terminal to capture any error

Do not disable system protection for an unverified download — see [Installation](../getting-started/#install-entropy)

## The 0.7 update is not offered

When upgrading from 0.6.0, [download the application manually](https://github.com/ergohaven/entropy/releases/tag/v0.7) and replace the old build — the 0.6.0 updater does not recognize the two-component `v0.7` tag

Save your layout as `.entlayout` and export application settings before updating

## Device not found

1. Check the data-capable cable or Bluetooth device charge
2. Close other configurators and reconnect
3. Select the intended connection in **Layout**
4. Try another USB port
5. Verify that firmware provides a compatible Vial interface

For Bluetooth, pair in the OS first — USB and Bluetooth connections for one device may appear as separate entries

On Linux, install udev rules through **Config → App settings → Vial access**, then reconnect

On macOS, check **Input Monitoring** for Bluetooth detection issues and fully restart the application

## Device data takes too long to load

Bluetooth data may load gradually — wait for completion without switching devices mid-operation

Use the offered retry for a failed section, or reconnect after repeated failures — reconnect after a firmware update as well

## A menu item is missing

Wait for device loading and check firmware version and capabilities — a missing unsupported feature is not an application error

Macros, Combos, Tap Dance, Key Overrides and Universal Symbols are not guaranteed on every device

## Changes are not saved

- Wait for writing to finish before disconnecting
- Avoid simultaneous long operations over Bluetooth
- Reconnect and retry after a write error
- If firmware prevents writing, follow your model's access instructions
- Save `.entlayout` before trying another import

## `.entlayout` import error

Verify that you selected a layout file, the target device is connected and its firmware supports the required actions

Read the import report — a skipped or incompatible section is not a successfully restored setting

Do not manually edit file-format fields or expect all features to transfer between different models

## Firmware update not found

Checks under **Layout → About device** require a supported update profile

After a network error, check GitHub access and retry — if no suitable package is found, follow [your model's instructions](/firmware/)

Downloading a package does not flash the device automatically

## Text Expander does not trigger

Check the main toggle, rule toggle, space-free trigger and application exclusions — Entropy must remain running

- **Windows:** enable the expander and start with a simple `:h` → `Hello` rule
- **macOS:** grant **Accessibility** and **Input Monitoring**, restart the application and verify active capture
- **GNOME/IBus:** install the component, confirm **Use Entropy** and select an Entropy source — installation alone is not enough

See [Text Expander](../advanced/text-expander/)

## A Universal Symbol produces the wrong character

Verify that the assignment comes from **Universal**, firmware EN/RU state matches the OS language and PC/macOS mode is correct — use the available `Universal Sync` action to correct a manual mismatch

On macOS, also verify ANSI/ISO for the intended device in Keyboard Setup Assistant and restart the keyboard after a change

Russian legend profiles change labels, not the actual OS layout — see [Universal Symbols](../universal-symbols/)

## Collecting diagnostics

1. Enable **Diagnostics** under **Config → App settings**
2. Reproduce the issue and save the error message
3. Disable diagnostics afterwards

When asking for help, include the Entropy version and platform from **About Entropy**, model and firmware from **About device**, OS and desktop environment, USB/Bluetooth connection and reproduction steps

Remove private information, usernames and private paths before sharing logs
