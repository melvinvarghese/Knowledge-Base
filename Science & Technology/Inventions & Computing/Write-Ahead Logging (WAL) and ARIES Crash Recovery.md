---
title: "Write-Ahead Logging (WAL) and ARIES Crash Recovery"
tags:
  - computing
  - databases
  - storage
  - reliability
  - systems
related:
  - "[[Relational Database Management Systems (RDBMS) and SQL]]"
  - "[[Database Indexing - B-Trees, LSM-Trees, and Hash Indexes]]"
  - "[[Solid-State Drives (SSDs) and NAND Flash Memory]]"
  - "[[Multiversion Concurrency Control (MVCC) and Snapshot Isolation]]"
created: 2026-12-22
updated: 2026-12-22
---

# Write-Ahead Logging (WAL) and ARIES Crash Recovery

## Overview
Write-Ahead Logging (WAL) guarantees atomicity and durability in databases and filesystems by recording every intended modification in a sequential, append-only log on stable storage before overwriting in-place data pages. The ARIES protocol standardizes how systems replay and roll back that log after a power loss.

## Core Mechanics & Foundations
Randomly flushing dirty B-tree pages to disk on every transaction commit would cripple throughput and risk partial, torn-page corruption on crash. Under WAL, a transaction commits as soon as its compact log records—identified by monotonically increasing Log Sequence Numbers (LSNs)—are flushed sequentially via fsync. If a crash occurs before dirty pages reach disk, the ARIES (Algorithms for Recovery and Isolation Exploiting Semantics) protocol executes three passes: Analysis scans from the last checkpoint to identify dirty pages and active transactions; Redo repeats history forward from the earliest dirty-page LSN to restore the exact pre-crash state; and Undo rolls back uncommitted transactions backward using Compensation Log Records (CLRs) so repeated crashes remain idempotent.

## Modern Applications & Advanced Significance
Modern engines pair WAL with group commit (batching multiple concurrent transactions into a single fsync), doublewrite buffers or full-page-writes after checkpoints to defeat torn pages, and physical-logical ('physiological') logging that minimizes log volume. In distributed cloud-native databases like Amazon Aurora and Neon, the WAL stream itself becomes the primary storage protocol, shipped asynchronously to multi-zone page servers that materialize data blocks on demand. NVMe Zoned Namespaces (ZNS) and io_uring further slash WAL flush latency.

## Real-World Impact & Systems
WAL is the quiet workhorse behind ACID guarantees in PostgreSQL, SQLite, MySQL InnoDB, RocksDB, and journaling filesystems like ext4 and XFS. Beyond crash recovery, continuous WAL shipping enables physical streaming replication, read replicas, and point-in-time recovery (PITR) to rewind a database to the exact second before an accidental table drop. Misconfigured WAL flushing (such as disabling fsync) trades durability for synthetic speed and risks silent corruption after sudden power loss.

## Key Terminology
- **Write-Ahead Logging**: Durability protocol requiring all data modifications to be written to an append-only log before dirty pages are flushed.
- **Log Sequence Number**: Monotonically increasing identifier (LSN) ordering every record in a write-ahead log and stamped onto modified pages.
- **ARIES**: Three-phase database recovery algorithm (Analysis, Redo, Undo) supporting physiological logging and idempotent crash restarts.
- **Compensation Log Record**: Special log entry (CLR) written during crash Undo so interrupted recoveries do not re-undo the same step.
- **Torn Page**: Partial page write caused by a power failure midway through flushing a multi-kilobyte database block to storage.
- **Group Commit**: Optimization that batches log records from multiple concurrent transactions into a single sequential disk flush.

## References & Further Exploration
- [[Relational Database Management Systems (RDBMS) and SQL]]
- [[Database Indexing - B-Trees, LSM-Trees, and Hash Indexes]]
- [[Solid-State Drives (SSDs) and NAND Flash Memory]]
- [[Multiversion Concurrency Control (MVCC) and Snapshot Isolation]]
- Foundational scholarship and primary reference works in Science & Technology/Inventions & Computing
- Cross-disciplinary syntheses and contemporary analytical literature
