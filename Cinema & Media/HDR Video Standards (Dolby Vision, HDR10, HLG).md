---
title: "HDR Video Standards (Dolby Vision, HDR10, HLG)"
tags:
  - video-tech
  - hdr
  - dolby-vision
  - color-science
  - broadcasting
related:
  - "[[Color Grading and Cinematography]]"
  - "[[Digital Cinema Sensors, Dynamic Range, and RAW]]"
  - "[[Video Codecs and Streaming Compression (H.264, HEVC, AV1)]]"
  - "[[Digital Cinema Projection and DCP Standards]]"
created: 2026-12-22
updated: 2026-12-22
---

# HDR Video Standards (Dolby Vision, HDR10, HLG)

## Overview
**High Dynamic Range (HDR)** video expands peak luminance, shadow depth, and color gamut (**Rec. 2020** / **P3-D65**) far beyond legacy **Standard Dynamic Range (SDR)** television, delivering lifelike specular highlights and richer tonal gradients.

## Core Mechanics & Foundations
Legacy SDR (Rec. 709) was built for dim CRT tubes capped at 100 nits (cd/m²) and 8-bit gamma. HDR requires **10-bit or 12-bit** encoding and a new **transfer function (EOTF)**: **PQ (Perceptual Quantizer / SMPTE ST 2084)** maps absolute brightness from 0.0005 to 10,000 nits, while **HLG (Hybrid Log-Gamma)**—co-developed by BBC and NHK—combines a backward-compatible SDR gamma curve in shadows with a logarithmic curve for highlights, ideal for live broadcast TV. **HDR10** is the open 10-bit PQ baseline using **static metadata** (one brightness ceiling for the whole movie), whereas **Dolby Vision** and **HDR10+** attach **dynamic metadata** (scene-by-scene or frame-by-frame **tone-mapping** instructions) so dimmer TVs preserve highlight detail without crushing shadows.

## Modern Applications & Advanced Significance
Streaming services, UHD Blu-ray, and OLED/Mini-LED displays have made HDR10 and Dolby Vision standard for scripted series and sports, while colorists grade separate HDR and SDR trims.

## Real-World Impact & Systems
HDR arguably improved perceived image realism more than the jump from HD to 4K resolution, transforming both consumer TVs and live broadcast workflows.

## Key Terminology
- **Nits (cd/m²)**: Unit of luminance measuring display brightness; SDR targets 100 nits while HDR masters reach 1,000–4,000 nits.
- **PQ (Perceptual Quantizer)**: Absolute electro-optical transfer function (ST 2084) modeling human contrast sensitivity across 0–10,000 nits.
- **HLG (Hybrid Log-Gamma)**: Relative HDR curve backward-compatible with SDR televisions, favored for live sports and news.
- **Dynamic Metadata**: Frame- or scene-level brightness descriptors guiding displays during tone mapping.
- **Tone Mapping**: Algorithmic compression of an HDR master's luminance range to fit a display's physical peak brightness.

## References & Further Exploration
- [[Color Grading and Cinematography]]
- [[Digital Cinema Sensors, Dynamic Range, and RAW]]
- [[Video Codecs and Streaming Compression (H.264, HEVC, AV1)]]
- [[Digital Cinema Projection and DCP Standards]]
