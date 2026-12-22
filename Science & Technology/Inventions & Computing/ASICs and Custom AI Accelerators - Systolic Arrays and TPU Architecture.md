---
title: "ASICs and Custom AI Accelerators - Systolic Arrays and TPU Architecture"
tags:
  - asic
  - ai-accelerators
  - systolic-array
  - computer-architecture
  - hardware
related:
  - "[[Graphics Processing Units (GPUs) - SIMT Parallelism and Tensor Cores]]"
  - "[[Transformer Architecture and Self-Attention Mechanisms]]"
  - "[[Deep Learning and Large Language Models]]"
  - "[[Field-Programmable Gate Arrays (FPGAs) - Reconfigurable Lookup-Table Hardware]]"
created: 2026-12-22
updated: 2026-12-22
---

# ASICs and Custom AI Accelerators - Systolic Arrays and TPU Architecture

## Overview
General-purpose CPUs and even programmable GPUs spend substantial silicon area and energy on instruction fetching, branch prediction, and cache coherence. Application-Specific Integrated Circuits (ASICs) for artificial intelligence—exemplified by Google's Tensor Processing Unit (TPU)—strip away general-purpose control overhead to maximize matrix multiplication throughput per watt.

## Core Mechanics & Foundations
Deep learning training and inference are dominated by dense matrix-matrix multiplications (GEMMs) and convolutions. Rather than repeatedly reading and writing partial sums to registers or DRAM (the memory wall), Google's TPU revives H.T. Kung's 1978 **systolic array** architecture. In a systolic array—such as a 128×128 or 256×256 grid of multiply-accumulate (MAC) units—weights are pre-loaded into cells while activations stream rhythmically across rows and partial sums cascade down columns on every clock tick. Each byte fetched from SRAM is reused hundreds of times across neighboring ALUs without touching external memory. Accelerators pair these arrays with reduced-precision arithmetic (BF16, FP8, INT8), high-bandwidth memory (HBM), and dedicated optical or toroidal chip-to-chip interconnects.

## Modern Applications & Advanced Significance
Beyond Google TPUs (v1 through Trillium), hyperscalers and startups deploy custom silicon including AWS Trainium/Inferentia, Meta MTIA, Apple Neural Engine, and wafer-scale Cerebras CS systems. Modern AI ASICs integrate hardware sparsity engines, on-chip KV-cache SRAM for low-latency autoregressive token generation, and compiler stacks (XLA, Triton) that fuse elementwise operations directly onto matrix outputs.

## Real-World Impact & Systems
Custom AI accelerators power frontier large language model training clusters, real-time speech translation, and ultra-low-power smartphone NPU inference, bending the energy and cost curve of global machine learning infrastructure.

## Key Terminology
- **Systolic Array**: Two-dimensional grid of tightly coupled arithmetic cells pumping data rhythmically to maximize local reuse.
- **Application-Specific Integrated Circuit**: Custom silicon chip (ASIC) engineered for a narrow workload rather than general-purpose computing.
- **Bfloat16 (BF16)**: 16-bit floating-point format preserving FP32's 8-bit exponent range while truncating mantissa bits for AI training.
- **Arithmetic Intensity**: Ratio of floating-point operations performed to bytes transferred from off-chip memory.
- **Matrix Multiply Unit**: Dedicated hardware block (MXU) executing thousands of fused multiply-accumulate operations per clock cycle.

## References & Further Exploration
- [[Graphics Processing Units (GPUs) - SIMT Parallelism and Tensor Cores]]
- [[Transformer Architecture and Self-Attention Mechanisms]]
- [[Deep Learning and Large Language Models]]
- [[Field-Programmable Gate Arrays (FPGAs) - Reconfigurable Lookup-Table Hardware]]
- Foundational scholarship and primary reference works in Science & Technology/Inventions & Computing
- Cross-disciplinary syntheses and contemporary analytical literature
