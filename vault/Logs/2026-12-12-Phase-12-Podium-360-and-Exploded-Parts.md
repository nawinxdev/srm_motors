---
title: 2026-12-12 — Phase 12 Dual-Mode 360° Podium & Slow-Motion Parts Animation
date: 2026-12-12
tags:
  - devlog
  - phase-12
  - blender
  - threejs
---

# 2026-12-12 — Phase 12 Dual-Mode 360° Podium & Slow-Motion Parts Animation

Back to [[00-Dashboard]]

## Changes Shipped (`phase-12-podium-360-and-exploded-parts`)

1. **Multi-Part 3D Sportbike GLB (`public/models/yamaha-r2-parts.glb` — 39.2 KB):**
   - Built & exported via headless Blender 5.3.1 with 12 distinctly named, cleanly separated sub-meshes (`Part_Headlamp`, `Part_Cockpit`, `Part_FuelTank`, `Part_Fairings`, `Part_USDForks`, `Part_Engine`, `Part_Exhaust`, `Part_FrontWheel`, `Part_ABSBrake`, `Part_RearWheel`, `Part_TailCowl`, `Part_Taillight`).
2. **Dual-Mode Podium (`ShowroomStage.tsx` + `BikeDetailClient.tsx`):**
   - **Studio Tour Mode (Default):** Photorealistic `.webp` bike on the monochrome Blender 3D Podium with gentle continuous **360° auto-orbit** (pauses immediately on drag or click), smooth pointer-drag 360° turntable rotation, and **clicking the bike** launches a slow sequential **Guided Parts Tour** (~2.8s per part) zooming across all 6 parts with glowing monochrome hotspots, floating spec cards, Pause/Resume, Next, and Reset.
   - **3D Explode View Toggle:** 1-click toggle loads the multi-part 3D sportbike right on the monochrome Blender 3D Podium with silky Three.js `OrbitControls` (360° damped orbit + auto-rotate), live paint-swatch tinting, and clicking the bike slowly separates all 12 assemblies outward in 3D space with floating monochrome callout labels.
