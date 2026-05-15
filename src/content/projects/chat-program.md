---
id: "chat-program"
title: "P2P UDP Chat Application"
category: "networking"
featured: false
tagline: "Architected a peer-to-peer chat application using C# Windows Forms and asynchronous UDP sockets."
problem: "Real-time message routing with high concurrency and persistent logging for historical retrieval."
solution: "Implemented asynchronous socket programming to prevent UI freezing. Integrated MS SQL Server for timestamped message logging."
impact: "Ensured zero-packet-loss message handling and achieved 100% stability by resolving network race conditions during the Raya Holding internship."
architecture_notes: "Utilized a P2P architectural model. Optimized for low-latency local network communication over UDP."
tech_stack: ["C#", ".NET", "SQL Server", "UDP", "Sockets"]
github_url: "https://github.com/Mido191020"
demo_url: null
has_diagram: false
difficulty: "medium"
production_signals:
  testing: "Agile sprint testing"
  ci_cd: null
  deployment: "Local Network"
  monitoring: null
---

# P2P UDP Chat Application

## Real-Time Systems at Scale

Developed during my internship at Raya Holding, this application focuses on robust, real-time communication within a local network environment.

## Key Engineering Achievements

### 1. Asynchronous Networking

By utilizing asynchronous socket programming (`BeginReceiveFrom`), I ensured that the UI remains responsive even during high-traffic message reception. This effectively solved the "UI freezing" problem common in early-stage networking apps.

### 2. Data Persistence

Implemented a synchronous SQL Server layer using parameterized queries. This allowed for secure, high-speed logging and retrieval of historical messages with IPC metadata.

### 3. Stability & Concurrency

Working in an Agile team of six, I was responsible for resolving network race conditions. By stabilizing the core socket architecture, we achieved a crash-free real-time experience.

## Internship Context

- **Organization:** Raya Holding for Financial Investments
- **Role:** Software Engineer Intern
- **Environment:** Agile/Sprint-based development
