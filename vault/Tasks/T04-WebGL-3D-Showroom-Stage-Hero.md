---
title: T04 — WebGL 3D Showroom Stage & Hero
tags:
  - task
  - srm-motors
status: Backlog
milestone: M2 - 3D & Hero
priority: 1
area: 3D / WebGL
---

# T04 — WebGL 3D Showroom Stage & Hero

Parent: [[00-Dashboard]] · Spec: [[01-Architecture-Plan]] · [[02-Design-System]]

## Checklist

- [ ] Build `ShowroomStage.tsx` in React Three Fiber: dark reflective floor, dynamic Yamaha Blue/Cyan rim spotlights, rotating HUD reticle rings, speed-tunnel particles
- [ ] Add mouse-parallax camera rig and dynamic color tint synced to selected bike color
- [ ] Build `HeroSection.tsx` with 2.5D perspective-tilting flagship `R2`/`R2M` render, quick color switcher, kinetic watermark typography, and floating HUD specs
- [ ] Dynamically import WebGL stage with `ssr: false` and `StageFallback.tsx`
