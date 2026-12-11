---
title: "Landauer's Principle - Thermodynamics of Information Erasure"
tags:
  - landauer-principle
  - thermodynamics
  - entropy
  - information-physics
  - computing
related:
  - "[[Thermodynamics - Entropy, Carnot Efficiency, and the Second Law]]"
  - "[[Information Theory - Shannon Entropy and Channel Capacity]]"
  - "[[Statistical Mechanics - Microcanonical, Canonical, and Grand Canonical Ensembles]]"
created: 2026-12-11
updated: 2026-12-11
---

# Landauer's Principle - Thermodynamics of Information Erasure

## Overview
Landauer's principle establishes that erasing one bit of information irreversibly in a computing system at temperature T must dissipate at least kB T ln(2) of heat.

## Core Mechanics & Foundations
Formulated by Rolf Landauer in 1961, the principle resolves the century-old Maxwell's Demon paradox by linking logical irreversibility to physical entropy increase. When a two-state memory bit (0 or 1) is reset to a single known state (0), its phase-space volume is compressed by a factor of two, reducing the information-bearing degrees of freedom's entropy by kB ln(2). By the Second Law of Thermodynamics, this entropy reduction must be compensated by releasing at least Q = kB T ln(2) of thermal energy into the surrounding heat bath.

## Modern Applications & Advanced Significance
Conversely, logically reversible operations—such as Toffoli or Fredkin gates that preserve a bijection between inputs and outputs—can in principle execute with arbitrarily low energy dissipation. Single-electron boxes, colloidal particles in optical double-well potentials, and nanomagnetic logic experiments have directly measured heat release approaching the Landauer limit at room temperature.

## Real-World Impact & Systems
While modern CMOS transistors still dissipate roughly 1,000 to 10,000 times more energy per switch than the Landauer bound (~3×10^-21 J at 300 K), Landauer's limit sets the ultimate thermodynamic floor for classical irreversible computation and motivates adiabatic and reversible superconducting architectures.

## Key Terminology
- **Landauer Limit**: The minimum theoretical thermal energy kB T ln(2) dissipated when erasing one bit of information at temperature T.
- **Maxwell's Demon**: A thought experiment seemingly violating the Second Law until the demon's own memory erasure cost is accounted for.
- **Logical Irreversibility**: A computation whose inputs cannot be uniquely reconstructed from its outputs, such as an AND gate or bit reset.
- **Reversible Computing**: A computational paradigm using bijective logic gates that avoid information erasure and its associated heat floor.
- **Phase-Space Compression**: The reduction in the number of accessible microscopic states of a physical memory register during a reset operation.
- **Boltzmann Constant (kB)**: The fundamental physical constant relating average kinetic energy of particles to thermodynamic temperature.

## References & Further Exploration
- [[Thermodynamics - Entropy, Carnot Efficiency, and the Second Law]]
- [[Information Theory - Shannon Entropy and Channel Capacity]]
- [[Statistical Mechanics - Microcanonical, Canonical, and Grand Canonical Ensembles]]
- Foundational scholarship and primary reference works in Science & Technology/Physics & Mechanics
- Cross-disciplinary syntheses and contemporary analytical literature
