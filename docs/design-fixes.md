# Portfolio Design Fixes — Lead Architect Brief
> **Author:** AI Lead Architect Review  
> **Date:** 2026-03-13  
> **Project:** `ahmed-tarek-portfolio` (Astro + Tailwind)  
> **For:** Cursor AI — paste each prompt in order, one at a time

---

## 🔍 Root Cause Diagnosis

After reading every relevant file in the project, the problems boil down to **one core issue**:

> **Three design systems are fighting each other in the same codebase.**

| File | Color System Used | Problem |
|---|---|---|
| `HeroIndex.astro` | `mint-*` / `riptide-*` (green, from an old template) | 🔴 Completely alien |
| `AboutSection.astro` | Hardcoded Tailwind `blue-400/500` | 🟡 Wrong brand color |
| `SkillsSection.astro` | Hardcoded Tailwind `blue-500/indigo-400` | 🟡 Wrong brand color |
| `ListProjects.astro` | Hardcoded Tailwind `blue-500` | 🟡 Wrong brand color |
| `global.css` | `--color-phosphor: #5CE0D6` (teal) | ✅ The real design system |

**The font is already correct** (Plus Jakarta Sans + Outfit + IBM Plex Mono).  
**The glass-card component is already well-built.**  
**The bento grid in AboutSection is already structured correctly.**

The only things that need fixing are:
1. Color unification across all components → the site's own teal `#5CE0D6` system
2. HeroIndex green template colors → replaced with phosphor teal
3. QuranAI project card → deserves more visual weight and polish
4. Cursor spotlight effect → makes the whole site feel premium instantly
5. Section heading gradient consistency

---

## 📋 Execution Order

Run these prompts in **strict sequence**. Do not skip ahead.

| # | Fix | Files Touched | Impact |
|---|---|---|---|
| 1 | Unify color system | `AboutSection`, `SkillsSection`, `ListProjects` | 🔥 Critical |
| 2 | Fix Hero color clash | `HeroIndex.astro` | 🔥 Critical |
| 3 | Polish QuranAI card | `ListProjects.astro` | ⚡ High |
| 4 | Cursor spotlight | `Layout.astro` | ⚡ High |
| 5 | Heading gradients | `About`, `Skills`, `Projects` | ✨ Polish |

---

## ✅ PROMPT #1 — Unify the Color System

> **Paste this into Cursor exactly as-is.**

```
In these three files:
  - src/components/portfolio/AboutSection.astro
  - src/components/portfolio/SkillsSection.astro
  - src/components/portfolio/ListProjects.astro

Replace ALL hardcoded Tailwind blue/indigo color classes 
with the site's custom phosphor teal system from global.css.

Make these exact find-and-replace substitutions in ALL THREE files:

  text-blue-400          → text-[#5CE0D6]
  text-blue-300          → text-[#5CE0D6]/80
  hover:text-blue-400    → hover:text-[#5CE0D6]
  bg-blue-500/10         → bg-[#5CE0D6]/10
  bg-blue-500/15         → bg-[#5CE0D6]/10
  bg-blue-500/20         → bg-[#5CE0D6]/15
  border-blue-500/20     → border-[#5CE0D6]/20
  border-blue-500/30     → border-[#5CE0D6]/30
  border-blue-500/40     → border-[#5CE0D6]/40
  bg-blue-500            → bg-[#5CE0D6]
  hover:bg-blue-500      → hover:bg-[#5CE0D6]/90
  bg-blue-600            → bg-[#5CE0D6]
  hover:bg-blue-600      → hover:bg-[#5CE0D6]/90
  bg-blue-900/10         → bg-[#5CE0D6]/5
  bg-blue-900/20         → bg-[#5CE0D6]/8
  text-indigo-400        → text-[#5CE0D6]/70
  bg-indigo-400          → bg-[#5CE0D6]/70
  from-blue-600/20       → from-[#5CE0D6]/15
  shadow-[..rgba(59,130,246,0.5)]  → shadow-[0_0_15px_rgba(92,224,214,0.4)]
  shadow-[..rgba(59,130,246,0.3)]  → shadow-[0_0_10px_rgba(92,224,214,0.3)]
  group-hover:border-blue-500/30   → group-hover:border-[#5CE0D6]/30
  hover:border-blue-500/30         → hover:border-[#5CE0D6]/30
  group-hover:text-blue-400        → group-hover:text-[#5CE0D6]
  border-l-2 border-blue-500/50    → border-l-2 border-[#5CE0D6]/50

Do NOT touch global.css or HeroIndex.astro in this step.
Do NOT change any layout, grid structure, animation, or non-color classes.
After changes, do a quick grep to confirm no `blue-` or `indigo-` 
color classes remain in those three files.
```

