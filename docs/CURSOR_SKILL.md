# CURSOR SKILL FILE — Ahmed Tarek Portfolio
## Complete Autonomous Finishing Guide

> **Read this entire file before writing a single line of code.**
> This is the single source of truth for finishing this project.
> Every decision, every color, every component behavior is defined here.
> Follow it exactly. Do not improvise.

---

## 1. PROJECT OVERVIEW

**Stack:** Astro 5 + Tailwind CSS v4 + Vanilla JS + IBM Plex Mono / Plus Jakarta Sans / Outfit fonts
**Deploy target:** Vercel (`https://ahmedtarek.dev`)
**Entry point:** `src/pages/index.astro`
**Owner:** Ahmed Tarek — Systems & Backend Engineer, Cairo, Egypt

### Page render order (from `index.astro`):
```
Layout.astro
  └── SystemDashboardHero.astro   ← Hero (the REAL one used in production)
  └── AboutSection.astro          ← Bio + Bento + Experience + Community
  └── ListProjects.astro          ← Featured projects grid (QuranAI is GP star)
  └── SkillsSection.astro         ← Skill pills by category
  └── TimelineSection.astro       ← Career milestones
  └── Contact.astro               ← CTA + social links
```

> ⚠️ CRITICAL: `HeroIndex.astro` is **NOT used anywhere**. It is a legacy file.
> Do NOT edit it. Do NOT import it. It can be ignored entirely.

---

## 2. THE DESIGN SYSTEM (CANONICAL — DO NOT DEVIATE)

### 2.1 Color Tokens (defined in `src/styles/global.css`)

These are the ONLY colors to use for accents, borders, glows, and highlights:

| Token | Hex | Use Case |
|---|---|---|
| `--color-phosphor` | `#5CE0D6` | Primary accent — all interactive highlights, borders, headings |
| `--color-terminal` | `#72F5B0` | Secondary accent — "available" indicators, success states only |
| `--color-abyss` | `#111118` | Background base |
| `--color-steel` | `#1C1C2B` | Card backgrounds |
| `--color-steel-light` | `#2A2A40` | Subtle borders |
| `--color-bone` | `#E2DFD8` | Primary text |
| `--color-ash` | `#9E9BAE` | Muted text, labels |
| `--color-alert` | `#F06449` | Error/danger states only |

### 2.2 Tailwind Arbitrary Value Equivalents

When Tailwind CSS tokens are needed use these exact arbitrary values:

| Purpose | Class to use |
|---|---|
| Primary accent text | `text-[#5CE0D6]` |
| Primary accent background | `bg-[#5CE0D6]` |
| Primary accent border | `border-[#5CE0D6]` |
| 10% opacity accent bg | `bg-[#5CE0D6]/10` |
| 20% opacity accent bg | `bg-[#5CE0D6]/20` |
| 20% opacity accent border | `border-[#5CE0D6]/20` |
| 30% opacity accent border | `border-[#5CE0D6]/30` |
| 40% opacity accent border | `border-[#5CE0D6]/40` |
| Accent glow shadow | `shadow-[0_0_20px_rgba(92,224,214,0.15)]` |
| Gradient text (heading) | `bg-gradient-to-r from-[#5CE0D6] to-[#72F5B0] bg-clip-text text-transparent` |
| Radial glow orb | `bg-[#5CE0D6]/10 blur-[80px]` |

### 2.3 Colors to ELIMINATE — Full Banned List

**Never use these in any component.** Find and replace every occurrence:

