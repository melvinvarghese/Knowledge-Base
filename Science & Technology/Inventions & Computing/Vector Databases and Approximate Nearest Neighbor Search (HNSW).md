---
title: "Vector Databases and Approximate Nearest Neighbor Search (HNSW)"
tags:
  - vector-databases
  - hnsw
  - embeddings
  - similarity-search
  - machine-learning
related:
  - "[[Database Indexing - B-Trees, LSM-Trees, and Hash Indexes]]"
  - "[[Deep Learning and Large Language Models]]"
  - "[[Graph Algorithms - BFS, DFS, Dijkstra, and A-Star]]"
created: 2026-12-11
updated: 2026-12-11
---

# Vector Databases and Approximate Nearest Neighbor Search (HNSW)

## Overview
Vector databases store and index high-dimensional numerical embeddings to retrieve semantically similar items via distance metrics rather than exact keyword or relational equality.

## Core Mechanics & Foundations
Unlike B-Trees that order scalar values along a single dimension, vector indexes partition spaces of hundreds or thousands of dimensions using metrics such as cosine similarity, Euclidean distance, or inner product. Hierarchical Navigable Small World (HNSW) graphs construct a multi-layered proximity graph where upper layers contain sparse long-range links for rapid coarse navigation and the bottom layer holds dense local connections for fine-grained greedy search. Complementary quantization techniques like Product Quantization (PQ) compress float32 vectors into compact codebook centroids to reduce memory footprints.

## Modern Applications & Advanced Significance
In modern retrieval-augmented generation (RAG) pipelines, vector databases act as external long-term memory for large language models, grounding responses in private or up-to-date documents. They also power multimodal search across images, audio fingerprints, and protein structures, often combining approximate nearest neighbor (ANN) graph traversal with metadata pre-filtering or hybrid BM25 lexical scoring.

## Real-World Impact & Systems
Specialized engines such as Milvus, Qdrant, Weaviate, and pgvector now underpin recommendation feeds, fraud anomaly detection, and semantic code search at billion-vector scale. Tuning HNSW construction parameters—such as maximum node degree and search beam width—lets engineering teams trade sub-millisecond query latency against recall accuracy and RAM cost.

## Key Terminology
- **Embedding**: A dense floating-point vector representation that maps discrete objects like text, images, or audio into a continuous geometric space.
- **HNSW (Hierarchical Navigable Small World)**: A multi-layer proximity graph index enabling logarithmic-time approximate nearest neighbor search.
- **Cosine Similarity**: A distance metric measuring the cosine of the angle between two vectors, emphasizing orientation over magnitude.
- **Product Quantization (PQ)**: A lossy compression technique that splits high-dimensional vectors into subvectors and replaces each with a learned centroid ID.
- **Recall@K**: An evaluation metric measuring the fraction of true top-K nearest neighbors successfully returned by an approximate search index.
- **Retrieval-Augmented Generation (RAG)**: An architecture that fetches relevant vector-indexed context chunks to condition a language model's output.

## References & Further Exploration
- [[Database Indexing - B-Trees, LSM-Trees, and Hash Indexes]]
- [[Deep Learning and Large Language Models]]
- [[Graph Algorithms - BFS, DFS, Dijkstra, and A-Star]]
- Foundational scholarship and primary reference works in Science & Technology/Inventions & Computing
- Cross-disciplinary syntheses and contemporary analytical literature
