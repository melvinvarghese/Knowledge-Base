---
title: "Distributed Tracing - OpenTelemetry Spans, Context Propagation, and Sampling"
tags:
  - distributed-systems
  - observability
  - microservices
  - cloud-computing
  - computing
related:
  - "[[Microservices Architecture and API Gateways]]"
  - "[[Microservices Service Mesh - Envoy Sidecars and mTLS Traffic Control]]"
  - "[[Event-Driven Architecture and Distributed Message Brokers]]"
  - "[[eBPF - Kernel-Level Sandboxed Observability and Networking]]"
created: 2026-12-22
updated: 2026-12-22
---

# Distributed Tracing - OpenTelemetry Spans, Context Propagation, and Sampling

## Overview
Distributed tracing reconstructs the end-to-end execution path and latency breakdown of a single user request across dozens of asynchronous microservices using propagated trace identifiers and hierarchical timing spans.

## Core Mechanics & Foundations
In monolithic programs, stack traces and profilers pinpoint slow functions directly; across microservices, a single API call fans out over HTTP, gRPC, and Kafka queues across independent hosts. Distributed tracing assigns every ingress request a globally unique 128-bit Trace ID. As services invoke downstream dependencies, instrumentation injects W3C Trace Context headers (`traceparent`) carrying the Trace ID and current Span ID across network and queue boundaries. Each unit of work records a Span containing start/end timestamps, parent Span ID, service metadata, and error tags, assembling into a causal Directed Acyclic Graph (DAG). Because capturing 100 percent of spans at high throughput overwhelms storage, collectors apply head-based or tail-based sampling—retaining 100 percent of slow or errored traces while downsampling healthy traffic.

## Modern Applications & Advanced Significance
OpenTelemetry standardized vendor-neutral SDKs, OTLP wire protocols, and eBPF zero-code auto-instrumentation, feeding trace backends like Jaeger, Tempo, and Honeycomb.

## Real-World Impact & Systems
Tracing turns opaque tail-latency spikes and cascading retry storms in cloud architectures into actionable critical-path flamegraphs.

## Key Terminology
- **Trace ID**: Globally unique 128-bit identifier linking every cross-service operation triggered by one request.
- **Span**: Timed, named operation unit recording start time, duration, parent link, and structured attributes.
- **Context Propagation**: Serialization of trace and parent-span metadata across HTTP/gRPC headers or message queues.
- **Tail-Based Sampling**: Buffered trace filtering deciding whether to keep a trace after its final error or latency outcome is known.
- **OpenTelemetry**: CNCF open-source observability standard unifying traces, metrics, and logs.

## References & Further Exploration
- [[Microservices Architecture and API Gateways]]
- [[Microservices Service Mesh - Envoy Sidecars and mTLS Traffic Control]]
- [[Event-Driven Architecture and Distributed Message Brokers]]
- [[eBPF - Kernel-Level Sandboxed Observability and Networking]]
- Foundational scholarship and primary reference works in Science & Technology/Inventions & Computing
- Cross-disciplinary syntheses and contemporary analytical literature
