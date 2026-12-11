"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Box,
  CheckCircle2,
  Compass,
  Gauge,
  Image as ImageIcon,
  Layers,
  Mail,
  Pause,
  Play,
  RotateCcw,
  SkipForward,
} from "lucide-react";
import { type BikeModel } from "@/data/bikes";
import BikeStageImage from "@/components/bike/BikeStageImage";
import { useTheme } from "@/components/layout/ThemeContext";

const ShowroomStage = dynamic(
  () => import("@/components/three/ShowroomStage"),
  {
    ssr: false,
    loading: () => (
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.06)_0%,transparent_70%)]"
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
  x: number;
  y: number;
}

const BIKE_PARTS: BikePartHotspot[] = [
  {
    id: "headlamp",
    label: "Bi-LED Aero Headlamp",
    spec: "Class-D Twin DRL",
    detail:
      "Central projector LED integrated inside an aerodynamic front cowl intake for sharp night visibility.",
    x: 73,
    y: 35,
  },
  {
    id: "cockpit",
    label: "Y-Connect TFT Cockpit",
    spec: "Track & Street Modes",
    detail:
      "Full-color digital instrument cluster with lap timer, gear-shift indicator, and Bluetooth alerts.",
    x: 64,
    y: 23,
  },
  {
    id: "forks",
    label: "Inverted USD Forks",
    spec: "37mm Gold Anodized",
    detail:
      "High-rigidity upside-down front suspension calibrated for precise cornering feedback under hard braking.",
    x: 69,
    y: 52,
  },
  {
    id: "engine",
    label: "Liquid-Cooled Powerplant",
    spec: "High-Revving Performance",
    detail:
      "Precision-balanced engine paired with an Assist & Slipper clutch for smooth, responsive gear shifts.",
    x: 49,
    y: 57,
  },
  {
    id: "exhaust",
    label: "Sculpted Racing Exhaust",
    spec: "Mass-Centralized Muffler",
    detail:
      "Upswept acoustic chamber engineered to keep weight centered and deliver a crisp supersport note.",
    x: 34,
    y: 66,
  },
  {
    id: "brakes",
    label: "Dual-Channel ABS & Discs",
    spec: "Active Traction Control",
    detail:
      "Ventilated brake discs paired with switchable Traction Control for confident stopping in all conditions.",
    x: 72,
    y: 74,
  },
];

interface BikeDetailClientProps {
  bike: BikeModel;
}

