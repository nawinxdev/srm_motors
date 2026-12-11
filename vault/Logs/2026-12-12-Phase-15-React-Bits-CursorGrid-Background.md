---
title: 2026-12-12 — Phase 15 React Bits WebGL2 CursorGrid Background
date: 2026-12-12
tags:
  - devlog
  - phase-15
  - background
---

# 2026-12-12 — Phase 15 React Bits WebGL2 CursorGrid Background

Back to [[00-Dashboard]]

## Changes Shipped (`phase-15-cursor-grid-background`)

1. **React Bits `<CursorGrid />` (`src/components/background/CursorGrid.tsx` + `CursorGrid.css`):**
   - Pure WebGL2 interactive cursor-reactive grid with area spotlight, click-pulse rings, smooth cell hold/fade, intro pulse, and idle-sleep rendering.
2. **Theme-Aware Global Mount (`src/components/background/SiteCursorGrid.tsx` + `src/app/layout.tsx`):**
   - Mounted fixed across the entire website (`fixed inset-0 z-0`) and wired to `useTheme()` (`lightMode={theme === "light"}`) so it renders crisp white grid lines on matte obsidian in Dark Mode and near-black `#18181b` grid lines on titanium white in Light Mode.
   - Tuned landing sections to transparent / softly translucent surfaces so the interactive grid and click pulses shine through cleanly.
