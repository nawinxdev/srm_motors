"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Gauge, Shield, Zap, ChevronDown } from "lucide-react";
import { getHeroBikes, formatInr, type BikeModel } from "@/data/bikes";
import { useBooking } from "@/components/modals/BookingContext";

const ShowroomStage = dynamic(
  () => import("@/components/three/ShowroomStage"),
  {
    ssr: false,
    loading: () => (
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,51,255,0.18)_0%,rgba(5,7,11,0.95)_70%)]"
        aria-hidden="true"
      />
    ),
  }
);

interface HeroSectionProps {
  onBookTestRide?: (bike: BikeModel, colorName: string) => void;
}

export default function HeroSection({ onBookTestRide }: HeroSectionProps) {
  const { openTestRide } = useBooking();
  const heroBikes = getHeroBikes();
  const [bikeIndex, setBikeIndex] = useState(0);
  const [colorIndex, setColorIndex] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const activeBike = heroBikes[bikeIndex] ?? heroBikes[0];
  const activeColor = activeBike.colors[colorIndex] ?? activeBike.colors[0];

  const handleSelectBike = (idx: number) => {
    setBikeIndex(idx);
    setColorIndex(0);
  };

  const handlePointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -ny * 7, y: nx * 10 });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#05070B] pt-20 pb-10"
    >
      {/* Live WebGL 3D Cyber-Showroom */}
      <ShowroomStage accentHex={activeColor.hex} />

      {/* Radial vignette for text contrast */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(circle_at_50%_48%,transparent_25%,rgba(5,7,11,0.88)_85%)]"
        aria-hidden="true"
      />

      {/* Giant kinetic watermark behind bike */}
      <div
        className="pointer-events-none absolute inset-x-0 top-1/2 z-[1] -translate-y-1/2 select-none overflow-hidden text-center"
        aria-hidden="true"
      >
        <span className="font-display text-[22vw] leading-none font-extrabold tracking-tighter text-white/[0.035]">
          {activeBike.code}
        </span>
      </div>

      {/* Main Hero Grid */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Copy & Model Switcher */}
        <div className="lg:col-span-5">
          {/* Flagship Model Toggle */}
          <div className="mb-6 inline-flex rounded-full border border-white/15 bg-[#0B0F17]/80 p-1 backdrop-blur-md">
            {heroBikes.map((bike, idx) => {
              const active = idx === bikeIndex;
              return (
                <button
                  key={bike.slug}
                  type="button"
                  onClick={() => handleSelectBike(idx)}
                  className={`rounded-full px-4 py-1.5 font-mono text-xs font-semibold transition ${
                    active
                      ? "bg-[#0033FF] text-white shadow-[0_0_16px_rgba(0,51,255,0.6)]"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {bike.code}
                </button>
              );
            })}
          </div>

          <h1 className="font-display text-4xl leading-[1.04] font-extrabold tracking-tight text-white sm:text-6xl">
            {activeBike.name}
          </h1>
          <p className="mt-3 max-w-md text-base text-slate-300 sm:text-lg">
            {activeBike.tagline}
          </p>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="font-mono text-2xl font-semibold text-[#00E5FF]">
              {formatInr(activeBike.exShowroomPrice)}
            </span>
            <span className="text-xs text-slate-400">Ex-showroom starting</span>
          </div>

          {/* Color Swatches */}
          <div className="mt-6">
            <p className="text-xs font-medium text-slate-400">
              Color finish:{" "}
              <span className="text-white">{activeColor.name}</span>
            </p>
            <div className="mt-2.5 flex items-center gap-3">
              {activeBike.colors.map((color, idx) => {
                const selected = idx === colorIndex;
                return (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setColorIndex(idx)}
                    aria-label={`Select ${color.name}`}
                    className={`relative h-8 w-8 rounded-full border transition-transform ${
                      selected
                        ? "scale-110 border-[#00E5FF] ring-2 ring-[#00E5FF]/40"
                        : "border-white/25 hover:scale-105"
                    }`}
                    style={{ backgroundColor: color.hex }}
                  />
                );
              })}
            </div>
          </div>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() =>
                onBookTestRide
                  ? onBookTestRide(activeBike, activeColor.name)
                  : openTestRide(activeBike, activeColor.name)
              }
              className="inline-flex items-center gap-2 rounded-xl bg-[#0033FF] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_32px_rgba(0,51,255,0.5)] transition hover:bg-[#1D4ED8]"
            >
              Book Test Ride
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <Link
              href={`/bikes/${activeBike.slug}`}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-[#00E5FF]/50 hover:bg-white/10"
            >
              Full Telemetry Specs
            </Link>
          </div>
        </div>

        {/* Right Interactive 2.5D Bike Stage */}
        <div
          className="relative lg:col-span-7"
          onMouseMove={handlePointerMove}
          onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        >
          <div
            className="relative mx-auto aspect-[16/10] w-full max-w-2xl transition-transform duration-200 ease-out"
            style={{
              transform: `perspective(1100px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            }}
          >
            {/* Floor glow synced to active color */}
            <div
              className="pointer-events-none absolute right-8 bottom-3 left-8 h-16 rounded-full blur-3xl transition-colors duration-500"
              style={{
                backgroundColor:
                  activeColor.hex === "#181C24" ? "#0033FF" : activeColor.hex,
                opacity: 0.35,
              }}
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeBike.slug}-${activeColor.name}`}
                initial={{ opacity: 0, x: 18, scale: 0.98 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -18, scale: 0.98 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="relative h-full w-full"
              >
                {activeColor.image && (
                  <Image
                    src={activeColor.image}
                    alt={`${activeBike.name} in ${activeColor.name}`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-contain drop-shadow-[0_28px_38px_rgba(0,0,0,0.85)]"
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Floating HUD Telemetry Strip */}
          <div className="mt-4 grid grid-cols-3 gap-3 sm:gap-4">
            <div className="glass-hud hud-corners rounded-xl p-3.5">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Zap className="h-3.5 w-3.5 text-[#00E5FF]" />
                Engine
              </div>
              <p className="mt-1 font-mono text-base font-semibold text-white sm:text-lg">
                {activeBike.specs.displacementCc} cc
              </p>
            </div>
            <div className="glass-hud hud-corners rounded-xl p-3.5">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Gauge className="h-3.5 w-3.5 text-[#00E5FF]" />
                Peak Power
              </div>
              <p className="mt-1 font-mono text-base font-semibold text-white sm:text-lg">
                {activeBike.specs.maxPower.split("@")[0].trim()}
              </p>
            </div>
            <div className="glass-hud hud-corners rounded-xl p-3.5">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Shield className="h-3.5 w-3.5 text-[#00E5FF]" />
                Kerb Weight
              </div>
              <p className="mt-1 font-mono text-base font-semibold text-white sm:text-lg">
                {activeBike.specs.kerbWeightKg} kg
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="relative z-10 mt-6 flex justify-center">
        <a
          href="#lineup"
          className="inline-flex items-center gap-2 font-mono text-xs text-slate-400 transition hover:text-[#00E5FF]"
        >
          Scroll to explore lineup
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
