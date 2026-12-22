---
title: "Code Generation and Register Allocation - Graph Coloring and Linear Scan"
tags:
  - compilers
  - register-allocation
  - code-generation
  - graph-algorithms
  - computing
related:
  - "[[Compilers and Interpreters - Lexing, Parsing, and LLVM Intermediate Representation]]"
  - "[[Graph Algorithms - BFS, DFS, Dijkstra, and A-Star]]"
  - "[[CPU Architecture - Pipelining, Branch Prediction, and Out-of-Order Execution]]"
  - "[[Static Single Assignment]]"
created: 2026-12-22
updated: 2026-12-22
---

# Code Generation and Register Allocation - Graph Coloring and Linear Scan

## Overview
A compiler's intermediate representation (IR) assumes an infinite supply of virtual registers, yet physical CPUs provide only a tiny bank of fast architectural registers (such as 16 general-purpose registers in x86-64). Register allocation bridges this gap—deciding which values stay in registers and which must "spill" to slow stack memory.

## Core Mechanics & Foundations
Register allocation begins with **liveness analysis**, computing the program points where each variable holds a value needed later. Gregory Chaitin (1981) famously reduced register allocation to **graph coloring**: construct an interference graph where each virtual variable is a node and an edge connects two variables that are simultaneously live. Assigning $K$ physical registers corresponds to $K$-coloring the graph so no connected neighbors share a color. Because $K$-coloring is NP-complete, Chaitin-Briggs allocators heuristically simplify nodes with degree $< K$, push them onto a stack, and if stuck, select low-cost variables to spill to memory before rewriting and retrying. For faster compilation in JIT engines, **Linear Scan** (Poletto and Sarkar, 1999) sorts live intervals by start position and greedily assigns registers in $O(n)$ time.

## Modern Applications & Advanced Significance
Modern compilers like LLVM and GCC leverage **Static Single Assignment (SSA)** form before register allocation: SSA interference graphs are chordal graphs, which can be colored optimally in polynomial time prior to coalescing phi-nodes. Production allocators also perform register coalescing (eliminating redundant `mov` instructions) and live-range splitting around hot loops.

## Real-World Impact & Systems
Register allocation quality directly dictates binary performance and energy efficiency across every compiled program, from operating system kernels and game engines to WebAssembly JIT runtimes.

## Key Terminology
- **Register Allocation**: Compiler optimization mapping an unbounded number of virtual variables onto a fixed set of physical CPU registers.
- **Interference Graph**: Undirected graph whose edges link variables that are simultaneously live and thus cannot share a register.
- **Register Spilling**: Generating load and store instructions to temporarily evict a variable from a register to stack memory.
- **Liveness Analysis**: Backward dataflow analysis determining whether a variable's current value may be read before being overwritten.
- **Linear Scan Allocation**: Fast, greedy register assignment algorithm operating over sorted live intervals, widely used in JIT compilers.

## References & Further Exploration
- [[Compilers and Interpreters - Lexing, Parsing, and LLVM Intermediate Representation]]
- [[Graph Algorithms - BFS, DFS, Dijkstra, and A-Star]]
- [[CPU Architecture - Pipelining, Branch Prediction, and Out-of-Order Execution]]
- [[Compilers and Interpreters - From Source Code to Machine Code]]
- Foundational scholarship and primary reference works in Science & Technology/Inventions & Computing
- Cross-disciplinary syntheses and contemporary analytical literature
