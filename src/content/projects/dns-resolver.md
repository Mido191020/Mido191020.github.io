---
id: "dns-resolver"
title: "DNS Resolver"
category: "networking"
featured: true
tagline: "DNS wire-format parser and UDP query engine written in C."
problem: "Understand DNS below the API level by constructing packets manually and decoding real responses from live DNS servers."
solution: "Implemented DNS label encoding, resource record parsing, name-compression pointer resolution, and UDP send/receive flow."
impact: "Moved networking knowledge from HTTP-level abstractions to byte offsets, binary protocols, and real packet boundaries."
architecture_notes: "Milestone 1 covers wire parsing; milestone 2 sends live UDP queries and decodes responses. Recursive resolution and TTL cache remain future work."
tech_stack: ["C", "UDP", "DNS", "RFC 1035", "Sockets", "Binary Protocols"]
github_url: "https://github.com/Mido191020"
demo_url: null
has_diagram: true
difficulty: "high"
---

DNS resolver written in C with wire-format query construction and live UDP response parsing.

