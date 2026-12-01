---
title: "Continuum Mechanics - Cauchy Stress Tensor and Strain"
tags:
  - physics
  - continuum-mechanics
  - solid-mechanics
  - tensors
  - engineering-physics
related:
  - "[[Hooke's Law and Harmonic Oscillators]]"
  - "[[Fluid Dynamics - Navier-Stokes Equations and Turbulence]]"
  - "[[Differential Geometry - Curvature and Tensors]]"
created: 2026-12-01
updated: 2026-12-01
---

# Continuum Mechanics - Cauchy Stress Tensor and Strain

## Overview
Continuum mechanics models deformable solids and flowing fluids as continuous matter fields, using the Cauchy stress tensor and strain tensor to relate internal forces to local shape changes.

## Core Mechanics & Foundations
Rather than tracking individual atoms, continuum mechanics defines a representative volume element large enough to average molecular fluctuations yet small compared to macroscopic gradients. Internal contact forces acting across any imaginary cut plane with unit normal n are mapped linearly by Augustin-Louis Cauchy's second-order stress tensor sigma, yielding traction vector t = sigma n. Conservation of angular momentum forces the Cauchy stress tensor to be symmetric in classical non-polar materials, reducing nine components to three normal stresses and three shear stresses.

## Modern Applications & Advanced Significance
Geometric deformation is captured independently by the strain tensor, measuring relative stretching and angular distortion of material line elements, distinguishing small-strain linearized elasticity from finite-strain Green-Lagrange and Eulerian formulations. Constitutive laws bridge stress and strain for specific materials: isotropic Hookean solids depend on just two Lame parameters (or Young's modulus and Poisson's ratio), while Newtonian fluids relate stress linearly to strain rate via viscosity. Diagonalizing the Cauchy tensor identifies principal stresses and principal planes free of shear, forming the basis of Mohr's circle and von Mises yield failure criteria.

## Real-World Impact & Systems
Stress-strain tensor mechanics governs civil bridge design, earthquake fault slip modeling, aerospace composite wing failure prediction, tire rubber hyperelasticity, and computational finite-element structural solvers.

## Key Terminology
- **Cauchy Stress Tensor**: Symmetric second-order tensor mapping any surface normal vector to the internal force per unit area acting across that plane
- **Strain Tensor**: Symmetric tensor quantifying local relative elongation and angular shear deformation within a continuous body
- **Principal Stress**: Eigenvalues of the Cauchy stress tensor acting strictly normal to principal planes with zero shear stress
- **Constitutive Equation**: Material-specific law relating internal stress to strain, strain rate, and thermodynamic state
- **Poisson's Ratio**: Dimensionless ratio of transverse contraction strain to axial extension strain under uniaxial loading
- **Von Mises Yield Criterion**: Distortion-energy threshold predicting when ductile metals transition from elastic recovery to permanent plastic yielding

## References & Further Exploration
- [[Hooke's Law and Harmonic Oscillators]]
- [[Fluid Dynamics - Navier-Stokes Equations and Turbulence]]
- [[Differential Geometry - Curvature and Tensors]]
- Foundational scholarship and primary reference works in Science & Technology/Physics & Mechanics
- Cross-disciplinary syntheses and contemporary analytical literature
