"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { getHeroBikes } from "@/data/bikes";
import { useTheme } from "@/components/layout/ThemeContext";

export default function HeroSection() {
  const { theme } = useTheme();
  const heroBikes = getHeroBikes();

  // Default to stealth Metallic Black on Yamaha R2 (matches dark editorial reference)
  const blackIdx = Math.max(
    0,
    heroBikes[0].colors.findIndex((c) => c.name.toLowerCase().includes("black"))
  );

  const [bikeIndex, setBikeIndex] = useState(0);
  const [colorIndex, setColorIndex] = useState(blackIdx);

  const activeBike = heroBikes[bikeIndex] ?? heroBikes[0];
  const activeColor = activeBike.colors[colorIndex] ?? activeBike.colors[0];

  const handleSelectBike = (idx: number) => {
    setBikeIndex(idx);
    setColorIndex(idx === 0 ? blackIdx : 0);
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[var(--bg-obsidian)] px-6 pt-24 pb-10 transition-colors duration-300 sm:px-10 lg:px-16"
    >
      {/* Subtle Matte Studio Radial Sheen */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${
          theme === "dark"
            ? "bg-[radial-gradient(ellipse_at_50%_45%,rgba(255,255,255,0.055)_0%,rgba(17,18,20,0)_65%)]"
            : "bg-[radial-gradient(ellipse_at_50%_45%,rgba(0,51,255,0.05)_0%,rgba(245,247,250,0)_65%)]"
        }`}
      />

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between">
        {/* TOP ROW: Bold Condensed Headline (left) + Editorial Intro Copy (right) */}
        <div className="grid grid-cols-1 items-start gap-4 pt-2 lg:grid-cols-12 lg:items-end">
          <h1 className="font-condensed text-5xl leading-[0.95] font-bold tracking-tight text-[var(--text-primary)] uppercase sm:text-7xl lg:col-span-8 lg:text-[5.25rem]">
            PASSION FOR RIDING,
          </h1>
          <p className="max-w-sm text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm lg:col-span-4 lg:justify-self-end">
            Experience the future of motorcycling engineered for power, comfort,
            and freedom. Designed for city rides and long adventures.
          </p>
        </div>

        {/* CENTER STAGE: Giant Faded "PERFECTED" Backdrop + Overlapping R2 Bike + Right Action Block */}
        <div className="relative my-auto py-6 lg:py-2">
          {/* Giant Faded Metallic Wordmark Behind the Motorcycle */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none overflow-hidden text-center"
          >
            <span
              className={`block font-condensed text-[20vw] leading-[0.82] font-bold tracking-[0.02em] uppercase sm:text-[18vw] xl:text-[15.5rem] bg-clip-text text-transparent ${
                theme === "dark"
                  ? "bg-gradient-to-b from-white/25 via-white/10 to-transparent"
                  : "bg-gradient-to-b from-slate-900/20 via-slate-900/8 to-transparent"
              }`}
            >
              PERFECTED
            </span>
          </div>

          {/* Foreground Grid: Overlapping Bike (Left/Center) + Swatches & Explore CTA (Right) */}
          <div className="relative z-10 -mt-[12vw] grid grid-cols-1 items-end gap-8 sm:-mt-[10vw] lg:-mt-40 lg:grid-cols-12">
            {/* Hero Bike Render */}
            <div className="relative lg:col-span-8">
              <div className="relative mx-auto aspect-[16/10] w-full max-w-3xl">
                {/* Soft Grounded Studio Shadow */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute right-14 bottom-2 left-14 h-10 rounded-full blur-2xl ${
                    theme === "dark" ? "bg-black/85" : "bg-slate-900/25"
                  }`}
                />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${activeBike.slug}-${activeColor.name}`}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="relative h-full w-full"
                  >
                    {activeColor.image && (
                      <Image
                        src={activeColor.image}
                        alt={`${activeBike.name} in ${activeColor.name}`}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 66vw"
                        className="object-contain drop-shadow-[0_24px_30px_rgba(0,0,0,0.75)]"
                      />
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Right-Side Editorial Action Area (No Price, No Book Test Ride) */}
            <div className="flex flex-col items-start pb-4 lg:col-span-4 lg:pb-12">
              <span className="font-mono text-[11px] tracking-[0.22em] text-[var(--text-secondary)] uppercase">
                {activeBike.code} · {activeColor.name}
              </span>

              {/* Color Swatches */}
              <div className="mt-3 flex items-center gap-2.5">
                {activeBike.colors.map((color, idx) => {
                  const selected = idx === colorIndex;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setColorIndex(idx)}
                      aria-label={`Select ${color.name}`}
                      title={color.name}
                      className={`h-6 w-6 rounded-full border transition-transform ${
                        selected
                          ? "scale-115 border-[var(--text-primary)] ring-2 ring-[var(--text-primary)]/30"
                          : "border-white/25 hover:scale-105"
                      }`}
                      style={{ backgroundColor: color.hex }}
                    />
                  );
                })}
              </div>

              {/* Metallic Pill CTA + Clean Text Link (matching reference buttons) */}
              <div className="mt-6 flex flex-wrap items-center gap-5">
                <a
                  href="#lineup"
                  className={`inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-xs font-semibold transition ${
                    theme === "dark"
                      ? "bg-gradient-to-b from-white/30 to-white/15 text-white ring-1 ring-white/25 backdrop-blur-md hover:from-white/40 hover:to-white/20"
                      : "bg-[#111214] text-white hover:bg-slate-800"
                  }`}
                >
                  Explore Bikes
                </a>
                <Link
                  href={`/bikes/${activeBike.slug}`}
                  className="text-xs font-medium text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
                >
                  View Specs
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM-LEFT: Minimal Vertical Slide Dots (R2 / R2M switcher matching reference) */}
        <div className="flex items-center justify-between pt-2">
          <div
            className="flex flex-col items-center gap-2"
            role="tablist"
            aria-label="Featured models"
          >
            {heroBikes.map((bike, idx) => {
              const active = idx === bikeIndex;
              return (
                <button
                  key={bike.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Show ${bike.name}`}
                  title={bike.name}
                  onClick={() => handleSelectBike(idx)}
                  className={`w-1.5 rounded-full transition-all ${
                    active
                      ? "h-5 bg-[var(--text-primary)]"
                      : "h-1.5 bg-[var(--text-muted)] hover:bg-[var(--text-secondary)]"
                  }`}
                />
              );
            })}
          </div>
          <span className="font-mono text-[11px] tracking-widest text-[var(--text-muted)] uppercase">
            {activeBike.name}
          </span>
        </div>
      </div>
    </section>
  );
}
