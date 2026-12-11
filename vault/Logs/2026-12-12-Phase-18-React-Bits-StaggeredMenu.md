---
title: 2026-12-12 — Phase 18 React Bits GSAP StaggeredMenu
date: 2026-12-12
tags:
  - devlog
  - phase-18
  - navigation
  - gsap
---

# 2026-12-12 — Phase 18 React Bits GSAP StaggeredMenu

Back to [[00-Dashboard]]

## Changes Shipped (`phase-18-staggered-menu`)

1. **React Bits `<StaggeredMenu />` (`src/components/layout/StaggeredMenu.tsx` + `StaggeredMenu.css`):**
   - GSAP-choreographed staggered curtain reveal (`#1e3a8a` → `#0033ff` Yamaha Racing Blue pre-layers), rotating `+ / ×` icon, cycling `Menu / Close` text animation, numbered condensed uppercase links (`01`–`06`), and social links.
2. **SRM Motors Navbar Integration (`src/components/layout/Navbar.tsx`):**
   - Kept the clean **`SRM MOTORS`** condensed wordmark on the left and the **Pill Theme Toggle Switch** (top-right → bottom-left wave) right beside the animated **Menu +** toggle.
   - Links directly to `Home`, `Lineup`, `Telemetry`, `About`, `Service`, and `Quote` and closes smoothly on link click, click-away, or `Escape`.
