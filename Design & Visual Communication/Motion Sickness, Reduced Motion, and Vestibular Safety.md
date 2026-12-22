---
title: "Motion Sickness, Reduced Motion, and Vestibular Safety"
tags:
  - accessibility
  - reduced-motion
  - vestibular
  - motion-design
  - wcag
related:
  - "[[WCAG Compliance and Accessibility Auditing]]"
  - "[[Microinteractions and State Transitions]]"
  - "[[Animation Principles and Motion Graphics]]"
created: 2026-12-22
updated: 2026-12-22
---

# Motion Sickness, Reduced Motion, and Vestibular Safety

## Overview
Animated transitions, parallax scrolling, and zooming interfaces can trigger nausea, dizziness, migraines, and disorientation in users with vestibular disorders. Vestibular-safe motion design ensures expressive choreography never excludes sensitive audiences.

## Core Mechanics & Foundations
Vestibular discomfort occurs when visual motion on screen conflicts with the inner ear's sense of physical stillness—especially during **large-viewport parallax**, **continuous camera pans**, **rapid zooming**, and **multi-directional scrolling**. Under WCAG 2.1/2.2 Success Criterion 2.3.3 (*Animation from Interactions*), non-essential motion triggered by user interaction must be disableable unless essential to the function, while Criterion 2.3.1 prohibits flashing content exceeding three flashes per second to prevent photosensitive seizures.

## Modern Applications & Advanced Significance
Operating systems expose a global **Reduce Motion** preference, which web and app designers honor via the CSS `@media (prefers-reduced-motion: reduce)` query. Rather than stripping all feedback, accessible systems replace sweeping spatial translations with gentle **cross-fades**, **opacity shifts**, or instant state snaps, and provide explicit pause controls on auto-playing carousels or background video.

## Real-World Impact & Systems
Treating `prefers-reduced-motion` as a first-class design token protects millions of users with inner-ear sensitivities, concussions, or migraine conditions while improving battery life and perceived speed.

## Key Terminology
- **Vestibular disorder**: An inner-ear balance condition making users susceptible to motion sickness from screen animations.
- **prefers-reduced-motion**: A system-level CSS media feature detecting whether a user requested minimal interface animation.
- **Parallax scrolling**: A visual effect moving background layers slower than foreground layers, a common vestibular trigger.
- **Cross-fade**: A calm opacity transition replacing sweeping positional movement in reduced-motion modes.
- **Photosensitive safety**: Ensuring no UI element flashes rapidly enough to trigger seizures.

## References & Further Exploration
- [[WCAG Compliance and Accessibility Auditing]]
- [[Microinteractions and State Transitions]]
- [[Animation Principles and Motion Graphics]]
