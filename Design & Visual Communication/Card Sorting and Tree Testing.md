---
title: "Card Sorting and Tree Testing"
tags:
  - information-architecture
  - ux-research
  - card-sorting
  - tree-testing
  - navigation
related:
  - "[[Information Architecture and Taxonomy Design]]"
  - "[[Mental Models and Conceptual Models]]"
  - "[[First-Click Testing and Navigation Audits]]"
  - "[[User Experience Design and Cognitive Ergonomics]]"
created: 2026-12-22
updated: 2026-12-22
---

# Card Sorting and Tree Testing

## Overview
Card sorting and tree testing are complementary information architecture (IA) research methods used to design and validate navigation structures, menus, and content taxonomies. While card sorting explores how users naturally group and label concepts, tree testing evaluates whether users can actually locate items inside a proposed hierarchy without visual design cues.

## Core Mechanics & Foundations
**Card sorting** presents participants with 30 to 60 cards representing individual pages, features, or topics, asking them to organize the cards into meaningful groups:
- **Open card sort**: Participants create their own categories and write labels for them, revealing natural mental models and domain vocabulary.
- **Closed card sort**: Participants sort cards into predefined top-level categories, testing whether existing labels are mutually exclusive and intuitive.
- **Hybrid card sort**: Combines predefined categories with the option to invent new ones when items do not fit.

Researchers analyze card sort results using **similarity matrices** (showing how often two items are paired together) and **dendrograms** (hierarchical cluster trees).

**Tree testing** (sometimes called reverse card sorting) strips away layout, search bars, and visual styling, presenting only an expandable text-based site tree. Participants are given findability tasks ("Where would you go to update your billing address?") and researchers measure **success rate**, **directness** (did they navigate straight there without backtracking?), and **time taken**.

## Modern Applications & Advanced Significance
Digital platforms with thousands of SKUs, help-center articles, or enterprise permissions rely on remote, unmoderated card sorting and tree testing tools to run studies across hundreds of participants. Teams often run an open card sort during discovery to draft a new taxonomy, then validate two competing IA structures via A/B tree testing before building navigation components.

## Real-World Impact & Systems
Well-tested navigation architectures reduce customer support tickets, increase e-commerce conversion by preventing dead-end browsing, and ensure government portals remain findable for citizens unfamiliar with internal agency org charts.

## Key Terminology
- **Open card sort**: A generative exercise where participants group items and invent their own category names.
- **Closed card sort**: An evaluative exercise where participants place items into fixed, researcher-defined categories.
- **Tree testing**: A text-only usability method that measures findability within a hierarchical menu structure.
- **Dendrogram**: A branching tree diagram visualizing how closely related items cluster together across card sort responses.
- **Directness**: The percentage of tree-test participants who reach the target destination without clicking backward up the hierarchy.

## References & Further Exploration
- [[Information Architecture and Taxonomy Design]]
- [[Mental Models and Conceptual Models]]
- [[First-Click Testing and Navigation Audits]]
- [[User Experience Design and Cognitive Ergonomics]]
