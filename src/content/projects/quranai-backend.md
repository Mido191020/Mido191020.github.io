---
id: "quranai-backend"
title: "QuranAi Backend Gateway"
category: "backend"
featured: true
tagline: "Node.js/Express API gateway connecting Quran audio uploads to Flask AI inference and PostgreSQL reciter metadata."
problem: "The mobile app needed one backend path that could accept audio, call the recognition model, enrich the model output with structured Quran data, and return a predictable response."
solution: "Worked on the backend gateway using Express, Multer memory uploads, Axios multipart forwarding, PostgreSQL pooling, parameterized reciter/verse lookups, and centralized error handling."
impact: "Created the backend integration layer for a graduation project and documented the next production-hardening steps: environment-based AI endpoints, API contract cleanup, integration tests, and safer error responses."
architecture_notes: "The backend bridges three concerns: request validation, AI service forwarding, and relational metadata lookup. The code uses a serverless-aware PostgreSQL pool and retries connection/query failures."
tech_stack: ["Node.js", "Express", "PostgreSQL", "Multer", "Axios", "Python Flask", "REST APIs"]
github_url: "https://github.com/Mido191020"
demo_url: null
has_diagram: true
difficulty: "high"
production_signals:
  testing: "manual Postman and GP integration testing; automated integration tests are a next milestone"
  ci_cd: null
  deployment: "Express app exported for Vercel/serverless style deployment"
  monitoring: null
---

# QuranAi Backend Gateway

## The Engineering Problem

QuranAi needed a backend path between the mobile app and the AI recognition service. The user records or uploads recitation audio; the backend validates the file, forwards it to the model service, extracts the predicted reciter/surah/ayah fields, and enriches the response with relational Quran metadata.

I am positioning this project as backend work only: API boundary design, database lookup, service integration, and the production-readiness lessons from reading the code deeply.

## Backend Flow

```text
Mobile audio upload
  -> Express /audio/process
  -> Multer memory validation
  -> Flask AI service via multipart request
  -> PostgreSQL reciter / verse / recitation lookup
  -> normalized JSON response
```

## Implementation Notes

- Built the Express gateway around JSON parsing, URL-encoded requests, mounted route modules, health checks, and centralized error handling.
- Used Multer memory storage to receive audio files without writing temporary files to disk, with MIME/type checks and a 10MB upload limit in the processing path.
- Forwarded audio to the Flask inference service with Axios and `form-data`, preserving filename and content type for the model service.
- Added PostgreSQL lookup logic for reciter metadata using case-insensitive matching and parameterized SQL.
- Implemented serverless-aware database pooling with cached pool reuse, SSL configuration, connection timeouts, retry handling, and client release in `finally`.
- Modeled Quran audio data through `reciter`, `quran_verse`, and `recitation` tables, with uniqueness constraints to prevent duplicate verse and recitation rows.

## What I Would Harden Next

- Move all AI service URLs and database credentials into environment-managed configuration.
- Align controller imports and route middleware so every upload endpoint has the expected Multer handler.
- Add integration tests for missing files, invalid file types, AI timeout, database lookup miss, and successful enrichment.
- Reduce production error detail while keeping useful internal logs.

## Interview Summary

This project taught me how a backend service becomes the contract between a mobile client, an ML service, and structured data. The valuable part was not pretending the demo was perfect; it was learning to trace the whole request path and identify what a production backend would need next.
