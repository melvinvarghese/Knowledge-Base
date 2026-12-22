---
title: "Error Prevention and Recovery Flows"
tags:
  - interaction-design
  - error-prevention
  - usability
  - poka-yoke
  - ux-patterns
related:
  - "[[Heuristic Evaluation and Nielsen's 10 Heuristics]]"
  - "[[Form Design and Input Validation Patterns]]"
  - "[[Mental Models and Conceptual Models]]"
  - "[[User Experience Design and Cognitive Ergonomics]]"
created: 2026-12-22
updated: 2026-12-22
---

# Error Prevention and Recovery Flows

## Overview
Human error is rarely pure carelessness; it is usually the predictable result of an interface that invites mistakes. Grounded in Don Norman's distinction between **slips** (execution mistakes during automatic actions, like hitting Delete instead of Archive) and **mistakes** (planning errors caused by a wrong mental model), error prevention and recovery design aims to make catastrophic failures impossible and routine errors effortless to undo.

## Core Mechanics & Foundations
The strongest defense is **poka-yoke** (mistake-proofing)—structuring constraints so invalid states cannot occur. Examples include disabling past dates in a flight-booking calendar, formatting phone numbers automatically, or using physical USB-C symmetry so plugs cannot be inserted upside down.

When errors cannot be fully constrained, interfaces separate **reversible** from **irreversible** actions:
- **Prefer Undo over Confirm**: For frequent actions like archiving an email or deleting a row, immediate execution with a prominent **Undo toast** ("Message archived — Undo") is faster and less irritating than modal confirmation dialogs that users learn to click blindly.
- **High-friction safeguards for destructive actions**: Permanently deleting a production database or wiping an account justifies explicit friction—such as requiring the user to type the resource name to unlock the confirm button.
- **Constructive recovery**: When an error occurs, never wipe the user's form inputs, avoid cryptic codes (`Error 500`), and explain in plain language *what happened*, *why*, and *how to fix it*.

## Modern Applications & Advanced Significance
Cloud productivity tools maintain version histories, trash bins with 30-day retention, and optimistic UI rollbacks when network requests fail. In AI-assisted workflows, recovery flows let users inspect, edit, or revert automated batch changes before they commit permanently.

## Real-World Impact & Systems
Thoughtful error architecture prevents accidental data loss, reduces customer support escalations, and builds psychological safety—giving novices confidence to explore powerful software without fear of "breaking" something permanently.

## Key Terminology
- **Slip**: An unintended action error where the user had the right goal but executed the wrong step (e.g., a typo or mis-click).
- **Mistake**: A higher-level error where the user formed the wrong intention due to a flawed mental model.
- **Poka-yoke**: A Japanese lean-manufacturing principle ("mistake-proofing") using physical or UI constraints to prevent errors before they happen.
- **Undo pattern**: Letting users execute an action immediately while offering a clear, temporary way to reverse it.
- **Forcing function**: A design constraint that prevents a user from proceeding until a critical prerequisite or safety check is completed.

## References & Further Exploration
- [[Heuristic Evaluation and Nielsen's 10 Heuristics]]
- [[Form Design and Input Validation Patterns]]
- [[Mental Models and Conceptual Models]]
- [[User Experience Design and Cognitive Ergonomics]]
