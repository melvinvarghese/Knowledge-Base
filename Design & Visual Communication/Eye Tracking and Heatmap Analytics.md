---
title: "Eye Tracking and Heatmap Analytics"
tags:
  - ux-research
  - eye-tracking
  - heatmaps
  - visual-hierarchy
  - usability
related:
  - "[[Usability Testing and Think-Aloud Protocols]]"
  - "[[First-Click Testing and Navigation Audits]]"
  - "[[Quantitative UX Metrics and HEART Framework]]"
  - "[[User Experience Design and Cognitive Ergonomics]]"
created: 2026-12-22
updated: 2026-12-22
---

# Eye Tracking and Heatmap Analytics

## Overview
Eye tracking and heatmap analytics visualize where users direct their visual attention, mouse movements, clicks, and scrolling on an interface. While **eye tracking** uses specialized infrared hardware or webcams to measure actual gaze fixations and saccades, **click and scroll heatmaps** aggregate behavioral telemetry from thousands of live sessions to reveal visual hierarchy strengths and blind spots.

## Core Mechanics & Foundations
Human vision processes high-detail information only within the narrow **foveal** region, jumping rapidly between points of interest. Eye-tracking studies measure:
- **Fixations**: Pauses where the eye holds steady (typically 200–300 milliseconds) to process content.
- **Saccades**: Rapid ballistic eye movements between fixations.
- **Gaze plots (Scanpaths)**: Numbered sequences showing the exact order in which elements were viewed.

Classic eye-tracking research by Jakob Nielsen and Kara Pernice uncovered predictable scanning patterns, including the **F-pattern** (common when skimming dense text) and the **Z-pattern** (common on sparse landing pages), as well as **banner blindness**—users subconsciously ignoring anything that looks like an advertisement.

Click, move, and scroll heatmaps infer attention cheaply at scale without lab equipment, highlighting **rage clicks** (rapid repeated clicks on broken or non-interactive elements) and **false bottoms** (where users stop scrolling because a layout looks finished).

## Modern Applications & Advanced Significance
Modern UX teams pair eye tracking in hardware, automotive HMI, and VR headsets with predictive AI saliency models that estimate visual attention on static mockups before testing. However, practitioners treat heatmaps carefully: gaze fixation does not equal comprehension—someone may stare at a button simply because its label is confusing.

## Real-World Impact & Systems
Eye tracking and heatmap diagnostics optimize emergency dashboards, e-commerce checkout pages, and medical monitors—ensuring critical alerts and primary calls to action land inside natural visual scanpaths rather than peripheral blind spots.

## Key Terminology
- **Fixation**: A brief period during which the eyes remain locked on a single location to encode visual information.
- **Saccade**: A quick, involuntary jump of the eye from one fixation point to another.
- **Banner blindness**: A learned user behavior of ignoring page regions or visual styles associated with advertisements.
- **F-pattern**: A common reading trajectory on text-heavy pages characterized by two horizontal sweeps followed by a vertical scan.
- **Rage click**: Rapid, repeated clicking on an element, signaling frustration with an unresponsive or misleading UI.

## References & Further Exploration
- [[Usability Testing and Think-Aloud Protocols]]
- [[First-Click Testing and Navigation Audits]]
- [[Quantitative UX Metrics and HEART Framework]]
- [[User Experience Design and Cognitive Ergonomics]]
