---
layout: /src/layouts/ProjectLayout.astro
title: "Swapping Simulator"
pubDate: 2026-05-14
description: "FIFO, Random, and LRU page replacement simulator in C++."
languages: ["cpp", "operating-systems", "lru"]
image:
  url: "/images/projects/swapping-simulator.webp"
  alt: "Memory frame replacement simulation"
---

# Swapping Simulator

## Problem

Page replacement becomes intuitive only after watching policies compete under the same frame pressure and trace locality.

## Implementation

- Implemented FIFO replacement.
- Implemented Random replacement using a deterministic generator.
- Implemented LRU replacement with timestamps and a logical clock.
- Generated request traces with hot/cold locality behavior.
- Tracked hits, misses, compulsory misses, and replacement behavior.

## Tradeoffs

Separate milestone programs show the learning journey clearly, but they duplicate logic. A stronger version would use one simulation engine with replacement policies as plugins.

## Repository

https://github.com/Mido191020/Swaping-Simulator

