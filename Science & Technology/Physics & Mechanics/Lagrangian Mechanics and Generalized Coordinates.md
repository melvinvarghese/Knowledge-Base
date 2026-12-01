---
title: "Lagrangian Mechanics and Generalized Coordinates"
tags:
  - physics
  - classical-mechanics
  - calculus-of-variations
  - analytical-mechanics
  - dynamics
related:
  - "[[Calculus of Variations - Euler-Lagrange Equations and Action Principle]]"
  - "[[Hamiltonian Systems and Symplectic Geometry]]"
  - "[[Newton's Three Laws of Motion - The Foundation of Mechanics]]"
created: 2026-12-01
updated: 2026-12-01
---

# Lagrangian Mechanics and Generalized Coordinates

## Overview
Lagrangian mechanics reformulates Newtonian dynamics using scalar kinetic and potential energies in arbitrary generalized coordinates, eliminating unknown constraint forces and exposing conservation laws directly.

## Core Mechanics & Foundations
Developed by Joseph-Louis Lagrange in 1788, the formalism replaces vector force diagrams with a single scalar Lagrangian L = T - V (kinetic minus potential energy) expressed in independent generalized coordinates q_i matching the system's true degrees of freedom. Applying Hamilton's Principle of Stationary Action—requiring the time integral of L between fixed endpoints to be stationary under virtual variations—yields the second-order Euler-Lagrange equations of motion. Because coordinates are chosen to satisfy holonomic constraints automatically (such as a bead sliding on a wire or a double pendulum), internal normal and tension constraint forces drop out completely.

## Modern Applications & Advanced Significance
Coordinate invariance gives Lagrangian mechanics extraordinary flexibility: transforming between Cartesian, spherical, rotating, or curvilinear coordinates leaves the form of the Euler-Lagrange equations completely unchanged. Whenever a coordinate fails to appear explicitly in L (a cyclic or ignorable coordinate), its conjugate generalized momentum is automatically conserved, foreshadowing Noether's theorem. Extensions using Lagrange multipliers recover explicit constraint forces when needed, and transitioning via a Legendre transform leads straight to Hamiltonian phase space and Feynman's path-integral quantum mechanics.

## Real-World Impact & Systems
Robotics engineers rely on recursive Lagrangian formulations to compute torque commands for articulated multi-joint manipulator arms, quadrupeds, and humanoid walkers. Aerospace guidance, molecular dynamics force fields, and continuum field theories alike build directly on Lagrangian action principles.

## Key Terminology
- **Lagrangian Function**: Scalar difference between a physical system's kinetic energy and potential energy expressed in generalized coordinates
- **Generalized Coordinates**: Minimal set of independent configuration variables uniquely specifying a constrained mechanical system's state
- **Principle of Stationary Action**: Variational rule stating physical trajectories make the time integral of the Lagrangian stationary to first order
- **Euler-Lagrange Equations**: System of second-order differential equations generated from the action integral governing coordinate evolution
- **Holonomic Constraint**: Geometric restriction expressible as an algebraic equation relating coordinates and time, reducing degrees of freedom
- **Cyclic Coordinate**: Generalized coordinate absent from the Lagrangian, immediately guaranteeing conservation of its conjugate momentum

## References & Further Exploration
- [[Calculus of Variations - Euler-Lagrange Equations and Action Principle]]
- [[Hamiltonian Systems and Symplectic Geometry]]
- [[Newton's Three Laws of Motion - The Foundation of Mechanics]]
- Foundational scholarship and primary reference works in Science & Technology/Physics & Mechanics
- Cross-disciplinary syntheses and contemporary analytical literature