---

## ✅ PROMPT #2 — Fix the HeroIndex Color Clash

> **This is the biggest visual problem.** HeroIndex uses `mint-*` / `riptide-*` 
> from an old green template that has nothing to do with the rest of the site.

```
In src/components/portfolio/HeroIndex.astro, replace all 
mint/riptide green template colors with the phosphor teal system.
Keep ALL layout structure, grid, links, data props, and component 
imports exactly as they are. Only change color-related classes.

Make these exact substitutions:

GRADIENT BORDERS & BACKGROUNDS:
  from-mint-300                    → from-[#5CE0D6]/20
  to-mint-50                       → to-transparent
  dark:from-mint-600               → dark:from-[#5CE0D6]/15
  dark:to-mint-200/5               → dark:to-transparent
  hover:to-mint-300/30             → hover:to-[#5CE0D6]/20
  dark:hover:to-mint-600/30        → dark:hover:to-[#5CE0D6]/20
  from-riptide-100 to-white        → from-[#111118] to-[#1C1C2B]
  from-riptide-200 to-mint-200     → from-[#5CE0D6]/10 to-[#72F5B0]/10
  from-mint-950                    → from-[#0d1117]
  to-mint-900                      → to-[#111118]
  from-mint-900 to-mint-950        → from-[#0d1117] to-[#0a0a0f]
  to-zinc-950                      → to-[#0a0a0f]
  dark:bg-zinc-800                 → dark:bg-[#1C1C2B]
  dark:from-mint-950               → dark:from-[#0d1117]
  from-riptide-100 to-mint-100     → from-[#0d1117] to-[#111118]
  from-riptide-500 to-mint-500 (bg-clip-text gradient text) 
                                   → from-[#5CE0D6] to-[#72F5B0]
  dark:from-riptide-300 dark:to-mint-200 
                                   → from-[#5CE0D6] to-[#72F5B0]
  dark:from-riptide-500 dark:to-mint-500 
                                   → from-[#5CE0D6] to-[#72F5B0]

BORDERS:
  dark:border-zinc-800             → dark:border-[#2A2A40]
  dark:border-2                    → dark:border

TEXT & ICONS:
  text-mint-500                    → text-[#5CE0D6]
  dark:text-mint-300               → text-[#5CE0D6]
  dark:text-white                  → text-white (keep)

AVAILABILITY DOT:
  bg-green-400                     → bg-[#72F5B0]
  shadow-[0px_0px_0px_3px_rgba(34,197,94,0.5)] 
                                   → shadow-[0px_0px_0px_3px_rgba(92,224,214,0.25)]

HOVER SHADOWS:
  hover:shadow-[0_20px_50px_rgba(13,188,130,0.4)] 
                                   → hover:shadow-[0_20px_50px_rgba(92,224,214,0.15)]
  hover:shadow-[0_10px_50px_rgba(13,188,130,0.2)] 
                                   → hover:shadow-[0_10px_50px_rgba(92,224,214,0.12)]

RADIAL GLOWS (before/after pseudo-elements inline styles):
  Any rgba(13,188,130) in radial-gradient → rgba(92,224,214,0.5)
  Any rgba(1,45,34) in radial-gradient    → rgba(1,30,40)
  Any rgba(95,255,202) in radial-gradient → rgba(92,224,214,0.4)
  Any rgba(144,253,210) in radial-gradient → rgba(114,245,176,0.3)

ANIMATE BORDER (the profile picture rotating border):
  The class `from-transparent to-riptide-500` 
                                   → from-transparent to-[#5CE0D6]
  `dark:from-transparent dark:to-mint-300` 
                                   → from-transparent to-[#5CE0D6]

After applying all changes, the hero section should visually 
belong to the same dark teal phosphor aesthetic as the 
About, Skills, and Projects sections.
```

