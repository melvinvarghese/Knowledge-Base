---
title: "Data Compression - Huffman Coding, LZ77, and Zstandard (Zstd)"
tags:
  - algorithms
  - computing
  - information-theory
  - storage
  - performance
related:
  - "[[Columnar Storage Formats - Apache Parquet, RLE, and Vectorized Execution]]"
  - "[[MP3 and AAC Perceptual Audio Coding - MDCT and Psychoacoustic Masking]]"
  - "[[Video Codecs - H.264, AV1, Motion Compensation, and Intra-Frame Prediction]]"
  - "[[Binary Logic and Boolean Algebra - How Computers Compute]]"
created: 2026-12-22
updated: 2026-12-22
---

# Data Compression - Huffman Coding, LZ77, and Zstandard (Zstd)

## Overview
Lossless data compression shrinks files without losing a single bit by pairing dictionary matching of repeated sequences (LZ77) with entropy coding (Huffman or Finite State Entropy) that assigns shorter bitstrings to frequent symbols.

## Core Mechanics & Foundations
Grounded in Claude Shannon's source coding theorem, lossless codecs eliminate two forms of redundancy: structural repetition and skewed symbol probabilities. The LZ77 algorithm slides a history window over recent bytes, replacing repeated strings with compact (distance, length) back-references. Entropy coders then compress those symbols and match lengths: Huffman coding builds an optimal prefix-free binary tree assigning whole-bit codes inversely proportional to symbol frequency, while Asymmetric Numeral Systems (ANS / Finite State Entropy, FSE) used in Zstandard achieve near-fractional-bit arithmetic-coding compression ratios at fast table-lookup speeds. Zstandard (Zstd) combines large-window LZ77 matching, FSE entropy coding, and optional pre-trained dictionaries for tiny JSON or database payloads.

## Modern Applications & Advanced Significance
Hardware-accelerated Zstd and LZ4 engines saturate multi-gigabyte-per-second NVMe links in Linux kernel zram, Btrfs/ZFS transparent compression, HTTP content encoding, and Parquet lakehouse storage.

## Real-World Impact & Systems
Lossless compression multiplies effective network bandwidth and storage capacity globally while lowering datacenter energy consumption per gigabyte.

## Key Terminology
- **LZ77**: Sliding-window dictionary compression replacing repeated byte sequences with (offset, length) pointers.
- **Huffman Coding**: Optimal prefix-free variable-length code assigning shorter bitstrings to frequent symbols.
- **Finite State Entropy**: Table-driven Asymmetric Numeral Systems (ANS) entropy coder achieving arithmetic-coding density at high speed.
- **Zstandard**: Modern fast lossless compressor (Zstd) combining LZ77, FSE, and custom small-message dictionaries.
- **Shannon Entropy**: Theoretical lower bound on average bits per symbol required for lossless representation.

## References & Further Exploration
- [[Columnar Storage Formats - Apache Parquet, RLE, and Vectorized Execution]]
- [[MP3 and AAC Perceptual Audio Coding - MDCT and Psychoacoustic Masking]]
- [[Video Codecs - H.264, AV1, Motion Compensation, and Intra-Frame Prediction]]
- [[Binary Logic and Boolean Algebra - How Computers Compute]]
- Foundational scholarship and primary reference works in Science & Technology/Inventions & Computing
- Cross-disciplinary syntheses and contemporary analytical literature
