---
id: "paging-simulator"
title: "Virtual Memory Paging Simulator"
category: "systems"
featured: true
tagline: "Simulated a 32-bit MMU with hierarchical page tables and TLB caching in C++."
problem: "Designing efficient memory address translation and management with minimal latency and zero memory leaks."
solution: "Implemented 2-level hierarchical page tables, strict LRU page replacement with timestamp tracking, and TLB associative caching."
impact: "Optimized memory access speeds and ensured synchronization-aware Page Fault evictions through engineered OS Reverse Mapping (rmap) algorithms."
architecture_notes: "Modular architecture built via CMake. Implements a complete MMU simulation mapping virtual addresses to physical space using 4KB pages."
tech_stack: ["C++", "CMake", "GDB", "Valgrind"]
github_url: "https://github.com/Mido191020"
demo_url: null
has_diagram: true
difficulty: "high"
production_signals:
  testing: "Valgrind & GDB"
  ci_cd: null
  deployment: null
  monitoring: null
---

# Virtual Memory Paging Simulator

## Overview

This project is a deep dive into Operating Systems internals, specifically focusing on how the Memory Management Unit (MMU) translates virtual addresses to physical ones.

## Key Features

### 1. Multi-Level Page Tables

Simulated a 32-bit virtual address space using a 2-level hierarchical page table structure (1024 entries each). This provides a realistic model of how modern OSs manage large address spaces efficiently.

### 2. Caching & Performance

Implemented a **Translation Lookaside Buffer (TLB)** using associative caching to speed up translations. For page replacement, I built a strict **Least Recently Used (LRU)** algorithm using timestamp tracking.

### 3. OS Reverse Mapping (rmap)

To handle page fault evictions safely, I engineered reverse mapping algorithms. This allows the system to track physical-to-virtual back-references, ensuring synchronization-aware evictions.

## Verification

- **Valgrind:** Used extensively to ensure zero memory leaks.
- **GDB:** Utilized for low-level debugging of pointer arithmetic and address translation logic.