---

## ✅ PROMPT #3 — Make QuranAI the Undeniable Star

> **QuranAI Backend is the GP (graduation project). It needs to visually dominate 
> the projects section.** The current card is wide but lacks authority.

```
In src/components/portfolio/ListProjects.astro, make these 
targeted changes to the QuranAI card ONLY (where isQuarin === true).
Do NOT change any other project cards.

1. CARD BORDER & GLOW — add a teal glow to the featured card:
   Find the card's className string and change:
     border-blue-500/30  →  border-[#5CE0D6]/40
   Also ADD this class to the same element:
     shadow-[0_0_60px_rgba(92,224,214,0.07)]

2. FEATURED BADGE — replace the existing "STAR PROJECT" badge with:
   <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase bg-[#5CE0D6]/10 text-[#5CE0D6] border border-[#5CE0D6]/30">
     <span class="w-1.5 h-1.5 rounded-full bg-[#5CE0D6] animate-pulse"></span>
     Featured · GP Project
   </span>

3. IMPACT QUOTE — the border-l text currently uses blue. Change:
     border-blue-500/50  →  border-[#5CE0D6]/50
   And change the text color of that block from text-gray-300 
   to text-[#5CE0D6]/80 to make it stand out.

4. MOCK IDE PANEL — replace the content inside the font-mono 
   code block with this accurate representation of the real stack:

   <span class="text-[#9d7fff]">import</span> {"{ VectorDB }"} <span class="text-[#9d7fff]">from</span> <span class="text-[#72F5B0]">'@pinecone-database/pinecone'</span>;<br/><br/>
   <span class="text-[#6e7681]">// Hub-and-Spoke Microservices Architecture</span><br/>
   <span class="text-[#5CE0D6]">const</span> hub = <span class="text-[#ffd700]">express</span>(); <span class="text-[#6e7681]">// Node.js async gateway</span><br/>
   <span class="text-[#5CE0D6]">const</span> spoke = <span class="text-[#ffd700]">Flask</span>(); <span class="text-[#6e7681]">// Python audio workers</span><br/><br/>
   <span class="text-[#6e7681]">// O(log N) HNSW vector similarity search</span><br/>
   <span class="text-[#5CE0D6]">await</span> vectorDB.<span class="text-[#ffd700]">query</span>({"{ topK: 5, includeValues: true }"});<br/><br/>
   <span class="text-[#72F5B0]">// ✓ 40% latency reduction via edge normalization</span><br/>
   <span class="text-[#72F5B0]">// ✓ O(N) → O(log N) via HNSW indexing</span>

5. IDE FILENAME — change the filename tab from 
   `quranai-architecture.ts` to `quranai-backend.ts`

6. TECH STACK PILLS — ensure the pills exactly match 
   projects.json (they already do, but confirm):
   ["Node.js", "Express", "PostgreSQL", "Prisma", "Pinecone", "Python Flask", "Cloudinary"]
   Change pill border on hover: group-hover:border-blue-500/30 
   → group-hover:border-[#5CE0D6]/30
```

---

## ✅ PROMPT #4 — Cursor Spotlight Glow

> **Single biggest "premium feel" upgrade for the least effort.**  
> This is the signature effect on brittanychiang.com and every top 2025 dev portfolio.

```
In src/layouts/Layout.astro, add a cursor spotlight glow effect.

Inside the <body> tag, AFTER the ambient glow divs and BEFORE 
the <Header /> component, add this:

<div 
  id="cursor-glow" 
  class="pointer-events-none fixed inset-0 z-[9999] transition-opacity duration-500"
  style="background: radial-gradient(600px circle at -9999px -9999px, rgba(92,224,214,0.04), transparent 70%)"
  aria-hidden="true"
></div>

Then inside the existing <script> block at the bottom of <body> 
(the one that imports menu.js and interactions.js), add:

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

The matchMedia check ensures this only activates on desktop 
(not touch devices). Keep everything else in the layout unchanged.
```

