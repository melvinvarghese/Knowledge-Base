---
title: "Decentralized Exchanges (DEXs) and Automated Market Makers (AMMs)"
tags:
  - defi
  - automated-market-makers
  - decentralized-exchanges
  - market-microstructure
  - liquidity
related:
  - "[[Cryptocurrencies and Blockchain Economics - Proof-of-Work, Smart Contracts, and DeFi]]"
  - "[[Market Microstructure - Order Books, Bid-Ask Spreads, Adverse Selection, and Liquidity Provision]]"
  - "[[Algorithmic Stablecoins and Tokenomics - Collateralization, Seigniorage, and De-Pegging Risk]]"
created: 2026-12-22
updated: 2026-12-22
---

# Decentralized Exchanges (DEXs) and Automated Market Makers (AMMs)

## Overview
Decentralized Exchanges replace centralized limit order books with Automated Market Makers (AMMs)—smart-contract liquidity pools that price digital assets algorithmically without custodial intermediaries.

## Core Mechanics & Foundations
Traditional exchanges match buyers and sellers through continuous order books maintained by professional market makers. Early blockchains lacked the throughput for high-frequency order updates, spurring AMMs such as Uniswap to use a constant-product invariant (x · y = k). Passive liquidity providers (LPs) deposit token pairs into shared pools and earn trading fees, while traders swap directly against pool reserves along a deterministic bonding curve. Concentrated liquidity designs (Uniswap v3) allow LPs to allocate capital within narrow price ranges, multiplying capital efficiency.

## Modern Applications & Advanced Significance
However, passive LPs face 'impermanent loss' (or loss-versus-rebalancing): when external market prices move, arbitrageurs trade against stale AMM quotes until pool ratios re-align, systematically extracting value from LPs.

## Real-World Impact & Systems
DEXs have processed trillions in cumulative volume, demonstrating permissionless financial infrastructure while exposing challenges in Maximal Extractable Value (MEV) sandwich attacks and regulatory AML compliance.

## Key Terminology
- **Automated Market Maker**: Smart-contract protocol pricing assets via mathematical bonding curves against pooled liquidity reserves.
- **Constant-Product Formula**: Invariant rule (x * y = k) dictating that the product of two token reserves remains constant across trades.
- **Impermanent Loss**: Opportunity cost suffered by AMM liquidity providers relative to simply holding assets when relative prices diverge.
- **Concentrated Liquidity**: AMM mechanism letting liquidity providers target capital within custom price intervals for higher fee yield.
- **Maximal Extractable Value**: Profit captured by block validators or searchers by reordering, inserting, or censoring pending transactions.

## References & Further Exploration
- [[Cryptocurrencies and Blockchain Economics - Proof-of-Work, Smart Contracts, and DeFi]]
- [[Market Microstructure - Order Books, Bid-Ask Spreads, Adverse Selection, and Liquidity Provision]]
- [[Algorithmic Stablecoins and Tokenomics - Collateralization, Seigniorage, and De-Pegging Risk]]
- Foundational scholarship and primary reference works in Economics, Finance & Geopolitics
- Cross-disciplinary syntheses and contemporary analytical literature
