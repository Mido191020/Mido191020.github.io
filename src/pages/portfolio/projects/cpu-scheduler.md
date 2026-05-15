---
layout: /src/layouts/ProjectLayout.astro
title: 'CPU Scheduling Simulator'
pubDate: 2024-10-10
description: 'Engineered a modular CPU dispatch simulator modeling discrete process lifecycles, timer-based hardware interrupts, and state-driven preemption.'
languages: ["cpp", "gdb", "linux"]
image:
  url: "/images/projects/cpu-scheduler.webp"
  alt: "CPU Scheduling Simulator — Process States and Interrupt Logic"
---

# CPU Scheduling Simulator

## Understanding the Heart of the OS

This modular simulator explores the fundamental trade-offs between response time and turnaround time in process scheduling. It models not just the algorithms, but the underlying hardware interactions.

## Technical Details

### 1. Hardware Modeling

The project includes a virtual CPU model featuring:
- **8 General Purpose Registers**
- **5 Core Opcodes**
- **Fetch-Decode-Execute Engine**
- **Timer-based Hardware Interrupts**

### 2. Advanced Scheduling Strategies

I implemented and benchmarked several industry-standard strategies:
- **STCF (Shortest Time-to-Completion First)**: Minimizing turnaround variance.
- **Round Robin (RR)**: Ensuring task fairness and low response time.
- **Proportional-Share Lottery Scheduling**: Randomized, fair-share resource allocation.

### 3. Kernel vs. User Mode

Modeled system security through **TRAP-based switching**, simulating how an OS safely transitions between application space and kernel scheduling logic.

## Impact & Results

- **30% reduction** in CPU turnaround variance through optimized scheduling strategies.
- Comprehensive metrics tracking for wait-time anomalies and response limits.
