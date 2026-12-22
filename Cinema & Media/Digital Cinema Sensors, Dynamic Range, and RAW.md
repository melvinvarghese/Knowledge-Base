---
title: "Digital Cinema Sensors, Dynamic Range, and RAW"
tags:
  - cinema-tech
  - sensors
  - dynamic-range
  - raw-video
  - cinematography
related:
  - "[[Color Grading and Cinematography]]"
  - "[[Frame Rates, Shutter Angle, and Motion Blur]]"
  - "[[Anamorphic vs Spherical Lenses]]"
  - "[[HDR Video Standards (Dolby Vision, HDR10, HLG)]]"
created: 2026-12-22
updated: 2026-12-22
---

# Digital Cinema Sensors, Dynamic Range, and RAW

## Overview
Modern **digital cinema cameras** replace photochemical silver-halide emulsion with **CMOS image sensors**, capturing light across wide **dynamic range** in **Log** or **RAW** formats built for flexible post-production grading.

## Core Mechanics & Foundations
Most cinema sensors use a **Bayer color filter array** (repeating 2×2 grids of red, two green, and blue photosites) requiring **debayering** into full RGB pixels. Key performance metrics include **dynamic range** (measured in **stops**—modern sensors like ARRI Alexa 35 reach 15–17 stops, preserving simultaneous detail in sunlit clouds and deep shadows), **dual-native ISO** (two clean analog gain circuits for daylight and low-light shoots), and readout architecture (**rolling shutter**, which scans line-by-line and risks skew/jello on fast pans, versus **global shutter**, which exposes all pixels simultaneously). Recording **RAW** (REDcode, ARRIRAW, Blackmagic RAW) preserves minimally processed sensor data, whereas **Log** gamma curves (LogC, S-Log3) pack wide tonal latitude into 10–12-bit compressed codecs.

## Modern Applications & Advanced Significance
Large-format sensors (VistaVision/Full-Frame 36×24mm and 65mm digital) coexist with Super 35, while **in-camera ACES** color pipelines and **cloud camera-to-cloud (C2C)** proxies stream dailies directly from set to editors.

## Real-World Impact & Systems
High-latitude digital sensors transformed set lighting—allowing natural-light shooting at night—while making color science and RAW pipeline management central to modern cinematography.

## Key Terminology
- **Dynamic Range**: Ratio between the brightest highlight and darkest shadow a sensor can capture without clipping, measured in stops.
- **Bayer Pattern**: Mosaic of red, green, and blue micro-filters over photosites requiring mathematical debayering.
- **RAW Video**: Unbaked sensor data preserving maximum bit depth, white-balance flexibility, and exposure latitude.
- **Log Gamma**: Logarithmic tone curve compressing wide sensor dynamic range into standard video bit depths for grading.
- **Global vs. Rolling Shutter**: Simultaneous full-sensor exposure versus sequential line-by-line readout.

## References & Further Exploration
- [[Color Grading and Cinematography]]
- [[Frame Rates, Shutter Angle, and Motion Blur]]
- [[Anamorphic vs Spherical Lenses]]
- [[HDR Video Standards (Dolby Vision, HDR10, HLG)]]
