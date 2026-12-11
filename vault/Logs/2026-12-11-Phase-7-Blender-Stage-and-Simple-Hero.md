---
title: 2026-12-11 — Phase 7 Blender 3D Stage & Ultra-Minimal Hero
date: 2026-12-11
tags:
  - devlog
  - phase-7
  - blender
---

# 2026-12-11 — Phase 7 Blender 3D Stage & Ultra-Minimal Hero

Back to [[00-Dashboard]]

## Changes Shipped (`phase-7-blender-stage-simple-hero`)

1. **Blender 5.3.1 3D Showroom Stage (`public/models/showroom-stage.glb` — 161.9 KB):**
   - Sculpted natively via Blender MCP (`bpy`/`bmesh`): obsidian floor, tiered circular turntable podium, concentric glowing Yamaha Blue + Electric Cyan neon rings, 4 receding architectural LED light arches, and angled foreground runway bars.
   - Visually verified through Blender EEVEE `Hero_Camera` render before exporting to glTF Binary.
2. **Three.js GLB Integration (`src/components/three/ShowroomStage.tsx`):**
   - Loads `/models/showroom-stage.glb` via `useGLTF` with smooth mouse-parallax camera rig, off-screen frame pause, and color-synced studio lighting.
3. **Ultra-Minimal Static Hero (`HeroSection.tsx`) & Navbar (`Navbar.tsx`):**
   - Removed Ignition gate, launch animation, smoke canvas, audio engine, and parts hotspots.
   - Displays the live Blender 3D showroom stage, centered Yamaha R2 (Pearl White default) with `R2`/`R2M` toggle, minimal headline, and sleek bottom color-swatch pill.
   - Navbar now contains only `SRM MOTORS` on the left and the wave Theme Toggle on the right.
4. **Removed "Book Test Ride" Everywhere:**
   - Removed from Hero, `BikeCard.tsx`, `LineupSection.tsx`, `BikeDetailClient.tsx`, and simplified `BookingContext.tsx` to Service Bay booking only.
