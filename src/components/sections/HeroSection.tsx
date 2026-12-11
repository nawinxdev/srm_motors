"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
  Compass,
  Gauge,
  Play,
  Power,
  RotateCcw,
  ScanSearch,
  Shield,
  Zap,
} from "lucide-react";
import { getHeroBikes, type BikeModel } from "@/data/bikes";
import { useBooking } from "@/components/modals/BookingContext";
import { useTheme } from "@/components/layout/ThemeContext";
import { useSound } from "@/components/layout/SoundContext";
import TireSmokeCanvas from "@/components/three/TireSmokeCanvas";

const ShowroomStage = dynamic(
  () => import("@/components/three/ShowroomStage"),
  {
    ssr: false,
    loading: () => (
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,51,255,0.16)_0%,transparent_70%)]"
        aria-hidden="true"
      />
    ),
  }
);

interface BikePartHotspot {
  id: string;
  label: string;
  spec: string;
  detail: string;
  /** Percentage coordinates over the bike render */
  x: number;
  y: number;
}

const R2_PARTS: BikePartHotspot[] = [
  {
    id: "headlamp",
    label: "Bi-LED Aero Headlamp",
    spec: "Class-D Twin DRL",
    detail:
      "Central projector LED nestled inside an M-inspired air intake duct for razor-sharp night visibility.",
    x: 73,
    y: 34,
  },
  {
    id: "cockpit",
    label: "Y-Connect TFT Cockpit",
    spec: "Track & Street Modes",
    detail:
      "Full-color digital telemetry display with lap timer, gear-shift flasher, and Bluetooth alerts.",
    x: 64,
    y: 23,
  },
  {
    id: "forks",
    label: "Inverted USD Front Forks",
    spec: "37mm Gold Anodized",
    detail:
      "High-rigidity upside-down forks tuned for crisp front-end feedback under hard trail braking.",
    x: 69,
    y: 52,
  },
  {
    id: "engine",
    label: "249cc DOHC Powerplant",
    spec: "Liquid-Cooled · 12,000 RPM",
    detail:
      "High-revving 4-valve engine paired with Assist & Slipper clutch for smooth aggressive downshifts.",
    x: 49,
    y: 57,
  },
  {
    id: "exhaust",
    label: "Sculpted Racing Exhaust",
    spec: "Upswept Mid-Ship Muffler",
    detail:
      "Mass-centralized acoustic chamber engineered for a throaty supersport exhaust note.",
    x: 34,
    y: 66,
  },
  {
    id: "brakes",
    label: "Dual-Channel ABS & Discs",
    spec: "Radial Caliper + TCS",
    detail:
      "Large ventilated petal discs with active Traction Control for confident wet and dry braking.",
    x: 72,
    y: 74,
  },
];

type IntroPhase = "ignition" | "launching" | "interactive";

interface HeroSectionProps {
  onBookTestRide?: (bike: BikeModel, colorName: string) => void;
}

