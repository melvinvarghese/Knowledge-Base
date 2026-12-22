---
title: "Actors and Communicating Sequential Processes (CSP) - Message-Passing Concurrency"
tags:
  - concurrency
  - actor-model
  - csp
  - distributed-systems
  - computing
related:
  - "[[Concurrency - Mutexes, Semaphores, and Deadlock Prevention]]"
  - "[[Software Transactional Memory and Lock-Free Data Structures]]"
  - "[[Distributed Consensus - Paxos and Raft Algorithms]]"
  - "[[Event-Driven Architecture and Distributed Message Brokers]]"
created: 2026-12-22
updated: 2026-12-22
---

# Actors and Communicating Sequential Processes (CSP) - Message-Passing Concurrency

## Overview
Shared-memory multithreading with locks and mutexes is notoriously prone to data races, deadlocks, and priority inversion. Message-passing concurrency models—chiefly Carl Hewitt's Actor Model and Tony Hoare's Communicating Sequential Processes (CSP)—avoid shared mutable state altogether by coordinating independent computations through explicit message exchange.

## Core Mechanics & Foundations
In the Actor Model (1973), the fundamental unit of computation is an isolated actor encapsulating private state, behavior, and an asynchronous mailbox. Upon receiving a message, an actor may modify its own state, send messages to known actor addresses, or spawn new actors—never mutating another actor's memory directly. Location transparency allows actors to run across CPU cores or network nodes identically. By contrast, Hoare's CSP (1978) decouples anonymous processes from named *channels*: processes communicate by reading from and writing to typed channels, traditionally via synchronous rendezvous where sender and receiver block until both are ready (though buffered channels relax this).

## Modern Applications & Advanced Significance
The Actor Model powers Erlang and Elixir's BEAM virtual machine, where millions of lightweight, isolated processes use "let it crash" supervision trees to achieve nine-nines telecom reliability, as well as Akka (JVM) and Microsoft Orleans (virtual actors). CSP directly inspired Go's goroutines and channels, Clojure's `core.async`, and Occam. Modern runtime schedulers multiplex thousands of actors or goroutines onto a small pool of OS threads using work-stealing queues.

## Real-World Impact & Systems
Message-passing architectures underpin WhatsApp's messaging backbone, Discord's real-time presence servers, cloud gaming backends, and high-throughput IoT ingestion pipelines, proving that "share memory by communicating" scales more predictably than coarse-grained locking.

## Key Terminology
- **Actor Model**: Concurrency paradigm where isolated entities encapsulate private state and interact solely via asynchronous messages.
- **Communicating Sequential Processes**: Formal concurrency model (CSP) where independent processes synchronize over named communication channels.
- **Supervision Tree**: Hierarchical fault-tolerance pattern in actor systems where parent supervisors restart failed child actors cleanly.
- **Location Transparency**: Design property allowing message passing to work identically whether the target actor is local or remote.
- **Rendezvous Synchronization**: Channel semantics in which sender and receiver block until both are ready to transfer a message.

## References & Further Exploration
- [[Concurrency - Mutexes, Semaphores, and Deadlock Prevention]]
- [[Software Transactional Memory and Lock-Free Data Structures]]
- [[Distributed Consensus - Paxos and Raft Algorithms]]
- [[Event-Driven Architecture and Distributed Message Brokers]]
- Foundational scholarship and primary reference works in Science & Technology/Inventions & Computing
- Cross-disciplinary syntheses and contemporary analytical literature
