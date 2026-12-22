---
title: "Timecode, Genlock, and Multi-Camera Sync"
tags:
  - production-tech
  - timecode
  - genlock
  - multi-cam
  - post-production
related:
  - "[[Sports Broadcasting and Live Replay Systems]]"
  - "[[Location Sound Recording and Microphone Types]]"
  - "[[Film Editing, Montage, and Continuity]]"
  - "[[Television News and Live Broadcast Journalism]]"
created: 2026-12-22
updated: 2026-12-22
---

# Timecode, Genlock, and Multi-Camera Sync

## Overview
On multi-camera shoots and dual-system sound productions, **SMPTE timecode** and **genlock** keep every camera, audio recorder, and switcher locked to the exact same frame—preventing lip-sync drift and live-switching glitches.

## Core Mechanics & Foundations
**SMPTE Timecode** (`HH:MM:SS:FF`) stamps each frame with a unique numeric address. Crews run **Time-of-Day (TOD)** or **Record-Run** timecode; in **NTSC 29.97 fps** broadcast, **drop-frame (DF)** timecode skips two frame numbers every minute (except every 10th minute) to keep clock time aligned with real wall time without dropping actual video frames. While timecode labels frames, **genlock (generator lock)** or **tri-level sync** synchronizes the physical **pixel clock** and shutter phase across cameras so two cameras never drift by half a frame—essential for live broadcast switchers, **3D stereoscopic rigs**, and **LED volume walls**. Wireless **master clock** boxes (Tentacle Sync, Ambient, Deity) distribute continuous timecode over RF or Bluetooth.

## Modern Applications & Advanced Significance
IP broadcast facilities replace coaxial BNC genlock cables with **PTP (Precision Time Protocol / IEEE 1588)** over Ethernet, achieving sub-microsecond synchronization across entire studios.

## Real-World Impact & Systems
Reliable timecode and sync save hundreds of editorial hours in documentary, scripted, and live-event post-production, making instant multicam timeline assembly possible.

## Key Terminology
- **SMPTE Timecode**: Standardized `HH:MM:SS:FF` metadata address assigned to every video and audio frame.
- **Genlock**: Reference pulse synchronizing scan/shutter timing across multiple cameras and switchers.
- **Drop-Frame Timecode**: Labeling scheme for 29.97 fps video that skips frame numbers periodically to match wall-clock time.
- **Dual-System Sound**: Recording audio on a dedicated field recorder separately from the camera, synced via timecode or slate.
- **Jam Sync**: Briefly cabling a secondary device to a master timecode generator to align internal clocks.

## References & Further Exploration
- [[Sports Broadcasting and Live Replay Systems]]
- [[Location Sound Recording and Microphone Types]]
- [[Film Editing, Montage, and Continuity]]
- [[Television News and Live Broadcast Journalism]]
