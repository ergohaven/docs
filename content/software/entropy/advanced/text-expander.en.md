---
title: Text Expander
weight: 1
---

Text Expander replaces a short trigger with prepared text — for example, `:h` with `Hello`

![Entropy 0.7 — expander-macos](/images/entropy-0.7/expander-macos-en.jpg)

It runs on the computer, not in keyboard firmware — Entropy must remain running, including in the background

Open **Advanced → Text Expander** and follow the setup for your OS

## Windows

1. Turn on **Enable expander**
2. Create the test rule below
3. Test it in a regular text editor

Windows does not require the separate IBus installation or macOS permissions

## macOS

1. Open Text Expander backend setup
2. Allow Entropy in **System Settings → Privacy & Security → Accessibility**
3. Also allow Entropy in **Input Monitoring**
4. Accept the macOS restart prompt or fully quit and reopen the application
5. Return to backend setup and verify that both permissions are **Granted** and key capture is **Active**
6. Enable the expander and test a rule

One permission alone is not enough — check the final capture status after changing access

## Linux: GNOME/IBus {#linux-gnomeibus}

This procedure covers GNOME with IBus, not every Linux desktop or input framework

1. Open backend setup and select **Install Linux IBus** to install the Entropy component
2. Wait for **Not installed** to change — after installation a **Reinstall** control is available
3. If the status is **Not in input sources**, select **Use Entropy**
4. Read and confirm the GNOME input-source change — standard English US/Russian sources are replaced with Entropy sources while layout variants are preserved
5. Select an Entropy source and verify **Active: English (Entropy)** or the corresponding localized status
6. Enable the expander and test a rule

If setup reports missing IBus or dependencies, install them using your distribution's tools and repeat setup

An installed component alone is not enough — the Entropy input source must be added and selected

## Create a rule

1. Add a rule
2. Enter an abbreviation, such as `:h`
3. Enter replacement text, such as `Hello`
4. Make sure both the rule and the main expander toggle are enabled
5. Type `:h` in a text editor and check the replacement

A trigger starts with `:` or `;` and contains no spaces

Use `\n` for a new line — the editor also provides an emoji button

Do not store passwords or other secrets in rules — the expander can insert prepared text into the active field

## Manage rules

Disable an individual rule with its toggle or delete it — export application settings before bulk edits

The page also offers application exclusions and additional rule files — if replacement fails in just one application, check its exclusion status

Do not assume computer-side expander settings transfer automatically when loading a layout onto another keyboard

## If replacement fails

- Check the main toggle and the rule toggle
- Keep Entropy running
- Check the abbreviation and application exclusions
- On macOS, verify both permissions and active capture after restarting
- In GNOME, verify the selected Entropy source, not just IBus installation
- Start with a simple `:h` → `Hello` replacement without multiline text
