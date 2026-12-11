---
title: T03 — Bike Catalog Data & Asset Pipeline
tags:
  - task
  - srm-motors
status: Backlog
milestone: M1 - Foundation
priority: 1
area: Data
---

# T03 — Bike Catalog Data & Asset Pipeline

Parent: [[00-Dashboard]] · Spec: [[03-Bike-Asset-Inventory]]

## Checklist

- [ ] Mirror existing `bikes/R2/R2/*.webp` and `bikes/R2/R2M/*.webp` into `public/bikes/`
- [ ] Create typed `src/data/bikes.ts` with `R2` (4 real colors), `R2M` (1 real color), plus `R15 V4`, `MT-15 V2`, `FZ-S FI V4`, and `Aerox 155`
- [ ] Add helper queries (`getBikeBySlug`, `getBikesByCategory`, `getFeaturedBikes`)
