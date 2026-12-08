# 🎬 YouTubeTempo

> **Ultimate YouTube Playback Speed & Studio Audio Controller**

<div align="center">

[![Version](https://img.shields.io/badge/version-2.0.0-2196F3.svg?style=flat-square&logo=github&logoColor=white)](https://github.com/hasanbeder/YouTubeTempo/releases)
[![License](https://img.shields.io/badge/license-GPL--3.0-4CAF50.svg?style=flat-square&logo=gnu&logoColor=white)](LICENSE)
[![Stars](https://img.shields.io/github/stars/hasanbeder/YouTubeTempo?style=flat-square&logo=github&logoColor=white&color=FFD700)](https://github.com/hasanbeder/YouTubeTempo/stargazers)
[![Greasyfork](https://img.shields.io/badge/Greasyfork-Install-FF5722.svg?style=flat-square&logo=javascript&logoColor=white)](https://greasyfork.org/en/scripts/542866-youtubetempo-ultimate-playback-speed-controller)

<h3>🎯 Master YouTube playback with precision speed controls, Silence Skipper, and studio-grade audio!</h3>
<p><em>Built for Watch videos, Shorts, Embedded players, and Live streams — with zero-overhead idle audio bypass and a clean, isolated interface.</em></p>

<br />

<img src="https://raw.githubusercontent.com/hasanbeder/YouTubeTempo/main/screenshots/screenshot.png" alt="YouTubeTempo v2.0.0 Showcase" width="100%" />

</div>

---

## 🚀 Quick Start

### 📦 Install YouTubeTempo

<div align="center">

| Source | Best For | Action |
|--------|----------|--------|
| **🟢 Greasyfork** | Automatic updates & community mirror | [![Install](https://img.shields.io/badge/Install-Greasyfork-FF5722.svg?style=for-the-badge&logo=javascript&logoColor=white)](https://greasyfork.org/en/scripts/542866-youtubetempo-ultimate-playback-speed-controller) |
| **📁 GitHub (Direct)** | Latest `v2.0.0` release with auto-update | [![Download](https://img.shields.io/badge/Download-GitHub%20v2.0.0-181717.svg?style=for-the-badge&logo=github&logoColor=white)](https://raw.githubusercontent.com/hasanbeder/YouTubeTempo/main/YouTubeTempo.user.js) |

</div>

> **Upgrading from v1.x?** Your speed step, limits, shortcuts, and saved playback rate carry over automatically. Existing Tampermonkey users receive `v2.0.0` through `@updateURL`.

---

### 🧩 Compatible Userscript Managers

Install one of the following userscript managers before clicking **Install** above:

<div align="center">

| Userscript Manager | Status | Notes | Install |
|--------------------|--------|-------|---------|
| **Tampermonkey** | ✅ **Recommended** | Full `GM_*` storage, cross-tab sync, and auto-update support | [![Tampermonkey](https://img.shields.io/badge/Tampermonkey-00485B.svg?style=for-the-badge&logo=tampermonkey&logoColor=white)](https://www.tampermonkey.net/) |
| **Violentmonkey** | ✅ **Recommended** | Open-source, lightweight, full `GM_*` & cross-tab sync support | [![Violentmonkey](https://img.shields.io/badge/Violentmonkey-8E44AD.svg?style=for-the-badge&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPjxwYXRoIGQ9Ik0xMiAyQzYuNDggMiAyIDYuNDggMiAxMnM0LjQ4IDEwIDEwIDEwIDEwLTQuNDggMTAtMTBTMTcuNTIgMiAxMiAyem00LjYgNi4yTDEyLjkgMTcuNWgtMS44TDcuNCA4LjJoMi4xbDIuNSA2LjggMi41LTYuOGgyLjF6Ii8%2BPC9zdmc%2B)](https://violentmonkey.github.io/) |
| **Userscripts (Safari)** | ✅ **Supported** | Native Safari support on macOS & iOS | [![Userscripts](https://img.shields.io/badge/Userscripts-000000.svg?style=for-the-badge&logo=safari&logoColor=white)](https://github.com/quoid/userscripts) |
| **Greasemonkey** | ⚠️ **Basic Support** | Runs on Firefox via automatic `localStorage` fallback | [![Greasemonkey](https://img.shields.io/badge/Greasemonkey-FF6600.svg?style=for-the-badge&logo=firefoxbrowser&logoColor=white)](https://addons.mozilla.org/firefox/addon/greasemonkey/) |

</div>

---

## 🖼️ Visual Showcase

<div align="center">

| Studio Audio Engine (`10-Band EQ · Clarity · Spatial`) | Quick Tools Hover Bar & Playback Tools |
| :---: | :---: |
| <img src="https://raw.githubusercontent.com/hasanbeder/YouTubeTempo/main/screenshots/audio-studio.png" alt="YouTubeTempo Studio Audio Engine" width="100%" /> | <img src="https://raw.githubusercontent.com/hasanbeder/YouTubeTempo/main/screenshots/tools-quickbar.png" alt="YouTubeTempo Tools and Quick Tools Bar" width="100%" /> |

</div>

---

## ✨ What's New in v2.0.0

### 🎛️ Precision Speed & Playback Control
- **Custom Speed Steps & Range**: Fine-tune playback with custom increments (`0.05x` default, configurable `0.01x`–`1.0x`) and adjustable bounds (`0.25x`–`4.00x`, plus up to `16.0x` during Silence Skip).
- **All YouTube Surfaces**: Works natively on Watch pages, YouTube Shorts, Embedded players (`youtube.com/embed` & `youtube-nocookie.com`), and Live streams.
- **Interactive Reset Dial & Speed Memory**: Remembers your last speed across videos, lets you start at a Fixed Default Speed, or snap cleanly near `1.00x` with Speed Magnet.
- **Turbo Mode & Cumulative Seek**: Hold a key or pointer button for instant speed bursts, and stack seek jumps seamlessly.
- **Smart Review & Speed Trainer**: Instantly rewind and replay the last few seconds at a comprehension rate, or gradually ramp playback speed over time.
- **Live Rewind & Live Safety**: Rewind DVR-disabled live streams within the browser buffer and jump back to live in one click, with live-edge speed protection.
- **Music Normal Speed & Shorts Auto-Next**: Keep music videos at `1.00x` automatically, and toggle automatic Shorts progression.

### 🔊 Studio Audio Engine
- **Zero-Overhead Idle Bypass**: Completely bypassed with zero CPU or video startup latency whenever no audio enhancement is active.
- **Silence Skipper**: Automatically accelerates silent gaps using real-time audio analysis, with automatic sleep mode on background tabs.
- **Vocal Clarity & Speed-Adaptive Clarity**: Enhances dialogue presence, automatically compensates speech clarity above `1.25x`, and includes a Quick Tools toggle with live **Standby** (`≤ 1.25x`) vs **Active** (`> 1.25x`) status.
- **10-Band Equalizer (12 Presets)**: `Speech`, `Bass Boost`, `Ultra Bass` (Sub-Bass / Club), `Treble Boost`, `Electronic`, `Rock`, `Classical`, `Vocal`, `Soft`, `Night`, `Podcast`, and `Cinema` — with per-preset strength memory (`0%`–`200%`).
- **Volume Boost, Pitch & Routing**: Clean gain amplification up to `400%`, stereo L/R balance, Force Mono summing, and an optional **Preserve Pitch** toggle for smooth slow playback (`< 1.00x`).
- **Spatial Audio Suite**: Stereo Width, Crossfeed (`Subtle`, `Natural`, `Speaker`), calibrated Room Reverb (`Studio`, `Room`, `Hall`, `Stadium`), and `2D` / `3D` 8D Orbit.

### 🎬 Media & Interface Tools
- **Quick Tools Hover Bar**: Instant access from the player bar to **Cinema Mode**, **Screenshot**, **Speed-Adaptive Clarity**, **Podcast Mode**, **Live Rewind**, and **Smart Silence Speed**.
- **One-Click Video Screenshot**: Capture crisp PNG video frames directly to a file or your clipboard.
- **Podcast Mode & Video Codec Control**: Dim distractions for audio-focused listening, choose `Auto`, `No AV1`, or `H.264`, and enable High-Speed Performance Mode at `2.0x+`.
- **Speed Trail, Remaining Time & Time Saved**: Continuous multi-stop speed colour scale across the readout, slider, and timeline Speed Trail, plus live Remaining Time (`-04:59`) and cumulative Time Saved (`+00:01`) chips.

### ⌨️ Fully Customizable Keyboard Shortcuts
- **Remap Any Action**: Customize Slower, Faster, Reset, Smart Review, Silence Skipper, and Podcast Mode keys.
- **Override YouTube Shortcuts**: Optionally prevent assigned keys from triggering YouTube's built-in shortcuts.
- **Visual & Audio Feedback**: Selectable control effects (`Lively`, `Calm`, `Off`), optional on-screen badges, and subtle click chimes.

---

## 🎯 Usage & Shortcuts

### 🎮 Basic Controls

```text
1. 🎬 Open any YouTube Watch video, Short, Embed, or Live stream
2. 🔍 Use the YouTubeTempo controls in the player bar (or Shorts top-right controls)
3. ⚡ Adjust speed with ◀ / ▶ buttons, the Reset Dial, Slider mode, or mouse wheel
4. 🧰 Hover the speed badge for Quick Tools, or click it to open the tabbed Settings UI
```

### ⌨️ Default Keyboard Shortcuts

<div align="center">

| Key | Action | Customizable |
|-----|--------|--------------|
| `[` | **Decrease Speed** | ✅ Yes |
| `]` | **Increase Speed** | ✅ Yes |
| `\` | **Reset / Restore Speed** | ✅ Yes |
| `Backspace` | **Smart Review** | ✅ Yes |
| `Alt+K` | **Toggle Silence Skipper** | ✅ Yes |
| `Alt+P` | **Toggle Podcast Mode** | ✅ Yes |
| *Click Speed Badge* | **Open Settings Menu** | 🔒 Fixed |

</div>

### ⚙️ Settings Overview

<details>
<summary><strong>🎛️ Speed Tab</strong></summary>

- **Basic**: Speed Step (`0.01x`–`1.0x`), Min Speed, Max Speed
- **Behavior**: Fixed Default Speed, Speed Magnet, Music Normal Speed (`1.00x`), Cumulative & Soft Seek, Mouse Wheel control
- **Turbo Mode**: Hold-to-boost speed multiplier and turbo sound/visual feedback
- **Auto Speed**: Speed Trainer gradual ramping (interval & step)

</details>

<details>
<summary><strong>🔊 Audio Tab</strong></summary>

- **Master Audio Engine**: Zero-overhead bypass switch
- **Volume & Dynamics**: Volume Boost (`100%`–`400%`), Preserve Pitch (`< 1.00x`), Stereo L/R Balance, Force Mono, Night Mode
- **Equalizer & Clarity**: 12 calibrated EQ presets with per-preset strength (`0%`–`200%`), Vocal Clarity, and Speed-Adaptive Clarity (`> 1.25x`)
- **Spatial Audio**: Stage (Stereo Width & Crossfeed), Room (Calibrated Reverb presets), Motion (`2D` / `3D` 8D Orbit)

</details>

<details>
<summary><strong>🛠️ Tools Tab</strong></summary>

- **Engagement & Media**: Podcast Mode, Auto Background Saver, Screenshot output (`File` / `Clipboard`), Video Codec Mode (`Auto`, `No AV1`, `H.264`), Live Rewind
- **Shorts**: Shorts controls, separate Shorts speed memory, Shorts Auto-Next
- **Smart Review & Silence**: Review rewind duration & comprehension speed, Silence Skipper speed (`1.5x`–`16.0x`), sensitivity, and minimum silence gap
- **Time Saved**: Remaining Time readout and cumulative Time Saved chip

</details>

<details>
<summary><strong>⚙️ System Tab</strong></summary>

- **Interface**: Control mode (Buttons vs Slider), Quick Tools hover bar, Speed Trail, Effect Style (`Lively`, `Calm`, `Off`), Compact mode, Monochrome icons, Menu opacity
- **Shortcuts & Sounds**: Custom keybindings, Override YouTube Shortcuts, click & feedback sounds
- **Sync & Reset**: Automatic cross-tab settings sync via `GM_addValueChangeListener` and one-click factory reset

</details>

---

## 🌐 Browser Support

<div align="center">

| Browser | Support | Recommended Manager | Notes |
|---------|---------|---------------------|-------|
| ![Chrome](https://img.shields.io/badge/Chrome-4285F4.svg?style=flat-square&logo=googlechrome&logoColor=white) | **✅ Full** | Tampermonkey / Violentmonkey | Best performance & full Web Audio / Media support |
| ![Firefox](https://img.shields.io/badge/Firefox-FF7139.svg?style=flat-square&logo=firefoxbrowser&logoColor=white) | **✅ Full** | Tampermonkey / Violentmonkey | Full support (Greasemonkey also works via `localStorage`) |
| ![Edge](https://img.shields.io/badge/Edge-0078D4.svg?style=flat-square&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPjxwYXRoIGQ9Ik0yMS44NiAxNy44NmMtLjU2LjI5LTEuMjYuNjQtMi4xNi45MmExMS4zIDExLjMgMCAwIDEtMy4zNi41Yy00LjM4IDAtOC4xOC0yLjkyLTguMTgtNy40MyAwLTEuOTMgMS4wNy0zLjY4IDIuNjYtNC41LTMuNC4xNC02LjA2IDIuOTctNi4wNiA2LjQ1IDAgNC41MyAzLjcgOC4yIDguMjQgOC4yIDIuOTEgMCA1LjU2LTEuNDUgNy4xLTMuNjQuMjYtLjM2LjQ3LS43My42NS0xLjEuMzMtLjY4LS4yNi0xLjItLjg5LS40ek0xOS44MyA1LjI4QTEwLjk1IDEwLjk1IDAgMCAwIDEyIDJDNi40OCAyIDIgNi40OCAyIDEyYzAgMS40NC4zMSAyLjguODYgNC4wNC0uMTQtNC43IDMuMjQtOC40NCA3LjgyLTguNDQgMi43NSAwIDQuOTIgMS4zNyA1Ljc0IDMuNDMuNCAxLS4zNyAyLjEzLTEuNDQgMi4xM2gtMy4xN2MuNTQgMS4zOCAxLjkgMi4zNCAzLjUxIDIuMzQgMi45OCAwIDUuMTgtMi42IDUuMTgtNS43MyAwLTEuNi0uNjctMy4yNS0xLjY3LTQuNDl6Ii8%2BPC9zdmc%2B) | **✅ Full** | Tampermonkey / Violentmonkey | Chromium-based full feature parity |
| ![Brave](https://img.shields.io/badge/Brave-FB542B.svg?style=flat-square&logo=brave&logoColor=white) | **✅ Full** | Tampermonkey / Violentmonkey | Full support (Chromium-based) |
| ![Opera](https://img.shields.io/badge/Opera-FF1B2D.svg?style=flat-square&logo=opera&logoColor=white) | **✅ Full** | Tampermonkey / Violentmonkey | Full support |
| ![Vivaldi](https://img.shields.io/badge/Vivaldi-EF3939.svg?style=flat-square&logo=vivaldi&logoColor=white) | **✅ Full** | Tampermonkey / Violentmonkey | Full support |
| ![Safari](https://img.shields.io/badge/Safari-000000.svg?style=flat-square&logo=safari&logoColor=white) | **✅ Full** | Userscripts / Tampermonkey | macOS & iOS supported |

</div>

---

## 🔧 Troubleshooting

<details>
<summary><strong>❌ YouTubeTempo not appearing</strong></summary>

- 🔄 Refresh the YouTube tab after installing or updating
- ✅ Confirm your userscript manager (Tampermonkey / Violentmonkey) is enabled and allowed on `youtube.com`
- 🔒 Test in a private/incognito window with only your userscript manager enabled to rule out conflicting scripts

</details>

<details>
<summary><strong>⚡ Speed not changing</strong></summary>

- 🎬 Click the video player once to ensure playback has initialized
- 🔍 Check for conflicts with other YouTube speed or enhancer scripts
- 📺 On Live streams at the live edge, rewind slightly first before accelerating past `1.00x`
- 🔄 Reload the tab after toggling the script off and back on

</details>

<details>
<summary><strong>⌨️ Keyboard shortcuts not working</strong></summary>

- ⚙️ Enable **Override YouTube Shortcuts** in `System → Shortcuts` if a key conflicts with YouTube
- 🔍 Make sure the cursor is not focused inside a search box or comment field
- 🔄 Try assigning a different key combination in `System → Shortcuts`

</details>

<details>
<summary><strong>🔊 Audio effects or EQ not activating</strong></summary>

- 🔊 Confirm the **Audio Engine** master switch is turned on in the `Audio` tab
- ▶️ Start video playback (browsers require user interaction before Web Audio processing initializes)
- 🎛️ Select a non-flat EQ preset, Vocal Clarity, Volume Boost, or Spatial setting (when everything is `Flat` / `Off`, the engine stays bypassed for zero overhead)

</details>

---

## 🤝 Contributing & Changelog

Bug reports, feature ideas, and pull requests are always welcome! Read [CHANGELOG.md](CHANGELOG.md) for the complete release history.

<div align="center">

[![Issues](https://img.shields.io/badge/Report%20Bug-GitHub%20Issues-FF4444.svg?style=for-the-badge&logo=github&logoColor=white)](https://github.com/hasanbeder/YouTubeTempo/issues)
[![Feature Request](https://img.shields.io/badge/Request%20Feature-GitHub%20Issues-4CAF50.svg?style=for-the-badge&logo=github&logoColor=white)](https://github.com/hasanbeder/YouTubeTempo/issues)
[![Changelog](https://img.shields.io/badge/View-Changelog-2196F3.svg?style=for-the-badge&logo=markdown&logoColor=white)](CHANGELOG.md)

</div>

---

## 📄 License & Support

<div align="center">

Licensed under the **GNU General Public License v3.0**

[![License](https://img.shields.io/badge/License-GPL%20v3-blue.svg?style=for-the-badge&logo=gnu&logoColor=white)](LICENSE)
[![GitHub Discussions](https://img.shields.io/badge/Discussions-GitHub-181717.svg?style=for-the-badge&logo=github&logoColor=white)](https://github.com/hasanbeder/YouTubeTempo/discussions)
[![Contact](https://img.shields.io/badge/GitHub-@hasanbeder-1DA1F2.svg?style=for-the-badge&logo=github&logoColor=white)](https://github.com/hasanbeder)
[![X](https://img.shields.io/badge/X-@hasanbeder-000000.svg?style=for-the-badge&logo=x&logoColor=white)](https://x.com/hasanbeder)

</div>

---

<div align="center">
  <h3>Made with ❤️ by <a href="https://github.com/hasanbeder">Hasan Beder</a></h3>
  <p>⭐ <strong>Star this repo if YouTubeTempo saves you time!</strong></p>
</div>
