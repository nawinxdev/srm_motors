"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import type { BikeColorVariant, BikeModel } from "@/data/bikes";

export interface ExplodedPart {
  id: string;
  label: string;
  spec: string;
  detail: string;
  /** CSS inset(top right bottom left) percentage clipping the exact region of the bike */
  clip: string;
  /** Origin point (%) on the assembled bike for SVG leader line */
  originX: number;
  originY: number;
  /** Target floating translation (px) when exploded */
  dx: number;
  dy: number;
  /** Label anchor position (%) when exploded */
  labelX: number;
  labelY: number;
}

export const EXPLODED_PARTS: ExplodedPart[] = [
  {
    id: "cockpit",
    label: "Y-Connect TFT Cockpit",
    spec: "Track & Street Modes",
    detail:
      "Full-color digital instrument cluster with lap timer, gear-shift flasher, and Bluetooth telemetry.",
    clip: "inset(10% 24% 66% 52% round 12px)",
    originX: 64,
    originY: 22,
    dx: 16,
    dy: -54,
    labelX: 66,
    labelY: 6,
  },
  {
    id: "headlamp",
    label: "Bi-LED Aero Headlamp",
    spec: "Class-D Twin DRL",
    detail:
      "Central projector LED integrated inside an aerodynamic front cowl intake for sharp night illumination.",
    clip: "inset(24% 12% 48% 66% round 12px)",
    originX: 77,
    originY: 38,
    dx: 72,
    dy: -24,
    labelX: 88,
    labelY: 25,
  },
  {
    id: "forks",
    label: "Inverted USD Forks",
    spec: "37mm Gold Anodized",
    detail:
      "High-rigidity upside-down front suspension calibrated for precise cornering feel under hard braking.",
    clip: "inset(38% 16% 24% 62% round 12px)",
    originX: 73,
    originY: 56,
    dx: 68,
    dy: 22,
    labelX: 87,
    labelY: 68,
  },
  {
    id: "engine",
    label: "Liquid-Cooled Engine",
    spec: "Assist & Slipper Clutch",
    detail:
      "Precision-balanced high-revving powerplant tuned for instant mid-range pull and smooth downshifts.",
    clip: "inset(42% 38% 26% 38% round 12px)",
    originX: 50,
    originY: 58,
    dx: 0,
    dy: 58,
    labelX: 50,
    labelY: 88,
  },
  {
    id: "exhaust",
    label: "Sculpted Racing Exhaust",
    spec: "Mass-Centralized Muffler",
    detail:
      "Upswept acoustic chamber engineered to keep weight centered and deliver a crisp supersport note.",
    clip: "inset(48% 58% 16% 14% round 12px)",
    originX: 28,
    originY: 66,
    dx: -74,
    dy: 32,
    labelX: 13,
    labelY: 78,
  },
  {
    id: "tail",
    label: "Aero Tail & Seat Cowl",
    spec: "Split Supersport Ergonomics",
    detail:
      "Sculpted aerodynamic tail section with twin airflow vents and raised pillion profile.",
    clip: "inset(16% 58% 54% 16% round 12px)",
    originX: 30,
    originY: 30,
    dx: -68,
    dy: -38,
    labelX: 14,
    labelY: 16,
  },
];

interface ExplodedBikeStageProps {
  bike: BikeModel;
  color: BikeColorVariant;
  exploded: boolean;
  selectedPartId: string | null;
  onSelectPart: (id: string | null) => void;
  onToggleExplode: () => void;
}

