---
title: 2026-12-11 — Phase 6 Cinematic Hero, Wave Theme & Price Removal
date: 2026-12-11
tags:
  - devlog
  - phase-6
---

# 2026-12-11 — Phase 6 Cinematic Hero, Wave Theme & Price Removal

Back to [[00-Dashboard]]

## Changes Shipped (`phase-6-cinematic-hero-and-theme`)

1. **Ultra-Minimal Navbar (`src/components/layout/Navbar.tsx`):**
   - Removed the box logo, nav links, and booking buttons — now displays only **`SRM MOTORS`** on the left and **Sound Mute** + **Theme Controller** on the right.
2. **Top-Right → Bottom-Left Theme Wave (`src/components/layout/ThemeContext.tsx` + `globals.css`):**
   - Toggles Dark Cyber-Showroom (`#05070B`) ↔ Crisp Light Titanium Showroom (`#F5F7FA`) with a diagonal wave expanding from `100% 0%` (top-right) to bottom-left via the View Transitions API (+ CSS fallback).
3. **Cinematic White R2 Launch Hero (`HeroSection.tsx`, `TireSmokeCanvas.tsx`, `SoundContext.tsx`, `ShowroomStage.tsx`):**
   - **Ignition Entry Gate:** 1-click **IGNITION** launch (plus "Launch without sound") unlocks Web Audio API synth + sportbike engine rev sound.
   - **Left → Right Entrance:** Pearl White R2 (`white.webp`) rides in from left to right with rotating tyre rings, volumetric billowing rear-wheel smoke, and brake settle.
   - **Post-Intro Interactive Studio:** Live color switcher, draggable **360° turntable rotation** + range scrub, **Explore Full Parts** mode with 6 clickable HUD hotspots (`Bi-LED Headlamp`, `TFT Cockpit`, `USD Forks`, `249cc DOHC Engine`, `Racing Exhaust`, `Dual-Channel ABS`), **Reset**, and **Replay Intro**.
4. **All Bike Prices Removed:**
   - Stripped prices from Hero, Lineup cards, and `/bikes/[slug]` detail pages; replaced EMI Calculator with a mail-based **Request On-Road Price & Finance Quote** section (`#quote`).
