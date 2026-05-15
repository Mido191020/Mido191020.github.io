# Component Map — Ahmed Tarek Portfolio

> This document defines every component in the system, its props interface, data source, and design notes.
> All components follow Astro's component model with Tailwind CSS for styling.

---

## 1. UI Components

### `Navbar.astro`
**Location:** `src/components/Navbar.astro`
**Purpose:** Persistent top navigation visible on all pages.
**Design:** Sticky, semi-transparent dark bar with blur backdrop.

```typescript
// Props: none (pulls from profile.json directly)
// Links: Projects | About | Resume (download) | Contact (anchor)
// Mobile: Hamburger menu collapsing to full-screen nav
```

**Research basis:** Recruiter scan step 6 — contact links must always be accessible.

---

### `Hero.astro`
**Location:** `src/components/Hero.astro`
**Purpose:** Above-the-fold section. Must pass the 6-second test.
**Data source:** `profile.json`

```typescript
interface HeroProps {
  name: string;          // "Ahmed Tarek"
  role: string;          // "Systems & Backend Engineer"
  tagline: string;       // "Building from first principles..."
  github_url: string;
  linkedin_url: string;
  email: string;
}
```

**Sections inside Hero:**
- Large name heading (H1)
- Role label (H2)
- Tagline (1 sentence)
- Tech badge strip: `[C++] [Node.js] [Linux] [OS Internals] [PostgreSQL]`
- Two CTA buttons: `View Projects` (anchor) | `Download CV` (PDF link)
- GitHub + LinkedIn icon links

**Research basis:** F-pattern scan, 6-second rule, recruiter scan sequence steps 1–2.

---

### `ProjectCard.astro`
**Location:** `src/components/ProjectCard.astro`
**Purpose:** Card for both the homepage featured section and /projects grid.
**Data source:** `projects.json` (single project object)

```typescript
interface ProjectCardProps {
  id: string;
  title: string;
  tagline: string;
  category: "systems" | "backend" | "networking";
  tech_stack: string[];
  github_url: string | null;
  demo_url: string | null;
  difficulty: "high" | "medium" | "low";
  featured: boolean;
}
```

**Visual layout:**
```
┌─────────────────────────────┐
│  [Category Tag]  [Difficulty]│
│                              │
│  Project Title               │
│  Tagline (1–2 lines)         │
│                              │
│  [C++] [OS] [CMake]          │
│                              │
│  [GitHub ↗]   [Case Study →] │
└─────────────────────────────┘
```

**Research basis:** Projects must be scannable with instant tech stack visibility. GitHub link on every card (recruiter scan step 5).

---

### `CaseStudyPage.astro`
**Location:** `src/pages/projects/[slug].astro`
**Purpose:** Full project deep-dive. Dual-audience layered format.
**Data source:** `projects.json` (by id/slug)

**Three-layer content structure:**
```
LAYER 1 (Recruiter — 30 seconds)
├── Impact metric headline (e.g., "50% reduction in search time")
├── Problem statement
├── Solution summary
└── Impact (measurable results)

LAYER 2 (Mid-level Engineer — 3–5 minutes)
├── Architecture diagram (Mermaid.js — if has_diagram=true)
├── Architecture notes
├── Technology choices & rationale
└── Key trade-offs

LAYER 3 (Senior Engineer — 10+ minutes)
├── Deep dive (algorithm walkthrough)
├── Data structure decisions
├── Benchmarks (if available)
├── Lessons learned
└── What I'd do differently
```

---

### `SkillBadge.astro`
**Location:** `src/components/SkillBadge.astro`
**Purpose:** Individual skill pill/badge. No progress bars.

```typescript
interface SkillBadgeProps {
  name: string;
  proficiency: "Familiar" | "Proficient" | "Advanced";
}
// Visual: pill with color-coded border by proficiency level
// Advanced: blue border | Proficient: gray border | Familiar: muted
```

**Research basis:** Progress bars damage credibility (all 4 research sources agree). Badges grouped by category are the correct pattern.

---

### `SkillsStrip.astro`
**Location:** `src/components/SkillsStrip.astro`
**Purpose:** 4-column skills overview. One column per domain.
**Data source:** `skills.json`

