---
layout: /src/layouts/ProjectLayout.astro
title: 'P2P UDP Chat Application'
pubDate: 2023-09-01
description: 'Built a Peer-to-Peer UDP chat application in C# .NET during my Raya Holding internship. Implemented async socket programming with BeginReceiveFrom for non-blocking message delivery and SQL Server for persistent chat logging.'
languages: ["csharp", "dotnet", "sqlserver", "udp"]
image:
  url: "/images/projects/chat-program.webp"
  alt: "P2P UDP Chat App — Peer-to-Peer Socket Architecture"
---

# P2P UDP Chat Application

## Internship Context

Built during my internship at **Raya Holding for Financial Investments** (Aug–Sep 2023). The goal was to build a functional real-time communication tool for internal evaluation — exploring low-level socket programming in C# .NET.

## What It Actually Is

This is a **true Peer-to-Peer (P2P) UDP application** — not a WebSocket app, not a server-client system. Both users run the same program. Each instance binds a local port, enters the remote peer's IP and port manually, and sends UDP datagrams directly peer-to-peer. No routing server exists at any point.

## Key Engineering Decisions

### 1. UDP over TCP — Why

I chose `SocketType.Dgram` (UDP) intentionally:
- **Lower latency**: No handshake overhead per message
- **Lightweight**: No connection state to maintain on either side
- **Direct**: Datagrams travel peer-to-peer without any relay

The trade-off is no delivery guarantee — but for a local-network chat tool, this is acceptable and the source code confirms no retransmission logic was needed.

### 2. Asynchronous Receive via BeginReceiveFrom

```csharp
sck.BeginReceiveFrom(buffer, 0, buffer.Length, SocketFlags.None,
    ref epRemote, new AsyncCallback(MessageCallBack), buffer);
```

Sending is synchronous (`sck.Send(msg)`) but receiving is fully async using .NET's `BeginReceiveFrom` / `EndReceiveFrom` pattern. This keeps the WinForms UI thread unblocked — the callback fires on a thread pool thread when a datagram arrives.

### 3. SQL Server Persistent Logging

Every sent and received message is committed to a local SQL Server DB via **parameterized queries** — no string concatenation, no SQL injection risk:

```csharp
cmd.Parameters.AddWithValue("@SenderIP", senderIP);
cmd.Parameters.AddWithValue("@MessageText", messageText);
cmd.Parameters.AddWithValue("@MessageDateTime", DateTime.Now);
```

On startup, the app fetches and replays previous message history from `clientlogs`, giving the user full session context.

## Architecture

```text
  Peer A (Local)                        Peer B (Remote)
+----------------------+              +----------------------+
|   [ WinForms UI ]    |              |   [ WinForms UI ]    |
|          |           |  UDP Dgrams  |          |           |
|  [ UDP Socket Layer ]|<------------>|  [ UDP Socket Layer ]|
|  sck.Send()          |              |  sck.Send()          |
|  BeginReceiveFrom()  |              |  BeginReceiveFrom()  |
|          |           |              |          |           |
|  [ SQL Server DB ]   |              |  [ SQL Server DB ]   |
+----------------------+              +----------------------+
    (local MSSQL instance)                (local MSSQL instance)
```

No shared server. No relay. Each peer maintains its own local database.

## What I Learned

- **UDP socket lifecycle**: Bind → Connect (sets default remote, no handshake) → Send/BeginReceiveFrom
- **Async callbacks in WinForms**: Marshaling results back to the UI thread safely
- **Parameterized SQL queries**: Secure inserts vs. naive string concatenation
- **P2P networking fundamentals**: Why connection-less protocols suit low-latency local tools

## Internship Outcome

- Delivered a working P2P chat demo to the Raya Holding team
- Worked within a 6-person Agile team with weekly sprint reviews
- Used Git/GitHub for version control throughout the internship
