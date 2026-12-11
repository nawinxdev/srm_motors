"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CalendarCheck, CheckCircle2, Gauge } from "lucide-react";
import { formatInr, type BikeModel } from "@/data/bikes";
import BikeStageImage from "@/components/bike/BikeStageImage";
import { useBooking } from "@/components/modals/BookingContext";

interface BikeDetailClientProps {
  bike: BikeModel;
  onBookTestRide?: (bike: BikeModel, colorName: string) => void;
}

export default function BikeDetailClient({
  bike,
  onBookTestRide,
}: BikeDetailClientProps) {
  const { openTestRide } = useBooking();
  const [colorIdx, setColorIdx] = useState(0);
  const activeColor = bike.colors[colorIdx] ?? bike.colors[0];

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
    <div className="mx-auto max-w-7xl px-4 pt-28 pb-24 sm:px-6 lg:px-8">
      <Link
        href="/#lineup"
        className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-[#00E5FF]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to lineup
      </Link>

      {/* Studio Header Grid */}
      <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <div className="glass-hud hud-corners relative aspect-[16/10] w-full rounded-3xl p-4 lg:col-span-7">
          <BikeStageImage
            bike={bike}
            color={activeColor}
            priority
            sizes="(max-width: 1024px) 100vw, 60vw"
          />
        </div>

        <div className="lg:col-span-5">
          <span className="rounded-md bg-[#0033FF]/20 px-3 py-1 font-mono text-xs font-semibold text-[#00E5FF]">
            {bike.category} · {bike.code}
          </span>
          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            {bike.name}
          </h1>
          <p className="mt-2 text-base text-slate-300">{bike.tagline}</p>

          <div className="mt-6 flex items-baseline gap-3">
            <span className="font-mono text-3xl font-bold text-[#00E5FF]">
              {formatInr(bike.exShowroomPrice)}
            </span>
            <span className="text-xs text-slate-400">Ex-showroom price</span>
          </div>

          {/* Color Switcher */}
          <div className="mt-6">
            <p className="text-xs text-slate-400">
              Selected finish:{" "}
              <span className="font-medium text-white">{activeColor.name}</span>
            </p>
            <div className="mt-2.5 flex flex-wrap gap-3">
              {bike.colors.map((c, idx) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setColorIdx(idx)}
                  aria-label={`Select ${c.name}`}
                  className={`h-9 w-9 rounded-full border transition ${
                    idx === colorIdx
                      ? "scale-110 border-[#00E5FF] ring-2 ring-[#00E5FF]/40"
                      : "border-white/25 hover:scale-105"
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          </div>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() =>
                onBookTestRide
                  ? onBookTestRide(bike, activeColor.name)
                  : openTestRide(bike, activeColor.name)
              }
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0033FF] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(0,51,255,0.45)] transition hover:bg-[#1D4ED8]"
            >
              <CalendarCheck className="h-4 w-4" />
              Book Test Ride
            </button>
            <Link
              href="/#emi"
              className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white transition hover:border-[#00E5FF]/50"
            >
              Calculate EMI
            </Link>
          </div>
        </div>
      </div>

      {/* Telemetry & Highlights */}
      <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="glass-hud rounded-2xl p-6 lg:col-span-5">
          <div className="flex items-center gap-2">
            <Gauge className="h-5 w-5 text-[#00E5FF]" />
            <h2 className="font-display text-xl font-bold text-white">
              Performance Telemetry
            </h2>
          </div>
          <div className="mt-6 space-y-5">
            {telemetryRows.map((row) => (
              <div key={row.label}>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300">{row.label}</span>
                  <span className="font-mono text-[#00E5FF]">
                    {row.value}/100
                  </span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#0033FF] to-[#00E5FF]"
                    style={{ width: `${row.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 border-t border-white/10 pt-6">
            <h3 className="font-display text-base font-bold text-white">
              Key Highlights
            </h3>
            <ul className="mt-3 space-y-2.5">
              {bike.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-2.5 text-sm text-slate-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00E5FF]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Technical Specs Table */}
        <div className="glass-hud rounded-2xl p-6 lg:col-span-7">
          <h2 className="font-display text-xl font-bold text-white">
            Technical Specifications
          </h2>
          <dl className="mt-6 divide-y divide-white/10">
            {specRows.map((spec) => (
              <div
                key={spec.label}
                className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4"
              >
                <dt className="text-sm text-slate-400">{spec.label}</dt>
                <dd className="font-mono text-sm text-white sm:col-span-2">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
