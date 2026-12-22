---
title: "Head-Driven Phrase Structure Grammar (HPSG) - Feature Structures, Unification, and Constraints"
tags:
  - hpsg
  - syntax
  - computational-linguistics
  - unification-grammar
  - formal-linguistics
related:
  - "[[Syntax and Generative Grammar]]"
  - "[[Dependency Grammar vs Constituency Grammar - Syntactic Frameworks]]"
  - "[[Computational Linguistics and NLP]]"
created: 2026-12-22
updated: 2026-12-22
---

# Head-Driven Phrase Structure Grammar (HPSG) - Feature Structures, Unification, and Constraints

## Overview
Head-Driven Phrase Structure Grammar (HPSG) is a constraint-based, non-derivational syntactic theory developed by Carl Pollard and Ivan Sag. Instead of moving constituents through transformational trees, HPSG models phonology, syntax, and semantics simultaneously using typed feature structures and unification.

## Core Mechanics & Foundations
Every linguistic expression in HPSG is represented as a 'sign'—a typed feature structure encoding PHON (phonology), SYNSEM (syntactic category, valence subcategorization lists, and semantic content), and DAUGHTERS (constituent structure). Grammaticality is defined declaratively: a sentence is valid if it satisfies all lexical entries and universal phrase-structure constraints simultaneously. Unification merges compatible feature matrices, while structure-sharing (co-indexation) links filler-gap dependencies—such as wh-questions and relative clauses—without movement transformations.

## Modern Applications & Advanced Significance
Because HPSG grammars are declarative and bidirectional (usable for both parsing and generation), they power large-scale precision computational grammars like the English Resource Grammar (ERG) in the DELPH-IN consortium.

## Real-World Impact & Systems
HPSG bridges formal theoretical syntax and symbolic natural language engineering with mathematically rigorous constraint satisfaction.

## Key Terminology
- **Typed Feature Structure**: A hierarchical attribute-value matrix representing phonological, syntactic, and semantic properties.
- **Unification**: The operation merging two compatible feature structures into the most general combined structure.
- **Linguistic Sign**: An integrated HPSG object bundling form, syntactic valence, and meaning together.
- **Constraint-Based Grammar**: A non-derivational framework defining well-formedness via simultaneous declarative rules.
- **Structure-Sharing**: Re-entrancy linking two paths in a feature structure to identical values, modeling agreement and gaps.

## References & Further Exploration
- [[Syntax and Generative Grammar]]
- [[Dependency Grammar vs Constituency Grammar - Syntactic Frameworks]]
- [[Computational Linguistics and NLP]]
- Foundational scholarship and primary reference works in Linguistics & World Languages
- Cross-disciplinary syntheses and contemporary analytical literature
