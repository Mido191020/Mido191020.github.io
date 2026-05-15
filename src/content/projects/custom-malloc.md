---
id: "custom-malloc"
title: "Custom Heap Allocator (Malloc)"
category: "systems"
featured: true
tagline: "Implemented dynamic memory management from scratch in C with coalescing and free-list strategies."
problem: "Understanding and implementing low-level heap manipulation without relying on standard library allocators."
solution: "Built a dynamic memory allocator using pure pointer arithmetic and First-Fit search evaluation for robust block allocation."
impact: "Reduced tree-search discovery time by 50% using a binary-search block deallocation mechanism. Effective coalescing strategy prevents internal fragmentation."
architecture_notes: "Bypasses standard malloc/free by mapping over contiguous BSS byte structures. Engineered decoupled external object tracking."
tech_stack: ["C", "C++", "Valgrind", "GDB"]
github_url: "https://github.com/Mido191020"
demo_url: null
has_diagram: true
difficulty: "high"
production_signals:
  testing: "Valgrind"
  ci_cd: null
  deployment: null
  monitoring: null
---

# Custom Heap Allocator (Malloc)

## Building from First Principles

To truly understand memory, I replaced the standard library's `malloc` and `free` with my own implementation. This forced a deep engagement with pointer arithmetic, memory alignment, and fragmentation.

## Core Implementation

### 1. Block Management

The allocator manages memory in contiguous BSS byte structures. I used a **First-Fit search evaluation** to find suitable blocks for allocation, ensuring byte-aligned blocks to prevent hardware-level performance penalties.

### 2. Coalescing & Fragmentation

A key challenge was preventing fragmentation. I implemented a merge-based strategy that coalesces adjacent free blocks during deallocation, keeping the heap contiguous and usable.

### 3. Binary Search Deallocation

To optimize the return of freed chunks to the memory pool, I engineered a binary-search discovery mechanism. This cut discovery time in half compared to linear scanning of the free list.

## Diagnostics

The project was rigorously tested using **Valgrind** to ensure that my manual memory management was as stable and leak-free as the standard library it replaced.
