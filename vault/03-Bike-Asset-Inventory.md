---
title: Bike Asset & Catalog Inventory
date: 2026-12-11
tags:
  - assets
  - catalog
  - yamaha
status: review
---

# Bike Asset & Catalog Inventory

Back to [[00-Dashboard]] · Architecture: [[01-Architecture-Plan]]

## 1. Existing Assets in Workspace (`bikes/`)

Scanned from `N:\Projects\srm_motors\bikes\`:

| Model | Variant / Folder | Color Swatch | File Path | Status |
| --- | --- | --- | --- | --- |
| **Yamaha R2** | `R2` | Dark Bluish Gray | `bikes/R2/R2/Dark-Bluish-Gray.webp` | Ready (real `.webp`) |
| **Yamaha R2** | `R2` | Metallic Black | `bikes/R2/R2/metallic-black.webp` | Ready (real `.webp`) |
| **Yamaha R2** | `R2` | Racing Blue | `bikes/R2/R2/racing-blue.webp` | Ready (real `.webp`) |
| **Yamaha R2** | `R2` | White | `bikes/R2/R2/white.webp` | Ready (real `.webp`) |
| **Yamaha R2M** | `R2M` | Racing Blue | `bikes/R2/R2M/racing-blue.webp` | Ready (real `.webp`) |

> [!note] Next.js Asset Pipeline
> During M1 ([[T03-Bike-Catalog-Data-and-Asset-Pipeline]]), we will mirror `bikes/` into `public/bikes/` (or sync via a small npm script) so Next.js `next/image` serves every `.webp` render directly with zero manual path breakage.

## 2. Planned Multi-Category Showroom Lineup

Hero focus is on **R2** and **R2M** using the real `.webp` color variants, complemented by key Yamaha showroom categories so the dealership feels complete from day one:

| Category | Model | Slug | Asset Status | Flagship? |
| --- | --- | --- | --- | --- |
| **Supersport** | Yamaha R2 | `yamaha-r2` | Real `.webp` (4 colors) | Yes (Hero #1) |
| **Supersport** | Yamaha R2M | `yamaha-r2m` | Real `.webp` (1 color) | Yes (Hero #2) |
| **Supersport** | Yamaha R15 V4 | `yamaha-r15-v4` | Stylized placeholder / ready for drop-in | Featured |
| **Hyper Naked** | Yamaha MT-15 V2 | `yamaha-mt-15-v2` | Stylized placeholder / ready for drop-in | Featured |
| **Street** | Yamaha FZ-S FI V4 | `yamaha-fzs-fi-v4` | Stylized placeholder / ready for drop-in | Standard |
| **Maxi-Scooter** | Yamaha Aerox 155 | `yamaha-aerox-155` | Stylized placeholder / ready for drop-in | Featured |

## 3. Drop-In Convention for Future Bikes

To add new real bike photos later without touching component code:
1. Drop color `.webp` files into `public/bikes/<model-slug>/<color-slug>.webp`.
2. Add or update the entry in `src/data/bikes.ts` following the `BikeModel` interface:

```ts
export interface BikeColorVariant {
  name: string;
  hex: string;        // Swatch color & ambient stage glow tint
  image: string;      // e.g. "/bikes/R2/R2/racing-blue.webp"
}

export interface BikeModel {
  slug: string;
  name: string;
  tagline: string;
  category: "Supersport" | "Hyper Naked" | "Street" | "Maxi-Scooter";
  featured?: boolean;
  exShowroomPrice: number; // INR, used by EMI calculator
  specs: {
    engine: string;
    displacementCc: number;
    maxPower: string;
    maxTorque: string;
    transmission: string;
    kerbWeightKg: number;
    fuelCapacityL: number;
    abs: string;
  };
  telemetry: {
    powerScore: number;   // 0-100 visual HUD bar
    torqueScore: number;
    agilityScore: number;
    techScore: number;
  };
  highlights: string[];
  colors: BikeColorVariant[];
}
```
