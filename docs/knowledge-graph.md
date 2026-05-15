# Knowledge Graph — Ahmed Tarek Portfolio System

> **Built from:** Deep research across ChatGPT, Gemini, Qwen, Prelixty reports + hiring manager data + portfolio showcase analysis.
> **Purpose:** This graph drives all design and architectural decisions for the portfolio. Every decision must be traceable to a node or edge here.

---

## 1. Core Nodes

### IDENTITY NODES
| Node ID | Label | Value |
|---|---|---|
| `N-ENGINEER` | Engineer Identity | Systems & Backend Engineer |
| `N-BRAND` | Brand Positioning | "Builds from first principles — malloc to microservices" |
| `N-AUDIENCE` | Dual Audience | Recruiter (scan) + Senior Engineer (deep dive) |

### PROJECT NODES
| Node ID | Label | Difficulty | Category |
|---|---|---|---|
| `N-MALLOC` | Custom Heap Allocator | High | Systems |
| `N-PAGING` | Virtual Memory Paging Simulator | High | Systems |
| `N-QURANAI` | QuranAi Backend | High | Backend |
| `N-CPUSCHED` | CPU Scheduling Simulator | Medium | Systems |
| `N-INSTANTWEB` | InstantWeb | Medium | Backend / AI |
| `N-SWAPPING` | Swapping Simulator | Medium | Systems |
| `N-CHAT` | Real-Time Chat (Raya Internship) | Medium | Networking |

### SKILL NODES
| Node ID | Label | Proficiency |
|---|---|---|
| `N-CPP` | C / C++ | Proficient |
| `N-MEMMAN` | Memory Management | Advanced |
| `N-OSARCH` | OS Architecture | Advanced |
| `N-NODEJS` | Node.js / Express | Proficient |
| `N-POSTGRES` | PostgreSQL | Proficient |
| `N-MONGODB` | MongoDB | Proficient |
| `N-ALGODS` | Algorithms & Data Structures | Proficient |
| `N-LRUOPT` | O(log N) / LRU Optimization | Advanced |

### RECRUITER BEHAVIOR NODES
| Node ID | Label | Research Source |
|---|---|---|
| `N-6SEC` | 6-Second First Impression Rule | portfolio_plan.md, gemini.md |
| `N-FSCAN` | F-Pattern Eye Scan | portfolio_plan.md |
| `N-SCANSEQ` | Recruiter Scan Sequence (6 steps) | portfolio_plan.md |
| `N-GITHUB` | GitHub Quality > Portfolio Aesthetics | chatgpt.md, gemini.md |
| `N-CASESTUDY` | Case Study Format Required | gemini.md, qwen.md |
| `N-30MIN` | Max 30-min full portfolio review | gemini.md |

### DESIGN PATTERN NODES
| Node ID | Label | Evidence |
|---|---|---|
| `N-MINIMAL` | Minimal / IDE-Inspired Design | gemini.md (Tamal Sen), chatgpt.md |
| `N-PERFIRST` | Projects Above The Fold | qwen.md, chatgpt.md |
| `N-LIGHTHOUSE` | Perfect Lighthouse Score (100) | portfolio_plan.md |
| `N-NOSKILLBAR` | No Skill Progress Bars | qwen.md, chatgpt.md |
| `N-DARKMODE` | Dark Mode as Dev Signal | gemini.md |
| `N-FASTLOAD` | < 1.2s FCP Target | portfolio_plan.md |

### ARCHITECTURE NODES
| Node ID | Label | Choice |
|---|---|---|
| `N-ASTRO` | Astro Framework | Chosen — Zero JS by default |
| `N-TAILWIND` | Tailwind CSS | Chosen — Utility-first |
| `N-MERMAID` | Mermaid.js Diagrams | Required for Systems projects |
| `N-VERCEL` | Vercel Hosting | Chosen — Edge CDN |
| `N-JSON` | JSON Data Layer | Source of truth (5 files) |

---

## 2. Knowledge Graph Edges (Relationships)

