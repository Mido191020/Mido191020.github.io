---
layout: /src/layouts/ProjectLayout.astro
title: "DNS Proxy Cache"
pubDate: 2026-05-14
description: "DNS wire-format parsing, UDP forwarding, and cache architecture in C."
languages: ["c", "udp", "dns", "networking"]
image:
  url: "/images/projects/dns-proxy-cache.webp"
  alt: "DNS packet parsing workflow"
---

# DNS Proxy Cache

## Problem

I wanted to move networking knowledge below HTTP and framework APIs. DNS was a good target because it forces byte-level protocol parsing, name compression, UDP behavior, and cache semantics.

## Implementation

- Built DNS label encoding primitives in C.
- Designed stateful UDP proxy boundaries for client requests and upstream forwarding.
- Structured cache work around TTL-aware entries.
- Used RFC 1035-style packet reasoning instead of string-level abstractions.

## Tradeoffs

The architecture is intentionally milestone-based. The important discipline is keeping documentation synchronized with working code so the project remains honest and useful.

## Repository

https://github.com/Mido191020/dns-proxy-cache

