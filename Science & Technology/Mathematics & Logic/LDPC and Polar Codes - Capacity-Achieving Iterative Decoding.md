---
title: "LDPC and Polar Codes - Capacity-Achieving Iterative Decoding"
tags:
  - mathematics
  - coding-theory
  - information-theory
  - ldpc-codes
  - polar-codes
related:
  - "[[Coding Theory - Error-Correcting Codes, Hamming Bounds, and Reed-Solomon]]"
  - "[[Information Theory - Shannon Entropy and Channel Capacity]]"
  - "[[Expander Graphs - Spectral Gaps, Cheeger Inequality, and Ramanujan Graphs]]"
created: 2026-12-22
updated: 2026-12-22
---

# LDPC and Polar Codes - Capacity-Achieving Iterative Decoding

## Overview
While Claude Shannon proved in 1948 that codes exist approaching the channel capacity of noisy media, his proof was non-constructive and required exponential decoding complexity. Low-Density Parity-Check (LDPC) codes and Polar codes solved this engineering and mathematical challenge by achieving near-capacity or provably capacity-achieving performance with fast iterative algorithms.

## Core Mechanics & Foundations
Invented by Robert Gallager in 1962 and rediscovered in the 1990s, LDPC codes are linear codes defined by a sparse parity-check matrix $H$—visualized as a bipartite Tanner graph between variable nodes and check nodes with very few edges. This sparsity enables belief propagation (sum-product) decoding: nodes iteratively exchange log-likelihood ratio messages along Tanner graph edges to approximate maximum a posteriori probabilities in linear time. In contrast, Polar codes—invented by Erdal Arıkan in 2009—provide the first explicit, provably capacity-achieving construction for any binary-input symmetric discrete memoryless channel. By recursively applying a $2 \times 2$ Kronecker kernel $G_2 = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$ to $N = 2^n$ channel uses, channel polarization transforms $N$ identical channels into synthetic bit-channels that polarize: a fraction equal to the channel capacity $I(W)$ becomes nearly noiseless, while the remaining $1 - I(W)$ becomes completely noisy and is frozen to known bits.

## Modern Applications & Advanced Significance
Analyzing LDPC decoding thresholds relies on density evolution—tracking the probability distribution of belief propagation messages across iterations—and EXIT charts. Spatially coupled LDPC codes achieve Shannon capacity universally across memoryless channels via threshold saturation. For Polar codes, finite-length performance is dramatically improved by Tal-Vardy Successive Cancellation List (SCL) decoding paired with an outer Cyclic Redundancy Check (CRC). Recent research investigates quantum LDPC codes built from balanced product and Tanner constructions, achieving constant encoding rate and linear minimum distance for fault-tolerant quantum computing.

## Real-World Impact & Systems
LDPC and Polar codes form the backbone of 5G New Radio (5G NR) wireless telecommunications: LDPC codes protect high-throughput user data channels, while CRC-aided Polar codes protect critical control channels. LDPC codes also govern Wi-Fi 6/7, DVB-S2 satellite television, and modern solid-state drive (SSD) flash controllers, where soft-decision iterative decoding compensates for physical cell degradation.

## Key Terminology
- **Low-Density Parity-Check Code**: A linear error-correcting code specified by a sparse parity-check matrix suitable for iterative message passing.
- **Tanner Graph**: A bipartite graph representing the parity-check equations of a linear code between variable and check nodes.
- **Belief Propagation**: An iterative message-passing algorithm that computes marginal probabilities on sparse graphical models.
- **Channel Polarization**: The recursive transformation of identical channels into extreme subsets of nearly noiseless and completely noisy bit-channels.
- **Polar Code**: An explicit capacity-achieving linear code that transmits information bits over polarized noiseless synthetic channels.

## References & Further Exploration
- [[Coding Theory - Error-Correcting Codes, Hamming Bounds, and Reed-Solomon]]
- [[Information Theory - Shannon Entropy and Channel Capacity]]
- [[Expander Graphs - Spectral Gaps, Cheeger Inequality, and Ramanujan Graphs]]
- Foundational scholarship and primary reference works in Science & Technology/Mathematics & Logic
- Cross-disciplinary syntheses and contemporary analytical literature