```
BANNED → REPLACE WITH
─────────────────────────────────────────────────────────
text-blue-400          → text-[#5CE0D6]
text-blue-300          → text-[#5CE0D6]/80
text-blue-500          → text-[#5CE0D6]
text-blue-600          → text-[#5CE0D6]
bg-blue-500            → bg-[#5CE0D6]
bg-blue-600            → bg-[#5CE0D6]
bg-blue-700            → bg-[#5CE0D6]/90
bg-blue-500/10         → bg-[#5CE0D6]/10
bg-blue-500/15         → bg-[#5CE0D6]/10
bg-blue-900/10         → bg-[#5CE0D6]/5
bg-blue-900/20         → bg-[#5CE0D6]/8
border-blue-500/20     → border-[#5CE0D6]/20
border-blue-500/30     → border-[#5CE0D6]/30
border-blue-500/40     → border-[#5CE0D6]/40
hover:bg-blue-500      → hover:bg-[#5CE0D6]/90
hover:bg-blue-700      → hover:bg-[#5CE0D6]/90
hover:text-blue-400    → hover:text-[#5CE0D6]
hover:text-blue-500    → hover:text-[#5CE0D6]
group-hover:text-blue-400  → group-hover:text-[#5CE0D6]
group-hover:text-blue-500  → group-hover:text-[#5CE0D6]
group-hover:border-blue-500/30 → group-hover:border-[#5CE0D6]/30
hover:border-blue-500/30    → hover:border-[#5CE0D6]/30
shadow-[..rgba(59,130,246,0.5)]  → shadow-[0_0_20px_rgba(92,224,214,0.3)]
shadow-[..rgba(59,130,246,0.3)]  → shadow-[0_0_15px_rgba(92,224,214,0.2)]
shadow-[..rgba(37,99,235,0.3)]   → shadow-[0_0_20px_rgba(92,224,214,0.2)]
text-indigo-400        → text-[#5CE0D6]/70
bg-indigo-400          → bg-[#5CE0D6]/70
from-blue-600/20       → from-[#5CE0D6]/15
bg-blue-500/50         → bg-[#5CE0D6]/50 (underline dividers)
bg-blue-500/10 text-blue-300 border-blue-500/20 → (pill pattern) bg-[#5CE0D6]/10 text-[#5CE0D6]/80 border-[#5CE0D6]/20
border-l-2 border-blue-500/50 → border-l-2 border-[#5CE0D6]/50

# Also banned — OLD TEMPLATE greens (mint/riptide — from HeroIndex which is unused):
# Only relevant IF these appear in active files.
from-mint-*            → from-[#5CE0D6]/20 or transparent
to-mint-*              → to-transparent
from-riptide-*         → from-[#111118] or from-[#5CE0D6]/10
to-riptide-*           → to-[#1C1C2B]
text-mint-*            → text-[#5CE0D6]
bg-mint-*              → bg-[#5CE0D6]/10
border-mint-*          → border-[#5CE0D6]/20
hover:shadow-[..rgba(13,188,130,*)] → hover:shadow-[0_20px_50px_rgba(92,224,214,0.12)]

# green-* exceptions — ONLY allowed for the availability pulse dot:
bg-green-400 (availability dot only) → bg-[#72F5B0]  ✅ allowed
bg-green-500/10 (hero floating badge) → bg-[#72F5B0]/10
border-green-500/20                   → border-[#72F5B0]/20
text-green-400                        → text-[#72F5B0]

# purple-* — hero floating badge only:
bg-purple-500/10       → keep as-is (hero decorative badge, acceptable)
border-purple-500/20   → keep as-is
text-purple-400        → keep as-is (used in IDE code syntax highlighting — acceptable)
```

### 2.4 Typography

```
Font Display  : Plus Jakarta Sans (headings, h1-h3, .font-display)
Font Body     : Outfit (body text, paragraphs, .font-body)
Font Mono     : IBM Plex Mono (labels, code, nav, badges, .font-mono)
```

Heading style pattern:
```html
<h2 class="font-display text-3xl md:text-5xl font-bold text-white tracking-tight">
  Main <span class="bg-gradient-to-r from-[#5CE0D6] to-[#72F5B0] bg-clip-text text-transparent">Word</span>
</h2>
<div class="w-16 h-1 bg-gradient-to-r from-[#5CE0D6]/50 to-[#72F5B0]/30 rounded-full mx-auto mt-4"></div>
```