```
┌──────────────┬──────────────┬──────────────┬──────────────┐
│   Systems    │   Backend    │ Algorithms   │    Tools     │
│  Programming │ Architecture │    & DS      │  & Platforms │
├──────────────┼──────────────┼──────────────┼──────────────┤
│ C++ (Prof.)  │ Node.js      │ Data Structs │ Git/GitHub   │
│ C (Prof.)    │ Express      │ O(log N)     │ Postman      │
│ Linux        │ PostgreSQL   │ LRU Algos    │ Agile        │
│ Mem. Mgmt   │ MongoDB      │              │ Gemini API   │
│ OS Arch.     │ Python       │              │              │
└──────────────┴──────────────┴──────────────┴──────────────┘
```

---

### `TimelineItem.astro`
**Location:** `src/components/TimelineItem.astro`
**Purpose:** Single item in the career milestone timeline.
**Data source:** `timeline.json`

```typescript
interface TimelineItemProps {
  year: string;
  title: string;
  description: string;
  isLatest?: boolean;
}
```

**Visual:** Vertical timeline with year markers. Alternating left/right on desktop, single column on mobile.

---

### `TechTag.astro`
**Location:** `src/components/TechTag.astro`
**Purpose:** Inline technology pill used inside ProjectCard and CaseStudy.

```typescript
interface TechTagProps {
  name: string;
}
// Simple pill: bg-surface, text-secondary, rounded-full, px-3 py-1
```

---

### `MermaidDiagram.astro`
**Location:** `src/components/MermaidDiagram.astro`
**Purpose:** Render architecture diagrams for systems projects.
**Required for projects:** custom-malloc, paging-simulator, quranai-backend, cpu-scheduler

```typescript
interface MermaidDiagramProps {
  code: string;       // Mermaid diagram code
  title?: string;     // Optional caption
}
```

**Research basis:** Backend work is "invisible." Diagrams are required to demystify systems architecture for hiring managers who cannot run the code.

---

### `Footer.astro`
**Location:** `src/components/Footer.astro`
**Purpose:** Persistent footer with contact links.

**Content:** Email | GitHub | LinkedIn | "Built with Astro + Tailwind"

**Research basis:** Contact must be accessible at all times (both header and footer per qwen.md research).

---

## 2. Layout Components

### `BaseLayout.astro`
**Location:** `src/layouts/BaseLayout.astro`
**Purpose:** Root layout wrapping all pages.
**Contains:** `<head>` with SEO meta, Navbar, main content slot, Footer.

```typescript
interface BaseLayoutProps {
  title: string;
  description: string;
  ogImage?: string;
}
```

### `ProjectLayout.astro`
**Location:** `src/layouts/ProjectLayout.astro`
**Purpose:** Layout for case study pages. Adds breadcrumb + prev/next navigation.

---

## 3. Data Components (Static JSON)

| File | Feeds | Component |
|---|---|---|
| `profile.json` | Hero, Navbar, Footer, About | `Hero.astro` |
| `projects.json` | Homepage featured cards, /projects grid, case study pages | `ProjectCard.astro`, `CaseStudyPage.astro` |
| `skills.json` | Skills strip | `SkillsStrip.astro` |
| `education.json` | About section | About content |
| `timeline.json` | Timeline section | `TimelineItem.astro` |

---

## 4. System Components

| Component | Purpose |
|---|---|
| Astro routing | `getStaticPaths()` in `[slug].astro` generates all case study pages |
| Tailwind CSS | Global utility-first styling system |
| Mermaid.js | Client-side diagram rendering (loaded only on case study pages) |
| Astro `<Image />` | Optimized images with WebP conversion and lazy loading |
| `astro-seo` | Simplified SEO meta generation per page |

---

## 5. File Structure

```
src/
├── components/
│   ├── Navbar.astro
│   ├── Hero.astro
│   ├── ProjectCard.astro
│   ├── SkillBadge.astro
│   ├── SkillsStrip.astro
│   ├── TimelineItem.astro
│   ├── TechTag.astro
│   ├── MermaidDiagram.astro
│   └── Footer.astro
├── layouts/
│   ├── BaseLayout.astro
│   └── ProjectLayout.astro
├── pages/
│   ├── index.astro          ← Homepage
│   ├── projects/
│   │   ├── index.astro      ← All projects grid
│   │   └── [slug].astro     ← Dynamic case study
│   └── about.astro          ← (optional)
├── data/
│   ├── profile.json
│   ├── projects.json
│   ├── skills.json
│   ├── education.json
│   └── timeline.json
├── styles/
│   └── global.css           ← Tailwind base + custom CSS variables
└── utils/
    └── projects.ts          ← Helper: getProjectBySlug(), getFeaturedProjects()
```
