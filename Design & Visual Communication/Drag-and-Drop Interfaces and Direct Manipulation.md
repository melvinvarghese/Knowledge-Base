---
title: "Drag-and-Drop Interfaces and Direct Manipulation"
tags:
  - drag-and-drop
  - direct-manipulation
  - interaction-design
  - accessibility
  - ui
related:
  - "[[WCAG Compliance and Accessibility Auditing]]"
  - "[[Keyboard Navigation and Focus Management]]"
  - "[[Motor Impairment and Switch Control Design]]"
created: 2026-12-22
updated: 2026-12-22
---

# Drag-and-Drop Interfaces and Direct Manipulation

## Overview
Direct manipulation—coined by Ben Shneiderman—lets users act directly on visible objects by grabbing, dragging, resizing, and dropping them rather than typing abstract commands. Drag-and-drop makes spatial reordering intuitive on Kanban boards, playlists, and file managers.

## Core Mechanics & Foundations
Successful drag-and-drop requires continuous **visual feedback** across four phases: **affordance** (a subtle six-dot drag handle indicating movability), **lift** (elevated shadow or cursor change on grab), **drop-target highlighting** (animated insertion lines or ghost placeholders showing where the item will land), and **settlement** (smooth spring snap or undo toast). Crucially, WCAG 2.2 (*Dragging Movements*) mandates a **single-pointer alternative**—such as Move Up/Down menu actions or keyboard arrow reordering—so motor-impaired and switch-control users are never locked out.

## Modern Applications & Advanced Significance
Libraries like dnd-kit and native pointer-events APIs unify mouse, touch long-press, and accessible **ARIA live announcements** (`'Moved card to Done, position 2 of 4'`).

## Real-World Impact & Systems
Pairing tactile direct manipulation with keyboard-accessible alternatives delivers both fluid spatial efficiency and universal inclusivity.

## Key Terminology
- **Direct manipulation**: Interacting directly with visible graphical representations of objects with immediate feedback.
- **Drop target**: A highlighted region or insertion gap indicating where a dragged item can be released.
- **Drag handle**: A dedicated grip icon signaling that a card or row can be reordered.
- **Ghost placeholder**: A translucent preview showing the dragged item's prospective landing position.
- **Single-pointer alternative**: A click or tap control accomplishing the same reordering without dragging.

## References & Further Exploration
- [[WCAG Compliance and Accessibility Auditing]]
- [[Keyboard Navigation and Focus Management]]
- [[Motor Impairment and Switch Control Design]]