### 2.5 Glass Card Standard

Every card must use the `.glass-card` class from global.css. Do not redefine it inline.
For cards that need special treatment, build on top of glass-card:

```html
<!-- Standard card -->
<div class="glass-card p-6 md:p-8">...</div>

<!-- Featured card (e.g. QuranAI) -->
<div class="glass-card p-6 md:p-8 border-[#5CE0D6]/40 shadow-[0_0_60px_rgba(92,224,214,0.07)]">...</div>

<!-- Hover-lift card -->
<div class="glass-card p-6 hover:-translate-y-1 transition-transform">...</div>
```

---

## 3. COMPONENT STATUS AUDIT

### Status Legend
- ✅ DONE — correct, do not touch
- 🔴 FIX — has wrong colors, needs update
- 🟡 POLISH — structurally correct, minor improvements needed
- ⚪ IGNORE — unused legacy file

| File | Status | Issues |
|---|---|---|
| `src/styles/global.css` | ✅ DONE | Perfect. Do not modify. |
| `src/layouts/Layout.astro` | 🟡 POLISH | Missing cursor spotlight effect |
| `src/pages/index.astro` | ✅ DONE | Correct component imports |
| `src/components/portfolio/SystemDashboardHero.astro` | 🔴 FIX | `bg-blue-600`, `hover:bg-blue-700`, floating badge colors wrong |
| `src/components/portfolio/AboutSection.astro` | 🔴 FIX | All `text-blue-400`, `bg-blue-500/*` need replacing |
| `src/components/portfolio/ListProjects.astro` | 🔴 FIX | `border-blue-500/30`, `bg-blue-500`, `group-hover:border-blue-500/30` |
| `src/components/portfolio/SkillsSection.astro` | 🟡 POLISH | `border-blue-500/30` on hover, heading span color |
| `src/components/portfolio/TimelineSection.astro` | 🔴 FIX | `text-blue-400`, `bg-blue-500`, `border-blue-500/20` throughout |
| `src/components/portfolio/Contact.astro` | ✅ DONE | Already uses `--color-phosphor`. Do not touch. |
| `src/components/layout/Header.astro` | 🔴 FIX | `group-hover:text-blue-500` → `group-hover:text-[#5CE0D6]` |
| `src/components/layout/Footer.astro` | 🔴 FIX | `group-hover:text-blue-500` → `group-hover:text-[#5CE0D6]` |
| `src/components/layout/Navigation.astro` | ✅ DONE | Already uses `text-phosphor` CSS variable |
| `src/components/ui/Button.astro` | ⚪ IGNORE | Used only in old HeroIndex (unused). Do not touch. |
| `src/components/ui/Heading.astro` | ⚪ IGNORE | Used only in old HeroIndex (unused). Do not touch. |
| `src/components/portfolio/HeroIndex.astro` | ⚪ IGNORE | NOT in index.astro. Unused legacy. Do not touch. |
| `src/components/portfolio/Tools.astro` | ✅ DONE | No color issues |
| `src/components/portfolio/Hobbies.astro` | ✅ DONE | No color issues |
| `src/scripts/interactions.js` | ✅ DONE | No changes needed |

---

## 4. COMPLETE TASK LIST — DO THESE IN ORDER

### TASK 1 — Fix SystemDashboardHero (the actual hero)

**File:** `src/components/portfolio/SystemDashboardHero.astro`

Problems:
- Resume button: `bg-blue-600 hover:bg-blue-700 shadow-[..rgba(37,99,235,0.3)]` — wrong color
- Tech indicator badges use `bg-blue-500/10 border-blue-500/20 text-blue-400`
- Background glow orb: `bg-blue-600/10` — wrong color

**Exact replacements:**

