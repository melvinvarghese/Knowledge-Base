---
title: "Microlocal Analysis - Pseudodifferential Operators and Wavefront Sets"
tags:
  - mathematics
  - microlocal-analysis
  - partial-differential-equations
  - harmonic-analysis
  - differential-geometry
related:
  - "[[Fourier Analysis - Fourier Transform and Spectral Frequency Deconstruction]]"
  - "[[Differential Equations - Ordinary vs Partial Differential Systems]]"
  - "[[Differential Geometry - Curvature and Tensors]]"
created: 2026-12-22
updated: 2026-12-22
---

# Microlocal Analysis - Pseudodifferential Operators and Wavefront Sets

## Overview
Microlocal analysis studies singularities of functions and partial differential equations simultaneously in position space and frequency (cotangent) space. Developed by Lars Hörmander, Masaki Sato, and Louis Nirenberg, it explains how waves and singularities propagate along geometric rays.

## Core Mechanics & Foundations
A classical differential operator $P(x, D)$ acts locally, whereas a pseudodifferential operator ($\Psi$DO) generalizes this via the Fourier transform: $(Pu)(x) = \int e^{i x \cdot \xi} p(x, \xi) \hat{u}(\xi) \, d\xi$, where the symbol $p(x, \xi)$ satisfies asymptotic growth bounds in $\xi$. Symbols allow inverting elliptic operators modulo smooth errors by constructing a parametrix. To refine smoothness, the wavefront set $\operatorname{WF}(u) \subset T^*M \setminus 0$ records both the points $x$ where a distribution $u$ fails to be smooth and the cotangent directions $\xi$ in which its localized Fourier transform fails to decay rapidly. Hörmander's propagation of singularities theorem proves that for operators of real principal type, $\operatorname{WF}(u)$ is invariant under the Hamiltonian flow of the principal symbol.

## Modern Applications & Advanced Significance
Fourier Integral Operators (FIOs) extend $\Psi$DOs to phase functions $\phi(x, \xi)$ encoding canonical transformations on $T^*M$, providing exact parametrices for hyperbolic wave equations. Modern microlocal analysis underpins semiclassical analysis ($\hbar \to 0$ quantum-classical correspondence), scattering theory on asymptotically Euclidean or hyperbolic manifolds, and microlocal sheaf theory in symplectic topology.

## Real-World Impact & Systems
Microlocal analysis provides the mathematical foundation for medical CT and seismic imaging: the Radon transform and X-ray transform are Fourier Integral Operators whose wavefront-set calculus determines exactly which tissue boundaries or subsurface geological faults can be stably reconstructed from limited-angle measurements.

## Key Terminology
- **Pseudodifferential Operator**: An integral operator defined via a phase-space symbol, generalizing differential operators and their inverses.
- **Wavefront Set**: A subset of the cotangent bundle pinpointing both the spatial locations and frequency directions of singularities.
- **Principal Symbol**: The highest-order homogeneous term of an operator's symbol, governing ellipticity and wave propagation.
- **Parametrix**: An approximate inverse of a differential operator whose error is an infinitely smoothing operator.
- **Fourier Integral Operator**: A generalized oscillatory integral operator propagating singularities along symplectic canonical relations.

## References & Further Exploration
- [[Fourier Analysis - Fourier Transform and Spectral Frequency Deconstruction]]
- [[Differential Equations - Ordinary vs Partial Differential Systems]]
- [[Differential Geometry - Curvature and Tensors]]
- Foundational scholarship and primary reference works in Science & Technology/Mathematics & Logic
- Cross-disciplinary syntheses and contemporary analytical literature