export default function ExplodedBikeStage({
  bike,
  color,
  exploded,
  selectedPartId,
  onSelectPart,
  onToggleExplode,
}: ExplodedBikeStageProps) {
  const selectedPart =
    EXPLODED_PARTS.find((p) => p.id === selectedPartId) ?? null;

  if (!color.image) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center rounded-2xl border border-[var(--border-hud)] bg-[var(--bg-surface)] p-8 text-center">
        <span className="font-condensed text-4xl font-bold tracking-wider text-[var(--text-primary)]/75 uppercase">
          {bike.code}
        </span>
        <span className="mt-2 font-mono text-xs text-[var(--text-muted)]">
          {color.name} · Drop photo to enable Exploded View
        </span>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center">
      {/* Grounded Studio Floor Shadow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-16 bottom-2 h-10 rounded-full bg-black/60 blur-2xl transition-opacity duration-700 ${
          exploded ? "opacity-35" : "opacity-85"
        }`}
      />

      {/* Base Bike Layer — dims into a crisp X-ray silhouette when Exploded */}
      <motion.div
        onClick={() => {
          onToggleExplode();
          if (exploded) onSelectPart(null);
        }}
        animate={{
          opacity: exploded ? 0.2 : 1,
          scale: exploded ? 0.94 : 1,
          filter: exploded
            ? "grayscale(100%) contrast(130%) brightness(0.85)"
            : "grayscale(0%) contrast(100%) brightness(1)",
        }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="relative h-full w-full cursor-pointer"
        title={
          exploded
            ? "Click to assemble bike"
            : "Click bike to trigger Exploded View"
        }
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={`${bike.slug}-${color.name}`}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.3 }}
            className="relative h-full w-full"
          >
            <Image
              src={color.image}
              alt={`${bike.name} in ${color.name}`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 768px"
              className="object-contain p-3 drop-shadow-[0_24px_30px_rgba(0,0,0,0.75)]"
            />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Animated Monochrome SVG Leader Lines */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full overflow-visible"
      >
        {EXPLODED_PARTS.map((part, idx) => {
          const active = selectedPartId === part.id;
          return (
            <motion.line
              key={part.id}
              x1={part.originX}
              y1={part.originY}
              x2={part.labelX}
              y2={part.labelY}
              stroke="currentColor"
              strokeWidth={active ? 0.45 : 0.22}
              strokeDasharray="1.2 1.2"
              className={
                active
                  ? "text-[var(--text-primary)]"
                  : "text-[var(--text-secondary)]/55"
              }
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{
                pathLength: exploded ? 1 : 0,
                opacity: exploded ? 1 : 0,
              }}
              transition={{
                duration: 0.9,
                delay: exploded ? 0.15 + idx * 0.06 : 0,
                ease: [0.16, 1, 0.3, 1],
              }}
            />
          );
        })}
      </svg>

      {/* 6 Physical Floating Part Cutouts (sliced live from the active `.webp` color render) */}
      <div className="pointer-events-none absolute inset-0 z-20">
        {EXPLODED_PARTS.map((part, idx) => {
          const isSelected = selectedPartId === part.id;
          const isDimmed = exploded && selectedPartId && !isSelected;

          return (
            <motion.div
              key={part.id}
              initial={false}
              animate={{
                x: exploded ? part.dx : 0,
                y: exploded ? part.dy : 0,
                scale: exploded ? (isSelected ? 1.12 : 1.04) : 1,
                opacity: exploded ? (isDimmed ? 0.35 : 1) : 0,
              }}
              transition={{
                duration: 1.05,
                delay: exploded ? idx * 0.065 : (5 - idx) * 0.03,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{ clipPath: part.clip }}
              className="absolute inset-0"
            >
              <Image
                src={color.image!}
                alt={part.label}
                fill
                sizes="(max-width: 1024px) 100vw, 768px"
                className="object-contain p-3 drop-shadow-[0_18px_24px_rgba(0,0,0,0.85)]"
              />
            </motion.div>
          );
        })}
      </div>

      {/* Interactive Monochrome Part Label Pills (clickable when exploded) */}
      <AnimatePresence>
        {exploded && (
          <div className="absolute inset-0 z-30 pointer-events-none">
            {EXPLODED_PARTS.map((part, idx) => {
              const isSelected = selectedPartId === part.id;
              return (
                <motion.button
                  key={part.id}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectPart(isSelected ? null : part.id);
                  }}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.35 + idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{ left: `${part.labelX}%`, top: `${part.labelY}%` }}
                  className={`pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border px-3 py-1 font-mono text-[10px] tracking-wider uppercase backdrop-blur-md transition sm:text-[11px] ${
                    isSelected
                      ? "border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-obsidian)] shadow-lg"
                      : "border-[var(--border-hud)] bg-[var(--bg-glass)] text-[var(--text-primary)] hover:border-[var(--border-active)]"
                  }`}
                >
                  {part.label}
                </motion.button>
              );
            })}
          </div>
        )}
      </AnimatePresence>

      {/* Expanded Part Spec Card when a floating part label is clicked */}
      <AnimatePresence>
        {exploded && selectedPart && (
          <motion.div
            key={selectedPart.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.3 }}
            className="glass-hud absolute right-2 bottom-2 left-2 z-40 rounded-2xl p-4 sm:left-auto sm:w-80"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-condensed text-lg font-bold tracking-wide text-[var(--text-primary)] uppercase">
                {selectedPart.label}
              </h3>
              <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                {selectedPart.spec}
              </span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
              {selectedPart.detail}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