```
bg-blue-600                           → bg-[#5CE0D6]
text-white (on the teal button)       → text-[#111118]   ← dark text on teal bg
hover:bg-blue-700                     → hover:bg-[#5CE0D6]/90
shadow-[0_0_20px_rgba(37,99,235,0.3)] → shadow-[0_0_20px_rgba(92,224,214,0.25)]
bg-blue-500/10 border-blue-500/20 text-blue-400 (Systems badge) → bg-[#5CE0D6]/10 border-[#5CE0D6]/20 text-[#5CE0D6]
bg-blue-600/10 (background glow orb)  → bg-[#5CE0D6]/8
bg-blue-500/10 (overlay on avatar)    → bg-[#5CE0D6]/10
```

The green (Node.js) and purple (C/C++) floating badges are decorative — keep them.

---

### TASK 2 — Fix Header and Footer

**File:** `src/components/layout/Header.astro`
```
group-hover:text-blue-500   → group-hover:text-[#5CE0D6]
```

**File:** `src/components/layout/Footer.astro`
```
group-hover:text-blue-500   → group-hover:text-[#5CE0D6]
```

---

### TASK 3 — Fix AboutSection

**File:** `src/components/portfolio/AboutSection.astro`

Replace ALL occurrences of these patterns:

```
text-blue-400                    → text-[#5CE0D6]
text-blue-300                    → text-[#5CE0D6]/80
hover:text-blue-400              → hover:text-[#5CE0D6]
group-hover:text-blue-400        → group-hover:text-[#5CE0D6]
bg-blue-500/10                   → bg-[#5CE0D6]/10
bg-blue-500/20                   → bg-[#5CE0D6]/15
border-blue-500/20               → border-[#5CE0D6]/20
border-blue-500/30               → border-[#5CE0D6]/30
border-l-2 border-blue-500/50    → border-l-2 border-[#5CE0D6]/50
bg-blue-900/20                   → bg-[#5CE0D6]/5
bg-gradient-to-br from-blue-900/20 → bg-gradient-to-br from-[#5CE0D6]/5
text-blue-400 font-semibold (institution label) → text-[#5CE0D6] font-semibold
kernel-badge text-xs px-3 py-1 bg-blue-500/10 text-blue-300 border-blue-500/20 
  → kernel-badge text-xs px-3 py-1 bg-[#5CE0D6]/10 text-[#5CE0D6]/80 border-[#5CE0D6]/20
w-1.5 h-1.5 rounded-full bg-blue-500 (bullet dots in experience list) 
  → w-1.5 h-1.5 rounded-full bg-[#5CE0D6]
```

Also update the section heading:
```html
<!-- BEFORE -->
<span class="text-blue-400">Me</span>
<div class="w-16 h-1 bg-blue-500/50 rounded-full mx-auto"></div>

<!-- AFTER -->
<span class="bg-gradient-to-r from-[#5CE0D6] to-[#72F5B0] bg-clip-text text-transparent">Me</span>
<div class="w-16 h-1 bg-gradient-to-r from-[#5CE0D6]/50 to-[#72F5B0]/30 rounded-full mx-auto"></div>
```

---

### TASK 4 — Fix TimelineSection

**File:** `src/components/portfolio/TimelineSection.astro`

```
text-blue-400 (heading span "Journey")
  → bg-gradient-to-r from-[#5CE0D6] to-[#72F5B0] bg-clip-text text-transparent

bg-blue-500/50 (heading underline)
  → bg-gradient-to-r from-[#5CE0D6]/50 to-[#72F5B0]/30

bg-blue-500/10 text-blue-300 border-blue-500/20 (year badge)
  → bg-[#5CE0D6]/10 text-[#5CE0D6]/80 border-[#5CE0D6]/20

group-hover:text-blue-400 (card title hover)
  → group-hover:text-[#5CE0D6]

bg-blue-500 (timeline dot inner)
  → bg-[#5CE0D6]

shadow-[0_0_10px_rgba(59,130,246,0.5)] (timeline dot glow)
  → shadow-[0_0_10px_rgba(92,224,214,0.4)]
```

---

### TASK 5 — Fix ListProjects

