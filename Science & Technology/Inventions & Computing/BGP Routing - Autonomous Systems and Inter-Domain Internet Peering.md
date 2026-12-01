---
title: "BGP Routing - Autonomous Systems and Inter-Domain Internet Peering"
tags:
  - computing
  - networking
  - bgp
  - internet
  - routing
  - security
related:
  - "[[The Internet Protocol Suite - TCP-IP and Packet Switching]]"
  - "[[Domain Name System (DNS) - Hierarchical Resolution and Anycast Root Servers]]"
  - "[[Software-Defined Networking (SDN) and OpenFlow]]"
  - "[[Content Delivery Networks (CDNs) and Anycast Routing]]"
created: 2026-12-01
updated: 2026-12-01
---

# BGP Routing - Autonomous Systems and Inter-Domain Internet Peering

## Overview
Border Gateway Protocol (BGP) is the inter-domain path-vector routing protocol that stitches tens of thousands of independent Internet networks together into one globally reachable fabric.

## Core Mechanics & Foundations
Unlike intra-domain shortest-path protocols inside one organization, the global Internet comprises roughly 75,000 Autonomous Systems (ASes)—ISPs, cloud providers, universities, and CDNs—each assigned a unique AS Number. Neighboring routers establish TCP port 179 BGP sessions to exchange IP prefix reachability announcements paired with AS-PATH lists, selecting routes not merely by shortest hop count but by commercial peering vs transit policies (typically preferring customer routes over free peers over paid transit providers).

## Modern Applications & Advanced Significance
Because BGP evolved in the late 1980s on implicit mutual trust—memorably sketched on three napkins—misconfigured or malicious ASes can announce IP prefixes they do not own (BGP hijacking) or re-broadcast peer routes mistakenly (route leaks), diverting global traffic into black holes or surveillance detours.

## Real-World Impact & Systems
To harden inter-domain routing without sacrificing decentralized resilience, operators deploy Resource Public Key Infrastructure (RPKI) Route Origin Authorizations (ROAs) cryptographically binding IP prefixes to legitimate origin AS numbers, allowing transit networks to drop invalid hijack announcements automatically.

## Key Terminology
- **Autonomous System**: Collection of IP networks under unified administrative control identified globally by an ASN
- **Path-Vector Protocol**: Routing architecture propagating complete AS-hop sequences alongside prefixes to detect loops and enforce policy
- **Peering vs Transit**: Settlement-free direct traffic swap between equal networks versus paid upstream global reachability
- **BGP Hijacking**: Unauthorized announcement of another organization's IP prefix redirecting global traffic maliciously or accidentally
- **RPKI**: Cryptographic framework signing Route Origin Authorizations to validate legitimate IP-prefix-to-ASN ownership
- **Internet Exchange Point**: Physical high-speed Layer-2 switching fabric where hundreds of networks interconnect to peer directly

## References & Further Exploration
- [[The Internet Protocol Suite - TCP-IP and Packet Switching]]
- [[Domain Name System (DNS) - Hierarchical Resolution and Anycast Root Servers]]
- [[Software-Defined Networking (SDN) and OpenFlow]]
- [[Content Delivery Networks (CDNs) and Anycast Routing]]
- Foundational scholarship and primary reference works in Science & Technology/Inventions & Computing
- Cross-disciplinary syntheses and contemporary analytical literature
