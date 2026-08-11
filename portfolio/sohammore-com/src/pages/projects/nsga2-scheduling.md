---
layout: ../../layouts/Article.astro
order: 4
title: RL-guided NSGA-II for cloud task scheduling
dek: Multi-objective task scheduling in a simulated cloud, where reinforcement learning adapts the evolutionary operators instead of replacing them.
meta: Jan 2026 — Apr 2026 · Python · CloudSim Plus · NSGA-II
stack: Python, CloudSim Plus, NSGA-II, reinforcement learning
---

<!-- TODO (Soham): add the makespan / cost comparison figures against the PSO and
     ACO baselines here once you've re-verified them from your own run logs. -->

Scheduling tasks onto cloud VMs is a trade-off, not an optimisation: makespan,
monetary cost and load balance pull against each other, and improving one usually
costs you another. NSGA-II is the standard answer because it returns a Pareto
front rather than a single winner, leaving the trade-off explicit.

Its weakness is that crossover and mutation rates are fixed up front, and the
right rates change as the search progresses — early generations want exploration,
later ones want refinement. Fixed rates are a compromise between two regimes that
never coexist.

## The approach

A reinforcement learning agent adjusts those operator rates between generations,
using population diversity and improvement in hypervolume as its reward signal.
The evolutionary algorithm is untouched otherwise; the RL layer is a controller
on top of it, not a replacement for it. That was a deliberate design constraint —
it keeps the Pareto-optimality guarantees of NSGA-II intact, and it makes the
contribution measurable, because the same algorithm with static rates is the
obvious control.

<div class="evidence">
<span class="label">Objectives</span>
makespan<br>
monetary cost<br>
load balance<br><br>
compared against PSO and ACO<br>
baselines in CloudSim Plus
</div>

Evaluation runs in CloudSim Plus against particle swarm and ant colony
baselines on the same workloads.

## Honest limitations

This is simulation, not a real cluster: CloudSim Plus models VM provisioning and
task execution but not network contention, noisy neighbours, or the scheduling
behaviour of a real hypervisor. Results here indicate that the adaptive-operator
idea is worth testing, not that it survives contact with production. The RL
agent's reward is also a proxy — hypervolume improvement is a reasonable stand-in
for search quality, but it is not the objective anyone actually cares about.