**File:** `src/components/portfolio/ListProjects.astro`

```
border-blue-500/30 (QuranAI card border)
  → border-[#5CE0D6]/40
  AND add: shadow-[0_0_60px_rgba(92,224,214,0.07)]

bg-blue-900/10 (QuranAI card bg)
  → bg-[#5CE0D6]/5

bg-blue-500 text-white (STAR PROJECT badge)
  → replace entirely with:
  <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase bg-[#5CE0D6]/10 text-[#5CE0D6] border border-[#5CE0D6]/30">
    <span class="w-1.5 h-1.5 rounded-full bg-[#5CE0D6] animate-pulse"></span>
    Featured · GP Project
  </span>

text-blue-400 uppercase (category label)
  → text-[#5CE0D6]

group-hover:text-blue-400 (project title hover)
  → group-hover:text-[#5CE0D6]

border-l-2 border-blue-500/50 (impact quote border)
  → border-l-2 border-[#5CE0D6]/50

text-gray-300 font-medium (impact quote text, beside the border)
  → text-[#5CE0D6]/75 font-medium

group-hover:border-blue-500/30 (tech pill hover)
  → group-hover:border-[#5CE0D6]/30

bg-blue-600/20 (visual panel gradient overlay)
  → bg-[#5CE0D6]/10

group-hover:bg-blue-400/50 (visual panel glow hover)
  → group-hover:bg-[#5CE0D6]/40

group-hover:border-blue-500/50 (visual panel border hover)
  → group-hover:border-[#5CE0D6]/50
```

Also update the QuranAI IDE code block content:
- Change filename: `quranai-architecture.ts` → `quranai-backend.ts`
- Replace the code content with this accurate representation of the real stack:

```html
<span class="text-[#9d7fff]">import</span> {"{ VectorDB }"} <span class="text-[#9d7fff]">from</span> <span class="text-[#72F5B0]">'@pinecone-database/pinecone'</span>;<br/><br/>
<span class="text-[#6e7681]">// Hub-and-Spoke Microservices Architecture</span><br/>
<span class="text-[#5CE0D6]">const</span> hub = <span class="text-[#ffd700]">express</span>(); <span class="text-[#6e7681]">// Node.js async gateway</span><br/>
<span class="text-[#5CE0D6]">const</span> spoke = <span class="text-[#ffd700]">Flask</span>(); <span class="text-[#6e7681]">// Python audio workers</span><br/><br/>
<span class="text-[#6e7681]">// O(log N) HNSW vector similarity search</span><br/>
<span class="text-[#5CE0D6]">await</span> vectorDB.<span class="text-[#ffd700]">query</span>({"{ topK: 5, includeValues: true }"});<br/><br/>
<span class="text-[#72F5B0]">// ✓ 40% latency reduction via edge audio normalization</span><br/>
<span class="text-[#72F5B0]">// ✓ O(N) linear scan → O(log N) via HNSW indexing</span>
```

---

### TASK 6 — Fix SkillsSection

**File:** `src/components/portfolio/SkillsSection.astro`

```
text-blue-400 (heading span "Skills")
  → bg-gradient-to-r from-[#5CE0D6] to-[#72F5B0] bg-clip-text text-transparent

bg-blue-500/50 (heading underline)
  → bg-gradient-to-r from-[#5CE0D6]/50 to-[#72F5B0]/30

hover:border-blue-500/30 (skill pill hover border)
  → hover:border-[#5CE0D6]/30

text-blue-500 (Proficient dot — in class:list)
  → text-[#5CE0D6]

bg-blue-500 (Proficient dot fill)
  → bg-[#5CE0D6]

text-indigo-400 (Advanced dot)
  → text-[#5CE0D6]/70

bg-indigo-400 (Advanced dot fill)
  → bg-[#5CE0D6]/70
```

---

### TASK 7 — Add Cursor Spotlight to Layout

**File:** `src/layouts/Layout.astro`

