---
title: 2026-12-12 — Phase 16 React Bits WebGL2 DotField Background
date: 2026-12-12
tags:
  - devlog
  - phase-16
  - background
---

# 2026-12-12 — Phase 16 React Bits WebGL2 DotField Background

Back to [[00-Dashboard]]

## Changes Shipped (`phase-16-dot-field-background`)

1. **React Bits `<DotField />` (`src/components/background/DotField.tsx` + `DotField.css`):**
   - Replaced `CursorGrid` with the pure WebGL2 instanced OKLab `<DotField />` lens (`dotRadius: 1.5`, `dotSpacing: 14`, `cursorRadius: 240`, `bulgeStrength: 0.6`, `glowRadius: 160`, `gradientFrom: "#000000"`, `gradientTo: "#3b82f6"`, `glowColor: "#000000"`).
2. **Theme-Aware Global Background (`src/components/background/SiteDotField.tsx` + `src/app/layout.tsx`):**
   - Mounted fixed across the entire site (`fixed inset-0 z-0`) with `lightMode={theme === "light"}` synced to the top-right Theme Switch.
   - Removed unused `CursorGrid.tsx`, `CursorGrid.css`, and `SiteCursorGrid.tsx`.
