---
title: "Satellite Newsgathering and Live Uplink Systems"
tags:
  - broadcasting
  - satellite
  - eng
  - live-tv
  - telecommunications
related:
  - "[[Television News and Live Broadcast Journalism]]"
  - "[[Sports Broadcasting and Live Replay Systems]]"
  - "[[Timecode, Genlock, and Multi-Camera Sync]]"
  - "[[War Correspondence and Conflict Reporting]]"
created: 2026-12-22
updated: 2026-12-22
---

# Satellite Newsgathering and Live Uplink Systems

## Overview
**Satellite Newsgathering (SNG)** and modern **IP cellular bonding** enable field crews to transmit live broadcast-quality video and audio from virtually any location on Earth back to studio control rooms in real time.

## Core Mechanics & Foundations
Before satellites, live remotes required line-of-sight **microwave vans** relaying signals to hilltop towers. **SNG trucks** and portable **flyaway** dishes solved geographic limits by encoding baseband SDI video (MPEG-2/H.264), modulating it onto **Ku-band** or **Ka-band** radio frequencies, and beaming it to geostationary satellites 35,786 km above the equator—introducing ~250–500 ms of round-trip latency that causes characteristic anchor-reporter pauses. Today, **cellular bonding backpacks** (LiveU, Dejero, TVU) split an HEVC video stream across 6–12 simultaneous SIM cards (4G/5G), Wi-Fi, and **LEO satellite** terminals (such as Starlink), dynamically reassembling packets with forward error correction.

## Modern Applications & Advanced Significance
Broadcasters increasingly deploy **cloud-based IP ingest** and **SRT (Secure Reliable Transport)** or **RIST** protocols over public internet connections, replacing $200,000 satellite trucks with a single camera operator carrying a 1.5 kg backpack.

## Real-World Impact & Systems
Dramatically lower uplink costs allow local stations and freelance war correspondents to go live from disaster zones, protests, and rural regions where traditional SNG trucks could never reach.

## Key Terminology
- **SNG (Satellite Newsgathering)**: Live field video transmission via geostationary or low-Earth-orbit satellite uplinks.
- **Cellular Bonding**: Splitting and multiplexing live video packets across multiple wireless carrier networks simultaneously.
- **IFB (Interruptible Foldback)**: Single-ear earpiece carrying studio program audio and director cues to an on-air field reporter.
- **Mix-Minus**: Audio feed returning studio voices to a remote guest *minus* their own delayed voice to prevent echo.
- **SRT (Secure Reliable Transport)**: Open-source, low-latency IP video streaming protocol resistant to packet loss.

## References & Further Exploration
- [[Television News and Live Broadcast Journalism]]
- [[Sports Broadcasting and Live Replay Systems]]
- [[Timecode, Genlock, and Multi-Camera Sync]]
- [[War Correspondence and Conflict Reporting]]
