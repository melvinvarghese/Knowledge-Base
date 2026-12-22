---
title: "Froude Number, Reynolds Number, and Dimensional Similitude"
tags:
  - physics
  - fluid-dynamics
  - mechanics
  - engineering
  - dimensional-analysis
related:
  - "[[Fluid Dynamics - Navier-Stokes Equations and Turbulence]]"
  - "[[Boundary Layer Theory and Aerodynamic Flow Separation]]"
  - "[[Bernoulli's Principle - Fluid Dynamics and Airplane Wings]]"
created: 2026-12-22
updated: 2026-12-22
---

# Froude Number, Reynolds Number, and Dimensional Similitude

## Overview
Dimensionless numbers such as the Reynolds and Froude numbers collapse complex fluid equations into ratios of competing physical forces. They enable engineers to predict full-scale aerodynamic and hydrodynamic behavior from scaled laboratory models via dynamic similitude.

## Core Mechanics & Foundations
By the Buckingham Pi theorem, any physically meaningful relationship among n dimensional variables involving k fundamental units reduces to n - k independent dimensionless groups. Nondimensionalizing the Navier-Stokes equations naturally yields the Reynolds number—the ratio of inertial forces to viscous forces—which governs the transition from smooth laminar flow to chaotic turbulence. In free-surface flows with gravity waves, the Froude number compares flow inertia to gravitational restoring forces, separating subcritical tranquil flow from supercritical shooting flow.

## Modern Applications & Advanced Significance
Achieving complete dynamic similitude between a small scale model and a full-scale prototype requires matching all governing dimensionless groups simultaneously, which is often impossible in a single fluid. For example, ship-hull testing in towing tanks matches the Froude number to scale wave-making drag accurately, then applies empirical viscous corrections for the mismatched Reynolds number. High-speed aerodynamics similarly pairs Reynolds number with the Mach number (ratio of flow speed to sound speed) using pressurized cryogenic wind tunnels.

## Real-World Impact & Systems
Naval architects design container ship hulls, yacht keels, and spillway dams using Froude-scaled towing tanks and hydraulic flumes. Aerospace engineers test scaled aircraft wings and turbine blades across Reynolds and Mach regimes to validate computational fluid dynamics turbulence models. Chemical engineers size industrial mixers, pipelines, and microreactors using Reynolds, Prandtl, and Peclet numbers to preserve heat and mass transfer rates.

## Key Terminology
- **Reynolds Number**: The dimensionless ratio of inertial forces to viscous forces in a fluid flow.
- **Froude Number**: The dimensionless ratio of flow inertia to gravitational force, governing free-surface waves and open-channel flow.
- **Buckingham Pi Theorem**: A dimensional analysis theorem stating physical laws reduce to relationships among dimensionless Pi groups.
- **Dynamic Similitude**: The condition where model and full-scale prototype share identical dimensionless force ratios and flow geometry.
- **Mach Number**: The ratio of flow speed to the local speed of sound, governing compressibility effects.
- **Subcritical Flow**: Open-channel flow with Froude number below unity, allowing surface waves to propagate upstream.

## References & Further Exploration
- [[Fluid Dynamics - Navier-Stokes Equations and Turbulence]]
- [[Boundary Layer Theory and Aerodynamic Flow Separation]]
- [[Bernoulli's Principle - Fluid Dynamics and Airplane Wings]]
- Foundational scholarship and primary reference works in Science & Technology/Physics & Mechanics
- Cross-disciplinary syntheses and contemporary analytical literature
