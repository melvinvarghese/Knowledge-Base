---
title: "Differential Backup, Deduplication, and Content-Defined Chunking"
tags:
  - computing
  - storage
  - algorithms
  - backup
  - data-management
related:
  - "[[Hash Functions and Cryptographic SHA-256]]"
  - "[[Version Control Systems - Directed Acyclic Graphs and Git Internals]]"
  - "[[Bloom Filters and Probabilistic Data Structures - HyperLogLog and Count-Min Sketch]]"
  - "[[Reed-Solomon Erasure Coding in Distributed Object Storage]]"
created: 2026-12-22
updated: 2026-12-22
---

# Differential Backup, Deduplication, and Content-Defined Chunking

## Overview
Content-defined chunking (CDC) enables storage systems and backup tools to deduplicate modified files without failing when bytes are inserted or deleted near the start of a file. By anchoring chunk boundaries to data patterns rather than fixed byte offsets, massive datasets shrink dramatically.

## Core Mechanics & Foundations
Fixed-size chunking (splitting every 4 kilobytes) suffers from the 'boundary-shift problem': inserting a single byte at the start of a 1-gigabyte disk image shifts every subsequent 4-kilobyte block, destroying deduplication across versions. Content-defined chunking avoids this by sliding a rolling hash window (such as Rabin fingerprinting or Gear hash) byte-by-byte across the stream and placing a cut point whenever the rolling hash's lower bits match a target mask (e.g., all zeros). Each variable-sized chunk is then cryptographically hashed (SHA-256 or BLAKE3) and stored only if its hash does not already exist in the chunk index.

## Modern Applications & Advanced Significance
Modern deduplication engines—including BorgBackup, Restic, ZFS, and enterprise appliances—accelerate chunking using FastCDC (which replaces Rabin's slower polynomial arithmetic with bit-shifted Gear hashes and normalized chunk-size distributions) to saturate NVMe read speeds. To look up billions of chunk hashes without exhausting RAM, systems keep an in-memory Bloom filter in front of an on-disk locality-preserving hash index. Combining CDC with zstd compression inside each chunk delivers both cross-file deduplication and intra-chunk entropy reduction.

## Real-World Impact & Systems
In virtual machine farms and cloud backup repositories where thousands of guests share identical OS libraries, content-defined chunking routinely achieves 10:1 to 30:1 storage reduction and slashes WAN replication bandwidth. The same chunking principle powers rsync's delta transfers and container image distribution optimizations. However, deduplication introduces subtle trade-offs: deleting one snapshot requires careful reference counting or mark-and-sweep garbage collection, and losing a single heavily referenced chunk can corrupt hundreds of logical files.

## Key Terminology
- **Content-Defined Chunking**: Algorithmic file splitting (CDC) that places chunk boundaries based on local byte patterns rather than fixed offsets.
- **Boundary-Shift Problem**: Failure of fixed-size deduplication when an early byte insertion shifts all downstream block alignments.
- **Rolling Hash**: Hash function such as Rabin fingerprint or Gear hash computed incrementally over a sliding byte window in O(1) per byte.
- **Data Deduplication**: Storage optimization eliminating duplicate copies of repeating data chunks across files or snapshots.
- **FastCDC**: High-speed content-defined chunking algorithm using Gear hashing and sub-minimum skipping for multi-GB/s throughput.
- **Content-Addressable Storage**: Storage model retrieving immutable data chunks directly by their cryptographic content hash.

## References & Further Exploration
- [[Hash Functions and Cryptographic SHA-256]]
- [[Version Control Systems - Directed Acyclic Graphs and Git Internals]]
- [[Bloom Filters and Probabilistic Data Structures - HyperLogLog and Count-Min Sketch]]
- [[Reed-Solomon Erasure Coding in Distributed Object Storage]]
- Foundational scholarship and primary reference works in Science & Technology/Inventions & Computing
- Cross-disciplinary syntheses and contemporary analytical literature
