---
layout: /src/layouts/ProjectLayout.astro
title: 'DNS Resolver'
pubDate: 2026-01-01
description: 'C DNS resolver that builds wire-format queries, sends them over UDP, and parses live DNS responses.'
languages: ["c", "linux", "gdb"]
image:
  url: "/images/projects/dns-resolver.webp"
  alt: "DNS resolver packet flow"
---

# DNS Resolver

## From Strings To Packets

DNS looks simple until you build it at the byte level. This project constructs DNS queries manually, sends them over UDP, and parses real responses from live DNS servers.

## Implemented

- DNS label encoding.
- UDP send/receive flow.
- Resource record parsing.
- Name compression pointer resolution.
- Byte-offset based parser state.

## What It Proved

Networking becomes much clearer when you stop treating protocols as strings and start treating them as binary contracts. DNS compression in particular forced careful reasoning about offsets, high-bit pointer markers, and message-local references.

## Next Step

Implement full recursive resolution: root server, TLD server, authoritative server, TTL cache, and retry behavior.

