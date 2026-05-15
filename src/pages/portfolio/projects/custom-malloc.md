---
layout: /src/layouts/ProjectLayout.astro
title: 'Custom Heap Allocator'
pubDate: 2025-01-01
description: 'Malloc/free implementation over a fixed heap with first-fit allocation, split, coalesce, and thread-safety.'
languages: ["c", "cpp", "gdb", "valgrind"]
image:
  url: "/images/projects/custom-malloc.webp"
  alt: "Custom heap allocator memory blocks"
---

# Custom Heap Allocator

## Why I Built It

Reading about `malloc` was not enough. I wanted to understand allocation the hard way: metadata, alignment, byte offsets, fragmentation, and what breaks when pointer arithmetic is wrong.

## Core Design

- 640KB static heap.
- First-fit allocation.
- Alignment to `max_align_t`.
- Free chunk splitting.
- Adjacent free chunk coalescing.
- Mutex-based thread safety.
- Separate allocated/free metadata arrays.

## Debugging Lessons

The most valuable part was the bug trail. I found and fixed issues in pointer arithmetic, `bsearch` index recovery, chunk removal, premature scan return, missing zero-size handling, missing coalescing, and comparator overflow risk.

## What I Would Improve

Add automated tests, invalid-free diagnostics, `calloc`, `realloc`, stronger metadata capacity handling, and stress tests around fragmentation.

