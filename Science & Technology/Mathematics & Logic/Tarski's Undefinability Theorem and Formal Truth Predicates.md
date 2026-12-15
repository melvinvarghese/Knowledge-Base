---
title: "Tarski's Undefinability Theorem and Formal Truth Predicates"
tags:
  - tarski
  - mathematical-logic
  - model-theory
  - incompleteness
  - formal-semantics
related:
  - "[[Godel's Incompleteness Theorems - Consistency and Decidability]]"
  - "[[Model Theory - First-Order Logic, Compactness, and Lowenheim-Skolem]]"
  - "[[Lambda Calculus and Church-Turing Computability]]"
  - "[[Propositional vs Predicate Logic - Quantifiers and First-Order Models]]"
created: 2026-12-15
updated: 2026-12-15
---

# Tarski's Undefinability Theorem and Formal Truth Predicates

## Overview
Tarski's Undefinability Theorem proves that no sufficiently expressive formal language can define its own semantic truth predicate for all sentences of that same language. Established by Alfred Tarski in 1933, the result formalizes the Liar Paradox within arithmetic and separates syntactic provability from semantic truth.

## Core Mechanics & Foundations
Using Gödel numbering to encode every syntactic formula of Peano arithmetic as a unique natural number, one can ask whether a single arithmetic formula True(n) exists that holds if and only if n encodes a true sentence. By the Diagonal Lemma (fixed-point lemma), any formal system capable of representing basic recursive functions allows the construction of a self-referential sentence S equivalent to the negation of True(code(S)). If True(x) were definable within the object language, evaluating S would yield the contradiction that S is true if and only if S is not true. Consequently, truth in the standard model of arithmetic cannot be expressed by any single first-order arithmetic formula, even though provability is recursively enumerable and arithmetically definable.

## Modern Applications & Advanced Significance
To restore consistent truth talk, Tarski introduced the semantic hierarchy of object languages and richer metalanguages: a metalanguage can define truth for an object language, but requires a meta-metalanguage to define its own truth. While Tarski's theorem is closely related to Gödel's First Incompleteness Theorem, it is strictly stronger semantically because it holds even if we add every true arithmetic sentence as an axiom—the set of true Gödel numbers is not even arithmetical, let alone recursively enumerable. Saul Kripke later circumvented classical Tarskian hierarchies by introducing partial truth predicates in three-valued logic, obtaining fixed-point truth definitions where paradoxical sentences remain truth-value gaps. In computability theory, Tarski's theorem places the set of true first-order arithmetic sentences strictly above every level of the arithmetical hierarchy.

## Real-World Impact & Systems
In philosophy of language and analytic semantics, Tarski's Convention T—stating that 'Snow is white' is true if and only if snow is white—shaped modern model-theoretic truth-conditional semantics. Programming language designers and formal verification researchers encounter Tarskian limits when building self-interpreters and dependent type systems, which rely on stratified universe hierarchies (Type0, Type1, ...) to prevent Russell-style and Liar-style inconsistencies. Automated theorem provers exploit the gap between syntactic provability and semantic truth to design sound, incomplete proof tactics without chasing uncomputable truth oracles. Together with Gödel and Turing, Tarski's result anchors the classical triad of twentieth-century limitative theorems in logic.

## Key Terminology
- **Object Language**: The formal language under study whose sentences are assigned truth values by a richer external system.
- **Metalanguage**: A higher-level formal language capable of expressing the syntax and semantic truth predicate of an object language.
- **Diagonal Lemma**: A metatheorem guaranteeing that sufficiently expressive arithmetic theories can construct self-referential sentences for any predicate.
- **Convention T**: Tarski's adequacy criterion requiring a truth definition to entail all equivalences of the form True('P') if and only if P.
- **Arithmetical Hierarchy**: A classification of sets of natural numbers based on the number of alternating quantifiers needed to define them in first-order arithmetic.
- **Truth-Value Gap**: A non-classical semantic status used in Kripke's theory of truth where paradoxical sentences are neither true nor false.

## References & Further Exploration
- [[Godel's Incompleteness Theorems - Consistency and Decidability]]
- [[Model Theory - First-Order Logic, Compactness, and Lowenheim-Skolem]]
- [[Lambda Calculus and Church-Turing Computability]]
- [[Propositional vs Predicate Logic - Quantifiers and First-Order Models]]
- Foundational scholarship and primary reference works in Science & Technology/Mathematics & Logic
- Cross-disciplinary syntheses and contemporary analytical literature
