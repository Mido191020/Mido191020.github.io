---
layout: /src/layouts/ProjectLayout.astro
title: 'Virtual Memory Paging Simulator'
pubDate: 2024-11-15
description: 'Simulated a 32-bit MMU translating virtual-to-physical address space using 4KB pages and Multi-Level Hierarchical Page Tables. Features LRU replacement and TLB caching.'
languages: ["cpp", "cmake", "linux", "gdb"]
image:
  url: "/images/projects/paging-simulator.webp"
  alt: "Virtual Memory Paging Simulator — Architecture Diagram"
---

# Virtual Memory Paging Simulator

## Overview

This project is a deep dive into Operating Systems internals, simulating how the Memory Management Unit (MMU) translates virtual addresses to physical ones while managing cache and page replacement.

## Key Engineering Features

### 1. Hierarchical Page Tables

Simulated a 32-bit virtual address space using a 2-level hierarchical page table structure. This provides a realistic model of how modern operating systems manage large address spaces with minimal memory overhead.

### 2. Caching & Replacement Logic

Implemented a **Translation Lookaside Buffer (TLB)** associative caching to drastically reduce address translation time. For page replacement, I built a strict **Least Recently Used (LRU)** algorithm using precise timestamp tracking.

### 3. OS Reverse Mapping (rmap)

Engineered advanced **Reverse Mapping** algorithms to track physical-to-virtual back-references. This ensures safe, synchronization-aware Page Fault evictions without memory leaks.

## Technical Execution

The simulator was built with a modular architecture using **CMake** and rigorously verified using **Valgrind** and **GDB** to ensure no memory leaks and correct pointer arithmetic at every step.

## Impact

- Deep understanding of memory hierarchy and OS kernel-level resource management.
- Implementation of complex, performance-critical algorithms from first principles.
