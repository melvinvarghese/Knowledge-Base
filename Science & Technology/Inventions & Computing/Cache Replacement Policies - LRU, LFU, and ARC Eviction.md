---
title: "Cache Replacement Policies - LRU, LFU, and ARC Eviction"
tags:
  - computing
  - systems
  - caching
  - algorithms
  - performance
related:
  - "[[Virtual Memory - Paging, Page Tables, and Translation Lookaside Buffers]]"
  - "[[Database Indexing - B-Trees, LSM-Trees, and Hash Indexes]]"
  - "[[Asymmetric Multiprocessing and Cache Coherence - MESI Protocol]]"
  - "[[Bloom Filters and Probabilistic Data Structures - HyperLogLog and Count-Min Sketch]]"
created: 2026-12-22
updated: 2026-12-22
---

# Cache Replacement Policies - LRU, LFU, and ARC Eviction

## Overview
Cache replacement policies decide which stored item to evict when a fixed-capacity cache is full and a new item arrives. Balancing recency against frequency is essential to maximize hit rates across shifting workloads without incurring high tracking overhead.

## Core Mechanics & Foundations
Least Recently Used (LRU) evicts the item untouched for the longest time using a hash map paired with a doubly linked list for O(1) updates, exploiting temporal locality. However, LRU suffers from scan pollution—a single sequential pass over a large table flushes hot working-set entries. Least Frequently Used (LFU) tracks access counts to protect popular items, but stale historical heavyweights can linger long after popularity fades. Adaptive Replacement Cache (ARC) resolves this tension by maintaining two LRU lists—one for recently seen items and one for items seen at least twice—plus ghost lists of recently evicted keys to dynamically shift capacity between recency and frequency.

## Modern Applications & Advanced Significance
Modern storage engines and in-memory caches adopt low-overhead approximations such as Clock-Pro, TinyLFU (W-TinyLFU), and S3-FIFO to eliminate pointer chasing and lock contention on multi-core CPUs. W-TinyLFU uses a compact Count-Min Sketch as a frequency admission filter before items enter a segmented LRU main cache, achieving near-optimal hit ratios with minimal memory overhead. Hardware CPU caches similarly use Pseudo-LRU (tree-PLRU) or Static Re-Reference Interval Prediction (SRRIP) in silicon where exact linked lists are infeasible.

## Real-World Impact & Systems
Effective eviction policies directly govern latency and tail performance in web CDNs, Redis/Memcached clusters, PostgreSQL/InnoDB buffer pools, and operating system page caches. A few percentage points of improved hit ratio can cut expensive NVMe disk reads or origin database queries by half during traffic spikes. Understanding workload patterns—such as Zipfian popularity versus cyclic scans—guides engineers in choosing and tuning cache policies.

## Key Terminology
- **Least Recently Used**: Eviction policy (LRU) that discards the cache entry untouched for the longest duration.
- **Scan Pollution**: Degradation of cache hit rates when a one-time sequential scan evicts frequently reused working-set items.
- **Adaptive Replacement Cache**: Self-tuning algorithm (ARC) balancing recency and frequency lists using ghost eviction histories.
- **W-TinyLFU**: High-throughput cache policy pairing a small window LRU with a Count-Min Sketch frequency admission filter.
- **Temporal Locality**: Access pattern in which recently referenced memory or data items are likely to be requested again soon.
- **Belady's Optimal Algorithm**: Theoretical clairvoyant baseline that evicts the item needed furthest in the future.

## References & Further Exploration
- [[Virtual Memory - Paging, Page Tables, and Translation Lookaside Buffers]]
- [[Database Indexing - B-Trees, LSM-Trees, and Hash Indexes]]
- [[Asymmetric Multiprocessing and Cache Coherence - MESI Protocol]]
- [[Bloom Filters and Probabilistic Data Structures - HyperLogLog and Count-Min Sketch]]
- Foundational scholarship and primary reference works in Science & Technology/Inventions & Computing
- Cross-disciplinary syntheses and contemporary analytical literature
