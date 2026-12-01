---
title: "Curry-Howard Correspondence - Proofs as Programs"
tags:
  - mathematics
  - type-theory
  - mathematical-logic
  - functional-programming
  - lambda-calculus
related:
  - "[[Lambda Calculus and Church-Turing Computability]]"
  - "[[Propositional vs Predicate Logic - Quantifiers and First-Order Models]]"
  - "[[Category Theory - Objects, Morphisms, and Functors]]"
created: 2026-12-01
updated: 2026-12-01
---

# Curry-Howard Correspondence - Proofs as Programs

## Overview
The Curry-Howard Correspondence establishes an exact structural isomorphism between formal mathematical proofs in constructive logic and typed programs in functional lambda calculus.

## Core Mechanics & Foundations
First observed by Haskell Curry for combinatory logic and generalized by William Alvin Howard in 1969, the correspondence equates logical propositions with data types and mathematical proofs with well-typed programs that inhabit those types. Logical implication corresponds to function types, conjunction corresponds to product pairs, disjunction corresponds to tagged union sum types, and proof simplification (cut elimination) mirrors program execution via beta-reduction. Under intuitionistic logic, proving a proposition requires explicitly constructing a witness term rather than invoking non-constructive proof by contradiction.

## Modern Applications & Advanced Significance
Howard extended this dictionary from propositional logic to first-order predicate logic by introducing dependent types, where universal quantification maps to dependent product types (Pi-types) and existential quantification maps to dependent sum types (Sigma-types). Combined with Per Martin-Lof's intuitionistic type theory and Cartesian closed categories, the correspondence forms a three-way bridge uniting logic, programming languages, and category theory. Classical axioms like double-negation elimination were later shown to correspond computationally to control operators such as continuations.

## Real-World Impact & Systems
The Curry-Howard paradigm directly powers modern interactive proof assistants including Coq, Lean, Agda, and Isabelle, enabling mathematicians to verify monumental proofs like the Four-Color Theorem and Kepler Conjecture mechanically. In software engineering, it inspires expressive type systems in Rust, Haskell, and OCaml that prevent entire classes of memory and concurrency bugs at compile time.

## Key Terminology
- **Propositions as Types**: Core principle identifying every logical statement with a type and every valid proof with a program of that type
- **Intuitionistic Logic**: Constructive logic system rejecting the unrestricted law of excluded middle in favor of explicit witness construction
- **Dependent Type**: A type parameterized by runtime values, enabling types to express quantified mathematical predicates
- **Cut Elimination**: Proof-theoretic normalization removing intermediate lemmas, corresponding directly to program evaluation
- **Inhabitation Problem**: Decision task of determining whether at least one well-typed closed program exists for a given type
- **Proof Assistant**: Interactive software environment that checks mathematical proofs by type-checking formal functional terms

## References & Further Exploration
- [[Lambda Calculus and Church-Turing Computability]]
- [[Propositional vs Predicate Logic - Quantifiers and First-Order Models]]
- [[Category Theory - Objects, Morphisms, and Functors]]
- Foundational scholarship and primary reference works in Science & Technology/Mathematics & Logic
- Cross-disciplinary syntheses and contemporary analytical literature
