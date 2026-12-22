---
title: "Semidefinite Programming - Interior-Point Methods and Goemans-Williamson"
tags:
  - mathematics
  - semidefinite-programming
  - convex-optimization
  - approximation-algorithms
  - linear-algebra
related:
  - "[[Convex Optimization and Karush-Kuhn-Tucker (KKT) Conditions]]"
  - "[[Linear Programming and the Simplex Algorithm]]"
  - "[[Convex Duality - Fenchel-Rockafellar Theorem and Subdifferential Calculus]]"
created: 2026-12-22
updated: 2026-12-22
---

# Semidefinite Programming - Interior-Point Methods and Goemans-Williamson

## Overview
Semidefinite programming (SDP) generalizes linear programming by optimizing a linear objective over the cone of positive semidefinite matrices subject to affine constraints. It yields tight convex relaxations for combinatorial optimization problems and polynomial optimization.

## Core Mechanics & Foundations
In standard form, a semidefinite program minimizes $\langle C, X \rangle = \operatorname{Tr}(C^T X)$ subject to $\langle A_i, X \rangle = b_i$ and $X \succeq 0$ (meaning $X$ is symmetric and all its eigenvalues are nonnegative). Because the cone of positive semidefinite matrices is convex, SDPs are convex optimization problems solvable to arbitrary precision $\epsilon$ in polynomial time using primal-dual interior-point methods (such as Nesterov-Todd scaling). Strong duality holds under Slater's condition (existence of a strictly positive definite feasible point). In a landmark 1995 paper, Michel Goemans and David Williamson relaxed the $\mathsf{NP}$-hard Max-Cut problem from binary variables $x_i \in \{-1, +1\}$ to unit vectors $v_i \in S^{n-1}$ encoded in a Gram matrix $X_{ij} = v_i \cdot v_j \succeq 0$ with $X_{ii} = 1$, then rounded via a random hyperplane to achieve a $0.87856$-approximation ratio.

## Modern Applications & Advanced Significance
SDPs sit at the heart of Sum-of-Squares (SOS) / Lasserre hierarchies, which approximate polynomial optimization over semialgebraic sets by representing nonnegative polynomials as sums of squares via Gram matrices. Lovász's theta function $\vartheta(G)$ uses SDP to sandwich the Shannon capacity and independence number of graphs in polynomial time. Modern research tackles scalability bottlenecks of interior-point methods—which require $O(n^3)$ memory/time—via Burer-Monteiro low-rank factorization, first-order splitting (ADMM), and facial reduction.

## Real-World Impact & Systems
Semidefinite programming is foundational in control theory (Linear Matrix Inequalities for Lyapunov stability and $H_\infty$ synthesis), quantum information (testing entanglement via the Doherty-Parrilo-Spedalieri hierarchy and bounding quantum Bell inequalities via the NPA hierarchy), and machine learning (phase retrieval, matrix completion, and certifying robustness of neural networks against adversarial perturbations).

## Key Terminology
- **Semidefinite Program**: A convex optimization problem minimizing a linear function over the cone of positive semidefinite matrices.
- **Goemans-Williamson Algorithm**: A randomized hyperplane rounding of an SDP relaxation achieving a 0.878-approximation for Max-Cut.
- **Sum-of-Squares Hierarchy**: A sequence of increasingly tight SDP relaxations for polynomial optimization based on Positivstellensatz certificates.
- **Linear Matrix Inequality**: A convex constraint requiring an affine combination of symmetric matrices to be positive semidefinite.
- **Slater's Condition**: A constraint qualification guaranteeing strong duality when a strictly feasible interior point exists.

## References & Further Exploration
- [[Convex Optimization and Karush-Kuhn-Tucker (KKT) Conditions]]
- [[Linear Programming and the Simplex Algorithm]]
- [[Convex Duality - Fenchel-Rockafellar Theorem and Subdifferential Calculus]]
- Foundational scholarship and primary reference works in Science & Technology/Mathematics & Logic
- Cross-disciplinary syntheses and contemporary analytical literature
