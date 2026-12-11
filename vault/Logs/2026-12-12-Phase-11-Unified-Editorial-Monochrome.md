---
title: 2026-12-12 — Phase 11 Unified Editorial Monochrome Theme & Clickable Hero-to-Podium
date: 2026-12-12
tags:
  - devlog
  - phase-11
  - design
---

# 2026-12-12 — Phase 11 Unified Editorial Monochrome Theme & Clickable Hero-to-Podium

Back to [[00-Dashboard]]

## Changes Shipped (`phase-11-editorial-monochrome-podium-and-sections`)

1. **Clickable Hero Bike → Podium (`src/components/sections/HeroSection.tsx`):**
   - Removed the `Explore Bikes` button from the Hero.
   - Clicking the Hero bike render (or the minimal `"Click bike to enter podium"` link) navigates directly to `/bikes/[slug]?color=...` with the active finish pre-selected.
2. **Editorial Monochrome 3D Blender Podium (`ShowroomStage.tsx` + `BikeDetailClient.tsx`):**
   - Restyled the Blender 3D Podium (`showroom-stage.glb`) at runtime into matte carbon/titanium surfaces with crisp white/silver studio rim lighting.
   - Framed the Podium page with giant faded condensed model code behind the bike, `?color=` sync, monochrome telemetry gauges, and full specs.
3. **Site-Wide Editorial Monochrome-Metallic Unification:**
   - Unified `LineupSection`, `BikeCard`, `BikeStageImage`, `TelemetrySection`, `AboutSection`, `ServiceSection`, `EmiCalculatorSection` (Direct Showroom Desk), `Footer`, and `BookingContext` to matte carbon (`#111214`/`#0C0D0F`) & light titanium (`#F5F7FA`/`#EBEFF4`) with condensed `Oswald` uppercase headings, `.btn-editorial` metallic buttons, and zero prices anywhere.
