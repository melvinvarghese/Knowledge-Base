---
title: "Malliavin Calculus - Stochastic Variations and Sensitivity Analysis"
tags:
  - mathematics
  - stochastic-calculus
  - functional-analysis
  - probability
  - quantitative-finance
related:
  - "[[Stochastic Calculus - Itô's Lemma and Geometric Brownian Motion]]"
  - "[[Functional Analysis - Hilbert and Banach Spaces]]"
  - "[[Measure Theory - Borel Sets, Caratheodory Extension, and Radon-Nikodym]]"
created: 2026-12-22
updated: 2026-12-22
---

# Malliavin Calculus - Stochastic Variations and Sensitivity Analysis

## Overview
Malliavin calculus, also known as the stochastic calculus of variations, extends differential calculus to random variables and functionals defined on Wiener space. It enables differentiation with respect to Brownian paths rather than deterministic time.

## Core Mechanics & Foundations
In classical calculus of variations, one perturbs a smooth path and integrates by parts; on Wiener space, Brownian paths are nowhere differentiable, so perturbations must occur along Cameron-Martin directions of finite energy. The Malliavin derivative D maps square-integrable random functionals to Hilbert-space-valued processes, measuring sensitivity to infinitesimal noise shifts. Its formal adjoint is the Skorokhod integral, which generalizes the Ito integral to non-adapted anticipative integrands. A central result is the Clark-Ocone formula, which explicitly expresses the martingale representation integrand as the conditional expectation of the Malliavin derivative.

## Modern Applications & Advanced Significance
Paul Malliavin originally developed this theory to give a purely probabilistic proof of Hormander's hypoellipticity theorem, showing when degenerate stochastic differential equations still possess smooth probability densities. By applying Malliavin integration by parts, expectations of discontinuous payoffs multiplied by Dirac deltas can be rewritten as smooth expectations involving Skorokhod weights. This avoids finite-difference bias and high variance when estimating sensitivities of irregular functionals.

## Real-World Impact & Systems
Quantitative finance uses Malliavin weights in Monte Carlo simulations to compute option Greeks—such as Delta, Gamma, and Vega—for discontinuous digital, barrier, and Asian options without re-simulating perturbed paths. In stochastic filtering and data assimilation, Malliavin calculus establishes regularity of conditional densities for noisy sensor observations. Stochastic partial differential equation (SPDE) researchers also rely on it to analyze regularity of turbulent fluid and rough-path solutions.

## Key Terminology
- **Malliavin Derivative**: A closed linear operator measuring the directional derivative of a Brownian functional along Cameron-Martin paths.
- **Wiener Space**: The infinite-dimensional Banach space of continuous paths equipped with the Gaussian Wiener measure.
- **Skorokhod Integral**: The Hilbert-space adjoint of the Malliavin derivative, extending Ito integration to non-adapted processes.
- **Clark-Ocone Formula**: An explicit martingale representation theorem expressing hedging integrands via conditional Malliavin derivatives.
- **Cameron-Martin Space**: The Hilbert space of absolutely continuous paths with square-integrable derivatives on Wiener space.
- **Hypoellipticity**: The property of a differential operator guaranteeing smooth solutions and densities even without full ellipticity.

## References & Further Exploration
- [[Stochastic Calculus - Itô's Lemma and Geometric Brownian Motion]]
- [[Functional Analysis - Hilbert and Banach Spaces]]
- [[Measure Theory - Borel Sets, Caratheodory Extension, and Radon-Nikodym]]
- Foundational scholarship and primary reference works in Science & Technology/Mathematics & Logic
- Cross-disciplinary syntheses and contemporary analytical literature
