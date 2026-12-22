---
title: "Computability Theory - Turing Degrees and Post's Problem"
tags:
  - mathematics
  - computability-theory
  - mathematical-logic
  - turing-machines
  - theoretical-cs
related:
  - "[[Turing Machines and the Halting Problem]]"
  - "[[Lambda Calculus and Church-Turing Computability]]"
  - "[[Reverse Mathematics - Subsystem Strengths and Big Five Axioms]]"
created: 2026-12-22
updated: 2026-12-22
---

# Computability Theory - Turing Degrees and Post's Problem

## Overview
Computability theory (recursion theory) classifies unsolvable problems by their relative degrees of uncomputability. Using oracle Turing machines, it maps the intricate algebraic structure of Turing degrees above the computable sets and below the Halting Problem.

## Core Mechanics & Foundations
A set $A \subseteq \mathbb{N}$ is Turing reducible to $B$ ($A \le_T B$) if a Turing machine equipped with a membership oracle for $B$ can decide $A$. Equivalence classes under $\le_T$ form the Turing degrees $\mathcal{D}$, ordered as an upper semilattice with least element $\mathbf{0}$ (computable sets). The Turing jump $A'$—the Halting Problem relative to $A$—strictly increases degree: $\mathbf{0} < \mathbf{0}' < \mathbf{0}'' < \dots$, generating the arithmetical hierarchy. In 1944, Emil Post asked whether there exists a computably enumerable (c.e.) set whose degree lies strictly between $\mathbf{0}$ and $\mathbf{0}'$. Friedberg and Muchnik independently answered yes in 1956 by inventing the finite-injury priority method, constructing two incomparable c.e. degrees.

## Modern Applications & Advanced Significance
Further refinements of the priority method revealed that the c.e. degrees are dense (Sacks's Density Theorem) and contain minimal pairs, while $\mathcal{D}$ as a whole has an undecidable first-order theory. Contemporary computability theory connects Turing degrees with algorithmic randomness (Martin-Löf randomness and Kolmogorov complexity), effective dimension, and computable structure theory.

## Real-World Impact & Systems
Computability theory establishes absolute mathematical boundaries on automated reasoning, software verification, and formal decidability. Oracle hierarchies (such as the polynomial hierarchy in complexity theory) and relativization arguments directly mirror the Turing jump and degree-theoretic constructions pioneered in recursion theory.

## Key Terminology
- **Turing Reduction**: An algorithm deciding membership in one set using an oracle that answers membership queries for another.
- **Turing Degree**: An equivalence class of sets of natural numbers that are mutually Turing reducible to one another.
- **Turing Jump**: The operation mapping a set A to the Halting Problem for Turing machines equipped with oracle A.
- **Post's Problem**: The question of whether any computably enumerable set has intermediate degree strictly between 0 and 0'.
- **Priority Method**: A diagonalization technique resolving conflicting requirements via finite or infinite injury rankings.

## References & Further Exploration
- [[Turing Machines and the Halting Problem]]
- [[Lambda Calculus and Church-Turing Computability]]
- [[Reverse Mathematics - Subsystem Strengths and Big Five Axioms]]
- Foundational scholarship and primary reference works in Science & Technology/Mathematics & Logic
- Cross-disciplinary syntheses and contemporary analytical literature
