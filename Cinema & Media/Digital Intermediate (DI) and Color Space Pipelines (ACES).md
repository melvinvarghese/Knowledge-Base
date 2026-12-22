---
title: "Digital Intermediate (DI) and Color Space Pipelines (ACES)"
tags:
  - digital-intermediate
  - aces
  - color-management
  - post-production
  - pipeline
related:
  - "[[Color Grading and Cinematography]]"
  - "[[Digital Cinema Sensors, Dynamic Range, and RAW]]"
  - "[[HDR Video Standards (Dolby Vision, HDR10, HLG)]]"
created: 2026-12-22
updated: 2026-12-22
---

# Digital Intermediate (DI) and Color Space Pipelines (ACES)

## Overview
Modern productions capture footage across dozens of camera types, VFX renderers, and archival sources, yet must deliver unified masters for theatrical projectors, HDR televisions, and mobile screens. The Digital Intermediate (DI) and standardized color pipelines like ACES ensure color fidelity from sensor to screen.

## Core Mechanics & Foundations
Introduced in the early 2000s, the **Digital Intermediate (DI)** replaced photochemical answer-printing by digitizing film or camera RAW files for digital color grading and mastering. As camera sensors diversified, the Academy of Motion Picture Arts and Sciences developed **ACES (Academy Color Encoding System)**—a free, scene-referred, ultra-wide color space. ACES converts disparate camera gamuts via **Input Device Transforms (IDTs)** into a common linear working space, applies artistic grades, and renders display-specific masters through **Output Device Transforms (ODTs)**.

## Modern Applications & Advanced Significance
ACES 2.0 and OpenColorIO (OCIO) unify VFX studios, DI suites, and editorial timelines so compositors view the exact same color rendering as colorists. From a single graded **Digital Source Master (DSM)**, finishing houses generate encrypted theatrical DCPs (P3-D65), Dolby Vision HDR1000 masters, and Rec. 709 broadcast files without re-grading from scratch.

## Real-World Impact & Systems
Standardized color management prevents catastrophic color shifts between VFX vendors and DI theaters, safeguarding cinematographic intent across global exhibition ecosystems.

## Key Terminology
- **Digital Intermediate (DI)**: The post-production process of digitally color-grading and mastering a motion picture.
- **ACES**: The Academy Color Encoding System, an industry-standard wide-gamut color management framework.
- **IDT / ODT**: Input and Output Device Transforms mapping specific cameras into ACES and out to target displays.
- **Scene-referred**: Color data representing light values as captured in the physical scene prior to display tone-mapping.
- **Rec. 709 / P3**: Standardized color gamuts used respectively for HDTV broadcast and digital cinema projection.

## References & Further Exploration
- [[Color Grading and Cinematography]]
- [[Digital Cinema Sensors, Dynamic Range, and RAW]]
- [[HDR Video Standards (Dolby Vision, HDR10, HLG)]]