---

## ✅ PROMPT #5 — Section Heading Gradients

> **Final polish pass.** Makes all section headings consistent with 
> the Hero's gradient text style.

```
In these files:
  - src/components/portfolio/AboutSection.astro
  - src/components/portfolio/SkillsSection.astro
  - src/components/portfolio/ListProjects.astro

Find each section's main <h2> heading. Each has an accent 
<span> with a single color. Replace ALL of them with 
a gradient text span using the phosphor-to-terminal gradient:

BEFORE (any variation of):
  <span class="text-blue-400">Me</span>
  <span class="text-blue-400">Skills</span>
  <span class="text-blue-400">Projects</span>

AFTER (same words, new class):
  <span class="bg-gradient-to-r from-[#5CE0D6] to-[#72F5B0] bg-clip-text text-transparent">Me</span>
  <span class="bg-gradient-to-r from-[#5CE0D6] to-[#72F5B0] bg-clip-text text-transparent">Skills</span>
  <span class="bg-gradient-to-r from-[#5CE0D6] to-[#72F5B0] bg-clip-text text-transparent">Projects</span>

Also update the decorative underline divs below each heading:
  bg-blue-500/50  →  bg-gradient-to-r from-[#5CE0D6]/50 to-[#72F5B0]/30

This makes headings consistent with the gradient text already 
used in HeroIndex after Prompt #2 is applied.
Do NOT change any other text or layout.
```

---

## 🔁 After All 5 Prompts — Final Verification Checklist

Run through this checklist in the browser (dev server) before deploying:

- [ ] **Hero section** — no green/mint colors visible anywhere; teal glow matches other sections
- [ ] **About section** — all accent colors are teal `#5CE0D6`, not blue; bento grid renders correctly
- [ ] **Skills section** — pill badges glow on hover; proficiency dots are teal/teal-dim/gray
- [ ] **Projects section** — QuranAI card has teal border glow and correct IDE code
- [ ] **Cursor spotlight** — move mouse slowly across dark areas; subtle teal glow follows
- [ ] **Section headings** — About Me / Technical Skills / Featured Projects all use gradient text
- [ ] **Mobile** — cursor spotlight does NOT appear on touch; all cards stack correctly
- [ ] **Dark mode** — if toggle exists, verify no green colors leak through in dark mode

---

## 📁 Files Changed Summary

```
src/
├── layouts/
│   └── Layout.astro              ← Prompt #4 (cursor spotlight)
├── styles/
│   └── global.css                ← DO NOT TOUCH (already correct)
└── components/
    └── portfolio/
        ├── HeroIndex.astro       ← Prompt #2 (color replacement)
        ├── AboutSection.astro    ← Prompts #1, #5 (colors + heading)
        ├── SkillsSection.astro   ← Prompts #1, #5 (colors + heading)
        └── ListProjects.astro    ← Prompts #1, #3, #5 (colors + QuranAI + heading)
```

**Files NOT touched:**
- `global.css` — already defines the correct `#5CE0D6` phosphor system ✅
- `Project.astro` — not in the main portfolio flow, leave as-is
- `Experience.astro`, `Contact.astro`, `TimelineSection.astro` — out of scope
- All data JSON files — no changes needed

---

## 💡 Notes for Cursor

- Apply one prompt at a time. Preview in browser between each.
- If Cursor asks to confirm file edits, always say **yes to all** for color-only prompts.
- For Prompt #2 (HeroIndex), the radial gradients are in deeply nested inline class strings — 
  Cursor may need to do a multi-pass edit. Ask it to "check for any remaining mint- or riptide- 
  classes" after the first pass.
- The `grain-overlay` and `scanlines` CSS effects in global.css are intentional — do not remove them.
- `--color-terminal: #72F5B0` is the secondary accent (green) — used for "available" indicators only.
- `--color-phosphor: #5CE0D6` is the primary accent (teal) — used for everything else.
