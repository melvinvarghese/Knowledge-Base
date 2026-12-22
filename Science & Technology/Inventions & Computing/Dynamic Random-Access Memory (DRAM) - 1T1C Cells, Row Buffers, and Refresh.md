---
title: "Dynamic Random-Access Memory (DRAM) - 1T1C Cells, Row Buffers, and Refresh"
tags:
  - hardware
  - memory
  - computer-architecture
  - semiconductors
  - computing
related:
  - "[[Virtual Memory - Paging, Page Tables, and Translation Lookaside Buffers]]"
  - "[[NUMA Architecture - Non-Uniform Memory Access in Multi-Socket Servers]]"
  - "[[Solid-State Drives (SSDs) and NAND Flash Memory]]"
  - "[[Magnetic Core Memory and the Shift to Solid-State DRAM]]"
created: 2026-12-22
updated: 2026-12-22
---

# Dynamic Random-Access Memory (DRAM) - 1T1C Cells, Row Buffers, and Refresh

## Overview
Dynamic Random-Access Memory (DRAM) serves as main system memory by packing billions of ultra-dense one-transistor, one-capacitor (1T1C) bit cells per chip, trading periodic charge refresh and destructive reads for low cost per gigabyte.

## Core Mechanics & Foundations
Invented by Robert Dennard in 1966, each DRAM cell stores one bit as electric charge on a microscopic trench or stacked capacitor accessed through a single MOSFET pass transistor. To read data, a row decoder raises a wordline, dumping tiny cell charges onto bitlines where differential sense amplifiers detect millivolt swings and latch the entire row (~kilobytes) into a fast row buffer. Because reading drains the capacitor, the sense amplifier immediately writes the row back; furthermore, subthreshold leakage drains capacitors within milliseconds, forcing memory controllers to issue periodic auto-refresh cycles every 32 to 64 milliseconds. Modern DDR5 and High Bandwidth Memory (HBM3) stack multiple DRAM dies via through-silicon vias (TSVs) for terabyte-per-second AI accelerator bandwidth.

## Modern Applications & Advanced Significance
Dense cell spacing causes capacitive coupling across adjacent wordlines, enabling Rowhammer bit-flips mitigated by Target Row Refresh (TRR) and on-die ECC in DDR5.

## Real-World Impact & Systems
DRAM bridges the 100x latency gap between nanosecond CPU caches and microsecond NVMe SSDs, underpinning every server, PC, and GPU.

## Key Terminology
- **1T1C Cell**: Compact DRAM bit cell consisting of one access MOSFET and one charge-storing capacitor.
- **Row Buffer**: Array of sense amplifiers holding an entire activated DRAM row for fast burst column reads.
- **DRAM Refresh**: Periodic read-and-rewrite cycle restoring leaked capacitor charge every 32–64 milliseconds.
- **High Bandwidth Memory**: 3D-stacked DRAM architecture using through-silicon vias for wide, low-power AI/GPU interfaces.
- **Rowhammer**: Hardware vulnerability where rapid repeated row activations flip bits in physically adjacent DRAM rows.

## References & Further Exploration
- [[Virtual Memory - Paging, Page Tables, and Translation Lookaside Buffers]]
- [[NUMA Architecture - Non-Uniform Memory Access in Multi-Socket Servers]]
- [[Solid-State Drives (SSDs) and NAND Flash Memory]]
- [[Magnetic Core Memory and the Shift to Solid-State DRAM]]
- Foundational scholarship and primary reference works in Science & Technology/Inventions & Computing
- Cross-disciplinary syntheses and contemporary analytical literature
