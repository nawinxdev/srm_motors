"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatInr, type BikeModel } from "@/data/bikes";
import BikeStageImage from "./BikeStageImage";

interface BikeCardProps {
  bike: BikeModel;
  onBookTestRide?: (bike: BikeModel, colorName: string) => void;
}

export default function BikeCard({ bike, onBookTestRide }: BikeCardProps) {
  const [colorIdx, setColorIdx] = useState(0);
  const activeColor = bike.colors[colorIdx] ?? bike.colors[0];

  return (
    <article className="glass-hud hud-corners group flex flex-col justify-between rounded-2xl p-5 transition hover:border-[#00E5FF]/40">
      <div>
        {/* Top Row: Category & Displacement */}
        <div className="flex items-center justify-between text-xs">
          <span className="rounded-md bg-white/5 px-2.5 py-1 font-medium text-slate-300">
            {bike.category}
          </span>
          <span className="font-mono text-[#00E5FF]">
            {bike.specs.displacementCc} cc
          </span>
        </div>

        {/* Visual Stage */}
        <Link
          href={`/bikes/${bike.slug}`}
          className="mt-3 block aspect-[16/10] w-full"
        >
          <BikeStageImage bike={bike} color={activeColor} />
        </Link>

        {/* Title & Price */}
        <div className="mt-4 flex items-start justify-between gap-3">
          <div>
            <Link
              href={`/bikes/${bike.slug}`}
              className="font-display text-xl font-bold text-white transition group-hover:text-[#00E5FF]"
            >
              {bike.name}
            </Link>
            <p className="mt-0.5 text-xs text-slate-400">{bike.tagline}</p>
          </div>
          <div className="text-right">
            <p className="font-mono text-base font-semibold text-white">
              {formatInr(bike.exShowroomPrice)}
            </p>
            <p className="text-[11px] text-slate-500">Ex-showroom</p>
          </div>
        </div>

        {/* Color Swatches */}
        <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3.5">
          <div className="flex items-center gap-2">
            {bike.colors.map((c, idx) => (
              <button
                key={c.name}
                type="button"
                onClick={() => setColorIdx(idx)}
                aria-label={`${bike.name} in ${c.name}`}
                title={c.name}
                className={`h-5 w-5 rounded-full border transition ${
                  idx === colorIdx
                    ? "scale-110 border-[#00E5FF] ring-2 ring-[#00E5FF]/35"
                    : "border-white/25 hover:scale-105"
                }`}
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
          <span className="truncate pl-2 text-xs text-slate-400">
            {activeColor.name}
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-5 grid grid-cols-2 gap-2.5">
        <Link
          href={`/bikes/${bike.slug}`}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 py-2.5 text-xs font-semibold text-white transition hover:border-[#00E5FF]/50 hover:bg-white/10"
        >
          View Specs
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
        <button
          type="button"
          onClick={() => onBookTestRide?.(bike, activeColor.name)}
          className="rounded-xl bg-[#0033FF] py-2.5 text-xs font-semibold text-white transition hover:bg-[#1D4ED8]"
        >
          Test Ride
        </button>
      </div>
    </article>
  );
}
