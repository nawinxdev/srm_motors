---
title: Design System — Dark Cyber-Showroom
date: 2026-12-11
tags:
  - design-system
  - ui-ux
  - branding
status: review
---

# Design System — Dark Cyber-Showroom

Back to [[00-Dashboard]] · Architecture: [[01-Architecture-Plan]]

## 1. Aesthetic Direction

**Concept:** *Yamaha Racing Blue meets Aerospace Telemetry HUD.*
Inspired by high-end Dribbble futuristic motorcycle concepts: ultra-dark obsidian carbon surfaces, precision 1px technical hairlines, subtle cyan/blue rim lighting, kinetic oversized display typography, and metallic glass panels.

## 2. Color Palette

| Token | Hex | Role |
| --- | --- | --- |
| `--bg-obsidian` | `#05070B` | Primary page canvas |
| `--bg-carbon` | `#0B0F17` | Elevated cards, drawers, spec panels |
| `--bg-glass` | `rgba(13, 19, 31, 0.72)` | Glassmorphism HUD surfaces (`backdrop-blur-xl`) |
| `--yamaha-blue` | `#0033FF` | Signature primary accent, active tabs, CTAs |
| `--yamaha-blue-glow` | `#1D4ED8` | Hover & ambient spotlight glow |
| `--telemetry-cyan` | `#00E5FF` | HUD reticles, live telemetry highlights, speed accents |
| `--racing-crimson` | `#FF2A4B` | Redline RPM accent / R-Series sport badges |
| `--text-primary` | `#F4F7FC` | Headlines & high-contrast values |
| `--text-secondary` | `#94A3B8` | Body copy, descriptions |
| `--text-muted` | `#475569` | Technical micro-labels, coordinates, dividers |
| `--border-hud` | `rgba(148, 163, 184, 0.14)` | 1px technical gridlines & card borders |
| `--border-active` | `rgba(0, 229, 255, 0.45)` | Focused / hovered interactive cards |

## 3. Typography

- **Display / Headlines:** `Syne` or `Orbitron` / `Rajdhani` (wide geometric futuristic display — uppercase tight tracking for hero model names like `YZF-R2`, `R2M`, `REVS YOUR HEART`).
- **UI & Body:** `Plus Jakarta Sans` or `Inter` (clean legibility for dealership info, specs, and forms).
- **Telemetry / Specs / Prices:** `JetBrains Mono` (tabular numerals for CC, PS, Nm, RPM, ₹ pricing, and EMI readouts).

## 4. Signature Visual Motifs

- **Corner Brackets / Crosshairs:** Subtle 8px L-shaped HUD corner ticks on active bike cards and spec panels.
- **Telemetry Progress Bars:** Segmented horizontal bars for Power, Torque, Top Speed, and Agility that animate smoothly when scrolled into view.
- **Reflective Floor Glow:** Radial gradient tinted dynamically to match the currently selected bike color (e.g., Racing Blue glow vs Metallic Black stealth rim vs White pearl halo).
- **Kinetic Marquee / Watermark:** Massive translucent model name behind the bike render (`R2M` / `SUPERSPORT`) that shifts horizontally with scroll parallax.

## 5. Motion Principles

- **Scroll Feel:** Lenis smooth scroll (`lerp: 0.08`, smooth wheel) synced to GSAP `ScrollTrigger`.
- **Easing:** Crisp deceleration `power3.out` / `cubic-bezier(0.16, 1, 0.3, 1)` — fast launch, controlled brake (like a sportbike).
- **Color Switch Transition:** Crossfade + subtle 12px slide + spotlight color morph (`350ms`).
- **Accessibility:** Full `prefers-reduced-motion` support disables pinned scroll scrubs and continuous 3D camera drift.
