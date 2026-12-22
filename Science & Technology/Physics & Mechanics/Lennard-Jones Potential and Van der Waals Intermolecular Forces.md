---
title: "Lennard-Jones Potential and Van der Waals Intermolecular Forces"
tags:
  - molecular-physics
  - statistical-mechanics
  - condensed-matter
  - computational-physics
  - quantum-mechanics
related:
  - "[[Joule-Thomson Effect and Isenthalpic Gas Liquefaction]]"
  - "[[Casimir Effect and Vacuum Fluctuations]]"
  - "[[Capillary Action, Surface Tension, and the Young-Laplace Equation]]"
  - "[[Phonons and Lattice Vibrations - Debye Model and Thermal Conductivity]]"
created: 2026-12-22
updated: 2026-12-22
---

# Lennard-Jones Potential and Van der Waals Intermolecular Forces

## Overview
The Lennard-Jones potential is a simple yet remarkably effective mathematical model describing the pairwise interaction energy between neutral, non-bonded atoms or molecules as a function of separation distance. Balancing short-range Pauli repulsion against long-range van der Waals attraction, it underpins atomistic simulations of liquids, gases, and molecular crystals.

## Core Mechanics & Foundations
Proposed by John Lennard-Jones in 1924, the 12-6 potential combines an inverse-twelfth-power repulsive wall—approximating the steep energy penalty when electron clouds overlap under the Pauli exclusion principle—with an inverse-sixth-power attractive tail arising from quantum London dispersion forces between correlated fluctuating dipoles. The potential reaches a well depth ε at an equilibrium separation σ scaled by 2^(1/6), defining natural energy and length units.

## Modern Applications & Advanced Significance
While modern force fields refine the stiff r^-12 wall using softer Buckingham exponentials and add Coulomb electrostatics and many-body polarization, Lennard-Jones parameters remain standard across molecular dynamics codes (LAMMPS, GROMACS) for simulating noble-gas phase diagrams, lipid bilayers, and nanopore adsorption.

## Real-World Impact & Systems
The Lennard-Jones model explains why noble gases liquefy at low temperatures, how gecko footpads adhere via cumulative dispersion forces, and how van der Waals layered crystals like graphite and molybdenum disulfide cleave cleanly into two-dimensional sheets.

## Key Terminology
- **London Dispersion Force**: An attractive quantum interaction between instantaneously fluctuating induced dipoles in neutral atoms.
- **Pauli Repulsion**: The steep short-range repulsive force preventing electron orbitals of adjacent atoms from overlapping.
- **Well Depth**: The minimum potential energy value characterizing the binding strength of a non-covalent pair.
- **Van der Waals Radius**: Half the equilibrium distance between two non-bonded atoms at the minimum of their interaction potential.
- **Force Field**: A parameterized set of bonded and non-bonded potential energy functions used in molecular simulations.

## References & Further Exploration
- [[Joule-Thomson Effect and Isenthalpic Gas Liquefaction]]
- [[Casimir Effect and Vacuum Fluctuations]]
- [[Capillary Action, Surface Tension, and the Young-Laplace Equation]]
- [[Phonons and Lattice Vibrations - Debye Model and Thermal Conductivity]]
- Foundational scholarship and primary reference works in Science & Technology/Physics & Mechanics
- Cross-disciplinary syntheses and contemporary analytical literature