export default function HeroSection({ onBookTestRide }: HeroSectionProps) {
  const { openTestRide } = useBooking();
  const { theme } = useTheme();
  const { playCinematicLaunch } = useSound();

  const heroBikes = getHeroBikes();
  const whiteColorIdx = Math.max(
    0,
    heroBikes[0].colors.findIndex((c) =>
      c.name.toLowerCase().includes("white")
    )
  );

  const [phase, setPhase] = useState<IntroPhase>("ignition");
  const [bikeIndex, setBikeIndex] = useState(0);
  const [colorIndex, setColorIndex] = useState(whiteColorIdx);
  const [orbitDeg, setOrbitDeg] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [exploreParts, setExploreParts] = useState(false);
  const [activePartId, setActivePartId] = useState<string | null>(null);
  const [smokeKey, setSmokeKey] = useState(0);

  const dragStartRef = useRef<{ x: number; startDeg: number } | null>(null);
  const launchTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activeBike = heroBikes[bikeIndex] ?? heroBikes[0];
  const activeColor = activeBike.colors[colorIndex] ?? activeBike.colors[0];
  const activePart = R2_PARTS.find((p) => p.id === activePartId) ?? null;

  const startLaunchSequence = useCallback(
    (withAudio: boolean) => {
      if (launchTimerRef.current) clearTimeout(launchTimerRef.current);

      // Always launch with the White R2 as requested
      setBikeIndex(0);
      setColorIndex(whiteColorIdx);
      setOrbitDeg(0);
      setExploreParts(false);
      setActivePartId(null);
      setSmokeKey((k) => k + 1);
      setPhase("launching");

      if (withAudio) {
        playCinematicLaunch();
      }

      launchTimerRef.current = setTimeout(() => {
        setPhase("interactive");
      }, 2800);
    },
    [playCinematicLaunch, whiteColorIdx]
  );

  useEffect(() => {
    return () => {
      if (launchTimerRef.current) clearTimeout(launchTimerRef.current);
    };
  }, []);

  const handleSelectBike = (idx: number) => {
    setBikeIndex(idx);
    setColorIndex(idx === 0 ? whiteColorIdx : 0);
    setActivePartId(null);
  };

  const handleReset = () => {
    setBikeIndex(0);
    setColorIndex(whiteColorIdx);
    setOrbitDeg(0);
    setExploreParts(false);
    setActivePartId(null);
  };

  // Pointer drag for 360° turntable rotation in interactive mode
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (phase !== "interactive") return;
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX, startDeg: orbitDeg };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const nextDeg = (dragStartRef.current.startDeg + dx * 0.65 + 360) % 360;
    setOrbitDeg(Math.round(nextDeg));
  };

  const onPointerUp = () => {
    setIsDragging(false);
    dragStartRef.current = null;
  };

  // Smooth 3D turntable perspective derived from orbitDeg (0..360)
  const rad = (orbitDeg * Math.PI) / 180;
  const yawTilt = Math.sin(rad) * 24;
  const flipScaleX = Math.cos(rad) < -0.15 ? -1 : 1;
  const depthScale = 1 - Math.abs(Math.sin(rad)) * 0.06;

  // Dynamic zoom toward selected hotspot in Explore Parts mode
  const partZoomX =
    exploreParts && activePart ? (50 - activePart.x) * 0.45 : 0;
  const partZoomY =
    exploreParts && activePart ? (50 - activePart.y) * 0.45 : 0;
  const stageScale = exploreParts
    ? activePart
      ? 1.24
      : 1.1
    : depthScale;

  const isInteractive = phase === "interactive";
  const isLaunching = phase === "launching";

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[var(--bg-obsidian)] pt-20 pb-10 transition-colors duration-300"
    >
      {/* Live WebGL 3D Cyber-Showroom */}
      <ShowroomStage
        accentHex={activeColor.hex}
        orbitDeg={orbitDeg}
        introActive={isLaunching}
        theme={theme}
      />

      {/* Volumetric Rear-Wheel Tire Smoke during Left -> Right Launch */}
      <TireSmokeCanvas
        key={smokeKey}
        active={isLaunching}
        theme={theme}
      />

      {/* Vignette for contrast */}
      <div
        className={`pointer-events-none absolute inset-0 z-[1] ${
          theme === "light"
            ? "bg-[radial-gradient(circle_at_50%_48%,transparent_28%,rgba(245,247,250,0.88)_88%)]"
            : "bg-[radial-gradient(circle_at_50%_48%,transparent_25%,rgba(5,7,11,0.88)_85%)]"
        }`}
        aria-hidden="true"
      />

      {/* Giant kinetic watermark behind bike */}
      <div
        className="pointer-events-none absolute inset-x-0 top-1/2 z-[1] -translate-y-1/2 select-none overflow-hidden text-center"
        aria-hidden="true"
      >
        <span
          className={`font-display text-[22vw] leading-none font-extrabold tracking-tighter ${
            theme === "light" ? "text-slate-900/[0.045]" : "text-white/[0.035]"
          }`}
        >
          {activeBike.code}
        </span>
      </div>

      {/* IGNITION GATE OVERLAY (unlocks Web Audio + launches White R2 left -> right) */}
      <AnimatePresence>
        {phase === "ignition" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.45 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-[#05070B]/88 px-6 text-center backdrop-blur-md"
          >
            <p className="font-mono text-xs tracking-[0.35em] text-[#00E5FF]">
              NEW LAUNCH · YAMAHA YZF-R2 PEARL WHITE
            </p>
            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
              SRM MOTORS
            </h1>
            <p className="mt-3 max-w-md text-sm text-slate-300">
              Start the engine to launch the all-new White R2 with sound, tire
              smoke, and 360° interactive parts exploration.
            </p>

            <button
              type="button"
              onClick={() => startLaunchSequence(true)}
              className="group relative mt-10 inline-flex h-28 w-28 flex-col items-center justify-center rounded-full border-2 border-[#00E5FF]/80 bg-[#0033FF]/25 text-white shadow-[0_0_55px_rgba(0,51,255,0.65)] transition hover:scale-105 hover:bg-[#0033FF]"
            >
              <span className="absolute inset-0 animate-ping rounded-full border border-[#00E5FF]/40" />
              <Power className="h-7 w-7 text-[#00E5FF] transition group-hover:text-white" />
              <span className="mt-1.5 font-mono text-[10px] font-bold tracking-widest">
                IGNITION
              </span>
            </button>

            <button
              type="button"
              onClick={() => startLaunchSequence(false)}
              className="mt-6 text-xs text-slate-400 underline-offset-4 transition hover:text-white hover:underline"
            >
              Launch without sound
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Hero Grid */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Controls & Info (fades in smoothly after launch lands) */}
        <motion.div
          animate={{
            opacity: isInteractive ? 1 : 0.25,
            y: isInteractive ? 0 : 12,
          }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5"
        >
          {/* Flagship Model Toggle */}
          <div className="mb-5 inline-flex rounded-full border border-[var(--border-hud)] bg-[var(--bg-glass)] p-1 backdrop-blur-md">
            {heroBikes.map((bike, idx) => {
              const active = idx === bikeIndex;
              return (
                <button
                  key={bike.slug}
                  type="button"
                  disabled={!isInteractive}
                  onClick={() => handleSelectBike(idx)}
                  className={`rounded-full px-4 py-1.5 font-mono text-xs font-semibold transition ${
                    active
                      ? "bg-[#0033FF] text-white shadow-[0_0_16px_rgba(0,51,255,0.55)]"
                      : "text-slate-400 hover:text-[var(--text-primary)]"
                  }`}
                >
                  {bike.code}
                </button>
              );
            })}
          </div>

          <h1 className="font-display text-4xl leading-[1.04] font-extrabold tracking-tight text-[var(--text-primary)] sm:text-6xl">
            {activeBike.name}
          </h1>
          <p className="mt-3 max-w-md text-base text-[var(--text-secondary)] sm:text-lg">
            {activeBike.tagline}
          </p>

          {/* Interactive Color Swatches (Unlocked after launch animation) */}
          <div className="mt-6">
            <p className="text-xs font-medium text-[var(--text-secondary)]">
              Color finish:{" "}
              <span className="font-semibold text-[var(--text-primary)]">
                {activeColor.name}
              </span>
            </p>
            <div className="mt-2.5 flex items-center gap-3">
              {activeBike.colors.map((color, idx) => {
                const selected = idx === colorIndex;
                return (
                  <button
                    key={color.name}
                    type="button"
                    disabled={!isInteractive}
                    onClick={() => setColorIndex(idx)}
                    aria-label={`Select ${color.name}`}
                    className={`relative h-8 w-8 rounded-full border transition-transform disabled:opacity-40 ${
                      selected
                        ? "scale-110 border-[#00E5FF] ring-2 ring-[#00E5FF]/45"
                        : "border-white/30 hover:scale-105"
                    }`}
                    style={{ backgroundColor: color.hex }}
                  />
                );
              })}
            </div>
          </div>

          {/* 360° Interactive Controls: Explore Full Parts + Reset + Replay */}
          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              disabled={!isInteractive}
              onClick={() => {
                setExploreParts((v) => !v);
                setActivePartId(null);
                setOrbitDeg(0);
              }}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-3 text-xs font-semibold transition disabled:opacity-40 ${
                exploreParts
                  ? "bg-[#00E5FF] text-[#05070B] shadow-[0_0_24px_rgba(0,229,255,0.45)]"
                  : "border border-[var(--border-hud)] bg-[var(--bg-glass)] text-[var(--text-primary)] hover:border-[#00E5FF]/60"
              }`}
            >
              <ScanSearch className="h-4 w-4" />
              {exploreParts ? "Exit Parts View" : "Explore Full Parts"}
            </button>

            <button
              type="button"
              disabled={!isInteractive}
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-hud)] bg-[var(--bg-glass)] px-4 py-3 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[#0033FF]/60 disabled:opacity-40"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>

            <button
              type="button"
              onClick={() => startLaunchSequence(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-hud)] bg-[var(--bg-glass)] px-4 py-3 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[#00E5FF]/60"
            >
              <Play className="h-3.5 w-3.5 text-[#00E5FF]" />
              Replay Intro
            </button>
          </div>

          {/* Primary CTAs */}
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() =>
                onBookTestRide
                  ? onBookTestRide(activeBike, activeColor.name)
                  : openTestRide(activeBike, activeColor.name)
              }
              className="inline-flex items-center gap-2 rounded-xl bg-[#0033FF] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_32px_rgba(0,51,255,0.45)] transition hover:bg-[#1D4ED8]"
            >
              Book Test Ride
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <Link
              href={`/bikes/${activeBike.slug}`}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-hud)] bg-[var(--bg-glass)] px-5 py-3.5 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[#00E5FF]/50"
            >
              Full Specs
            </Link>
          </div>
        </motion.div>

        {/* Right Interactive 360° & Cinematic Launch Bike Stage */}
        <div className="relative lg:col-span-7">
          {/* 360° Orbit Status Pill */}
          {isInteractive && (
            <div className="mb-3 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hud)] bg-[var(--bg-glass)] px-3 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
                <Compass className="h-3.5 w-3.5 text-[#00E5FF]" />
                Drag bike to rotate 360° ·{" "}
                <strong className="text-[var(--text-primary)]">
                  {orbitDeg}°
                </strong>
              </span>
              {!exploreParts && (
                <input
                  type="range"
                  min={0}
                  max={360}
                  value={orbitDeg}
                  onChange={(e) => setOrbitDeg(Number(e.target.value))}
                  aria-label="Rotate bike 360 degrees"
                  className="w-32 accent-[#0033FF] sm:w-44"
                />
              )}
            </div>
          )}

          {/* Bike Stage Viewport */}
          <div
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            className={`relative mx-auto aspect-[16/10] w-full max-w-2xl select-none overflow-hidden rounded-3xl ${
              isInteractive
                ? isDragging
                  ? "cursor-grabbing"
                  : "cursor-grab"
                : ""
            }`}
          >
            {/* Floor glow synced to active color */}
            <div
              className="pointer-events-none absolute right-8 bottom-3 left-8 h-16 rounded-full blur-3xl transition-colors duration-500"
              style={{
                backgroundColor:
                  activeColor.hex === "#181C24" ? "#0033FF" : activeColor.hex,
                opacity: theme === "light" ? 0.25 : 0.38,
              }}
            />

            {/* Left -> Right Cinematic Entrance Wrapper */}
            <motion.div
              key={`launch-${smokeKey}`}
              initial={
                isLaunching
                  ? { x: "-115%", rotate: -2.5, opacity: 0.2 }
                  : false
              }
              animate={
                isLaunching
                  ? {
                      x: ["-115%", "4%", "0%"],
                      rotate: [-2.5, 1.4, 0],
                      opacity: [0.3, 1, 1],
                    }
                  : { x: "0%", rotate: 0, opacity: 1 }
              }
              transition={{
                duration: 2.55,
                times: [0, 0.78, 1],
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative h-full w-full"
            >
              {/* 360° Turntable & Explore Parts Zoom Container */}
              <div
                className="relative h-full w-full transition-transform duration-300 ease-out"
                style={{
                  transform: `perspective(1100px) rotateY(${yawTilt}deg) scale(${stageScale}) translate(${partZoomX}%, ${partZoomY}%)`,
                }}
              >
                <div
                  className="relative h-full w-full transition-transform duration-200"
                  style={{ transform: `scaleX(${flipScaleX})` }}
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${activeBike.slug}-${activeColor.name}`}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.3 }}
                      className="relative h-full w-full"
                    >
                      {activeColor.image && (
                        <Image
                          src={activeColor.image}
                          alt={`${activeBike.name} in ${activeColor.name}`}
                          fill
                          priority
                          draggable={false}
                          sizes="(max-width: 1024px) 100vw, 60vw"
                          className="pointer-events-none object-contain drop-shadow-[0_28px_38px_rgba(0,0,0,0.75)]"
                        />
                      )}
                    </motion.div>
                  </AnimatePresence>

                  {/* Rotating Tyre Motion Rings (active during left -> right roll-in) */}
                  {isLaunching && (
                    <>
                      {/* Rear Wheel Spin Blur */}
                      <div
                        aria-hidden="true"
                        className="animate-wheel-spin pointer-events-none absolute top-[57%] left-[25%] h-[23%] w-[14.5%] rounded-full border-2 border-dashed border-[#00E5FF]/80 shadow-[0_0_22px_rgba(0,229,255,0.6)]"
                      />
                      {/* Front Wheel Spin Blur */}
                      <div
                        aria-hidden="true"
                        className="animate-wheel-spin pointer-events-none absolute top-[57%] left-[64.5%] h-[23%] w-[14.5%] rounded-full border-2 border-dashed border-[#00E5FF]/80 shadow-[0_0_22px_rgba(0,229,255,0.6)]"
                      />
                    </>
                  )}
                </div>

                {/* EXPLORE FULL PARTS INTERACTIVE HOTSPOTS */}
                {isInteractive && exploreParts && (
                  <div className="absolute inset-0 z-20">
                    {R2_PARTS.map((part) => {
                      const isSelected = activePartId === part.id;
                      return (
                        <button
                          key={part.id}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setActivePartId(isSelected ? null : part.id);
                          }}
                          style={{ left: `${part.x}%`, top: `${part.y}%` }}
                          aria-label={`Inspect ${part.label}`}
                          className={`group absolute -translate-x-1/2 -translate-y-1/2 rounded-full p-1 transition ${
                            isSelected ? "scale-125" : "hover:scale-110"
                          }`}
                        >
                          <span className="absolute inset-0 animate-ping rounded-full bg-[#00E5FF]/45" />
                          <span
                            className={`relative block h-4 w-4 rounded-full border-2 border-white shadow-[0_0_14px_rgba(0,229,255,0.9)] ${
                              isSelected ? "bg-[#0033FF]" : "bg-[#00E5FF]"
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </motion.div>

            {/* Active Part Telemetry Callout Overlay */}
            <AnimatePresence>
              {exploreParts && activePart && (
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 14 }}
                  className="glass-hud hud-corners absolute right-4 bottom-4 left-4 z-30 rounded-2xl p-4 sm:left-auto sm:w-80"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-sm font-bold text-[var(--text-primary)]">
                      {activePart.label}
                    </h3>
                    <span className="font-mono text-[11px] font-semibold text-[#00E5FF]">
                      {activePart.spec}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {activePart.detail}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Floating HUD Telemetry Strip */}
          <div className="mt-4 grid grid-cols-3 gap-3 sm:gap-4">
            <div className="glass-hud hud-corners rounded-xl p-3.5">
              <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                <Zap className="h-3.5 w-3.5 text-[#00E5FF]" />
                Engine
              </div>
              <p className="mt-1 font-mono text-base font-semibold text-[var(--text-primary)] sm:text-lg">
                {activeBike.specs.displacementCc} cc
              </p>
            </div>
            <div className="glass-hud hud-corners rounded-xl p-3.5">
              <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                <Gauge className="h-3.5 w-3.5 text-[#00E5FF]" />
                Peak Power
              </div>
              <p className="mt-1 font-mono text-base font-semibold text-[var(--text-primary)] sm:text-lg">
                {activeBike.specs.maxPower.split("@")[0].trim()}
              </p>
            </div>
            <div className="glass-hud hud-corners rounded-xl p-3.5">
              <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                <Shield className="h-3.5 w-3.5 text-[#00E5FF]" />
                Kerb Weight
              </div>
              <p className="mt-1 font-mono text-base font-semibold text-[var(--text-primary)] sm:text-lg">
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
          className="inline-flex items-center gap-2 font-mono text-xs text-[var(--text-secondary)] transition hover:text-[#00E5FF]"
        >
          Scroll to explore lineup
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
