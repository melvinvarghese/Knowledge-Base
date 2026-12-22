---
title: "Laser Interferometry and Gravitational-Wave Detection (LIGO)"
tags:
  - interferometry
  - ligo
  - gravitational-waves
  - optics
  - instrumentation
related:
  - "[[Optical Fiber - Communicating with Light]]"
  - "[[Atomic Clocks - Cesium Hyperfine Transitions and Optical Lattice Timekeeping]]"
  - "[[Fast Fourier Transform (FFT) - Cooley-Tukey Divide-and-Conquer Spectrum Analysis]]"
  - "[[Cryogenic Electron Microscopy (Cryo-EM) and Direct Electron Detectors]]"
created: 2026-12-22
updated: 2026-12-22
---

# Laser Interferometry and Gravitational-Wave Detection (LIGO)

## Overview
A passing gravitational wave stretches one spatial axis while compressing the orthogonal axis by a fractional strain ($\Delta L / L$) of roughly $10^{-21}$—equivalent to measuring a shift one-thousandth the width of a proton over a 4-kilometer baseline. LIGO (Laser Interferometer Gravitational-Wave Observatory) achieves this sensitivity using ultra-stable laser interferometry and multi-stage seismic isolation.

## Core Mechanics & Foundations
At its core, LIGO is a giant **Michelson interferometer**: a 1064 nm Nd:YAG laser splits into two perpendicular 4-km ultra-high-vacuum arms, reflects off suspended fused-silica test-mass mirrors, and recombines at a beamsplitter held at a "dark fringe" via destructive interference. A gravitational wave alters the relative arm lengths, shifting optical phase so light leaks onto the output photodetector. To amplify this tiny phase shift, each arm incorporates a **Fabry-Perot resonant cavity** bouncing photons ~280 times, extending the effective optical path to ~1,120 km, alongside power-recycling and signal-recycling mirrors. Test masses hang from quadruple-stage fused-silica pendulum suspensions atop active hydraulic-and-piezo seismic isolation platforms, attenuating ground vibrations by 10+ orders of magnitude above 10 Hz.

## Modern Applications & Advanced Significance
At high frequencies, sensitivity hits **quantum shot noise** (photon counting fluctuations); LIGO injects "squeezed vacuum" quantum states into the dark port to suppress phase noise below the standard quantum limit. Matched-filtering pipelines correlate detector strain against general-relativity waveform templates in real time, triggering global multi-messenger telescope alerts within seconds.

## Real-World Impact & Systems
Since its landmark 2015 detection of colliding black holes (GW150914), the LIGO–Virgo–KAGRA network has opened gravitational-wave astronomy, confirming binary neutron star kilonova heavy-element synthesis and inspiring next-generation space interferometers like ESA/NASA's LISA.

## Key Terminology
- **Michelson Interferometer**: Optical instrument splitting coherent light along orthogonal paths to detect sub-wavelength phase differences upon recombination.
- **Fabry-Perot Cavity**: Resonant optical cavity formed by two facing mirrors that multiplies effective photon storage time and phase sensitivity.
- **Gravitational-Wave Strain**: Dimensionless fractional change in distance ($\Delta L / L$) induced by a passing spacetime metric perturbation.
- **Quantum Squeezed Light**: Engineered optical state reducing phase uncertainty at the expense of amplitude uncertainty to beat shot noise.
- **Matched Filtering**: Signal-processing technique correlating noisy strain data against precomputed relativistic template waveforms.

## References & Further Exploration
- [[Optical Fiber - Communicating with Light]]
- [[Atomic Clocks - Cesium Hyperfine Transitions and Optical Lattice Timekeeping]]
- [[Fast Fourier Transform (FFT) - Cooley-Tukey Divide-and-Conquer Spectrum Analysis]]
- [[Cryogenic Electron Microscopy (Cryo-EM) and Direct Electron Detectors]]
- Foundational scholarship and primary reference works in Science & Technology/Inventions & Computing
- Cross-disciplinary syntheses and contemporary analytical literature
