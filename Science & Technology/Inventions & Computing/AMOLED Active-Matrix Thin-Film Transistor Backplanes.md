---
title: "AMOLED Active-Matrix Thin-Film Transistor Backplanes"
tags:
  - hardware
  - displays
  - electronics
  - semiconductors
  - inventions
related:
  - "[[Organic Light-Emitting Diodes (OLED) and Electroluminescence]]"
  - "[[Liquid Crystal Displays (LCD) and Polarized Molecular Alignment]]"
  - "[[The Transistor - The Bipolar Junction and Field-Effect Semiconductor]]"
  - "[[Photolithography and EUV Semiconductor Fabrication - Sub-Nanometer Patterning]]"
created: 2026-12-22
updated: 2026-12-22
---

# AMOLED Active-Matrix Thin-Film Transistor Backplanes

## Overview
Active-matrix organic light-emitting diode (AMOLED) displays pair self-emissive organic pixels with a dense thin-film transistor (TFT) backplane that supplies continuous, individually regulated drive current to every subpixel.

## Core Mechanics & Foundations
Unlike passive-matrix screens that pulse entire rows briefly, AMOLED pixels emit light throughout the entire frame using at least a 2T1C (two-transistor, one-capacitor) circuit—and typically 7T1C in modern smartphones—hidden beneath each subpixel. During row selection, a switching TFT charges a storage capacitor to the data-line voltage; once the row deselects, the capacitor holds the gate voltage of a driving TFT, metering steady current from the power rail through the OLED stack. Because current-driven OLEDs amplify tiny threshold-voltage variations across silicon grains, LTPS (low-temperature polycrystalline silicon) and LTPO (low-temperature polycrystalline oxide) backplanes combine fast-switching polysilicon with ultra-low-leakage IGZO oxide transistors, enabling dynamic refresh rates from 1 Hz to 120 Hz without flicker.

## Modern Applications & Advanced Significance
Micro-OLED-on-silicon (OLEDoS) backplanes fabricated on CMOS wafers pack over 3,000 pixels per inch for spatial-computing headsets, while tandem two-stack OLED architectures double luminance and halve burn-in.

## Real-World Impact & Systems
True per-pixel black levels, sub-millisecond response times, and flexible polyimide substrates made AMOLEDs the dominant display technology for smartphones, wearables, and foldable devices.

## Key Terminology
- **AMOLED**: Active-matrix OLED architecture integrating a dedicated TFT current-control circuit at every subpixel.
- **LTPO**: Hybrid backplane combining fast LTPS and low-leakage IGZO oxide transistors for variable refresh rates.
- **Storage Capacitor**: Pixel-level capacitor holding gate voltage on the driving TFT between display refresh scans.
- **Threshold Voltage Compensation**: Multi-transistor pixel circuit canceling TFT manufacturing variations to prevent mura unevenness.
- **IGZO**: Indium gallium zinc oxide semiconductor offering ultra-low off-state leakage current.

## References & Further Exploration
- [[Organic Light-Emitting Diodes (OLED) and Electroluminescence]]
- [[Liquid Crystal Displays (LCD) and Polarized Molecular Alignment]]
- [[The Transistor - The Bipolar Junction and Field-Effect Semiconductor]]
- [[Photolithography and EUV Semiconductor Fabrication - Sub-Nanometer Patterning]]
- Foundational scholarship and primary reference works in Science & Technology/Inventions & Computing
- Cross-disciplinary syntheses and contemporary analytical literature
