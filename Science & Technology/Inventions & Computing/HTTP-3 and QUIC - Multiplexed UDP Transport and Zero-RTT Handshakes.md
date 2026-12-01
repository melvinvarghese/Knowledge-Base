---
title: "HTTP-3 and QUIC - Multiplexed UDP Transport and Zero-RTT Handshakes"
tags:
  - computing
  - networking
  - http3
  - quic
  - protocols
  - web-performance
related:
  - "[[TCP Congestion Control - Tahoe, Reno, and BBR]]"
  - "[[Secure Sockets Layer and Transport Layer Security (TLS-SSL)]]"
  - "[[The Internet Protocol Suite - TCP-IP and Packet Switching]]"
  - "[[The World Wide Web - Tim Berners-Lee and Hypertext]]"
created: 2026-12-01
updated: 2026-12-01
---

# HTTP-3 and QUIC - Multiplexed UDP Transport and Zero-RTT Handshakes

## Overview
HTTP/3 replaces thirty years of TCP-based web transport with QUIC, an encrypted-by-default UDP transport protocol that eliminates transport-level head-of-line blocking, merges cryptographic handshakes, and survives mobile IP switches.

## Core Mechanics & Foundations
Although HTTP/2 multiplexed parallel web requests onto one connection, running atop TCP meant a single dropped packet froze every concurrent stream in kernel buffers until retransmission arrived (TCP head-of-line blocking). QUIC moves reliability, congestion control, and stream framing into user-space over UDP packets: each independent QUIC stream orders only its own frames, so losing one image packet never stalls parallel API or script streams.

## Modern Applications & Advanced Significance
Furthermore, QUIC fuses transport setup directly with TLS 1.3 cryptography, cutting cold connection establishment from three round trips (TCP + TLS) down to one round trip—or zero round trips (0-RTT) when resuming sessions with cached cryptographic tokens. Connections identify themselves via cryptographic Connection IDs rather than IP-port four-tuples, letting smartphones roam seamlessly between Wi-Fi and 5G without dropping active video streams or downloads.

## Real-World Impact & Systems
Standardized by the IETF and deployed across Google, Cloudflare, Meta, and modern browsers, QUIC now carries a substantial share of global web traffic while enabling rapid user-space congestion control updates independent of slow OS kernel release cycles.

## Key Terminology
- **QUIC**: Encrypted, multiplexed, stream-independent transport protocol built atop UDP to replace TCP for modern web traffic
- **Head-of-Line Blocking**: Transport stall occurring when one lost packet holds up delivery of unrelated parallel streams sharing a byte queue
- **Zero-RTT Handshake**: Session resumption capability allowing clients to transmit encrypted HTTP requests in the very first packet flight
- **Connection Migration**: QUIC feature preserving active sessions across Wi-Fi-to-cellular IP shifts via invariant Connection IDs
- **User-Space Transport**: Implementing protocol state machines inside application libraries rather than OS kernels for rapid iteration
- **QPACK**: Header compression scheme adapted specifically for HTTP/3 to avoid cross-stream ordering dependencies

## References & Further Exploration
- [[TCP Congestion Control - Tahoe, Reno, and BBR]]
- [[Secure Sockets Layer and Transport Layer Security (TLS-SSL)]]
- [[The Internet Protocol Suite - TCP-IP and Packet Switching]]
- [[The World Wide Web - Tim Berners-Lee and Hypertext]]
- Foundational scholarship and primary reference works in Science & Technology/Inventions & Computing
- Cross-disciplinary syntheses and contemporary analytical literature
