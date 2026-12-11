---
title: 2026-12-12 — Phase 13 Physical Exploded View Animation on Real Bike Photo
date: 2026-12-12
tags:
  - devlog
  - phase-13
  - animation
---

# 2026-12-12 — Phase 13 Physical Exploded View Animation on Real Bike Photo

Back to [[00-Dashboard]]

## Changes Shipped (`phase-13-physical-exploded-cutaway-podium`)

1. **Physical Exploded Part Cutouts (`src/components/bike/ExplodedBikeStage.tsx`):**
   - Works directly on the real photorealistic `.webp` bike renders with zero external `.glb` download and no 360° orbit clutter.
   - Clicking either the **Exploded View** button or the bike itself smoothly fades the base bike into a crisp monochrome X-ray silhouette while **6 precision-clipped floating part cutouts** (`Y-Connect TFT Cockpit`, `Bi-LED Aero Headlamp`, `Inverted USD Forks`, `Liquid-Cooled Engine`, `Sculpted Racing Exhaust`, `Aero Tail & Seat Cowl`) separate outward in slow motion with animated monochrome SVG leader-lines.
   - Clicking any floating part label highlights that cutout and opens an editorial engineering spec card; live color-swatch switching updates every floating cutout in real time.
   - Clicking **Assemble Bike** or **Reset** smoothly reassembles every part back into the solid motorcycle.
2. **Clean Monochrome Blender 3D Podium (`ShowroomStage.tsx` & `BikeDetailClient.tsx`):**
   - Kept the lightweight monochrome Blender 3D Podium (`showroom-stage.glb`) behind the exploded cutaway stage.
