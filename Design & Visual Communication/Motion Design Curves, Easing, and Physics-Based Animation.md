---
title: "Motion Design Curves, Easing, and Physics-Based Animation"
tags:
  - motion-design
  - animation
  - easing
  - ui-motion
  - interaction-design
related:
  - "[[Animation Principles and Motion Graphics]]"
  - "[[Microinteractions and State Transitions]]"
  - "[[Motion Sickness, Reduced Motion, and Vestibular Safety]]"
created: 2026-12-22
updated: 2026-12-22
---

# Motion Design Curves, Easing, and Physics-Based Animation

## Overview
In motion graphics and UI animation, **timing and spacing**—governed by **easing curves** and **spring physics**—determine whether movement feels lifeless and robotic or responsive, organic, and physically grounded.

## Core Mechanics & Foundations
Linear interpolation moves at constant velocity, which looks unnatural because real objects possess mass and friction. Designers sculpt velocity using **cubic-Bézier curves** (`cubic-bezier(x1, y1, x2, y2)`): **ease-out** starts fast and decelerates smoothly (ideal for elements entering the screen), **ease-in** accelerates out of frame (for exits), and **ease-in-out** handles on-screen state shifts. Increasingly, UI systems replace fixed-duration Bézier curves with **spring physics** (`stiffness`, `damping`, `mass`), which preserve initial gesture velocity and remain smoothly interruptible.

## Modern Applications & Advanced Significance
Modern web and app frameworks (Framer Motion, SwiftUI, GSAP, Remotion) expose spring parameters and **choreographed stagger offsets** directly in code, synchronizing motion tokens with design systems.

## Real-World Impact & Systems
Thoughtful easing reduces cognitive friction, clarifies spatial continuity between interface states, and imbues digital products with unmistakable tactile polish.

## Key Terminology
- **Cubic-Bézier Curve**: A mathematical spline mapping animation progress over time via four control-point coordinates.
- **Ease-Out**: An animation curve starting briskly and settling gently, creating responsive UI entrances.
- **Spring Physics**: Simulation-driven motion defined by tension, friction, and mass rather than rigid duration.
- **Interruptibility**: A spring animation's ability to smoothly redirect mid-flight when a user changes input.
- **Graph Editor**: A timeline interface plotting value-versus-time and velocity curves for precision keyframe tuning.

## References & Further Exploration
- [[Animation Principles and Motion Graphics]]
- [[Microinteractions and State Transitions]]
- [[Motion Sickness, Reduced Motion, and Vestibular Safety]]
