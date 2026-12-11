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
  const glowColor = color.hex === "#181C24" ? "#0033FF" : color.hex;

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
      {/* Ambient studio spotlight synced to bike color */}
      <div
        className="pointer-events-none absolute inset-x-8 bottom-2 h-14 rounded-full blur-2xl transition-colors duration-500"
        style={{ backgroundColor: glowColor, opacity: 0.3 }}
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={`${bike.slug}-${color.name}`}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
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
              className="object-contain p-3 drop-shadow-[0_20px_28px_rgba(0,0,0,0.85)]"
            />
          ) : (
            /* Clean futuristic telemetry bay placeholder until user drops in .webp */
            <div className="relative flex h-full w-full flex-col items-center justify-center rounded-xl border border-white/10 bg-[radial-gradient(circle_at_50%_40%,rgba(0,51,255,0.12),rgba(5,7,11,0.9))] p-6 text-center">
              <div
                className="h-24 w-24 rounded-full border border-dashed opacity-45"
                style={{ borderColor: glowColor }}
              />
              <span className="mt-[-3.6rem] font-display text-2xl font-extrabold tracking-tight text-white/85">
                {bike.code}
              </span>
              <span className="mt-8 font-mono text-[11px] text-slate-400">
                {color.name} · Photo drop-in ready
              </span>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
