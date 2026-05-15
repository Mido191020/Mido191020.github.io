---
id: "cpu-scheduler"
title: "CPU Scheduling Simulator"
category: "systems"
featured: true
tagline: "Engineered a modular CPU dispatch simulator modeling discrete process lifecycles and timer-based interrupts."
problem: "Efficiently scheduling processes to balance wait-time and response time while modeling complex hardware interrupts."
solution: "Programmed STCF, Round Robin, and Proportional-Share Lottery Scheduling. Modeled a CPU with registers, opcodes, and a fetch-decode-execute engine."
impact: "Reduced CPU turnaround variance by 30% through mathematical tracking of wait-time anomalies and enforcement of response time limits."
architecture_notes: "Includes TRAP-based switching between kernel and user modes and models the fundamental Von Neumann architecture."
tech_stack: ["C++", "GDB"]
github_url: "https://github.com/Mido191020"
demo_url: null
has_diagram: true
difficulty: "medium"
production_signals:
  testing: "Manual verification"
  ci_cd: null
  deployment: null
  monitoring: null
---

# CPU Scheduling Simulator

## Understanding the Heart of the OS

This simulator models the discrete lifecycle of processes and the complex decisions a CPU scheduler must make. It goes beyond simple algorithms to model the underlying hardware interactions.

## Technical Details

### 1. Hardware Modeling

The simulator includes a virtual CPU with:

- **8 General Purpose Registers**
- **5 Core Opcodes**
- **Fetch-Decode-Execute Engine**
- **Timer-based Hardware Interrupts**

### 2. Scheduling Algorithms

I implemented and compared several industry-standard strategies:

- **STCF (Shortest Time-to-Completion First)**: Minimizing turnaround time.
- **Round Robin (RR)**: Ensuring fairness and response time.
- **Proportional-Share Lottery Scheduling**: Implementing probabilistic resource allocation.

### 3. Kernel vs. User Mode

Modeled privilege levels using **TRAP-based switching**, simulating how an OS safely transitions between user applications and kernel-level scheduling logic.
