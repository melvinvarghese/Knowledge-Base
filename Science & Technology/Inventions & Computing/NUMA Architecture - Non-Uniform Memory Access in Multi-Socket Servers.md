---
title: "NUMA Architecture - Non-Uniform Memory Access in Multi-Socket Servers"
tags:
  - computing
  - cpu-architecture
  - systems
  - memory
  - performance
related:
  - "[[Asymmetric Multiprocessing and Cache Coherence - MESI Protocol]]"
  - "[[Virtual Memory - Paging, Page Tables, and Translation Lookaside Buffers]]"
  - "[[Operating System Kernels - Monolithic vs Microkernel Architectures]]"
  - "[[Zero-Copy Networking - DPDK and io_uring Asynchronous I-O]]"
created: 2026-12-22
updated: 2026-12-22
---

# NUMA Architecture - Non-Uniform Memory Access in Multi-Socket Servers

## Overview
Non-Uniform Memory Access (NUMA) is a shared-memory multiprocessor design in which a CPU core accesses RAM attached to its own local socket or chiplet faster than memory attached to a remote socket. Scaling beyond a few dozen cores makes NUMA-aware scheduling and allocation essential.

## Core Mechanics & Foundations
In early symmetric multiprocessing (SMP) servers, all CPUs contended for a single shared memory bus, creating a severe bandwidth bottleneck as core counts grew. NUMA eliminates that bottleneck by giving each processor socket (or multi-chiplet die) its own integrated memory controllers and local DRAM channels, linked to other sockets via high-speed coherent interconnects like Intel UPI or AMD Infinity Fabric. While software still sees one unified physical address space, accessing remote DRAM incurs extra interconnect hops, roughly doubling memory latency and halving effective bandwidth compared to local DRAM.

## Modern Applications & Advanced Significance
Operating system kernels like Linux manage NUMA topology using 'first-touch' physical page allocation—mapping virtual pages to the DRAM node of the CPU core that first writes to them—paired with automatic NUMA balancing that migrates pages and threads closer together. High-performance databases, JVM runtimes, and DPDK packet engines explicitly pin worker threads to specific NUMA cores (via numactl or pthread affinity) and allocate per-node lock-free memory pools. Compute Express Link (CXL) extends NUMA concepts further, exposing pooled external memory over PCIe as high-latency 'tier-2' NUMA nodes.

## Real-World Impact & Systems
Ignoring NUMA topology on modern 64- to 256-core servers causes severe, hard-to-diagnose performance cliffs: if a single initialization thread touches all memory before spawning workers across sockets, every remote worker saturates the inter-socket interconnect. Similarly, placing a 100-Gbps network card on PCIe lanes attached to Socket 0 while running packet-processing threads on Socket 1 wastes interconnect bandwidth. Modern cloud hypervisors expose virtual NUMA (vNUMA) topologies to large virtual machines so guest databases can optimize locality.

## Key Terminology
- **Non-Uniform Memory Access**: Multiprocessor memory design (NUMA) where memory access latency depends on the physical distance between CPU and DRAM node.
- **First-Touch Policy**: OS memory allocation strategy that places a physical RAM page on the NUMA node of the core that first faults on it.
- **Coherent Interconnect**: High-speed point-to-point link (such as UPI or Infinity Fabric) connecting sockets while maintaining cache coherence.
- **Thread Pinning**: Binding a software thread to specific CPU cores to preserve L1/L2 cache warmth and local NUMA memory access.
- **NUMA Node**: Logical grouping of CPU cores and their directly attached local DRAM controllers.
- **Compute Express Link**: Cache-coherent PCIe-based interconnect standard (CXL) enabling memory expansion and pooling across servers.

## References & Further Exploration
- [[Asymmetric Multiprocessing and Cache Coherence - MESI Protocol]]
- [[Virtual Memory - Paging, Page Tables, and Translation Lookaside Buffers]]
- [[Operating System Kernels - Monolithic vs Microkernel Architectures]]
- [[Zero-Copy Networking - DPDK and io_uring Asynchronous I-O]]
- Foundational scholarship and primary reference works in Science & Technology/Inventions & Computing
- Cross-disciplinary syntheses and contemporary analytical literature
