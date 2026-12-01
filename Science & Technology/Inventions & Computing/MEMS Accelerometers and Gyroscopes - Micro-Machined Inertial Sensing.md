---
title: "MEMS Accelerometers and Gyroscopes - Micro-Machined Inertial Sensing"
tags:
  - computing
  - hardware
  - mems
  - sensors
  - physics
  - robotics
related:
  - "[[The Integrated Circuit and Silicon Microchips]]"
  - "[[Robotics and Autonomous Navigation - SLAM Algorithms]]"
  - "[[Drones and Quadcopter Flight Mechanics]]"
  - "[[Satellites and the Global Positioning System (GPS)]]"
created: 2026-12-01
updated: 2026-12-01
---

# MEMS Accelerometers and Gyroscopes - Micro-Machined Inertial Sensing

## Overview
Micro-Electro-Mechanical Systems (MEMS) etch microscopic vibrating silicon springs, proof masses, and comb capacitors directly onto semiconductor chips to measure linear acceleration and angular rotation inside pocket-sized devices.

## Core Mechanics & Foundations
A MEMS accelerometer suspends a tiny micro-machined silicon proof mass on compliant etched flexures between stationary interdigitated comb electrodes. Linear acceleration deflects the mass by Newton's second law (F = ma), shifting nanometer-scale air gaps between moving and fixed fingers and altering differential capacitance measured down to attofarad sensitivity by on-chip CMOS readout circuits.

## Modern Applications & Advanced Significance
MEMS gyroscopes measure angular rotation rate without heavy spinning flywheels by exploiting the Coriolis effect. Electrostatic actuators drive an internal silicon mass into continuous high-frequency in-plane resonance; whenever the chip rotates around an orthogonal axis, the oscillating mass experiences a perpendicular Coriolis apparent force proportional to angular velocity, inducing out-of-plane capacitive deflection across sense electrodes.

## Real-World Impact & Systems
Costing cents per unit, six-axis and nine-axis MEMS inertial measurement units trigger automotive airbag deployment within milliseconds, orient smartphone screens, stabilize camera gimbals and quadcopter drones, and bridge GPS outages during dead-reckoning navigation.

## Key Terminology
- **MEMS**: Micro-Electro-Mechanical Systems integrating micrometer-scale moving silicon structures alongside microelectronics
- **Proof Mass**: Micro-machined suspended silicon inertial block whose displacement senses linear acceleration or rotation
- **Differential Capacitance**: Push-pull capacitive plate sensing converting sub-nanometer mass deflections into clean voltage signals
- **Coriolis Effect**: Apparent perpendicular inertial deflection experienced by a vibrating proof mass inside a rotating reference frame
- **Inertial Measurement Unit**: Multi-axis sensor module fusing 3-axis accelerometers, 3-axis gyroscopes, and often magnetometers
- **Zero-Rate Bias Drift**: Slow integration error accumulation in MEMS gyroscopes requiring Kalman-filter fusion with GPS or vision

## References & Further Exploration
- [[The Integrated Circuit and Silicon Microchips]]
- [[Robotics and Autonomous Navigation - SLAM Algorithms]]
- [[Drones and Quadcopter Flight Mechanics]]
- [[Satellites and the Global Positioning System (GPS)]]
- Foundational scholarship and primary reference works in Science & Technology/Inventions & Computing
- Cross-disciplinary syntheses and contemporary analytical literature
