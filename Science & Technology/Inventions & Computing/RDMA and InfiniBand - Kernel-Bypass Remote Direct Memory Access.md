---
title: "RDMA and InfiniBand - Kernel-Bypass Remote Direct Memory Access"
tags:
  - computing
  - networking
  - hpc
  - ai-infrastructure
  - systems
related:
  - "[[Zero-Copy Networking - DPDK and io_uring Asynchronous I-O]]"
  - "[[Memory-Mapped I-O and Direct Memory Access (DMA)]]"
  - "[[Graphics Processing Units (GPUs) - SIMT Parallelism and Tensor Cores]]"
  - "[[NUMA Architecture - Non-Uniform Memory Access in Multi-Socket Servers]]"
created: 2026-12-22
updated: 2026-12-22
---

# RDMA and InfiniBand - Kernel-Bypass Remote Direct Memory Access

## Overview
Remote Direct Memory Access (RDMA) enables one computer to read from or write directly into the main memory of another computer over a network without involving either machine's operating system kernel or CPU. InfiniBand and RoCEv2 implement RDMA at multi-hundred-gigabit speeds with microsecond latency.

## Core Mechanics & Foundations
Traditional TCP/IP networking copies packets multiple times between application buffers, kernel socket buffers, and network interface cards (NICs), burning CPU cycles on interrupts, context switches, and protocol state machines. Under RDMA, an application registers pinned memory regions with an RDMA-capable NIC (RNIC) and posts asynchronous work requests directly to user-space queue pairs (Send, Receive, and Completion Queues). The RNIC hardware handles reliable packetization, congestion control, and DMA directly into the remote host's pre-authorized virtual memory addresses using one-sided RDMA Read/Write verbs, freeing host CPUs completely.

## Modern Applications & Advanced Significance
While InfiniBand uses a dedicated lossless link-layer fabric with credit-based flow control, RDMA over Converged Ethernet (RoCEv2) brings RDMA onto standard Ethernet data centers using Priority Flow Control (PFC) and Explicit Congestion Notification (ECN). GPUDirect RDMA extends the pipeline straight into GPU HBM memory over PCIe or NVLink switches, allowing distributed AI training clusters to execute AllReduce gradient synchronizations without staging tensors through host DRAM. Storage protocols like NVMe-oF (NVMe over Fabrics) use RDMA to deliver remote flash storage at near-local latencies.

## Real-World Impact & Systems
RDMA is the nervous system of modern supercomputers and large-scale generative AI training clusters, where tens of thousands of GPUs must synchronize terabytes of parameters every second. In financial trading and distributed databases (such as FaRM and PolarDB), sub-two-microsecond RDMA round-trips enable disaggregated memory pools and ultra-low-latency consensus. Managing lossless Ethernet fabrics remains operationally delicate, however, because misconfigured Priority Flow Control can trigger network-wide pause storms.

## Key Terminology
- **Remote Direct Memory Access**: Networking technology (RDMA) allowing direct memory-to-memory transfers between hosts while bypassing OS kernels and CPUs.
- **InfiniBand**: High-throughput, low-latency lossless switched fabric interconnect widely used in supercomputing and AI clusters.
- **RoCEv2**: RDMA over Converged Ethernet protocol encapsulating RDMA transport packets inside standard UDP/IP frames.
- **Kernel Bypass**: Architecture allowing user-space applications to interact directly with hardware queues without system-call overhead.
- **GPUDirect RDMA**: Extension enabling RDMA network adapters to transfer data directly into and out of GPU device memory.
- **Queue Pair**: Fundamental RDMA communication endpoint consisting of a Send Queue and a Receive Queue mapped into user space.

## References & Further Exploration
- [[Zero-Copy Networking - DPDK and io_uring Asynchronous I-O]]
- [[Memory-Mapped I-O and Direct Memory Access (DMA)]]
- [[Graphics Processing Units (GPUs) - SIMT Parallelism and Tensor Cores]]
- [[NUMA Architecture - Non-Uniform Memory Access in Multi-Socket Servers]]
- Foundational scholarship and primary reference works in Science & Technology/Inventions & Computing
- Cross-disciplinary syntheses and contemporary analytical literature
