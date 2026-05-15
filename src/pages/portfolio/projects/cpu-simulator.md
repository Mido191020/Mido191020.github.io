---
layout: /src/layouts/ProjectLayout.astro
title: "CPU Simulator"
pubDate: 2026-05-14
description: "Minimal CPU execution model with fetch-decode-execute and USER/KERNEL mode switching."
languages: ["cpp", "computer-architecture"]
image:
  url: "/images/projects/cpu-simulator.webp"
  alt: "CPU fetch decode execute loop"
---

# CPU Simulator

## Problem

The fetch-decode-execute cycle is easy to recite and harder to feel. I wanted a small CPU model where state changes were visible instruction by instruction.

## Implementation

- Modeled registers, program counter, privilege mode, and instruction memory.
- Implemented opcodes including immediate moves, register arithmetic, trap, and halt.
- Printed CPU state after execution cycles.
- Used a trap instruction to switch from USER mode into KERNEL mode.

## Tradeoffs

The single-file implementation is useful for learning. The next version would separate CPU core, program loader, instruction parser, and validation checks for program counter and register bounds.

## Repository

https://github.com/Mido191020/CPU-simulator