```
IDENTITY & POSITIONING
N-ENGINEER      → positions_as         → N-BRAND
N-BRAND         → targets              → N-AUDIENCE
N-AUDIENCE      → splits_into          → [Recruiter Path, Engineer Path]

PROJECT → SKILL EVIDENCE
N-MALLOC        → demonstrates         → N-MEMMAN
N-MALLOC        → demonstrates         → N-CPP
N-MALLOC        → demonstrates         → N-ALGODS
N-PAGING        → demonstrates         → N-OSARCH
N-PAGING        → demonstrates         → N-MEMMAN
N-PAGING        → demonstrates         → N-LRUOPT
N-QURANAI       → demonstrates         → N-NODEJS
N-QURANAI       → demonstrates         → N-POSTGRES
N-QURANAI       → demonstrates         → N-ALGODS (O(N)→O(log N))
N-CPUSCHED      → demonstrates         → N-OSARCH
N-CPUSCHED      → demonstrates         → N-CPP
N-INSTANTWEB    → demonstrates         → N-NODEJS
N-INSTANTWEB    → demonstrates         → N-MONGODB

RECRUITER BEHAVIOR → DESIGN DECISIONS
N-6SEC          → requires             → N-PERFIRST (projects above fold)
N-FSCAN         → requires             → Hero clarity + Tech keywords visible
N-SCANSEQ       → requires             → Name+Role | Stack | Projects | Prestige | GitHub | Contact
N-GITHUB        → elevates_priority_of → GitHub integration on every project card
N-30MIN         → requires             → Scannable layout over walls of text
N-CASESTUDY     → requires             → PSI format per project (Problem-Solution-Impact)

DESIGN DECISIONS → OUTCOMES
N-MINIMAL       → increases            → Recruiter Readability
N-MINIMAL       → aligns_with          → N-ENGINEER (backend/systems identity)
N-PERFIRST      → increases            → 6-second conversion probability
N-LIGHTHOUSE    → signals              → Performance obsession (backend dev value)
N-NOSKILLBAR    → prevents             → Credibility damage
N-DARKMODE      → reinforces           → N-BRAND (dev identity)
N-FASTLOAD      → improves             → Bounce rate + Lighthouse score

ARCHITECTURE DECISIONS
N-ASTRO         → enables              → N-LIGHTHOUSE (zero JS default)
N-ASTRO         → enables              → N-FASTLOAD
N-MERMAID       → required_by          → N-MALLOC (has_diagram=true)
N-MERMAID       → required_by          → N-PAGING (has_diagram=true)
N-MERMAID       → required_by          → N-QURANAI (has_diagram=true)
N-MERMAID       → required_by          → N-CPUSCHED (has_diagram=true)
N-JSON          → feeds                → All portfolio pages (static generation)
N-TAILWIND      → accelerates          → UI consistency
N-VERCEL        → provides             → CI/CD + Edge delivery

COMPOUND PATHS (Multi-hop reasoning)
N-MALLOC → demonstrates → N-MEMMAN → signals → N-ENGINEER → strengthens → N-BRAND
N-6SEC → requires → N-PERFIRST → uses → N-JSON → loaded_from → projects.json
N-CASESTUDY → structured_as → PSI (P=problem, S=solution, I=impact) → satisfies → N-AUDIENCE
```

---

## 3. Recruiter Scan Sequence Model

Based on research, recruiters scan in this exact order. Every above-the-fold design decision maps to this sequence:

```
Step 1: NAME + ROLE LABEL
  → Hero: "Ahmed Tarek" + "Systems & Backend Engineer"

Step 2: TECH STACK KEYWORDS
  → Hero: C++ | Node.js | Linux | OS Internals | PostgreSQL

Step 3: PROJECT TITLES & PROBLEM CONTEXT
  → Featured Projects (3 cards visible without scroll)

Step 4: PRESTIGE SIGNALS
  → University (ACU) + Awards + ECPC Founder

Step 5: GITHUB / LIVE DEMO LINKS
  → Every project card has GitHub link

Step 6: CONTACT ACCESSIBILITY
  → Email + GitHub + LinkedIn in navbar and footer
```

---

## 4. Dual-Audience Content Strategy

Every project case study page must serve two readers simultaneously:

| Layer | Audience | Content | Reading Time |
|---|---|---|---|
| **Top (PSI)** | Recruiter / HR | Problem → Solution → Impact (metrics) | 30 seconds |
| **Middle** | Mid-level Engineer | Architecture decisions, trade-offs, tech choices | 3–5 minutes |
| **Bottom (Deep Dive)** | Senior Engineer | Algorithms, data structures, benchmarks, diagrams | 10+ minutes |

---

## 5. Reasoning: Key Design Decisions

### Decision 1: Minimal Dark Design (not flashy animations)
**Reasoning chain:**
`N-ENGINEER (backend)` → not targeting UI roles → `N-MINIMAL` preferred
`N-GITHUB` (matters more than aesthetics) → don't distract from code
`N-LIGHTHOUSE` target → animations hurt performance score
**Verdict: MINIMAL DARK DESIGN.**

### Decision 2: Astro over Next.js
**Reasoning chain:**
`N-LIGHTHOUSE` (100 target) → requires zero unnecessary JS
`N-FASTLOAD` (< 1.2s FCP) → static generation mandatory
`N-ASTRO` → ships zero JS by default → portfolio_plan.md confirms
**Verdict: ASTRO.**

### Decision 3: 3 Featured Projects (not all 7)
**Reasoning chain:**
`N-6SEC` → limited attention → fewer = more focused
Research: "3–5 deep projects > 10 shallow" (all 4 sources agree)
Featured selection: Malloc + Paging + QuranAi → covers both Systems + Backend pillars
**Verdict: 3 FEATURED on homepage, all 7 on /projects.**

### Decision 4: No Skill Progress Bars
**Reasoning chain:**
Research (all sources): progress bars are meaningless and damage credibility
`N-NOSKILLBAR` → replace with: grouped skill badges + project evidence
**Verdict: SKILL BADGES ONLY.**

### Decision 5: Diagrams Required (Mermaid.js)
**Reasoning chain:**
Systems projects (Malloc, Paging, CPU, QuranAi) have `has_diagram: true`
Backend work is "invisible" → diagrams make architecture visible
Senior engineers need architecture diagrams to evaluate depth
**Verdict: MERMAID DIAGRAMS embedded in every high-difficulty case study.**
