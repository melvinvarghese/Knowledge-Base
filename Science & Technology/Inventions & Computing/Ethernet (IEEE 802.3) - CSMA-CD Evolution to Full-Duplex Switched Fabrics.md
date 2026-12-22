---
title: "Ethernet (IEEE 802.3) - CSMA-CD Evolution to Full-Duplex Switched Fabrics"
tags:
  - networking
  - computing
  - protocols
  - hardware
  - telecommunications
related:
  - "[[The Internet Protocol Suite - TCP-IP and Packet Switching]]"
  - "[[Software-Defined Networking (SDN) and OpenFlow]]"
  - "[[Zero-Copy Networking - DPDK and io_uring Asynchronous I-O]]"
  - "[[Fiber-Optic Telecommunications - Total Internal Reflection and WDM]]"
created: 2026-12-22
updated: 2026-12-22
---

# Ethernet (IEEE 802.3) - CSMA-CD Evolution to Full-Duplex Switched Fabrics

## Overview
Ethernet evolved from a shared-coaxial contention bus using CSMA/CD collision detection into the universal full-duplex switched Layer 2 fabric powering local networks and 800-gigabit AI datacenter clusters.

## Core Mechanics & Foundations
Originally designed at Xerox PARC in 1973 by Bob Metcalfe, classic Ethernet connected hosts to a shared coaxial cable where stations listened before transmitting and backed off exponentially upon collisions (Carrier-Sense Multiple Access with Collision Detection, CSMA/CD). As twisted-pair cabling and multi-port switches replaced passive hubs, every link became a dedicated point-to-point full-duplex channel with separate transmit and receive pairs—eliminating collisions entirely. Ethernet frames encapsulate Layer 3 packets with 48-bit source/destination MAC addresses, EtherType, and a 32-bit CRC frame check sequence. Switches learn MAC-to-port mappings dynamically and forward frames at line rate using cut-through or store-and-forward silicon ASICs.

## Modern Applications & Advanced Significance
Modern 100GbE, 400GbE, and 800GbE fabrics pair PAM4 optical modulation, Priority Flow Control (PFC), and RoCEv2 (RDMA over Converged Ethernet) to deliver lossless ultra-low-latency interconnects for distributed GPU training.

## Real-World Impact & Systems
Backward-compatible framing and commodity silicon made IEEE 802.3 the unchallenged global standard for enterprise LANs, industrial automation, and cloud datacenters.

## Key Terminology
- **CSMA/CD**: Legacy shared-medium access protocol detecting simultaneous transmissions and applying exponential backoff.
- **MAC Address**: 48-bit hardware link-layer identifier burned into network interfaces for Layer 2 frame switching.
- **Full-Duplex Switched Fabric**: Collision-free point-to-point Ethernet topology allowing simultaneous bidirectional transmission.
- **PAM4**: Four-level pulse amplitude modulation doubling data rate per symbol over high-speed optical/copper links.
- **RoCEv2**: RDMA over Converged Ethernet enabling kernel-bypass memory transfers across standard IP/Ethernet fabrics.

## References & Further Exploration
- [[The Internet Protocol Suite - TCP-IP and Packet Switching]]
- [[Software-Defined Networking (SDN) and OpenFlow]]
- [[Zero-Copy Networking - DPDK and io_uring Asynchronous I-O]]
- [[Fiber-Optic Telecommunications - Total Internal Reflection and WDM]]
- Foundational scholarship and primary reference works in Science & Technology/Inventions & Computing
- Cross-disciplinary syntheses and contemporary analytical literature
