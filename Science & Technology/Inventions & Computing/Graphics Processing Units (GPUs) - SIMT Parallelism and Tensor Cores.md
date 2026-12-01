---
title: "Graphics Processing Units (GPUs) - SIMT Parallelism and Tensor Cores"
tags:
  - computing
  - computer-architecture
  - gpu
  - parallel-computing
  - ai-hardware
  - graphics
related:
  - "[[CPU Architecture - Pipelining, Branch Prediction, and Out-of-Order Execution]]"
  - "[[Ray Tracing and Real-Time Computer Graphics Rendering]]"
  - "[[Transformer Architecture and Self-Attention Mechanisms]]"
  - "[[Artificial Neural Networks - Perceptrons and Multi-Layer Backpropagation]]"
created: 2026-12-01
updated: 2026-12-01
---

# Graphics Processing Units (GPUs) - SIMT Parallelism and Tensor Cores

## Overview
Graphics Processing Units sacrifice single-thread latency and complex speculation in favor of thousands of lightweight arithmetic units, transforming high-throughput pixel shading into the computational bedrock of modern AI and scientific simulation.

## Core Mechanics & Foundations
Whereas a CPU devotes vast silicon die area to deep out-of-order execution buffers, branch predictors, and megabytes of low-latency cache to minimize single-thread latency, a GPU packs dozens of Streaming Multiprocessors populated with simple ALUs and massive register files. Executing under Single-Instruction Multiple-Thread (SIMT) scheduling, GPUs bundle 32 threads into warps that execute the same instruction concurrently while hiding high-bandwidth memory latency via instant zero-cost warp context switching.

## Modern Applications & Advanced Significance
Modern architectures integrate dedicated hardware accelerators alongside general shader cores: ray-tracing (RT) cores accelerate bounding-volume-hierarchy intersection tests, while Tensor Cores execute fused matrix multiply-accumulate operations (D = A * B + C) on 4x4 or larger tiles in a single clock cycle across FP16, BF16, and FP8 precisions.

## Real-World Impact & Systems
Paired with high-bandwidth stacked HBM memory and NVLink interconnects, GPU clusters train frontier large language models, simulate protein folding and fluid dynamics, and render photorealistic real-time games.

## Key Terminology
- **SIMT Architecture**: Single-Instruction Multiple-Thread execution model issuing one instruction across parallel lockstep thread groups
- **Warp / Wavefront**: Hardware scheduling group of 32 or 64 GPU threads executing instructions synchronously on one multiprocessor
- **Tensor Core**: Specialized matrix-math hardware unit performing mixed-precision multiply-accumulate tiles in one cycle
- **Latency Hiding**: Masking slow global DRAM stalls by switching instantaneously between dozens of resident active warps
- **High Bandwidth Memory**: 3D-stacked DRAM dies connected via wide silicon interposers delivering terabytes per second to GPUs
- **Thread Divergence**: Performance penalty incurred when threads within the same warp take opposing conditional if-else branches

## References & Further Exploration
- [[CPU Architecture - Pipelining, Branch Prediction, and Out-of-Order Execution]]
- [[Ray Tracing and Real-Time Computer Graphics Rendering]]
- [[Transformer Architecture and Self-Attention Mechanisms]]
- [[Artificial Neural Networks - Perceptrons and Multi-Layer Backpropagation]]
- Foundational scholarship and primary reference works in Science & Technology/Inventions & Computing
- Cross-disciplinary syntheses and contemporary analytical literature