export default function BikeDetailClient({ bike }: BikeDetailClientProps) {
  const { theme } = useTheme();
  const searchParams = useSearchParams();
  const initialColorParam = searchParams.get("color");

  const [colorIdx, setColorIdx] = useState(0);
  const [viewMode, setViewMode] = useState<"photo" | "3d">("photo");

  // Smooth 360° orbit state (Photo mode)
  const [orbitDeg, setOrbitDeg] = useState(0);
  const [autoSpin, setAutoSpin] = useState(true);
  const [isDragging, setIsDragging] = useState(false);

  // Slow Guided Parts Tour (Photo mode) + 3D Physical Explode (3D mode)
  const [tourActive, setTourActive] = useState(false);
  const [tourPaused, setTourPaused] = useState(false);
  const [activePartIndex, setActivePartIndex] = useState(0);
  const [exploded3D, setExploded3D] = useState(false);

  const dragStartRef = useRef<{
    x: number;
    startDeg: number;
    moved: boolean;
  } | null>(null);

  useEffect(() => {
    if (!initialColorParam) return;
    const match = bike.colors.findIndex(
      (c) => c.name.toLowerCase() === initialColorParam.toLowerCase()
    );
    if (match >= 0) setColorIdx(match);
  }, [initialColorParam, bike.colors]);

  // Smooth continuous 360° auto-orbit in Photo mode (pauses on drag or during Parts Tour)
  useEffect(() => {
    if (viewMode !== "photo" || !autoSpin || isDragging || tourActive) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      setOrbitDeg((prev) => (prev + dt * 14) % 360);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [viewMode, autoSpin, isDragging, tourActive]);

  // Slow sequential Guided Parts Tour timer (~2.8s per part)
  useEffect(() => {
    if (viewMode !== "photo" || !tourActive || tourPaused) return;
    const timer = setInterval(() => {
      setActivePartIndex((prev) => (prev + 1) % BIKE_PARTS.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [viewMode, tourActive, tourPaused]);

  const activeColor = bike.colors[colorIdx] ?? bike.colors[0];
  const activePart = tourActive ? BIKE_PARTS[activePartIndex] : null;

  const startPartsTour = () => {
    setAutoSpin(false);
    setOrbitDeg(0);
    setActivePartIndex(0);
    setTourPaused(false);
    setTourActive(true);
  };

  const handleReset = () => {
    setTourActive(false);
    setTourPaused(false);
    setActivePartIndex(0);
    setExploded3D(false);
    setOrbitDeg(0);
    setAutoSpin(true);
  };

  // Pointer drag vs click on the Photo Podium bike
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (viewMode !== "photo") return;
    setIsDragging(true);
    setAutoSpin(false);
    dragStartRef.current = {
      x: e.clientX,
      startDeg: orbitDeg,
      moved: false,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    if (Math.abs(dx) > 6) {
      dragStartRef.current.moved = true;
      if (tourActive) setTourActive(false);
      setOrbitDeg((dragStartRef.current.startDeg + dx * 0.55 + 360) % 360);
    }
  };

  const onPointerUp = () => {
    if (!dragStartRef.current) return;
    const wasClick = !dragStartRef.current.moved;
    setIsDragging(false);
    dragStartRef.current = null;

    if (wasClick) {
      if (tourActive) {
        setActivePartIndex((prev) => (prev + 1) % BIKE_PARTS.length);
      } else {
        startPartsTour();
      }
    }
  };

  // Smooth 360° turntable transform in Photo mode
  const rad = (orbitDeg * Math.PI) / 180;
  const yawTilt = Math.sin(rad) * 24;
  const flipScaleX = Math.cos(rad) < -0.15 ? -1 : 1;
  const depthScale = 1 - Math.abs(Math.sin(rad)) * 0.06;

  // Slow zoom & pan onto the currently highlighted part during Parts Tour
  const partZoomX = activePart ? (50 - activePart.x) * 0.42 : 0;
  const partZoomY = activePart ? (50 - activePart.y) * 0.42 : 0;
  const stageScale = activePart ? 1.24 : depthScale;

  const telemetryRows = [
    { label: "Power Delivery", value: bike.telemetry.power },
    { label: "Torque Response", value: bike.telemetry.torque },
    { label: "Chassis Agility", value: bike.telemetry.agility },
    { label: "Cockpit & Safety Tech", value: bike.telemetry.tech },
  ];

  const specRows = [
    { label: "Engine Type", value: bike.specs.engine },
    { label: "Displacement", value: `${bike.specs.displacementCc} cc` },
    { label: "Maximum Power", value: bike.specs.maxPower },
    { label: "Maximum Torque", value: bike.specs.maxTorque },
    { label: "Transmission", value: bike.specs.transmission },
    { label: "Kerb Weight", value: `${bike.specs.kerbWeightKg} kg` },
    { label: "Fuel Tank Capacity", value: `${bike.specs.fuelCapacityL} L` },
    { label: "Braking & Safety", value: bike.specs.abs },
  ];

  return (
    <div className="bg-[var(--bg-obsidian)] transition-colors duration-300">
      {/* EDITORIAL MONOCHROME 3D BLENDER PODIUM */}
      <section className="relative flex min-h-[92vh] flex-col justify-between overflow-hidden px-6 pt-24 pb-10 sm:px-10 lg:px-16">
        <ShowroomStage
          theme={theme}
          mode={viewMode}
          orbitDeg={orbitDeg}
          colorHex={activeColor.hex}
          exploded={exploded3D}
          autoSpin={autoSpin}
          onBikeClick={() => setExploded3D((v) => !v)}
        />

        {/* Subtle radial edge vignette */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-[1] ${
            theme === "light"
              ? "bg-[radial-gradient(circle_at_50%_52%,transparent_34%,rgba(245,247,250,0.88)_92%)]"
              : "bg-[radial-gradient(circle_at_50%_52%,transparent_30%,rgba(17,18,20,0.88)_92%)]"
          }`}
        />

        <div className="pointer-events-none relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between">
          {/* Top Bar: Back + Title + Mode Toggle (Photo Studio vs 3D Explode View) */}
          <div className="pointer-events-auto flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Link
                href="/"
                className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-[var(--text-secondary)] uppercase transition hover:text-[var(--text-primary)]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to Showroom
              </Link>
              <h1 className="mt-3 font-condensed text-5xl leading-[0.95] font-bold tracking-tight text-[var(--text-primary)] uppercase sm:text-7xl">
                {bike.name}
              </h1>
              <p className="mt-1.5 max-w-md text-sm text-[var(--text-secondary)]">
                {bike.tagline}
              </p>
            </div>

            {/* Dual-Mode Switcher Pill */}
            <div className="glass-hud inline-flex self-start rounded-full p-1 sm:self-auto">
              <button
                type="button"
                onClick={() => {
                  setViewMode("photo");
                  setExploded3D(false);
                }}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
                  viewMode === "photo"
                    ? "bg-[var(--text-primary)] text-[var(--bg-obsidian)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                <ImageIcon className="h-3.5 w-3.5" />
                Studio Tour
              </button>
              <button
                type="button"
                onClick={() => {
                  setViewMode("3d");
                  setTourActive(false);
                }}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
                  viewMode === "3d"
                    ? "bg-[var(--text-primary)] text-[var(--bg-obsidian)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                <Box className="h-3.5 w-3.5" />
                3D Explode View
              </button>
            </div>
          </div>

          {/* CENTER STAGE: Interactive Photo Podium (in Studio Tour mode) or Transparent Window (in 3D Explode mode) */}
          {viewMode === "photo" ? (
            <div className="pointer-events-auto relative my-auto py-4">
              {/* Giant Faded Model Code Behind Bike */}
              <div
                aria-hidden="true"
                className="pointer-events-none select-none overflow-hidden text-center"
              >
                <span
                  className={`block font-condensed text-[20vw] leading-[0.82] font-bold uppercase sm:text-[16vw] xl:text-[13rem] bg-clip-text text-transparent ${
                    theme === "dark"
                      ? "bg-gradient-to-b from-white/22 via-white/8 to-transparent"
                      : "bg-gradient-to-b from-slate-900/18 via-slate-900/6 to-transparent"
                  }`}
                >
                  {bike.code}
                </span>
              </div>

              {/* Draggable 360° & Clickable Bike Viewport */}
              <div
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
                className={`relative z-10 mx-auto -mt-[11vw] aspect-[16/9] w-full max-w-3xl select-none overflow-hidden rounded-3xl sm:-mt-[9vw] lg:-mt-36 ${
                  isDragging ? "cursor-grabbing" : "cursor-grab"
                }`}
              >
                <div
                  className="relative h-full w-full transition-transform duration-700 ease-out"
                  style={{
                    transform: `perspective(1200px) rotateY(${yawTilt}deg) scale(${stageScale}) translate(${partZoomX}%, ${partZoomY}%)`,
                  }}
                >
                  <div
                    className="relative h-full w-full transition-transform duration-300"
                    style={{ transform: `scaleX(${flipScaleX})` }}
                  >
                    <BikeStageImage
                      bike={bike}
                      color={activeColor}
                      priority
                      sizes="(max-width: 1024px) 100vw, 768px"
                    />
                  </div>

                  {/* Glowing Monochrome Part Hotspots (shown during Guided Parts Tour) */}
                  {tourActive && (
                    <div className="absolute inset-0 z-20">
                      {BIKE_PARTS.map((part, idx) => {
                        const selected = idx === activePartIndex;
                        return (
                          <button
                            key={part.id}
                            type="button"
                            onPointerDown={(e) => e.stopPropagation()}
                            onClick={(e) => {
                              e.stopPropagation();
                              setActivePartIndex(idx);
                              setTourPaused(true);
                            }}
                            style={{ left: `${part.x}%`, top: `${part.y}%` }}
                            aria-label={`Inspect ${part.label}`}
                            className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full p-1 transition-transform duration-500 ${
                              selected ? "scale-125" : "opacity-65 hover:opacity-100"
                            }`}
                          >
                            {selected && (
                              <span className="absolute inset-0 animate-ping rounded-full bg-white/60" />
                            )}
                            <span
                              className={`relative block h-3.5 w-3.5 rounded-full border-2 border-[var(--bg-obsidian)] shadow-lg ${
                                selected ? "bg-white" : "bg-zinc-400"
                              }`}
                            />
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Floating Editorial Callout Card for Active Part */}
                <AnimatePresence mode="wait">
                  {activePart && (
                    <motion.div
                      key={activePart.id}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      onPointerDown={(e) => e.stopPropagation()}
                      className="glass-hud absolute right-4 bottom-4 left-4 z-30 rounded-2xl p-4 sm:left-auto sm:w-80"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] tracking-widest text-[var(--text-muted)] uppercase">
                          Part {activePartIndex + 1} / {BIKE_PARTS.length}
                        </span>
                        <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                          {activePart.spec}
                        </span>
                      </div>
                      <h3 className="mt-1 font-condensed text-xl font-bold tracking-wide text-[var(--text-primary)] uppercase">
                        {activePart.label}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {activePart.detail}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          ) : (
            /* Transparent center space so the live interactive 3D Explode Bike canvas is fully draggable & clickable */
            <div className="my-auto flex min-h-[44vh] flex-col items-center justify-end pb-2">
              <span className="glass-hud rounded-full px-4 py-1.5 font-mono text-[11px] tracking-wider text-[var(--text-secondary)] uppercase">
                Drag to orbit 360° · Click bike to{" "}
                {exploded3D ? "reassemble" : "explode all parts"}
              </span>
            </div>
          )}

          {/* BOTTOM PODIUM CONTROL BAR */}
          <div className="pointer-events-auto flex flex-col items-center justify-between gap-4 lg:flex-row">
            {/* Color Swatches */}
            <div className="glass-hud flex items-center gap-3.5 rounded-full px-5 py-2.5">
              <div className="flex items-center gap-2.5">
                {bike.colors.map((c, idx) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setColorIdx(idx)}
                    aria-label={`Select ${c.name}`}
                    title={c.name}
                    className={`h-6 w-6 rounded-full border transition-transform ${
                      idx === colorIdx
                        ? "scale-115 border-[var(--text-primary)] ring-2 ring-[var(--text-primary)]/30"
                        : "border-white/25 hover:scale-105"
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
              <span className="h-4 w-px bg-[var(--border-hud)]" />
              <span className="font-mono text-xs text-[var(--text-primary)]">
                {activeColor.name}
              </span>
            </div>

            {/* Interactive 360° & Parts Animation Controls */}
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {viewMode === "photo" ? (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      tourActive ? setTourActive(false) : startPartsTour()
                    }
                    className="btn-editorial inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider"
                  >
                    <Layers className="h-3.5 w-3.5" />
                    {tourActive ? "Stop Parts Tour" : "Animate Parts"}
                  </button>

                  {tourActive && (
                    <>
                      <button
                        type="button"
                        onClick={() => setTourPaused((p) => !p)}
                        className="glass-hud inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--border-active)]"
                      >
                        {tourPaused ? (
                          <>
                            <Play className="h-3.5 w-3.5" /> Resume
                          </>
                        ) : (
                          <>
                            <Pause className="h-3.5 w-3.5" /> Pause
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setActivePartIndex(
                            (prev) => (prev + 1) % BIKE_PARTS.length
                          )
                        }
                        className="glass-hud inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--border-active)]"
                      >
                        Next <SkipForward className="h-3.5 w-3.5" />
                      </button>
                    </>
                  )}

                  {!tourActive && (
                    <button
                      type="button"
                      onClick={() => setAutoSpin((s) => !s)}
                      className="glass-hud inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 font-mono text-xs text-[var(--text-primary)] transition hover:border-[var(--border-active)]"
                    >
                      <Compass className="h-3.5 w-3.5" />
                      {Math.round(orbitDeg)}° · {autoSpin ? "Pause 360°" : "Auto 360°"}
                    </button>
                  )}
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => setExploded3D((v) => !v)}
                    className="btn-editorial inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider"
                  >
                    <Layers className="h-3.5 w-3.5" />
                    {exploded3D ? "Reassemble Bike" : "Explode All Parts"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setAutoSpin((s) => !s)}
                    className="glass-hud inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 font-mono text-xs text-[var(--text-primary)] transition hover:border-[var(--border-active)]"
                  >
                    <Compass className="h-3.5 w-3.5" />
                    {autoSpin ? "Pause 360°" : "Auto 360°"}
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={handleReset}
                title="Reset view"
                className="glass-hud inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-active)] hover:text-[var(--text-primary)]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>

              <Link
                href="/#quote"
                className="glass-hud inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-active)]"
              >
                <Mail className="h-3.5 w-3.5" />
                Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* TELEMETRY & FULL TECHNICAL SPECS */}
      <section className="border-t border-[var(--border-hud)] bg-[var(--bg-surface)] py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 sm:px-10 lg:grid-cols-12 lg:px-16">
          <div className="glass-hud rounded-2xl p-6 sm:p-8 lg:col-span-5">
            <div className="flex items-center gap-2">
              <Gauge className="h-5 w-5 text-[var(--text-primary)]" />
              <h2 className="font-condensed text-2xl font-bold tracking-wide text-[var(--text-primary)] uppercase">
                Performance Telemetry
              </h2>
            </div>

            <div className="mt-6 space-y-5">
              {telemetryRows.map((row) => (
                <div key={row.label}>
                  <div className="flex justify-between text-xs">
                    <span className="text-[var(--text-secondary)]">
                      {row.label}
                    </span>
                    <span className="font-mono text-[var(--text-primary)]">
                      {row.value}/100
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--border-hud)]">
                    <div
                      className="h-full rounded-full bg-[var(--text-primary)]"
                      style={{ width: `${row.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 border-t border-[var(--border-hud)] pt-6">
              <h3 className="font-condensed text-lg font-bold tracking-wide text-[var(--text-primary)] uppercase">
                Key Highlights
              </h3>
              <ul className="mt-3 space-y-2.5">
                {bike.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-primary)]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="glass-hud rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <h2 className="font-condensed text-2xl font-bold tracking-wide text-[var(--text-primary)] uppercase">
              Technical Specifications
            </h2>
            <dl className="mt-6 divide-y divide-[var(--border-hud)]">
              {specRows.map((spec) => (
                <div
                  key={spec.label}
                  className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4"
                >
                  <dt className="text-sm text-[var(--text-secondary)]">
                    {spec.label}
                  </dt>
                  <dd className="font-mono text-sm text-[var(--text-primary)] sm:col-span-2">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </div>
  );
}
