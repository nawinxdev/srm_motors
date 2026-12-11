---
title: Installed Agent Skills
date: 2026-12-11
tags:
  - skills
  - tooling
  - srm-motors
status: active
---

# Installed Agent Skills

Back to [[00-Dashboard]] · Lockfile: `skills-lock.json`

All 5 project skills are installed locally under `.agents/skills/` and pinned in `skills-lock.json` so any teammate or agent session can restore them with `npx skills install`.

## Skill Inventory

| Skill | Source Repo | Local Path | Role in SRM Motors Project |
| --- | --- | --- | --- |
| **ai-video-generation** | `beltsh/superpowers` | `.agents/skills/ai-video-generation/SKILL.md` | Generate AI hero/promo videos (Veo 3.1, Seedance 2.5, Kling v4, Wan 2.7, image-to-video from `.webp` bike renders) via `belt` CLI |
| **agent-browser** | `vercel-labs/agent-browser` | `.agents/skills/agent-browser/SKILL.md` | Fast native Rust browser automation CLI via CDP for QA, screenshots, form testing, and visual verification |
| **ponytail** | `DietrichGebert/ponytail` | `.agents/skills/ponytail/SKILL.md` | Lazy senior dev discipline — smallest complete diff, zero unnecessary abstractions or bloat |
| **frontend-design** | `anthropics/skills` | `.agents/skills/frontend-design/SKILL.md` | Distinctive, non-templated visual direction, intentional typography, restrained motion, and crisp copywriting |
| **ui-ux-pro-max** | `nextlevelbuilder/ui-ux-pro-max-skill` | `.agents/skills/ui-ux-pro-max/SKILL.md` | Searchable local UI/UX intelligence (`scripts/search.py`) with styles, palettes, font pairings, GSAP presets, Next.js & Three.js stack rules |
| **ego-browser** | `citrolabs/ego-lite` | `.agents/skills/ego-browser/SKILL.md` | Ego Lite browser automation skill (installed via `citrolabs/ego-lite@ego-browser`) |

## Pinned Commits (`skills-lock.json`)

- `ai-video-generation`: `ca81c95c6d8ec8cf99ba5114a38b89090bcf75f9`
- `agent-browser`: `ddf1e81cacfaf5c1e3fc2c004e4372875e03f38c`
- `ponytail`: `14f133a35df6c6e629faaec19135c0aa79d05665`
- `frontend-design`: `c82f95bc9d46711013adb11f692bcd915f559ce0`
- `ui-ux-pro-max`: `95b29e8302d486bb41278b3e0d3602637d7e059a`

## Quick Usage Notes

> [!tip] Restoring or Updating Project Skills
> - Restore from lockfile: `npx skills install`
> - List project skills: `npx skills ls`
> - Update project skills: `npx skills update -p`

### Key Workflows Enabled

1. **Design Intelligence (`ui-ux-pro-max` + `frontend-design`):**
   - Run `python .agents/skills/ui-ux-pro-max/scripts/search.py "<query>" --design-system -p "SRM Motors Yamaha" --output-dir "N:\Projects\srm_motors"` to generate/persist `MASTER.md` and design tokens.
   - Supplement with `--domain gsap`, `--stack nextjs`, and `--stack threejs`.
   - Apply `frontend-design` restraint rules (avoid generic AI templates, spend boldness in the hero 3D stage, keep typography and copy intentional).
2. **AI Video Assets (`ai-video-generation`):**
   - Optional: animate `bikes/R2` `.webp` renders into looping showroom video clips using `belt app run bytedance/seedance-2-5` or `alibaba/wan-2-7-i2v` (requires `belt` CLI login).
3. **Browser QA (`agent-browser`):**
   - Use `agent-browser` (install via `npm i -g agent-browser && agent-browser install`) to visually verify desktop/mobile layouts, booking drawers, and `/bikes/[slug]` routes.
4. **Code Hygiene (`ponytail`):**
   - Keep every milestone diff minimal, direct, and free of over-engineered wrappers while preserving validation, accessibility, and performance.
