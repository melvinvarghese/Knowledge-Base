---
title: "Multiversion Concurrency Control (MVCC) and Snapshot Isolation"
tags:
  - computing
  - databases
  - concurrency
  - transactions
  - systems
related:
  - "[[Write-Ahead Logging (WAL) and ARIES Crash Recovery]]"
  - "[[Database Sharding and Distributed Transactions - Two-Phase Commit (2PC)]]"
  - "[[Relational Database Management Systems (RDBMS) and SQL]]"
  - "[[Concurrency - Mutexes, Semaphores, and Deadlock Prevention]]"
created: 2026-12-22
updated: 2026-12-22
---

# Multiversion Concurrency Control (MVCC) and Snapshot Isolation

## Overview
Multiversion Concurrency Control (MVCC) allows database readers and writers to execute simultaneously without blocking each other by retaining multiple timestamped versions of each record. Every transaction reads from a consistent point-in-time snapshot rather than waiting on shared read locks.

## Core Mechanics & Foundations
In traditional two-phase locking (2PL), long-running analytical queries hold shared locks that stall concurrent writes, and writers block readers. Under MVCC, updating a row creates a new version tagged with the writer's transaction ID rather than overwriting the old version in place. Each incoming transaction receives a snapshot visibility list—recording which transaction IDs were committed before it began—so it sees only consistent historical versions (Snapshot Isolation), while concurrent writers only conflict if they modify the exact same row.

## Modern Applications & Advanced Significance
Databases implement MVCC storage in two main ways: append-only tuple versions stored directly in heap pages (PostgreSQL) or in-place updates paired with rollback undo logs (MySQL InnoDB and Oracle). Because Snapshot Isolation alone permits subtle 'write skew' anomalies across disjoint rows, Serializable Snapshot Isolation (SSI) tracks read-write dependency cycles (SIREAD locks) to abort conflicting schedules without sacrificing lock-free reads. Background vacuuming and garbage collection reclaim obsolete dead tuples once no active snapshot can see them.

## Real-World Impact & Systems
MVCC underpins nearly every modern relational and NewSQL database—including PostgreSQL, MySQL, CockroachDB, and Spanner—enabling mixed OLTP and reporting workloads to coexist smoothly. Understanding MVCC trade-offs is vital for database administrators: long-running idle-in-transaction sessions pin old snapshots, halting vacuum reclamation and causing severe table bloat or transaction-ID wraparound hazards. Choosing between Read Committed, Repeatable Read, and Serializable isolation directly trades concurrency throughput against strict anomaly prevention.

## Key Terminology
- **Multiversion Concurrency Control**: Concurrency technique (MVCC) maintaining multiple historical row versions so readers never block writers and writers never block readers.
- **Snapshot Isolation**: Isolation level in which every transaction reads a consistent point-in-time view of committed data as of its start.
- **Write Skew**: Concurrency anomaly under Snapshot Isolation where two concurrent transactions read overlapping data and update disjoint rows inconsistently.
- **Serializable Snapshot Isolation**: Optimistic concurrency protocol (SSI) that detects dependency cycles to guarantee full serializability atop MVCC.
- **Vacuuming**: Background garbage-collection process that reclaims storage occupied by obsolete tuple versions no longer visible to active snapshots.
- **Undo Log**: Storage log holding prior row images used both for transaction rollback and reconstructing older MVCC snapshots.

## References & Further Exploration
- [[Write-Ahead Logging (WAL) and ARIES Crash Recovery]]
- [[Database Sharding and Distributed Transactions - Two-Phase Commit (2PC)]]
- [[Relational Database Management Systems (RDBMS) and SQL]]
- [[Concurrency - Mutexes, Semaphores, and Deadlock Prevention]]
- Foundational scholarship and primary reference works in Science & Technology/Inventions & Computing
- Cross-disciplinary syntheses and contemporary analytical literature
