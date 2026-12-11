---
title: 2026-12-12 — Phase 9 Real R2 Hero Video Integration
date: 2026-12-12
tags:
  - devlog
  - phase-9
  - video
---

# 2026-12-12 — Phase 9 Real R2 Hero Video Integration

Back to [[00-Dashboard]]

## Changes Shipped (`phase-9-real-r2-hero-video`)

1. **Web-Optimized Hero Video (`public/videos/r2-hero-intro.mp4` — 2.96 MB):**
   - Transcoded the 4K `3840×2160 @ 24fps` (28.12 MB, 13s, with audio) master from `hero_section_video/r2_video.mp4` into a crisp `1280×720` H.264 + AAC MP4 (`2.96 MB`, 9.5× smaller) via headless Blender 5.3.1 FFmpeg.
   - Extracted first-frame `public/videos/r2-hero-poster.jpg` (`16.6 KB`) for zero-flash instant load.
   - Added `/hero_section_video/` to `.gitignore` so the 28 MB raw master stays untouched locally without bloating Git.
2. **Pure Cinematic Hero Player (`src/components/sections/HeroSection.tsx`):**
   - Removed duplicate floating text overlays so the real video plays 100% pure.
   - Auto-plays muted (`autoPlay muted playsInline preload="auto"`) with sleek bottom-right **Unmute Sound** and **Skip** pills.
   - Crossfades straight from the video ending into the live Blender 3D Showroom Stage + Pearl White R2 + Color Swatches, with a **Replay** button in the bottom pill.
