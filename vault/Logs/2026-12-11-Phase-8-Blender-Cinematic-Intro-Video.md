---
title: 2026-12-11 — Phase 8 Free Blender Cinematic Intro Video
date: 2026-12-11
tags:
  - devlog
  - phase-8
  - blender
  - video
---

# 2026-12-11 — Phase 8 Free Blender Cinematic Intro Video

Back to [[00-Dashboard]]

## Changes Shipped (`phase-8-blender-intro-video`)

1. **100% Free Local Blender 5.3.1 EEVEE Render (`public/videos/r2-hero-intro.mp4` — 578.9 KB):**
   - 4-second 30fps H.264 MP4 rendered natively on-device with zero watermarks or API costs.
   - Animated camera sequence: high satellite plunge → low rolling sweep across the glowing podium & sunset-rimmed neon arches → high-speed dive into a pitch-black tunnel ending in solid `#000000` black.
2. **Seamless Black-Tunnel Reveal (`src/components/sections/HeroSection.tsx`):**
   - Auto-plays muted on load with `"YAMAHA YZF-R2 · REVS YOUR HEART"` opening title overlay and a minimal **Skip** button.
   - Crossfades straight from the pitch-black tunnel frame into the live Blender 3D Showroom Stage + centered Pearl White R2 + Color Swatches, with an **Intro** replay button in the bottom pill.
   - Drop-in upgradeable: replacing `public/videos/r2-hero-intro.mp4` with any Kling/Hailuo/Veo `.mp4` works automatically with zero code changes.
3. **Tooling:** Installed `belt` CLI (`v1.30.13`) + `.agents/skills/belt` (`belt-sh/cli`).
