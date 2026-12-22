---
title: "Memory Allocators - Slab, Arena, jemalloc, and Thread-Local Heaps"
tags:
  - memory-allocation
  - systems-programming
  - concurrency
  - performance
  - operating-systems
related:
  - "[[Virtual Memory - Paging, Page Tables, and Translation Lookaside Buffers]]"
  - "[[Garbage Collection Algorithms - Mark-Sweep, Generational, and Reference Counting]]"
  - "[[NUMA Architecture - Non-Uniform Memory Access in Multi-Socket Servers]]"
  - "[[Operating System Kernels - Monolithic vs Microkernel Architectures]]"
created: 2026-12-22
updated: 2026-12-22
---

# Memory Allocators - Slab, Arena, jemalloc, and Thread-Local Heaps

## Overview
General-purpose heap allocation (`malloc` / `free`) sits on the critical path of nearly every systems program, database, and web server. Naive global free-list allocators suffer severe lock contention across CPU cores and memory fragmentation over long uptimes; modern allocators solve this through size-classed slabs, thread-local caches, and arena/region lifecycles.

## Core Mechanics & Foundations
Modern high-performance allocators—such as **jemalloc**, **tcmalloc**, and **mimalloc**—divide allocations into **size classes** (e.g., 16, 32, 48, 64 bytes) managed inside fixed-size pages or **slabs** (pioneered by Jeff Bonwick's Solaris kernel slab allocator). Grouping identical object sizes eliminates **external fragmentation** (unusable scattered gaps), while bitmap metadata keeps **internal fragmentation** bounded. To avoid cross-core mutex contention and **false sharing** (two threads modifying adjacent objects on the same 64-byte cache line), each thread maintains a private **Thread-Local Cache (tcache)** backed by independent **arenas**; cross-thread frees use lock-free atomic lists or return to the owning arena. Orthogonally, **arena (bump/region) allocators** pre-reserve a contiguous buffer and advance a pointer in $O(1)$ time, freeing thousands of request-scoped objects instantaneously in one reset.

## Modern Applications & Advanced Significance
Linux's SLUB kernel allocator, Firefox/Meta's jemalloc, and Google's tcmalloc (with per-CPU caches via Linux restartable sequences `rseq`) power hyperscale infrastructure. In Rust, Zig, and C++ game engines, explicit arena/bump allocators eliminate per-object `free` overhead entirely during frame rendering or compiler passes.

## Real-World Impact & Systems
Switching a multithreaded server from a naive global allocator to jemalloc or tcmalloc routinely cuts tail latency and reduces RSS memory bloat by 20–40% in production databases, browsers, and microservices.

## Key Terminology
- **Slab Allocation**: Memory management strategy grouping fixed-size objects into dedicated slabs to eliminate external fragmentation.
- **External Fragmentation**: Wasted free memory fragmented into small non-contiguous holes unable to satisfy larger requests.
- **Thread-Local Cache**: Per-thread fast-path allocation buffer eliminating atomic synchronization for most small `malloc`/`free` calls.
- **Arena Allocator**: Region-based bump allocator assigning objects sequentially and reclaiming the entire region at once.
- **False Sharing**: Performance degradation caused by independent threads writing to different variables on the same CPU cache line.

## References & Further Exploration
- [[Virtual Memory - Paging, Page Tables, and Translation Lookaside Buffers]]
- [[Garbage Collection Algorithms - Mark-Sweep, Generational, and Reference Counting]]
- [[NUMA Architecture - Non-Uniform Memory Access in Multi-Socket Servers]]
- [[Operating System Kernels - Monolithic vs Microkernel Architectures]]
- Foundational scholarship and primary reference works in Science & Technology/Inventions & Computing
- Cross-disciplinary syntheses and contemporary analytical literature
