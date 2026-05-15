# Development Roadmap — Ahmed Tarek Portfolio

> **Current Status:** Phase 0 ✅ Complete
> **Next:** Phase 1 — Project Initialization
> **Stack:** Astro + Tailwind CSS + Vercel

---

## Phase Status Overview

| Phase | Name | Status | Deliverable |
|---|---|---|---|
| 0 | Data Standardization | ✅ Complete | 5 JSON files + DATA_REVIEW.md + MISSING_DATA.md |
| 1 | Project Initialization | 🔄 Ready | Astro project scaffold + Tailwind config |
| 2 | Core Layout & Theme | ⏳ Pending | Navbar, Footer, BaseLayout, design tokens |
| 3 | Component Library | ⏳ Pending | All reusable UI components |
| 4 | Page Assembly | ⏳ Pending | Homepage + /projects + /projects/[slug] |
| 5 | Diagrams & Deep Dives | ⏳ Pending | Mermaid diagrams for 4 featured projects |
| 6 | SEO & Metadata | ⏳ Pending | Schema.org, Open Graph, sitemap |
| 7 | Performance Validation | ⏳ Pending | Lighthouse 95–100 |
| 8 | Deployment | ⏳ Pending | Vercel production deploy |
| 9 | Post-Launch Iteration | ⏳ Pending | Analytics + content updates |

---

## Phase 0 — Data Standardization ✅ COMPLETE

**What was done:**
- Extracted all career data from `Career_Final/` markdown files
- Standardized into 5 schema-enforced JSON files in `portfolio_data/`
- Created `MISSING_DATA.md` (7 github_urls + 7 problem statements still needed)
- Created `DATA_REVIEW.md` with audit trail

**Blocker for next phase:**
> Developer must supply `github_url` for all 7 projects before Phase 4 (page assembly).
> See `portfolio_data/MISSING_DATA.md` — Priority 1 items.

---

## Phase 1 — Project Initialization 🔄 READY

**Goal:** Confirm Astro scaffold is correctly configured.

**Tasks:**
- [ ] Verify `astro.config.mjs` has Tailwind integration enabled
- [ ] Verify TypeScript strict mode in `tsconfig.json`
- [ ] Copy JSON data files from `portfolio_data/` → `src/data/`
- [ ] Install required dependencies: `astro-seo`, `@tailwindcss/typography`
- [ ] Create `src/utils/projects.ts` with helper functions
- [ ] Confirm dev server runs: `npm run dev`

**Deliverable:** Running Astro project with data layer wired up.

---

## Phase 2 — Core Layout & Theme

**Goal:** Establish the visual system that all pages will inherit.

**Tasks:**
- [ ] Create `src/styles/global.css` with CSS custom properties (color tokens)
- [ ] Create `src/layouts/BaseLayout.astro` with SEO meta slot
- [ ] Create `Navbar.astro` — sticky, dark, with all navigation links
- [ ] Create `Footer.astro` — email + GitHub + LinkedIn
- [ ] Test responsive layout (mobile-first)
- [ ] Verify dark background baseline renders correctly

**Design tokens to define:**
```css
:root {
  --bg-base: #0a0a0a;
  --bg-surface: #111111;
  --border: #1e1e1e;
  --accent: #3b82f6;
  --text-primary: #f0f0f0;
  --text-secondary: #888888;
  --tag-systems: #7c3aed;
  --tag-backend: #059669;
}
```

**Deliverable:** All pages have consistent dark layout with nav and footer.

---

## Phase 3 — Component Library

**Goal:** Build all reusable components. No page assembly yet.

**Components to build (in order):**
1. `TechTag.astro` — simplest, used everywhere
2. `SkillBadge.astro` — proficiency-colored pill
3. `ProjectCard.astro` — most critical component
4. `SkillsStrip.astro` — 4-column grid
5. `TimelineItem.astro` — vertical timeline entry
6. `MermaidDiagram.astro` — for case study pages
7. `Hero.astro` — complex, requires all sub-elements

**Testing approach:**
- Create a `src/pages/dev-preview.astro` page
- Render every component with mock data on this page
- Validate against design tokens

**Deliverable:** Component library tested and ready for page assembly.

---

## Phase 4 — Page Assembly

**Goal:** Wire all components and data into actual pages.

**Pages to build:**

### 4a. Homepage (`src/pages/index.astro`)
```
Layout: BaseLayout
Sections:
  1. Hero (from profile.json)
  2. Featured Projects (3 ProjectCards from projects.json where featured=true)
  3. SkillsStrip (from skills.json)
  4. Timeline (from timeline.json)
CTA: "View All Projects →" button linking to /projects
```

