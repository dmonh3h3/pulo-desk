<div align="center">

# Pulo Desk

**A fast, lightweight island for your Windows desktop — built natively with Rust.**

_Pulo_ (Javanese for "island") sits quietly at the top edge of your screen and expands smoothly when you need it—giving you quick access to media controls, notifications, and everyday utilities with minimal memory footprint.

[![Rust](https://img.shields.io/badge/built%20with-Rust-orange?style=flat-square&logo=rust)](https://www.rust-lang.org/)
[![Platform](https://img.shields.io/badge/platform-Windows-0078D6?style=flat-square&logo=windows)](https://www.microsoft.com/windows)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](LICENSE)

<!-- Replace with your own demo GIF or screenshot -->
<!-- ![Pulo Desk Preview](assets/preview.gif) -->

</div>

---

## Features

- **Native & Lightweight** — Written in Rust for instant startup, smooth animations, and ultra-low RAM/CPU usage.
- **Hover-to-Expand Notch** — Stays out of the way at the top of your screen and smoothly unfolds on hover or interaction.
- **Media Controls** — View now-playing info and control playback without switching windows.
- **System Glance** — Quick visibility for essentials like battery, volume, clock, and notifications.
- **Multi-Monitor Friendly** — Position the island on your preferred display.
- **Customizable** — Adjust appearance, size, and behavior to match your Windows theme.

## Installation

### Download Release

1. Go to the [Releases](../../releases) page.
2. Download the latest `pulo-desk.exe` (or installer).
3. Run it—no extra runtime required.

### Build from Source

**Prerequisites:**

- [Rust toolchain](https://rustup.rs/) (stable)
- Windows 10/11

```bash
git clone [https://github.com/](https://github.com/)<your-username>/pulo-desk.git
cd pulo-desk
cargo build --release
```
