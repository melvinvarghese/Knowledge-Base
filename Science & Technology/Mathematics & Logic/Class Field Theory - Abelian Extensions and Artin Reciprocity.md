---
title: "Class Field Theory - Abelian Extensions and Artin Reciprocity"
tags:
  - mathematics
  - class-field-theory
  - number-theory
  - galois-theory
  - algebraic-number-theory
related:
  - "[[Algebraic Number Theory - Dedekind Domains and Ideal Class Groups]]"
  - "[[Galois Theory - Field Automorphisms and Solvability by Radicals]]"
  - "[[P-adic Numbers and Non-Archimedean Valuation]]"
created: 2026-12-22
updated: 2026-12-22
---

# Class Field Theory - Abelian Extensions and Artin Reciprocity

## Overview
Class field theory is the pinnacle of twentieth-century algebraic number theory, classifying all abelian Galois extensions of local and global fields purely in terms of arithmetic data internal to the base field. Its central theorem, Artin reciprocity, unifies classical quadratic, cubic, and higher reciprocity laws into a single canonical isomorphism.

## Core Mechanics & Foundations
An abelian extension $L/K$ is a Galois extension whose Galois group $\operatorname{Gal}(L/K)$ is commutative. For a global number field $K$, class field theory establishes a one-to-one, order-reversing correspondence between finite abelian extensions of $K$ and open subgroups of finite index in the idele class group $C_K = \mathbb{A}_K^\times / K^\times$. Locally, for a $p$-adic field $K_v$, the local Artin map embeds $K_v^\times$ densely into the abelianized absolute Galois group $\operatorname{Gal}(K_v^{\text{ab}}/K_v)$, sending uniformizers to lifts of the Frobenius automorphism. Globally, the Artin reciprocity law states that the global Artin map on ideles vanishes on principal ideles $K^\times$, inducing an isomorphism between a quotient of the idele class group and $\operatorname{Gal}(L/K)$. In the unramified case, this produces the Hilbert class field, whose Galois group is canonically isomorphic to the ideal class group of $K$.

## Modern Applications & Advanced Significance
While class field theory completely resolves the abelian case, extending it to non-abelian Galois extensions is the driving objective of the Langlands program, which replaces characters of the idele class group with automorphic representations of $\operatorname{GL}_n$. In modern formulations, Lubin-Tate formal group laws construct explicit local abelian extensions, while geometric class field theory translates Artin reciprocity to algebraic curves over finite fields using the Jacobian variety and Lang's isogeny. Higher-dimensional class field theory (Kato-Saito) further extends these reciprocity maps to schemes of arbitrary dimension via Milnor K-theory.

## Real-World Impact & Systems
The Kronecker-Weber theorem—a special case of class field theory over $\mathbb{Q}$ stating every finite abelian extension of $\mathbb{Q}$ lies in a cyclotomic field—governs cyclotomic polynomials used in lattice-based homomorphic encryption (such as Ring-LWE). Furthermore, explicit class field theory via complex multiplication constructs elliptic curves with prescribed endomorphism rings, which are essential for pairing-friendly elliptic curves in zero-knowledge proofs and identity-based encryption.

## Key Terminology
- **Abelian Extension**: A Galois field extension whose Galois group of automorphisms is commutative.
- **Artin Reciprocity Law**: The fundamental theorem identifying the Galois group of an abelian extension with a quotient of the idele class group.
- **Idele Class Group**: The quotient of invertible adeles by principal elements of a global field, encoding all local completions simultaneously.
- **Hilbert Class Field**: The maximal unramified abelian extension of a number field, having Galois group isomorphic to the ideal class group.
- **Frobenius Automorphism**: A canonical Galois element lifting the p-th power map on residue fields, governing prime splitting behavior.

## References & Further Exploration
- [[Algebraic Number Theory - Dedekind Domains and Ideal Class Groups]]
- [[Galois Theory - Field Automorphisms and Solvability by Radicals]]
- [[P-adic Numbers and Non-Archimedean Valuation]]
- Foundational scholarship and primary reference works in Science & Technology/Mathematics & Logic
- Cross-disciplinary syntheses and contemporary analytical literature
