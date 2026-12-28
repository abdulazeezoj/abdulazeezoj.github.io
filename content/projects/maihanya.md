---
title: "MaHanya"
summary: "A final-year research project comparing a Transformer with a rules-only controller for traffic signals using synthetic traffic counts."
year: 2026
kind: public
category: research
industry: "Transport"
status: "Synthetic simulation"
tags: ["Applied AI","Full-stack engineering"]
stack: [Python, SUMO, PyTorch, FastAPI, Next.js, shadcn/ui, uv]
role: Author (final-year project)
featured: false
order: 11
repo: https://github.com/abdulazeezoj/maihanya
---

Most junctions in growing Nigerian cities run on fixed-time signal plans: green time is split on a schedule, whatever the traffic is actually doing. That wastes green on empty approaches, adds delay on busy ones, and gives ambulances no way to claim priority. MaHanya is my Ahmadu Bello University final-year project exploring an alternative.

## The approach

1. Fit research-informed synthetic vehicle counts (peak and off-peak) to a statistical arrival distribution.
2. Use it to calibrate a SUMO microscopic simulation of the junction.
3. Train a lightweight Transformer encoder on simulated traffic states to recommend the next signal phase.
4. Pass **every** recommendation through a deterministic rule-based scheduler (minimum and maximum green, transition intervals, anti-starvation, emergency-vehicle pre-emption) before it is applied.
5. Compare fixed-time, demand-aware rules-only and Transformer-assisted control on the same arrival schedules.
6. Show the junction, phase and priority events on a live dashboard.

The design principle is that a model output is never trusted directly for a safety-relevant decision.

## What the comparison showed

The selected Transformer and the rules-only controller matched on average waiting plus entry delay and emergency journey time in the reported peak and off-peak runs. I found no added benefit from the model on those measures. A fixed timer also beat the demand-aware controller on three of the four peak schedules.

The counts were synthetic. The experiment tells me how the controllers behaved in SUMO. I would start with a junction survey before drawing conclusions about traffic on the road.

Read [why the scheduler has the final say](/blog/let-the-model-suggest-rules-decide/) and [what I learned from the rules-only comparison](/blog/maihanya-transformer-vs-rules/).

## What's in the repo

A Python package with a CLI (fit, calibrate, generate, train, serve) and a FastAPI relay, a Next.js dashboard with shadcn/ui, and full specification and architecture documents. The [control assessment](https://github.com/abdulazeezoj/maihanya/blob/main/docs/CONTROL_ASSESSMENT.md) documents the runs and limitations.
