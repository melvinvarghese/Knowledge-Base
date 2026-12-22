---
title: "Phased-Array Antennas and Electronic Beam Steering"
tags:
  - phased-array
  - antennas
  - beamforming
  - radar
  - telecommunications
related:
  - "[[Radar Systems - Pulse-Doppler Detection and Phased-Array Beamforming]]"
  - "[[Cellular Networks - 5G NR Millimeter Wave and Massive MIMO Beamforming]]"
  - "[[Radio and Wireless Waves - Marconi and Hertzian Waves]]"
  - "[[Satellites and the Global Positioning System (GPS)]]"
created: 2026-12-22
updated: 2026-12-22
---

# Phased-Array Antennas and Electronic Beam Steering

## Overview
Conventional parabolic dish antennas must physically rotate on heavy gimbals to track moving targets or satellites—a slow, mechanically fragile bottleneck. Phased-array antennas replace moving parts with a flat grid of hundreds or thousands of tiny antenna elements, steering a focused radio beam electronically in microseconds via wave interference.

## Core Mechanics & Foundations
A phased array exploits **constructive and destructive wave interference**. By feeding each radiating patch or dipole element through a programmable **phase shifter** (or true-time-delay line for wide bandwidths), the array introduces a precise progressive phase gradient $\Delta\phi$ across the aperture. Wavefronts from all elements add constructively in the desired steering direction $\theta$ (where $\Delta\phi = \frac{2\pi d}{\lambda}\sin\theta$) while canceling in unwanted directions. Early Passive Electronically Scanned Arrays (PESAs) used one central transmitter feeding all phase shifters. Modern **Active Electronically Scanned Arrays (AESAs)** place miniature solid-state GaN/SiGe transmit-receive (T/R) modules directly behind every element, enabling simultaneous multi-beam formation, graceful degradation if individual elements fail, and ultra-fast beam hopping between tracking, communication, and jamming suppression.

## Modern Applications & Advanced Significance
In **SpaceX Starlink** user terminals ("Dishy"), a flat consumer-grade phased array of over a thousand PCB patch elements tracks fast-moving Low Earth Orbit satellites overhead and executes seamless handoffs in milliseconds without motors. Similarly, 5G millimeter-wave base stations use massive-MIMO phased arrays to overcome high path loss with razor-sharp spatial beams.

## Real-World Impact & Systems
Phased-array technology revolutionized naval and airborne AESA radar, satellite internet constellations, 5G urban backhaul, and automotive 77 GHz imaging radar for advanced driver-assistance systems.

## Key Terminology
- **Phased-Array Antenna**: Grid of antenna elements whose relative signal phases are controlled electronically to steer a directional beam.
- **Electronic Beam Steering**: Redirecting a radio beam's main lobe in microseconds without physical antenna movement.
- **Active Electronically Scanned Array**: Architecture (AESA) dedicating an independent transmit/receive amplifier and phase shifter to each array element.
- **Phase Shifter**: RF component introducing a controllable phase delay to an antenna element's signal.
- **Grating Lobe**: Unintended secondary radiation peak appearing if array element spacing exceeds roughly half a wavelength.

## References & Further Exploration
- [[Radar Systems - Pulse-Doppler Detection and Phased-Array Beamforming]]
- [[Cellular Networks - 5G NR Millimeter Wave and Massive MIMO Beamforming]]
- [[Radio and Wireless Waves - Marconi and Hertzian Waves]]
- [[Satellites and the Global Positioning System (GPS)]]
- Foundational scholarship and primary reference works in Science & Technology/Inventions & Computing
- Cross-disciplinary syntheses and contemporary analytical literature
