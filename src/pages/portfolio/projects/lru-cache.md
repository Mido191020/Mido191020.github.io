---
layout: /src/layouts/ProjectLayout.astro
title: "LRU Cache"
pubDate: 2026-05-14
description: "O(1) LRU cache using unordered_map and a custom doubly linked list."
languages: ["cpp", "data-structures"]
image:
  url: "/images/projects/lru-cache.webp"
  alt: "LRU cache recency list"
---

# LRU Cache

## Problem

A cache needs fast lookup and fast recency updates. A hash map gives lookup, but it cannot express eviction order. A linked list gives order, but it cannot find keys quickly.

## Implementation

- Used `unordered_map` for O(1) key-to-node lookup.
- Used a custom doubly linked list for O(1) recency movement.
- Evicted the tail node when capacity was exceeded.
- Promoted accessed nodes to the head on `get` and `put`.

## Tradeoffs

The implementation demonstrates the core performance contract. A production version would add templates, ownership cleanup, capacity validation, and tests for edge cases like capacity one and value updates.

## Repository

https://github.com/Mido191020/LRU-Cache

