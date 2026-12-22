---
title: "Video Codecs and Streaming Compression (H.264, HEVC, AV1)"
tags:
  - video-tech
  - codecs
  - compression
  - streaming
  - encoding
related:
  - "[[Adaptive Bitrate Streaming (HLS and DASH)]]"
  - "[[Content Delivery Networks (CDNs) for Media Streaming]]"
  - "[[HDR Video Standards (Dolby Vision, HDR10, HLG)]]"
  - "[[Digital Cinema Projection and DCP Standards]]"
created: 2026-12-22
updated: 2026-12-22
---

# Video Codecs and Streaming Compression (H.264, HEVC, AV1)

## Overview
Uncompressed 4K 10-bit video requires over 12 Gbps of bandwidth—far exceeding consumer networks. **Video codecs** (**H.264/AVC**, **H.265/HEVC**, **AV1**, and **VVC**) compress raw frames by orders of magnitude while preserving perceptual visual fidelity.

## Core Mechanics & Foundations
Modern lossy codecs exploit **spatial redundancy** (within a single frame via **DCT/transform coding** and **intra-prediction**) and **temporal redundancy** (across consecutive frames via **motion estimation** and **inter-frame prediction**). Streams alternate **I-frames** (complete keyframes), **P-frames** (predicted from prior frames), and **B-frames** (bidirectionally predicted) inside a **Group of Pictures (GOP)**. **H.264 (AVC)** remains the universal compatibility baseline; **H.265 (HEVC)** roughly halves bitrate at equal quality (supporting 10-bit HDR and 4K/8K) but faces fragmented patent pools; **AV1** (developed by the Alliance for Open Media) achieves ~30% better compression than HEVC royalty-free.

## Modern Applications & Advanced Significance
Streaming platforms now use **per-title** and **per-shot encoding**—analyzing scene complexity (film grain, fast action vs. static animation) with perceptual metrics like **VMAF** to assign optimal bitrates. Hardware encode/decode silicon in Apple Silicon, Intel, and mobile SoCs makes AV1 and HEVC power-efficient.

## Real-World Impact & Systems
Codec efficiency directly governs global internet bandwidth, CDN egress costs, battery life on mobile devices, and whether rural connections can stream crisp 4K HDR video.

## Key Terminology
- **Codec (Coder-Decoder)**: Algorithmic specification for compressing and decompressing digital video or audio.
- **GOP (Group of Pictures)**: Sequence of I-, P-, and B-frames between consecutive full keyframes.
- **Chroma Subsampling (4:2:0)**: Reducing color resolution relative to luminance to save bandwidth without noticeable sharpness loss.
- **VMAF**: Netflix-developed perceptual video quality metric correlating closely with human visual scoring.
- **Intra-Frame vs. Inter-Frame**: Compression within one frame (ProRes, DNxHR) versus across multiple frames (H.264, AV1).

## References & Further Exploration
- [[Adaptive Bitrate Streaming (HLS and DASH)]]
- [[Content Delivery Networks (CDNs) for Media Streaming]]
- [[HDR Video Standards (Dolby Vision, HDR10, HLG)]]
- [[Digital Cinema Projection and DCP Standards]]
