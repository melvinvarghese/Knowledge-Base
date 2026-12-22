---
title: "Adaptive Bitrate Streaming (HLS and DASH)"
tags:
  - streaming
  - abr
  - hls
  - mpeg-dash
  - video-tech
related:
  - "[[Video Codecs and Streaming Compression (H.264, HEVC, AV1)]]"
  - "[[Content Delivery Networks (CDNs) for Media Streaming]]"
  - "[[Over-the-Top (OTT) Platforms and FAST Channels]]"
  - "[[DRM, Watermarking, and Anti-Piracy Systems]]"
created: 2026-12-22
updated: 2026-12-22
---

# Adaptive Bitrate Streaming (HLS and DASH)

## Overview
**Adaptive Bitrate (ABR) streaming**—standardized primarily through Apple's **HLS** and ISO's **MPEG-DASH**—eliminates buffering stalls by dynamically switching video quality mid-playback as a viewer's network bandwidth fluctuates.

## Core Mechanics & Foundations
Rather than serving a single monolithic video file, an ABR packager transcodes the master into an **encoding ladder** of aligned quality tiers (e.g., 360p at 800 kbps up to 4K HDR at 18 Mbps) and slices each tier into short, 2–6 second **segments** (`.ts` or **CMAF** fragmented MP4) aligned on identical **IDR keyframes**. A lightweight text **manifest** (`.m3u8` for HLS, `.mpd` for DASH) lists all available tiers and segment URLs. The client player continuously measures download throughput and buffer occupancy, seamlessly requesting higher or lower bitrate segments on the fly.

## Modern Applications & Advanced Significance
**CMAF (Common Media Application Format)** unifies segment files so a single encoded asset can serve both HLS and DASH players, halving CDN cache storage. **Low-Latency HLS (LL-HLS)** and **Low-Latency DASH** use chunked transfer encoding to trim live sports and interactive streaming delay from 30 seconds down to 2–4 seconds.

## Real-World Impact & Systems
ABR over standard HTTP/HTTPS enabled video to scale across ordinary web infrastructure and congested cellular networks without specialized media servers.

## Key Terminology
- **ABR (Adaptive Bitrate)**: Client-driven streaming method switching resolution/bitrate tiers dynamically per network conditions.
- **HLS (HTTP Live Streaming)**: Apple-created ABR protocol using `.m3u8` playlists, dominant across iOS, macOS, and smart TVs.
- **MPEG-DASH**: Open international ABR standard using XML `.mpd` manifests and codec-agnostic segments.
- **Encoding Ladder**: Set of resolution-and-bitrate rungs prepared for adaptive playback across diverse devices.
- **CMAF**: Standardized fragmented-MP4 container allowing shared media segments for both HLS and DASH.

## References & Further Exploration
- [[Video Codecs and Streaming Compression (H.264, HEVC, AV1)]]
- [[Content Delivery Networks (CDNs) for Media Streaming]]
- [[Over-the-Top (OTT) Platforms and FAST Channels]]
- [[DRM, Watermarking, and Anti-Piracy Systems]]