Inside `<body>`, AFTER the existing ambient glow divs (`<!-- Ambient glow effects -->`), 
and BEFORE `<Header />`, add:

```html
<!-- Cursor spotlight glow -->
<div
  id="cursor-glow"
  class="pointer-events-none fixed inset-0 z-[9999] transition-opacity duration-500"
  style="background: radial-gradient(600px circle at -9999px -9999px, rgba(92,224,214,0.04), transparent 70%)"
  aria-hidden="true"
></div>
```

Then inside the existing `<script>` block at the bottom of `<body>` 
(the one that imports menu.js and interactions.js), ADD these lines:

```javascript
// Cursor spotlight — desktop only
const glow = document.getElementById('cursor-glow');
if (glow && window.matchMedia('(pointer: fine)').matches) {
  document.addEventListener('mousemove', (e) => {
    glow.style.background =
      `radial-gradient(600px circle at ${e.clientX}px ${e.clientY}px, rgba(92,224,214,0.04), transparent 70%)`;
  });
  document.addEventListener('mouseleave', () => {
    glow.style.background =
      'radial-gradient(600px circle at -9999px -9999px, rgba(92,224,214,0.04), transparent 70%)';
  });
}
```

Do NOT remove or modify the existing `import "../scripts/menu.js"` and
`import "../scripts/interactions.js"` lines. Only add to that script block.

---

## 5. RULES CURSOR MUST FOLLOW

### Hard Rules (never break these)

1. **Never modify `global.css`** — it is the source of truth. Read it, never write to it.
2. **Never import or edit `HeroIndex.astro`** — it is an unused legacy file.
3. **Never modify `Button.astro` or `Heading.astro`** — unused in current active pages.
4. **Never remove `.glass-card` class from cards** — always build on top of it.
5. **Never use hardcoded hex colors without Tailwind arbitrary value syntax** — always `text-[#5CE0D6]`, never `style="color: #5CE0D6"`.
6. **Never create new JS files** — add scripts to existing `interactions.js` or as `<script>` in components.
7. **Never change layout structure or grid layouts** — only color/style changes unless a task explicitly says otherwise.
8. **Never change data files** (`profile.json`, `projects.json`, `skills.json`, `education.json`) — they are correct.

### Soft Rules (strongly prefer)

- Apply one file at a time. Verify in browser before moving to next.
- After every color change, grep the file for any remaining `blue-`, `indigo-`, `mint-`, `riptide-` class names and report leftovers.
- Prefer Tailwind utility classes over inline styles.
- Keep all `animate-fade-up` and `reveal-on-scroll` classes exactly as-is — animations are correct.
- Keep all `aria-*` attributes — accessibility is already implemented correctly.

---

## 6. QUICK REFERENCE — KEY DATA

### Projects (from `projects.json`)
```
QuranAI Backend (quranai-backend)  ← STAR PROJECT — GP — FEATURED
  Stack: Node.js, Express, PostgreSQL, Prisma, Pinecone, Python Flask, Cloudinary
  Impact: 40% latency reduction, O(N) → O(log N) via HNSW
  Architecture: Hub-and-Spoke (Node.js hub + Python Flask spoke)
  GitHub: https://github.com/Mido191020

Virtual Memory Paging Simulator (paging-simulator)
  Stack: C++, CMake, GDB, Valgrind

CPU Scheduling Simulator (cpu-scheduler)
  Stack: C++, GDB

Custom Heap Allocator / Malloc (custom-malloc)
  Stack: C, C++, Valgrind, GDB

P2P Network Chat App (chat-program) — NOT featured
  Stack: C#, .NET, SQL Server, WebSockets, UDP
```

### Profile quick ref
```
Name:     Ahmed Tarek
Role:     Systems & Backend Engineer
Email:    midotark@icloud.com
GitHub:   https://github.com/Mido191020
LinkedIn: https://linkedin.com/in/ahmed-tarek-xmax
CV:       /AHMEDTAREK_CV.pdf
Twitter:  @midotark
Location: Cairo, Egypt
Degree:   BSc Computer Science — Ahram Canadian University (ACU) — 2021-2025
```

