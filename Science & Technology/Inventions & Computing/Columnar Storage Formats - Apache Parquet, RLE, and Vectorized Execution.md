---
title: "Columnar Storage Formats - Apache Parquet, RLE, and Vectorized Execution"
tags:
  - databases
  - storage
  - data-engineering
  - computing
  - performance
related:
  - "[[Relational Database Management Systems (RDBMS) and SQL]]"
  - "[[Database Indexing - B-Trees, LSM-Trees, and Hash Indexes]]"
  - "[[SIMD Vector Extensions - AVX-512 and ARM Neon Parallelism]]"
  - "[[Data Compression - Huffman Coding, LZ77, and Zstandard (Zstd)]]"
created: 2026-12-22
updated: 2026-12-22
---

# Columnar Storage Formats - Apache Parquet, RLE, and Vectorized Execution

## Overview
Columnar storage formats like Apache Parquet accelerate analytical queries by orders of magnitude over row-oriented tables by storing values of each column contiguously, enabling aggressive compression, predicate pushdown, and SIMD vectorization.

## Core Mechanics & Foundations
Row-oriented engines excel at transactional point lookups but waste I/O reading entire rows when an analytical query sums just two columns out of fifty. Parquet partitions tables horizontally into row groups and vertically into column chunks. Because values within a single column share identical data types and narrow distributions, columnar engines apply lightweight encodings—dictionary encoding, run-length encoding (RLE), and bit-packing—achieving 5x to 10x compression while allowing engines to filter directly on compressed codes. Page-level min/max statistics let query engines skip entire row groups via predicate pushdown. In memory, Apache Arrow and DuckDB feed tight column arrays into CPU cache lines for vectorized SIMD execution, processing thousands of values per loop without virtual-function call overhead.

## Modern Applications & Advanced Significance
Open lakehouse table formats (Apache Iceberg, Delta Lake) layer ACID snapshot metadata atop immutable Parquet files in cloud object storage, unifying warehouse performance with S3 economics.

## Real-World Impact & Systems
Columnar storage and vectorized execution transformed petabyte-scale data warehousing, powering BigQuery, Snowflake, ClickHouse, DuckDB, and Spark.

## Key Terminology
- **Columnar Storage**: Physical layout storing all values of each table column contiguously on disk and in memory.
- **Predicate Pushdown**: Skipping irrelevant data blocks using per-column min/max metadata statistics before decompression.
- **Run-Length Encoding**: Compression scheme replacing repeated consecutive values with a single value and count.
- **Vectorized Execution**: Processing batches of columnar array elements per CPU instruction using SIMD registers.
- **Apache Arrow**: Language-independent in-memory columnar format enabling zero-copy data interchange.

## References & Further Exploration
- [[Relational Database Management Systems (RDBMS) and SQL]]
- [[Database Indexing - B-Trees, LSM-Trees, and Hash Indexes]]
- [[SIMD Vector Extensions - AVX-512 and ARM Neon Parallelism]]
- [[Data Compression - Huffman Coding, LZ77, and Zstandard (Zstd)]]
- Foundational scholarship and primary reference works in Science & Technology/Inventions & Computing
- Cross-disciplinary syntheses and contemporary analytical literature
