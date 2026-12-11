"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Gauge,
  Layers,
  Mail,
  RotateCcw,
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

interface BikeDetailClientProps {
  bike: BikeModel;
}

export default function BikeDetailClient({ bike }: BikeDetailClientProps) {
  const { theme } = useTheme();
  const searchParams = useSearchParams();
  const initialColorParam = searchParams.get("color");

  const [colorIdx, setColorIdx] = useState(0);
  const [modelUrl, setModelUrl] = useState<string | null>(null);
  const [exploded, setExploded] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);

  useEffect(() => {
    if (!initialColorParam) return;
    const match = bike.colors.findIndex(
      (c) => c.name.toLowerCase() === initialColorParam.toLowerCase()
    );
    if (match >= 0) setColorIdx(match);
  }, [initialColorParam, bike.colors]);

  // Auto-detect dropped-in 3D `.glb` model: `/models/<slug>.glb` first, then `/models/bike.glb`
  useEffect(() => {
    let cancelled = false;
    async function detectModel() {
      const candidates = [`/models/${bike.slug}.glb`, "/models/bike.glb"];
      for (const url of candidates) {
        try {
          const res = await fetch(url, { method: "HEAD" });
          if (res.ok) {
            if (!cancelled) setModelUrl(url);
            return;
          }
        } catch {
          // continue
        }
      }
      if (!cancelled) setModelUrl(null);
    }
    detectModel();
    return () => {
      cancelled = true;
    };
  }, [bike.slug]);

  const activeColor = bike.colors[colorIdx] ?? bike.colors[0];

  const handleReset = () => {
    setExploded(false);
    setResetSignal((n) => n + 1);
  };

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
      <section className="relative flex min-h-[90vh] flex-col justify-between overflow-hidden px-6 pt-24 pb-10 sm:px-10 lg:px-16">
        <ShowroomStage
          theme={theme}
          modelUrl={modelUrl}
          exploded={exploded}
          resetSignal={resetSignal}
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
          {/* Top Bar: Back Link + Model Heading */}
          <div className="pointer-events-auto flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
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

            <span className="font-mono text-xs tracking-[0.22em] text-[var(--text-muted)] uppercase">
              {bike.category} · {bike.code}
            </span>
          </div>

          {/* Center Podium: Full 3D Bike (when `.glb` is dropped in) OR `.webp` Photo Fallback */}
          {modelUrl ? (
            <div className="my-auto flex min-h-[46vh] flex-col items-center justify-end pb-2">
              <span className="glass-hud rounded-full px-4 py-1.5 font-mono text-[11px] tracking-wider text-[var(--text-secondary)] uppercase">
                Drag to rotate 360° · Scroll to zoom
              </span>
            </div>
          ) : (
            <div className="pointer-events-auto relative my-auto py-6">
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

              <div className="relative z-10 mx-auto -mt-[11vw] aspect-[16/9] w-full max-w-3xl sm:-mt-[9vw] lg:-mt-36">
                <BikeStageImage
                  bike={bike}
                  color={activeColor}
                  priority
                  sizes="(max-width: 1024px) 100vw, 768px"
                />
              </div>
            </div>
          )}

          {/* Bottom Podium Control Bar */}
          <div className="pointer-events-auto flex flex-col items-center justify-between gap-4 sm:flex-row">
            {/* Color Swatches (shown in photo fallback) OR 3D Drop-In Status */}
            {!modelUrl ? (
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
            ) : (
              <div className="flex items-center gap-2.5">
                {/* Dedicated Exploded View Button */}
                <button
                  type="button"
                  onClick={() => setExploded((v) => !v)}
                  className="btn-editorial inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-wider"
                >
                  <Layers className="h-3.5 w-3.5" />
                  {exploded ? "Assemble Bike" : "Exploded View"}
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="glass-hud inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-active)] hover:text-[var(--text-primary)]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset
                </button>
              </div>
            )}

            <div className="flex items-center gap-3">
              {!modelUrl && (
                <span className="hidden font-mono text-[11px] text-[var(--text-muted)] md:inline">
                  Drop public/models/bike.glb for 360° 3D + Exploded View
                </span>
              )}
              <Link
                href="/#quote"
                className="btn-editorial inline-flex items-center gap-2 rounded-lg px-6 py-3 text-xs font-semibold uppercase tracking-wider"
              >
                <Mail className="h-3.5 w-3.5" />
                Request Quote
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
