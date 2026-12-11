"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { getHeroBikes } from "@/data/bikes";
import { useTheme } from "@/components/layout/ThemeContext";

export default function HeroSection() {
  const { theme } = useTheme();
  const heroBikes = getHeroBikes();

  // Default to stealth Metallic Black on Yamaha R2
  const blackIdx = Math.max(
    0,
    heroBikes[0].colors.findIndex((c) => c.name.toLowerCase().includes("black"))
  );

  const [bikeIndex, setBikeIndex] = useState(0);
  const [colorIndex, setColorIndex] = useState(blackIdx);

  const activeBike = heroBikes[bikeIndex] ?? heroBikes[0];
  const activeColor = activeBike.colors[colorIndex] ?? activeBike.colors[0];

  const handleSelectBike = (idx: number) => {
    const wrapped = ((idx % heroBikes.length) + heroBikes.length) % heroBikes.length;
    setBikeIndex(wrapped);
    setColorIndex(wrapped === 0 ? blackIdx : 0);
  };

  const podiumHref = `/bikes/${activeBike.slug}?color=${encodeURIComponent(
    activeColor.name
  )}`;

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
            : "bg-[radial-gradient(ellipse_at_50%_45%,rgba(17,18,20,0.05)_0%,rgba(245,247,250,0)_65%)]"
        }`}
      />

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between">
        {/* TOP ROW: Bold Condensed Headline (left) + Editorial Copy (right) */}
        <div className="grid grid-cols-1 items-start gap-4 pt-2 lg:grid-cols-12 lg:items-end">
          <h1 className="font-condensed text-5xl leading-[0.95] font-bold tracking-tight text-[var(--text-primary)] uppercase sm:text-7xl lg:col-span-8 lg:text-[5.25rem]">
            PASSION FOR RIDING,
          </h1>
          <p className="max-w-sm text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm lg:col-span-4 lg:justify-self-end">
            Experience the future of motorcycling engineered for power, comfort,
            and freedom. Designed for city rides and long adventures.
          </p>
        </div>

        {/* CENTER STAGE: Giant Faded "PERFECTED" Backdrop + Clickable Bike + Right Swatches */}
        <div className="relative my-auto py-6 lg:py-2">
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

          <div className="relative z-10 -mt-[12vw] grid grid-cols-1 items-end gap-8 sm:-mt-[10vw] lg:-mt-40 lg:grid-cols-12">
            {/* Clickable Hero Bike -> Navigates directly to its Podium Page */}
            <div className="relative lg:col-span-8">
              <Link
                href={podiumHref}
                aria-label={`Open ${activeBike.name} (${activeColor.name}) on the 3D Podium`}
                className="group relative mx-auto block aspect-[16/10] w-full max-w-3xl cursor-pointer focus:outline-none"
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute right-14 bottom-2 left-14 h-10 rounded-full blur-2xl transition-opacity duration-300 group-hover:opacity-100 ${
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
                    className="relative h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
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
              </Link>
            </div>

            {/* Right-Side Minimal Block: Model, Swatches, Podium Entry Hint (no Explore Bikes, no Price) */}
            <div className="flex flex-col items-start pb-4 lg:col-span-4 lg:pb-12">
              <span className="font-mono text-[11px] tracking-[0.22em] text-[var(--text-secondary)] uppercase">
                {activeBike.code} · {activeColor.name}
              </span>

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

              <Link
                href={podiumHref}
                className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs tracking-wider text-[var(--text-secondary)] uppercase transition hover:text-[var(--text-primary)]"
              >
                Click bike to enter podium
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR: Clean Thumb-Friendly Bike Switcher (Mobile + Desktop) */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleSelectBike(bikeIndex - 1)}
              aria-label="Previous flagship model"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-hud)] bg-[var(--bg-glass)] text-[var(--text-primary)] transition hover:border-[var(--border-active)] active:scale-95"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div
              className="inline-flex items-center rounded-full border border-[var(--border-hud)] bg-[var(--bg-glass)] p-1"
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
                    onClick={() => handleSelectBike(idx)}
                    className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-wider uppercase transition ${
                      active
                        ? "bg-[var(--yamaha-blue)] text-white shadow-[0_0_14px_rgba(37,99,235,0.45)]"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {bike.code.replace("YZF-", "")}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => handleSelectBike(bikeIndex + 1)}
              aria-label="Next flagship model"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-hud)] bg-[var(--bg-glass)] text-[var(--text-primary)] transition hover:border-[var(--border-active)] active:scale-95"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <span className="font-mono text-[11px] tracking-widest text-[var(--text-muted)] uppercase">
            {activeBike.name}
          </span>
        </div>
      </div>
    </section>
  );
}
