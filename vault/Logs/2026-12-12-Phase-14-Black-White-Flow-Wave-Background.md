---
title: 2026-12-12 — Phase 14 Black & White Flow Wave Particle Background
date: 2026-12-12
tags:
  - devlog
  - phase-14
  - threejs
  - shaders
---

# 2026-12-12 — Phase 14 Black & White Flow Wave Particle Background

Back to [[00-Dashboard]]

## Changes Shipped (`phase-14-black-white-flow-wave-bg`)

1. **Three.js Flow Wave Particle Sea (`src/components/three/FlowWaveBackground.tsx`):**
   - Exact `SphereGeometry(4.2, 200, 600)` reshaped in vertex shader with 2-octave 3D Simplex noise (`snoise`), forward hill streaming (`uStream`), scroll-driven swell amplitude growth (`scrollRise`), cursor repulsion (`uCursor`, `pointerRadius=7.0`, `pointerStrength=0.9`), and double-damped scroll camera dive (`camStartY=7, camStartZ=16` → `camEndY=0.8, camEndZ=-2`).
   - 300 camera-attached drifting ambient motes + 3-composer `UnrealBloomPass` + `FinalPass` corner-flame haze pipeline.
   - **Monochrome Black & White Theme Adaptation:** Obsidian black (`#0d0e11`) + glowing silver-white particle hills in Dark Mode, smoothly transitioning to crisp titanium white (`#f5f7fa`) + dark graphite particle hills when the top-right Theme Switch waves to Light Mode.
2. **Full-Page Integration (`src/app/page.tsx` & Landing Sections):**
   - Mounted as a fixed full-viewport background behind all sections; tuned `HeroSection` to `bg-transparent` and subsequent sections to translucent glass overlays so the rolling particle waves shine through smoothly while keeping typography razor-sharp.
