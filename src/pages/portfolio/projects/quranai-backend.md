---
layout: /src/layouts/ProjectLayout.astro
title: 'QuranAi Backend Gateway'
pubDate: 2025-01-03
description: 'Backend gateway for a Quran voice-recognition graduation project: Express audio upload handling, Flask AI-service forwarding, PostgreSQL metadata enrichment, and production-hardening notes.'
languages: ["nodejs", "express", "postgresql", "python", "flask"]
image:
  url: "/images/projects/quranai-backend.webp"
  alt: "QuranAi backend gateway architecture"
---

# QuranAi Backend Gateway

## The Challenge

The project needed a backend that could sit between a Flutter mobile client, a Flask recognition model, and structured Quran recitation data. The important backend problem was turning an uploaded audio file into a stable API response: validate input, call the AI service, enrich the result from PostgreSQL, and handle failure cases clearly.

## Backend Flow

```text
Mobile client
  -> Express API
      -> Multer memory upload
      -> Flask AI recognition service
      -> PostgreSQL reciter / verse / recitation lookup
      -> JSON response
```

## Technical Work

- Built/maintained Node.js + Express route structure for audio processing, Quran audio lookup, health checks, and error handling.
- Used Multer memory storage for multipart audio upload validation, avoiding temporary disk writes during request processing.
- Forwarded audio buffers to the Flask AI service with Axios and multipart form data.
- Queried PostgreSQL for reciter and recitation metadata using parameterized SQL and case-insensitive matching.
- Added serverless-oriented database pooling with cached pool reuse, SSL, timeouts, retries, and safe client release.

## What I Learned

This project made service boundaries concrete. The backend is the place where mobile UX, ML model output, database schema, and failure handling meet. Reading the source also showed me the production work still needed: environment-managed URLs, consistent route middleware, cleaner error exposure, and integration tests around the full audio path.
