---
title: Architecture Plan — SRM Motors Yamaha Showroom
date: 2026-12-11
tags:
  - architecture
  - nextjs
  - threejs
  - gsap
status: review
---

# Architecture Plan

Back to [[00-Dashboard]] · Visual graph: [[05-Project-Roadmap.canvas]]

## 1. Tech Stack

| Layer | Choice | Rationale |
| --- | --- | --- |
| **Framework** | Next.js (App Router, TypeScript) | SEO-ready landing + dynamic `/bikes/[slug]` routes + `next/image` WebP optimization |
| **Styling** | Tailwind CSS v4 + CSS custom properties | Fast design-token iteration, glassmorphism, HUD grid utilities |
| **3D Stage** | Three.js + React Three Fiber (`@react-three/fiber`, `@react-three/drei`) | Live WebGL dark showroom environment (volumetric-style spotlights, reflective obsidian floor, neon speed-tunnel, orbital HUD rings, mouse/scroll camera parallax) |
| **Motion & Scroll** | GSAP (`ScrollTrigger`) + Framer Motion + Lenis | Silky-smooth inertial scroll + video-like scrubbed section transitions + micro-interactions |
| **Icons** | Lucide React | Crisp technical/telemetry iconography |
| **Forms** | React Hook Form + Zod (client-side) | Instant validation, confirmation state, and pre-filled WhatsApp handoff |

## 2. Hybrid 3D + Video-Animated Strategy

Because our showroom assets are high-resolution `.webp` bike renders (see [[03-Bike-Asset-Inventory]]) rather than `.glb` meshes, we achieve a **Dribbble Futuristic Bike** feel through a **Hybrid WebGL + 2.5D Stage**:

1. **Persistent / Hero WebGL Canvas (`ShowroomStage.tsx`)**:
   - Reflective dark carbon floor plane (`MeshReflectorMaterial` or custom glossy PBR shader).
   - Dynamic Yamaha Racing Blue (`#0033FF`) & Electric Cyan (`#00E5FF`) rim-light beams + subtle atmospheric fog.
   - Procedural rotating **telemetry reticle rings** and **speed-tunnel light streaks** that accelerate smoothly as the user scrolls.
   - Camera rig subtly tracks pointer position on desktop and eases between focal presets on scroll.
2. **Interactive 2.5D Bike Hero Rig (`BikeHeroStage.tsx`)**:
   - High-resolution `.webp` bike render composited in front of the WebGL stage with subtle 3D perspective tilt, dynamic floor reflection/shadow, and animated color-swatch crossfades (`Dark Bluish Gray`, `Metallic Black`, `Racing Blue`, `White`).
   - Floating **HUD spec callouts** (Engine CC, Peak Power, Torque, Kerb Weight) that animate in along scroll progress.
3. **Scroll-Choreographed Sections (GSAP ScrollTrigger + Lenis)**:
   - Pinned cinematic transitions between Hero → Flagship Spotlight (`R2` / `R2M`) → Interactive Lineup → Engineering/Telemetry Band → About SRM Motors → Service Center → EMI Calculator → Showroom Footer.
   - Respects `prefers-reduced-motion` and degrades WebGL gracefully on low-power mobile GPUs (capped DPR `<= 1.5`, pause canvas when off-screen).

## 3. Site Map & Routing

```text
/                       → Cinematic Landing Page
  #hero                 → 3D Cyber-Showroom Hero (R2 / R2M flagship + quick color switcher)
  #lineup               → Multi-category Yamaha Lineup (Supersport, Hyper Naked, Street, Maxi-Scooter)
  #telemetry            → Interactive Spec / Performance Telemetry Highlight
  #about                → About SRM Motors (Legacy, Authorized Dealership, Blue Square Experience)
  #service              → Service Center, Periodic Maintenance Packages, Genuine Yamalube & Parts
  #emi                  → Interactive EMI & Finance Calculator
  #contact              → Showroom Location, Hours, Direct Call / WhatsApp CTA

/bikes/[slug]           → Dedicated Bike Detail Page
  - Full-bleed dark studio stage + interactive color switcher
  - Animated telemetry stat bars (Power, Torque, Top Speed, Mileage, Weight)
  - Full technical specifications accordion/tabs
  - Pre-selected EMI calculator for that exact model's ex-showroom price
  - Direct "Book Test Ride for [Model]" CTA
```

## 4. Proposed Project Directory Structure

```text
n:\Projects\srm_motors\
├── bikes/                          # Raw source bike assets (existing)
├── vault/                          # Obsidian project tracking vault
├── public/
│   └── bikes/                      # Optimized public bike renders mirrored/copied from bikes/
└── src/
    ├── app/
    │   ├── layout.tsx              # Fonts, Lenis provider, global BookingDrawer context
    │   ├── globals.css             # Dark cyber-showroom design tokens & utilities
    │   ├── page.tsx                # Main cinematic landing page
    │   └── bikes/
    │       └── [slug]/
    │           └── page.tsx        # Dynamic bike detail page + generateStaticParams
    ├── config/
    │   └── showroom.ts             # Single source of truth for SRM Motors details
    ├── data/
    │   └── bikes.ts                # Typed bike catalog, color variants, specs, categories
    ├── components/
    │   ├── three/
    │   │   ├── ShowroomStage.tsx   # R3F Canvas, lighting, floor, speed-tunnel, HUD rings
    │   │   └── StageFallback.tsx   # Lightweight CSS/gradient fallback for low-power/SSR
    │   ├── layout/
    │   │   ├── Navbar.tsx          # Glass HUD navbar + Quick Book CTA
    │   │   ├── SmoothScroll.tsx    # Lenis + GSAP ScrollTrigger sync
    │   │   └── Footer.tsx          # Showroom info, links, hours
    │   ├── sections/
    │   │   ├── HeroSection.tsx
    │   │   ├── LineupSection.tsx
    │   │   ├── TelemetrySection.tsx
    │   │   ├── AboutSection.tsx
    │   │   ├── ServiceSection.tsx
    │   │   └── EmiCalculatorSection.tsx
    │   ├── bike/
    │   │   ├── BikeCard.tsx
    │   │   ├── ColorSwitcher.tsx
    │   │   └── BikeDetailClient.tsx
    │   └── modals/
    │       ├── BookingContext.tsx  # Global state to open Test Ride / Service drawer with pre-filled bike
    │       ├── TestRideDrawer.tsx
    │       └── ServiceBookingDrawer.tsx
    └── lib/
        ├── emi.ts                  # Standard EMI calculation helper
        └── whatsapp.ts             # Pre-filled wa.me link generator
```

## 5. Performance & Quality Guardrails

> [!warning] WebGL + Scroll Performance Rules
> - Dynamically import `ShowroomStage.tsx` with `next/dynamic({ ssr: false })` so SSR stays instant.
> - Cap WebGL `dpr={[1, 1.5]}` and pause rendering via `frameloop` or IntersectionObserver when the hero canvas is scrolled out of view.
> - Always clean up GSAP timelines with `gsap.context()` inside `useEffect` to prevent React Strict Mode double-mount glitches.
> - Use `next/image` with `priority` on the active hero `.webp` render so LCP stays fast.
