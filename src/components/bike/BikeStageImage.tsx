"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import type { BikeColorVariant, BikeModel } from "@/data/bikes";

interface BikeStageImageProps {
  bike: BikeModel;
  color: BikeColorVariant;
  priority?: boolean;
  sizes?: string;
}

export default function BikeStageImage({
  bike,
  color,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 33vw",
}: BikeStageImageProps) {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
      {/* Subtle matte studio floor shadow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 bottom-2 h-8 rounded-full bg-black/45 blur-xl"
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={`${bike.slug}-${color.name}`}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex h-full w-full items-center justify-center"
        >
          {color.image ? (
            <Image
              src={color.image}
              alt={`${bike.name} in ${color.name}`}
              fill
              priority={priority}
              sizes={sizes}
              className="object-contain p-3 drop-shadow-[0_22px_28px_rgba(0,0,0,0.7)]"
            />
          ) : (
            <div className="relative flex h-full w-full flex-col items-center justify-center rounded-xl border border-[var(--border-hud)] bg-[var(--bg-surface)] p-6 text-center">
              <span className="font-condensed text-3xl font-bold tracking-wider text-[var(--text-primary)]/75 uppercase">
                {bike.code}
              </span>
              <span className="mt-2 font-mono text-[11px] text-[var(--text-muted)]">
                {color.name} · Photo drop-in ready
              </span>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