### 4b. Projects Page (`src/pages/projects/index.astro`)
```
Layout: BaseLayout
Sections:
  1. Page header: "Projects"
  2. Filter buttons: [All] [Systems] [Backend] [Networking]
  3. Project Grid (all 7 ProjectCards)
Note: Filter can be JS-free via Astro + CSS :target trick, or minimal Alpine.js
```

### 4c. Case Study Pages (`src/pages/projects/[slug].astro`)
```
Layout: ProjectLayout
getStaticPaths(): generates one page per project in projects.json
Content: Three-layer PSI structure (see component-map.md)
Requires: github_url populated (MISSING_DATA.md Priority 1)
```

**Deliverable:** All pages render with real data. No lorem ipsum.

---

## Phase 5 — Diagrams & Deep Dives

**Goal:** Add architecture diagrams to all `has_diagram: true` projects.

**Projects requiring diagrams:**
- `custom-malloc` — Memory allocation flow + merge/defragmentation diagram
- `paging-simulator` — MMU address translation + TLB + page table structure
- `quranai-backend` — Hub-and-Spoke microservices + audio pipeline
- `cpu-scheduler` — CPU state machine (fetch-decode-execute + scheduling)

**Tools:**
- Mermaid.js for flowcharts and sequence diagrams
- Export static SVG for complex diagrams (Excalidraw → SVG → embed)

**Deliverable:** All 4 featured projects have embedded architecture diagrams.

---

## Phase 6 — SEO & Metadata

**Goal:** Every page scores 100 on Lighthouse SEO.

**Tasks:**
- [ ] Add `<title>` and `<meta description>` to every page via `BaseLayout`
- [ ] Add Open Graph tags (`og:title`, `og:description`, `og:image`)
- [ ] Create `public/og-image.png` (1200×630px) for social sharing
- [ ] Add `Schema.org Person` JSON-LD markup on homepage
- [ ] Generate `sitemap.xml` via Astro sitemap integration
- [ ] Add `robots.txt`
- [ ] Verify canonical URLs

---

## Phase 7 — Performance Validation

**Goal:** Achieve Lighthouse 95–100 across all metrics.

**Checklist:**
- [ ] Run Lighthouse on homepage (desktop + mobile)
- [ ] Run Lighthouse on a case study page
- [ ] Images: all using `<Image />` with WebP + lazy loading
- [ ] Fonts: self-hosted or `font-display: swap`
- [ ] No render-blocking resources
- [ ] Mermaid.js loaded only on case study pages (not global)
- [ ] Core Web Vitals: LCP < 2.5s, CLS < 0.1, FID < 100ms

**Target scores:**
| Metric | Target |
|---|---|
| Performance | 95–100 |
| Accessibility | ≥ 95 |
| Best Practices | 100 |
| SEO | 100 |

---

## Phase 8 — Deployment

**Goal:** Production deploy on custom domain via Vercel.

**Tasks:**
- [ ] Connect GitHub repo to Vercel
- [ ] Configure build command: `npm run build`
- [ ] Configure output directory: `dist/`
- [ ] Set up custom domain (e.g., `ahmedtarek.dev`)
- [ ] Verify HTTPS is active
- [ ] Test all links post-deployment (no broken GitHub links)
- [ ] Enable Vercel Analytics

**Environment:**
- No `.env` secrets required (portfolio is fully static)
- All data is compile-time (JSON files)

---

## Phase 9 — Post-Launch Iteration

**Goal:** Treat the portfolio as a living product.

**Ongoing tasks:**
- [ ] Fill in `MISSING_DATA.md` Priority 2 items (lessons_learned, what_id_do_differently)
- [ ] Add `github_url` to all projects as repos are made public
- [ ] Monitor Vercel Analytics: which projects get the most clicks
- [ ] Update timeline when new milestones are reached
- [ ] Add new projects as they are completed
- [ ] Write 1–2 short technical blog posts per quarter (optional `/blog` route)

---

## Blockers & Dependencies

| Blocker | Blocks | Priority |
|---|---|---|
| `github_url` for all 7 projects | Phase 4 case study pages fully functional | HIGH |
| `problem` statement for all 7 projects | Layer 1 (PSI) on case study pages | HIGH |
| Architecture diagrams (Mermaid code) | Phase 5 | MEDIUM |
| `lessons_learned` + `what_id_do_differently` | Layer 3 deep dive content | MEDIUM |
| Custom domain registration | Phase 8 deployment | LOW |
