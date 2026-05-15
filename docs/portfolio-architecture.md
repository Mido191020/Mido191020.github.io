# Portfolio Architecture — Ahmed Tarek

> **Engineer:** Ahmed Tarek | Systems & Backend Engineer
> **Framework:** Astro + Tailwind CSS
> **Status:** Phase 0 Complete → Phase 1 Ready
> **Knowledge Base:** See `knowledge-graph.md` for all reasoning behind these decisions.

---

## 1. Why Each Section Exists (Research-Backed Justification)

| Section | Exists Because |
|---|---|
| **Hero** | The 6-second rule requires name + role + stack keywords to be instantly visible. F-pattern scan hits this first. |
| **Featured Projects** | Projects must appear above the fold. Recruiters scan for "what did you build?" before reading anything else. |
| **About** | Humanizes the engineer. Research shows 2–3 sentences of authentic personality helps cultural fit decisions. No long biography. |
| **Skills** | Validates the tech stack seen in projects. Grouped by domain (not progress bars). Proves consistency between claimed skills and project evidence. |
| **Timeline** | Shows growth trajectory. Demonstrates continuous learning and system-building maturity (M1→M6 milestones). |
| **Projects Grid (/projects)** | All 7 projects with filter by category (systems/backend/networking). Lets engineers self-select depth. |
| **Case Study Pages (/projects/[slug])** | Dual-audience format required by research. Transforms raw GitHub into narrative evidence of engineering capability. |
| **Contact** | Must be in both navbar and footer. Recruiter must never hunt for contact info. |
| **Resume Download** | Recruiters expect a one-click CV download from the hero or navbar. |

---

## 2. Page Map

```
/ (Home)
├── Navbar (Name, Projects, About, Resume↓, Contact links)
├── Hero Section
│   ├── Name: "Ahmed Tarek"
│   ├── Role: "Systems & Backend Engineer"
│   ├── Tagline: "Building from first principles — from custom memory allocators to production backend architectures."
│   ├── Tech Badges: [C++] [Node.js] [Linux] [OS Internals] [PostgreSQL] [Python] [Express]
│   ├── CTA Buttons: [View Projects] [Download CV]
│   └── GitHub + LinkedIn links
├── Featured Projects (3 cards)
│   ├── Custom Heap Allocator
│   ├── Virtual Memory Paging Simulator
│   └── QuranAi Backend
├── Skills Strip (4 category columns)
│   ├── Systems Programming
│   ├── Backend Architecture
│   ├── Algorithms & DS
│   └── Tools & Platforms
├── Timeline Section (2021 → 2025)
└── Footer (email, GitHub, LinkedIn)

/projects
├── Filter Bar (All | Systems | Backend | Networking)
├── Project Grid (7 cards)
└── Each card → links to /projects/[slug]

/projects/[slug]  (Dynamic Case Study Page)
├── Header: Title + Category tag + Tech stack badges + GitHub link
├── LAYER 1 — RECRUITER (PSI Block)
│   ├── Problem: What engineering challenge was this?
│   ├── Solution: What was the approach?
│   └── Impact: Measurable results (e.g., "50% reduction in tree-search time")
├── LAYER 2 — MID-LEVEL ENGINEER
│   ├── Architecture Notes
│   ├── Tech choices & trade-offs
│   └── Mermaid.js diagram (if has_diagram = true)
├── LAYER 3 — SENIOR ENGINEER (Deep Dive)
│   ├── Algorithm walkthrough
│   ├── Data structure decisions
│   └── Benchmarks / lessons learned
└── Footer: ← Previous Project | Next Project →

/about  (optional standalone page or section)
├── Photo (optional)
├── Short bio (2–3 sentences, first person)
├── Education (ACU, 2021–2025)
├── Awards (2023 Instructor + Student Union)
└── Extracurriculars (ECPC Founder, QuranAi Team Lead)
```

---

## 3. Data Flow Architecture

```
portfolio_data/ (Source of Truth JSON)
├── profile.json      → Hero section + Navbar + Footer
├── projects.json     → Project cards + Case study pages
├── skills.json       → Skills strip
├── education.json    → About section + Timeline
└── timeline.json     → Timeline section

Astro Build Process:
JSON files → imported in .astro pages → static HTML generated at build time
→ Zero runtime JS required
→ Perfect Lighthouse score
→ Deployed to Vercel Edge CDN
```

---

## 4. Routing Strategy

| Route | Type | Data Source |
|---|---|---|
| `/` | Static page | `profile.json`, `projects.json` (featured=true), `skills.json`, `timeline.json` |
| `/projects` | Static page | `projects.json` (all) |
| `/projects/[slug]` | Dynamic static route | `projects.json` (by id) |
| `/about` | Static page (optional) | `profile.json`, `education.json` |

All routes are **statically generated at build time** via Astro's `getStaticPaths()`.

---

## 5. Performance Architecture

| Target | Strategy |
|---|---|
| Lighthouse Performance 95–100 | Astro zero-JS default, no heavy frameworks |
| FCP < 1.2s | Static HTML, Vercel Edge CDN, no client-side fetching |
| Lighthouse Accessibility ≥ 95 | Semantic HTML5, ARIA labels, color contrast ≥ 4.5:1 |
| SEO | `<title>`, `<meta description>`, Open Graph, Schema.org Person markup |
| Image optimization | Astro `<Image />` component with WebP, lazy loading |

---

## 6. Visual Design System

```
Colors (Dark Mode Baseline):
  Background:    #0a0a0a  (near-black — IDE inspired)
  Surface:       #111111  (card backgrounds)
  Border:        #1e1e1e  (subtle separators)
  Accent:        #3b82f6  (blue — links, CTAs, active states)
  Text Primary:  #f0f0f0  (high contrast)
  Text Secondary:#888888  (muted labels, tags)
  Systems tag:   #7c3aed  (purple)
  Backend tag:   #059669  (green)

Typography:
  Headings:  Inter (or JetBrains Mono for code sections)
  Body:      Inter 400/500
  Code:      JetBrains Mono (for tech tags, code blocks)

Spacing:
  Base unit: 4px (Tailwind default)
  Section padding: py-24 (desktop), py-16 (mobile)
  Card gap: gap-6 (24px)

Layout:
  Max content width: 1100px (centered)
  Project grid: 3 columns (desktop) → 2 (tablet) → 1 (mobile)
```

---

## 7. SEO & Metadata Architecture

```html
<!-- Home page -->
<title>Ahmed Tarek — Systems & Backend Engineer</title>
<meta name="description" content="Portfolio of Ahmed Tarek, a Systems and Backend Engineer building from low-level memory allocators to production microservices. Based in Cairo, Egypt." />
<meta property="og:title" content="Ahmed Tarek — Systems & Backend Engineer" />
<meta property="og:image" content="/og-image.png" />

<!-- Project pages -->
<title>{project.title} — Ahmed Tarek</title>
<meta name="description" content="{project.tagline}" />

<!-- Schema.org Person markup -->
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Ahmed Tarek",
  "jobTitle": "Systems & Backend Engineer",
  "url": "https://ahmedtarek.dev",
  "sameAs": [
    "https://github.com/Mido191020",
    "https://linkedin.com/in/ahmed-tarek-xmax"
  ]
}
</script>
```
