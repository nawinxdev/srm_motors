"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import type { BikeColorVariant, BikeModel } from "@/data/bikes";

interface BikeStageImageProps {
  bike: BikeModel;
  color: BikeColorVariant;
  priority?: boolean;
  sizes?: string;
  interactiveRotate?: boolean;
}

export default function BikeStageImage({
  bike,
  color,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 33vw",
  interactiveRotate = false,
}: BikeStageImageProps) {
  const [rotY, setRotY] = useState(0);
  const [rotX, setRotX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const startRef = useRef({ x: 0, y: 0, rotY: 0, rotX: 0 });

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactiveRotate) return;
    if (e.button !== 0 && e.pointerType === "mouse") return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    startRef.current = { x: e.clientX, y: e.clientY, rotY, rotX };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactiveRotate || !dragging) return;
    const dx = e.clientX - startRef.current.x;
    const dy = e.clientY - startRef.current.y;
    setRotY(Math.max(-32, Math.min(32, startRef.current.rotY + dx * 0.14)));
    setRotX(Math.max(-10, Math.min(10, startRef.current.rotX - dy * 0.06)));
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactiveRotate || !dragging) return;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {}
    setDragging(false);
  };

  return (
    <div
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      style={interactiveRotate ? { perspective: "1100px" } : undefined}
      className={`relative flex h-full w-full items-center justify-center overflow-hidden ${
        interactiveRotate
          ? `select-none touch-pan-y ${dragging ? "cursor-grabbing" : "cursor-grab"}`
          : ""
      }`}
    >
      {/* Subtle matte studio floor shadow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 bottom-2 h-8 rounded-full bg-black/45 blur-xl"
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={`${bike.slug}-${color.name}`}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{
            opacity: 1,
            scale: 1,
            rotateY: interactiveRotate ? rotY : 0,
            rotateX: interactiveRotate ? rotX : 0,
          }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={
            dragging
              ? { duration: 0.04, ease: "linear" }
              : { duration: 0.3, ease: [0.16, 1, 0.3, 1] }
          }
          className="relative flex h-full w-full items-center justify-center"
        >
          {color.image ? (
            <Image
              src={color.image}
              alt={`${bike.name} in ${color.name}`}
              fill
              priority={priority}
              sizes={sizes}
              draggable={false}
              className="pointer-events-none object-contain p-3 drop-shadow-[0_22px_28px_rgba(0,0,0,0.7)]"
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
