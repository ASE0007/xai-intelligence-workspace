# Xai — Intelligence Workspace

A single-page interactive product prototype built for the RacoAI frontend
challenge. The page performs its own narrative rather than describing it:
**from raw data → structured intelligence → actionable insight → AI
Automations**, told through motion, geometry, and one interaction the visitor
triggers themselves.

Full product thinking and page-structure rationale lives in the companion
product documentation deliverable; this README covers the engineering side.

## Tech stack

- **Next.js 16** (App Router, Turbopack)
- **React 19**
- **Tailwind CSS v4** (CSS-first theme: see `app/globals.css`)
- **Framer Motion** — UI choreography: entrance animations, hover states, tab
  transitions, the Signature Interaction's spring-based reorganization
- **GSAP + ScrollTrigger** — the pinned, scroll-scrubbed Interactive Insight
  Flow timeline
- **React Three Fiber / Three.js** — the Hero's particle-to-grid
  transformation

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

> Note: the first build needs an internet connection — next/font fetches
> Inter and JetBrains Mono from Google Fonts at build time. This is normal
> Next.js behavior, not a project-specific dependency.

```bash
npm run build
npm run start
```

## Project structure

```
app/
  layout.js                # fonts, metadata, root shell
  page.js                  # assembles the four sections
  globals.css              # design tokens (colors, fonts) via Tailwind v4 @theme
components/sections/
  Hero.jsx                 # scroll-driven copy + mounts HeroScene
  HeroScene.jsx             # R3F particle field: raw cloud -> structured grid
  InsightFlow.jsx           # GSAP ScrollTrigger pinned 3-stage crossfade
  DashboardPreview.jsx      # mock product UI, tab-switching state transitions
  SignatureInteraction.jsx  # click-triggered signal reorganization
hooks/
  useHeroScrollProgress.js  # tracks Hero's own scroll progress as a ref
```

## Animation & interaction decisions

**Hero.** The particle field starts as a loose, randomized cloud and
interpolates toward a precise grid as the user scrolls through the section
(tracked via a lightweight custom hook rather than a virtualized scroll
library, so it shares the same real document scroll as the rest of the page).
Cursor movement perturbs nearby particles, but that influence fades to zero
as the grid resolves — raw becomes controlled, literally. This is the app's
one deliberate 3D moment, deliberately not repeated elsewhere.

**Interactive Insight Flow.** A pinned section (GSAP + ScrollTrigger, scrub +
pin) crossfades between the three required stages — Ingest Data, Analyze
with AI, Generate Insight — while a ring of sixteen line elements animates
from scattered, to converging, to a resolved radial pattern behind the text,
giving the mechanism a geometric presence instead of leaving it to copy
alone.

**Intelligence Dashboard Preview.** Deliberately the calmest section.
Entrance animation is a single fade/rise on scroll into view; tab switches
cross-fade with a small vertical shift via AnimatePresence. Nothing here
animates continuously — a dashboard that never stops moving stops feeling
like a tool.

**Signature Interaction.** Sixty-three nodes scattered at random; clicking
reorganizes them into three labeled clusters using Framer Motion springs (no
physics library — a small deterministic pack-and-cluster function was
enough, and keeps the dependency list honest). This is the only section the
visitor causes rather than watches, on purpose.

**One integration decision worth calling out:** GSAP owns all scroll-pinned
or scrubbed timelines; Framer Motion owns state-driven UI choreography
(hover, tap, mount/unmount, tab switches). Splitting responsibility this way
avoided the two libraries fighting over the same scroll listeners.

*A short video walkthrough of these decisions: [link to be added].*

## Current status

All four required sections are implemented and functional: Hero, Interactive
Insight Flow, Intelligence Dashboard Preview, and Signature Interaction.
Remaining polish before submission (see the project roadmap):

- Final timing/easing pass across all transitions
- Performance check on the Hero's particle count for lower-end devices
- Cross-browser scroll behavior check (Safari in particular, for
  position: sticky plus pinned sections together)
- Responsive pass below the desktop breakpoint (explicitly a "plus" in the
  brief, not required)

## Deployment

Built to deploy on Vercel or Netlify with zero configuration — no
environment variables or backend required.
