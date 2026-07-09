# THE COSMIC ENGINE — Raheem Khan Portfolio

A living-universe portfolio for **Raheem Khan**, Frontend Engineer from Jaunpur, India.
Not a website — a navigable star system built on Next.js 15.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## The systems

| System | File | What it does |
| --- | --- | --- |
| Cosmos Engine | `src/components/cosmos/cosmos-engine.tsx` | Lenis smooth scroll, pointer tracking, and the space-phase theme engine (CSS variables eased per frame) |
| Starfield + Black Hole | `src/components/cosmos/starfield.tsx` | Canvas particle universe. Cursor gravity uses F = G·(m1·m2)/r²; particles stretch under tidal force and stabilize when the cursor rests |
| Scroll Warp | `src/hooks/use-warp-section.ts` | Sections emerge from z-depth with scale, blur, and opacity decay |
| Skill Constellation | `src/components/sections/skill-constellation.tsx` | Skills as star nodes; hovering ignites connected constellation paths |
| Timeline Supernova | `src/components/sections/timeline-supernova.tsx` | Companies detonate into view with GSAP-driven debris bursts |
| Project Galaxies | `src/components/sections/project-galaxies.tsx` | Rotating spiral galaxies with 3D tilt, lensing highlight, and gravity-well reveal |
| Signal Terminal | `src/components/sections/signal-terminal.tsx` | Deep-space contact terminal with boot sequence and rocket-launch transmission |

## Space phases (theme engine)

Scrolling moves the universe through five phases — Birth Nebula, Solar
Expansion, Dark Matter, Event Horizon, Quantum Void — each shifting accent
color, glow intensity, background tint, and particle behavior.
Defined in `src/lib/universe-data.ts` (`spacePhases`).

## Content

All portfolio content (identity, skills, experience, projects,
certifications, links) lives in one file: `src/lib/universe-data.ts`.
Update the GitHub/LinkedIn/live URLs and email there.

## Accessibility & performance

- `prefers-reduced-motion` disables the intro sequence, smooth scroll, warp
  transforms, and renders a static starfield.
- Canvas-heavy systems are dynamically imported; particle counts scale with
  viewport area; the render loop pauses when the tab is hidden.
- Custom cursor disabled on touch devices.
