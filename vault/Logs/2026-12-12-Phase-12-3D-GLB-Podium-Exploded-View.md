---
title: 2026-12-12 — Phase 12 Full 3D GLB Bike Podium & Exploded View Button
date: 2026-12-12
tags:
  - devlog
  - phase-12
  - threejs
---

# 2026-12-12 — Phase 12 Full 3D GLB Bike Podium & Exploded View Button

Back to [[00-Dashboard]]

## Changes Shipped

1. **Auto-Normalizing Full 3D Bike Loader (`src/components/three/ShowroomStage.tsx`):**
   - Automatically detects `public/models/<slug>.glb` or `public/models/bike.glb` (gracefully keeping the `.webp` studio photo until a `.glb` is dropped in).
   - Auto-scales any Sketchfab / Tripo3D / Meshy sportbike `.glb` to exact podium proportions and grounds the tires flush onto the monochrome Blender 3D Podium.
   - Full damped **360° Three.js `OrbitControls`** with smooth auto-rotate (pauses when exploded).
   - **Radial Exploded View Animation:** Computes every sub-mesh's centroid relative to the bike center and smoothly lerps all parts outward in slow motion when **Exploded View** is toggled.
2. **Clean Podium Controls (`src/components/bike/BikeDetailClient.tsx`):**
   - Single dedicated **Exploded View / Assemble Bike** button + **Reset** button when a `.glb` is present.
   - Zero price details anywhere.
