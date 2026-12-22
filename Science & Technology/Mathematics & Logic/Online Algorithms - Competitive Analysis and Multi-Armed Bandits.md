---
title: "Online Algorithms - Competitive Analysis and Multi-Armed Bandits"
tags:
  - mathematics
  - online-algorithms
  - probability-theory
  - optimization
  - reinforcement-learning
related:
  - "[[Markov Decision Processes (MDPs) and Bellman Equations]]"
  - "[[Game Theory - Zero-Sum Games, Minimax Theorem, and Mixed Strategies]]"
  - "[[Martingale Theory - Fair Games and Optional Stopping]]"
created: 2026-12-22
updated: 2026-12-22
---

# Online Algorithms - Competitive Analysis and Multi-Armed Bandits

## Overview
Online algorithms process sequences of requests or observations incrementally, making irrevocable decisions without knowledge of the future. Their performance is evaluated against an omniscient offline benchmark using competitive analysis in adversarial settings or regret minimization in stochastic and game-theoretic models.

## Core Mechanics & Foundations
In adversarial online algorithms, an algorithm $A$ is $c$-competitive if for every input sequence $\sigma$, its cost satisfies $A(\sigma) \le c \cdot \operatorname{OPT}(\sigma) + \alpha$, where $\operatorname{OPT}(\sigma)$ is the optimal offline cost. Classic examples include the ski-rental problem (yielding a deterministic $2$-competitive threshold and a randomized $e/(e-1)$-competitive distribution), paging/caching (where LRU is $k$-competitive and randomized marking achieves $O(\log k)$), and the $k$-server problem. In online learning and Multi-Armed Bandits (MAB), a learner repeatedly selects an arm $i_t \in \{1, \dots, K\}$ and observes only that arm's reward, balancing exploration against exploitation. Performance is measured by cumulative regret $R_T = \max_i \sum_{t=1}^T r_{t,i} - \sum_{t=1}^T r_{t, i_t}$, where algorithms like UCB1 (Upper Confidence Bound) and Thompson Sampling achieve $O(\log T)$ instance-dependent regret in stochastic bandits, while EXP3 achieves $O(\sqrt{KT \log K})$ regret against oblivious adversaries.

## Modern Applications & Advanced Significance
Modern online optimization unifies online convex optimization (OCO)—such as Online Gradient Descent and Follow-the-Regularized-Leader (FTRL)—with Blackwell approachability and mirror descent. Contextual bandits incorporate feature vectors into reward models, bridging MABs and full reinforcement learning. In competitive analysis, researchers increasingly study algorithms with predictions (learning-augmented algorithms), which combine machine-learned forecasts with worst-case guarantees to achieve near-optimal performance when predictions are accurate while retaining bounded competitive ratios when predictions fail.

## Real-World Impact & Systems
Online algorithms and bandit frameworks power internet-scale decision systems: A/B testing replacement, personalized content and ad recommendations, dynamic pricing, and network packet routing. Competitive paging and load-balancing algorithms govern operating system memory management and cloud server autoscaling, while online convex optimization forms the mathematical core of adaptive training optimizers like AdaGrad and Adam.

## Key Terminology
- **Competitive Ratio**: The worst-case ratio between an online algorithm's cost and that of an optimal offline algorithm with full foresight.
- **Multi-Armed Bandit**: A sequential decision model in which an agent balances exploring unknown options and exploiting known rewards.
- **Regret**: The cumulative difference between the reward of the best fixed action in hindsight and the learner's realized reward.
- **Upper Confidence Bound**: A bandit strategy selecting actions that maximize the sum of empirical mean reward and an uncertainty bonus.
- **Online Convex Optimization**: A sequential game where a player chooses points in a convex set against adversarial convex loss functions.

## References & Further Exploration
- [[Markov Decision Processes (MDPs) and Bellman Equations]]
- [[Game Theory - Zero-Sum Games, Minimax Theorem, and Mixed Strategies]]
- [[Martingale Theory - Fair Games and Optional Stopping]]
- Foundational scholarship and primary reference works in Science & Technology/Mathematics & Logic
- Cross-disciplinary syntheses and contemporary analytical literature
