# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.0.0] - 2026-12-08

### Added
- **Multi-Surface YouTube Support**: Full integration across regular Watch pages, YouTube Shorts, Embedded players (`youtube.com/embed` and `youtube-nocookie.com`), and Live streams.
- **Modern Tabbed Settings UI**: Isolated settings popup (`Speed`, `Audio`, `Tools`, `System`) with Quick Tools hover bar (`Cinema Mode`, `Screenshot`, `Speed-Adaptive Clarity`, `Podcast Mode`, `Live Rewind`, `Smart Silence Speed`), interactive **Reset Dial**, continuous multi-stop speed colour scale across readout/slider/Speed Trail, responsive compact/micro layouts, Remaining Time & Time Saved readouts, and selectable control effects (`Lively`, `Calm`, `Off`).
- **Advanced Speed & Navigation Workflows**:
  - **Turbo Mode** (hold key/pointer for temporary speed boost) and **Cumulative Seek**.
  - **Smart Review** (`Backspace`) for quick rewind-and-replay at a comprehension rate.
  - **Speed Trainer** for gradual automatic speed ramping, plus **Fixed Default Speed** and **Speed Magnet**.
  - **Live Rewind** for buffered rewinding on DVR-disabled live streams with one-click return to live.
  - **Music Normal Speed** (`1.00x` auto-detection) and **Shorts Auto-Next** toggle.
- **Studio Audio Engine**:
  - **Silence Skipper** (`Alt+K`) with real-time audio analysis and background-tab sleep mode.
  - **Vocal Clarity** and **Speed-Adaptive Clarity** above `1.25x`, including a quick-tools toggle with live **Standby** / **Active** indicator.
  - **10-Band Equalizer** with 12 presets (`Speech`, `Bass Boost`, `Ultra Bass` Sub-Bass/Club, `Treble Boost`, `Electronic`, `Rock`, `Classical`, `Vocal`, `Soft`, `Night`, `Podcast`, `Cinema`) and per-preset strength memory.
  - **Volume Boost** (up to `400%`), **Stereo Balance**, **Force Mono**, optional **Preserve Pitch** toggle for smooth slow playback (`< 1.00x`), **Stereo Width**, **Crossfeed**, calibrated **Room Reverb** (`Studio`, `Room`, `Hall`, `Stadium`), and **8D Orbit** (`2D` / `3D`).
- **Media & Performance Helpers**: **Podcast Mode** (`Alt+P`), **Cinema Mode**, one-click **Video Screenshot** (PNG download or clipboard copy), **Video Codec Mode** (`Auto`, `No AV1`, `H.264`), **High-Speed Performance Mode**, and cross-tab settings synchronization.

### Changed
- **Zero-Overhead Audio Bypass**: Rebuilt audio processing to stay completely inactive and bypassed when no audio feature is turned on, eliminating video startup latency and minimizing DOM/audio overhead.
- **Reliability & Auto-Updates**: Hardened YouTube navigation handling, Trusted Types compatibility, and added `@downloadURL`, `@updateURL`, and `YouTubeTempo.meta.js` for automatic userscript updates.

## [1.0.1] - 2025-10-09

### Removed
- **Volume Booster Feature**: The entire volume booster functionality has been completely removed from the script. This includes the associated audio processing logic (`AudioContext`, `GainNode`) and the "Volume Boost" slider in the settings panel.

### Fixed
- **Performance**: Resolved a significant performance issue that caused slow video start-up times. This delay was particularly noticeable when navigating from YouTube Shorts back to a regular video page, as the now-removed audio processing API was causing initialization latency.

## [1.0.0] - 2025-07-18

### Added
- Initial release of YouTubeTempo.
- Precision playback speed control buttons (Slower, Reset, Faster).
- Clickable speed indicator to open the settings menu.
- Fully customizable settings:
    - Speed Step, Min/Max Speed.
    - Customizable keyboard shortcuts.
    - Volume Booster.
    - Remaining time display toggle.
    - Click sound effects toggle.
- Collapsible sections within the settings menu for better organization.
- Support and project links in the settings menu.
