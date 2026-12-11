---
title: 2026-12-12 — Phase 10 Editorial Reference Hero & Navbar
date: 2026-12-12
tags:
  - devlog
  - phase-10
  - design
---

# 2026-12-12 — Phase 10 Editorial Reference Hero & Navbar

Back to [[00-Dashboard]]

## Changes Shipped (`phase-10-editorial-reference-hero`)

1. **Editorial Matte Studio Hero (`src/components/sections/HeroSection.tsx`):**
   - Removed the intro video from the Hero and matched the exact editorial reference layout on a matte dark carbon (`#111214`) / light titanium (`#F5F7FA`) canvas.
   - Bold condensed `Oswald` headline **`PASSION FOR RIDING,`** paired with top-right 2-line editorial copy.
   - Giant faded metallic **`PERFECTED`** backdrop wordmark spanning behind the foreground **Yamaha R2** (defaults to stealth **Metallic Black**).
   - Right-side action block (with **zero price** and **no Book Test Ride**): live color swatches, metallic **`Explore Bikes`** pill, and **`View Specs`** link.
   - Bottom-left vertical slide dots to toggle between **Yamaha R2** and **Yamaha R2M**.
2. **Reference Navbar (`src/components/layout/Navbar.tsx`):**
   - Left: Clean text-only **`SRM MOTORS`** condensed wordmark.
   - Right: Sliding **Pill Theme Toggle Switch** (preserving the top-right → bottom-left wave transition) + compact **`Menu`** pill with minimal slide-down navigation drawer.
