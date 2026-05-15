---
layout: /src/layouts/ProjectLayout.astro
title: "OS Scheduler Simulator"
pubDate: 2026-05-14
description: "FIFO, SJF, STCF, Round Robin, and Lottery scheduling simulator in C++."
languages: ["cpp", "operating-systems", "algorithms"]
image:
  url: "/images/projects/os-scheduler.webp"
  alt: "Scheduler timeline visualization"
---

# OS Scheduler Simulator

## Problem

Scheduling is not one algorithm. It is a negotiation between turnaround time, response time, fairness, starvation risk, and preemption cost.

## Implementation

- Implemented FIFO, SJF, STCF, Round Robin, and Lottery scheduling.
- Modeled jobs as in-memory vectors so each policy could focus on execution behavior.
- Tracked turnaround and response-time behavior across workloads.
- Used Round Robin quantum behavior and Lottery tickets to expose fairness tradeoffs.

## Tradeoffs

The milestone structure made each policy easy to learn in isolation. The next engineering pass would move all policies behind one scheduler interface and add golden-output regression tests.

## Repository

https://github.com/Mido191020/os-scheduler

