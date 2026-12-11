---
title: 2026-12-11 — Kickoff & Architecture Alignment
date: 2026-12-11
tags:
  - devlog
  - kickoff
---

# 2026-12-11 — Kickoff & Architecture Alignment

Back to [[00-Dashboard]]

## Decisions Locked via `/grill-me`

1. **Tech Stack:** Next.js (App Router) + Tailwind CSS + GSAP (`ScrollTrigger`) + Framer Motion + Three.js (`@react-three/fiber`, `@react-three/drei`) + Lenis smooth scroll.
2. **3D & Video-Animated Feel:** Hybrid WebGL 3D dark showroom stage + 2.5D interactive bike showcase with real `.webp` renders, color switching, HUD telemetry overlays, and scrubbed scroll choreography.
3. **Catalog Strategy:** Multi-category Yamaha lineup (`Supersport`, `Hyper Naked`, `Street`, `Maxi-Scooter`) with real `.webp` assets for `R2` (4 colors) and `R2M` (1 color) as hero flagships, plus extensible drop-in structure for `R15 V4`, `MT-15 V2`, `FZ-S FI V4`, and `Aerox 155`.
4. **Visual Theme:** Dark Cyber-Showroom — Yamaha Racing Blue (`#0033FF`), Electric Cyan (`#00E5FF`), deep obsidian/carbon (`#05070B`), metallic glassmorphism, telemetry HUD styling.
5. **Routes & Interactive Features:** Cinematic Landing Page + `/bikes/[slug]` detail routes + Test Ride Drawer + Service Booking Drawer + Interactive EMI Calculator.
6. **Forms & Config:** Frontend-only instant confirmation + WhatsApp pre-filled handoff; centralized `src/config/showroom.ts`.
7. **Obsidian Vault:** Created at `N:\Projects\srm_motors\vault\` with Dashboard, Blueprint docs, Bases Task Tracker, Task notes, and JSON Canvas Roadmap.

## Skills Installed into Codebase

Installed and pinned 5 project skills in `.agents/skills/` and `skills-lock.json` (documented in [[06-Installed-Skills]]):
- `ai-video-generation` (`beltsh/superpowers`)
- `agent-browser` (`vercel-labs/agent-browser`)
- `ponytail` (`DietrichGebert/ponytail`)
- `frontend-design` (`anthropics/skills`)
- `ui-ux-pro-max` (`nextlevelbuilder/ui-ux-pro-max-skill`)

## Next Step

Await review of the Obsidian vault and architecture plan before kicking off **M1** ([[T01-Scaffold-NextJS-and-Tooling]]).