---

## 7. POST-TASK VERIFICATION CHECKLIST

After all 7 tasks are complete, verify these in the browser at `localhost:4321`:

### Visual checks
- [ ] Hero section — Resume button is TEAL (`#5CE0D6`), not blue. Text on it is DARK (`#111118`).
- [ ] Hero section — floating "Systems" badge is teal, not blue
- [ ] Nav links — hover state turns TEAL, not blue
- [ ] Logo "AT." — hover turns TEAL, not blue
- [ ] About section — all accent colors are teal throughout
- [ ] About section — heading reads "About **Me**" with gradient text
- [ ] Projects section — QuranAI card has a faint teal border glow
- [ ] Projects section — QuranAI badge reads "Featured · GP Project" with teal pulse dot
- [ ] Projects section — IDE code panel shows correct Hub-and-Spoke code
- [ ] Skills section — heading reads "Technical **Skills**" with gradient text
- [ ] Skills section — skill pill hover border is teal
- [ ] Timeline section — heading reads "Career **Journey**" with gradient text
- [ ] Timeline section — year badges are teal, timeline dots are teal
- [ ] Contact section — unchanged (already correct phosphor system)
- [ ] Cursor spotlight — move mouse slowly over dark areas; subtle teal radial glow follows

### No-regression checks
- [ ] Dark mode (if toggled) — no green mint colors bleed through anywhere
- [ ] Mobile (≤768px) — all cards stack correctly, no layout breaks
- [ ] Mobile — cursor spotlight does NOT appear (touch devices excluded)
- [ ] All 5 projects render in the grid
- [ ] "View Case Study" links work on project cards
- [ ] Navigation scroll-spy still highlights active section
- [ ] Resume download still works (`/AHMEDTAREK_CV.pdf`)

### Code quality check
After all edits, run a grep across all component files:
```bash
grep -r "text-blue-\|bg-blue-\|border-blue-\|text-indigo-\|bg-indigo-" src/components/
```
**Expected result: zero matches** (all replaced with teal system).

---

## 8. FILE EDIT ORDER (SAFE SEQUENCE)

Edit files in this exact order to minimize risk and allow incremental browser verification:

```
1. src/components/layout/Header.astro          (2 replacements, low risk)
2. src/components/layout/Footer.astro          (2 replacements, low risk)
3. src/components/portfolio/SystemDashboardHero.astro  (5 replacements, medium)
4. src/components/portfolio/TimelineSection.astro      (6 replacements, low)
5. src/components/portfolio/SkillsSection.astro        (6 replacements, low)
6. src/components/portfolio/AboutSection.astro         (12 replacements, medium)
7. src/components/portfolio/ListProjects.astro         (11 replacements + IDE code, medium)
8. src/layouts/Layout.astro                            (add cursor spotlight, low)
```

---

## 9. WHAT "DONE" LOOKS LIKE

The portfolio is complete when:

1. **Color unity** — Every page section uses the same teal phosphor `#5CE0D6` accent. No blue-500, no mint-*, no riptide-* colors visible anywhere in active components.

2. **QuranAI dominance** — The QuranAI Backend card is visually the most prominent element in the projects section. It has a teal border glow, a pulsing "Featured · GP Project" badge, and an IDE panel showing the real Hub-and-Spoke architecture code.

3. **Cursor premium feel** — A subtle teal radial glow follows the mouse cursor across the entire page on desktop.

4. **Heading consistency** — Every section heading (About Me / Technical Skills / Career Journey / Featured Projects) uses the `from-[#5CE0D6] to-[#72F5B0]` gradient on its accent word, with a matching gradient underline.

5. **Contact section unchanged** — It already looks correct. It uses `var(--color-phosphor)` directly. This is the target state for all other components.

That is the finish line.
