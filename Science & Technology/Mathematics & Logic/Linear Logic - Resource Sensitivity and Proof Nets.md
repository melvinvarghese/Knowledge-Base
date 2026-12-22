---
title: "Linear Logic - Resource Sensitivity and Proof Nets"
tags:
  - mathematics
  - linear-logic
  - proof-theory
  - type-theory
  - theoretical-cs
related:
  - "[[Proof Theory - Gentzen Sequent Calculus and Cut-Elimination]]"
  - "[[Curry-Howard Correspondence - Proofs as Programs]]"
  - "[[Intuitionistic Logic and Constructive Mathematics]]"
created: 2026-12-22
updated: 2026-12-22
---

# Linear Logic - Resource Sensitivity and Proof Nets

## Overview
Introduced by Jean-Yves Girard in 1987, linear logic is a substructural logic that treats hypotheses as consumable resources rather than timeless truths. By restricting contraction and weakening, it bridges classical symmetry, intuitionistic constructivism, and concurrent computation.

## Core Mechanics & Foundations
In classical and intuitionistic logic, an assumption $A$ can be used arbitrarily many times (contraction) or ignored (weakening). Linear logic removes both structural rules globally and restores them selectively via the exponential modality $!A$ ('of course $A$'). Consequently, classical conjunction splits into multiplicative tensor $A \otimes B$ (both resources simultaneously) and additive with $A \& B$ (an external choice of one), while implication becomes linear implication $A \multimap B$ (consuming $A$ once to produce $B$). Linear negation $(-)^\perp$ is involutive, preserving De Morgan dualities without losing constructivity. For multiplicative linear logic, Girard replaced tree-like sequent derivations with graph-theoretic proof nets—canonical, bureaucracy-free representations whose correctness is checked by Danos-Regnier acyclicity.

## Modern Applications & Advanced Significance
Linear logic gave rise to Geometry of Interaction (modeling computation as token-passing in operator algebras), game semantics for programming languages, and differential linear logic. In type theory, dependent linear type systems combine resource accounting with formal verification.

## Real-World Impact & Systems
Resource-sensitive linear types directly inspire modern systems programming: Rust's ownership and borrow-checking model prevents data races and use-after-free bugs using affine/linear discipline, while session types verify communication protocols in distributed systems and quantum programming languages (like QPL) enforce the no-cloning theorem.

## Key Terminology
- **Linear Logic**: A substructural logic tracking hypotheses as single-use resources via restricted contraction and weakening.
- **Exponential Modality**: The bang operator !A marking a resource as infinitely duplicable and discardable.
- **Multiplicative Tensor**: The linear conjunction A tensor B representing simultaneous possession of two independent resources.
- **Proof Net**: A graphical representation of a linear logic proof eliminating redundant rule-ordering permutations.
- **Substructural Logic**: Any logic obtained by restricting structural rules such as weakening, contraction, or exchange.

## References & Further Exploration
- [[Proof Theory - Gentzen Sequent Calculus and Cut-Elimination]]
- [[Curry-Howard Correspondence - Proofs as Programs]]
- [[Intuitionistic Logic and Constructive Mathematics]]
- Foundational scholarship and primary reference works in Science & Technology/Mathematics & Logic
- Cross-disciplinary syntheses and contemporary analytical literature
