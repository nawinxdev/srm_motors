---
title: SRM Motors Yamaha — Project Dashboard
date: 2026-12-11
tags:
  - dashboard
  - srm-motors
  - yamaha
status: complete
---

# SRM Motors Yamaha — Mission Control

> [!abstract] Project Vision
> Build a futuristic, Dribbble-grade, video-animated **Yamaha Showroom** landing page and bike showcase for **SRM Motors** — combining a live **React Three Fiber (Three.js)** dark cyber-showroom 3D stage, **GSAP ScrollTrigger + Lenis** cinematic scroll choreography, interactive color switching for real `.webp` bike renders, dedicated `/bikes/[slug]` detail routes, an interactive EMI calculator, and instant Test Ride & Service booking drawers wired to a configurable **Mail** layer (`src/config/mail.ts` + `.env.example`).

## Core Blueprint Notes

| Document | Purpose | Status |
| --- | --- | --- |
| [[01-Architecture-Plan]] | Tech stack, Next.js App Router structure, 3D/motion pipeline, data schema | Ready for review |
| [[02-Design-System]] | Dark Cyber-Showroom palette, typography, HUD geometry, motion curves | Ready for review |
| [[03-Bike-Asset-Inventory]] | Existing `bikes/` assets (`R2`, `R2M`) + multi-category lineup & drop-in spec | Ready for review |
| [[04-Showroom-Config-and-Flows]] | `src/config/showroom.ts`, `src/config/mail.ts`, booking drawers, EMI math | Ready for review |
| [[05-Project-Roadmap.canvas]] | Visual architecture & milestone graph | Ready for review |
| [[06-Installed-Skills]] | Installed project skills (`.agents/skills/` + `skills-lock.json`) | Active |

## Live Task Board

![[Task-Tracker.base#Kanban Board]]

## Milestone Checklist

- [x] Discovery & architecture alignment (`/grill-me`)
- [x] Obsidian vault & blueprint creation
- [x] **M1 — Foundation:** Next.js App Router scaffold, Tailwind theme tokens, `showroom.ts` & `mail.ts` config, bike data pipeline
- [x] **M2 — 3D & Cinematic Hero:** React Three Fiber futuristic showroom stage, Lenis smooth scroll, GSAP ScrollTrigger hero choreography
- [x] **M3 — Interactive Lineup & Details:** Category filters, real-time color switcher (`R2` / `R2M`), `/bikes/[slug]` detail page with telemetry specs
- [x] **M4 — Showroom Experience:** About SRM Motors, Service Center & maintenance packages, interactive EMI Calculator
- [x] **M5 — Conversion & Polish:** Test Ride & Service booking drawers + Mail config (`/api/booking` + `mailto:` fallback), responsive & WebGL performance tuning

## Progress Logs

- [[2026-12-11-Kickoff-and-Architecture]] — Initial `/grill-me` decisions & vault setup
- [[2026-12-11-Phases-1-to-5-Complete]] — All 5 phases implemented, verified (`npm run build`), and tagged in Git
- [[2026-12-11-Phase-6-Cinematic-Hero-and-Wave-Theme]] — Minimal wave-theme navbar, White R2 smoke/audio launch, 360° parts explorer, all prices removed
- [[2026-12-11-Phase-7-Blender-Stage-and-Simple-Hero]] — Blender MCP 3D showroom `.glb`, ultra-minimal static hero, Book Test Ride removed everywhere
- [[2026-12-11-Phase-8-Blender-Cinematic-Intro-Video]] — Free Blender EEVEE cinematic intro `.mp4` + seamless black-tunnel reveal in Hero
- [[2026-12-12-Phase-9-Real-R2-Hero-Video]] — Attached & web-optimized user's 4K `r2_video.mp4` (28.12 MB → 2.96 MB + poster) with pure playback & Unmute/Skip/Replay controls
- [[2026-12-12-Phase-10-Editorial-Reference-Hero]] — Matched editorial Dribbble reference layout (`PASSION FOR RIDING, PERFECTED`), pill theme switch + compact Menu, zero video/price
- [[2026-12-12-Phase-11-Unified-Editorial-Monochrome]] — Clickable Hero bike → monochrome Blender 3D Podium, unified editorial monochrome theme across all sections
- [[2026-12-12-Phase-12-3D-GLB-Podium-Exploded-View]] — Auto-normalizing full 3D `.glb` bike on monochrome Podium with 360° OrbitControls & Exploded View button
- [[2026-12-12-Phase-13-Physical-Exploded-Cutaway-Podium]] — Physical Exploded View animation right on real `.webp` bike (6 floating cutouts + animated SVG leader-lines + interactive part specs)
- [[2026-12-12-Phase-15-React-Bits-CursorGrid-Background]] — React Bits WebGL2 `<CursorGrid />` mounted as theme-aware fixed background across the website
- [[2026-12-12-Phase-16-React-Bits-DotField-Background]] — Swapped background to React Bits WebGL2 `<DotField />` OKLab cursor lens (`#000000` → `#3b82f6`)
- [[2026-12-12-Phase-17-Black-and-Yamaha-Blue-Theme]] — Paired Dark/Light `<DotField />` and editorial UI micro-accents with Black & Yamaha Racing Blue
- [[2026-12-12-Phase-18-React-Bits-StaggeredMenu]] — Integrated GSAP `<StaggeredMenu />` with Yamaha Racing Blue staggered curtains, `SRM MOTORS` brand & wave Theme Switch

> [!tip] How to Use This Vault
> Open `N:\Projects\srm_motors\vault` as a vault in **Obsidian**. Make sure the **Bases** core plugin is enabled (*Settings → Core plugins → Bases*) so [[Task-Tracker.base]] renders as an interactive Kanban board and table.
