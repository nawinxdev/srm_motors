"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { type BikeModel } from "@/data/bikes";
import BikeStageImage from "./BikeStageImage";

interface BikeCardProps {
  bike: BikeModel;
}

export default function BikeCard({ bike }: BikeCardProps) {
  const [colorIdx, setColorIdx] = useState(0);
  const activeColor = bike.colors[colorIdx] ?? bike.colors[0];
  const podiumHref = `/bikes/${bike.slug}?color=${encodeURIComponent(
    activeColor.name
  )}`;

  return (
    <article className="glass-hud group flex flex-col justify-between rounded-2xl p-5 transition duration-300 hover:border-[var(--border-active)]">
      <div>
        {/* Top Row: Category & Displacement */}
        <div className="flex items-center justify-between text-xs">
          <span className="font-mono text-[11px] tracking-wider text-[var(--text-secondary)] uppercase">
            {bike.category}
          </span>
          <span className="font-mono text-[11px] text-[var(--text-muted)]">
            {bike.specs.displacementCc} cc
          </span>
        </div>

        {/* Clickable Bike Visual -> Podium Page */}
        <Link
          href={podiumHref}
          className="mt-3 block aspect-[16/10] w-full transition-transform duration-300 group-hover:scale-[1.02]"
        >
          <BikeStageImage bike={bike} color={activeColor} />
        </Link>

        {/* Title (no price shown) */}
        <div className="mt-4">
          <Link
            href={podiumHref}
            className="font-condensed text-2xl font-bold tracking-wide text-[var(--text-primary)] uppercase transition hover:opacity-80"
          >
            {bike.name}
          </Link>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            {bike.tagline}
          </p>
        </div>

        {/* Color Swatches */}
        <div className="mt-4 flex items-center justify-between border-t border-[var(--border-hud)] pt-3.5">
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
                    ? "scale-110 border-[var(--text-primary)] ring-2 ring-[var(--text-primary)]/25"
                    : "border-white/25 hover:scale-105"
                }`}
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
          <span className="truncate pl-2 font-mono text-[11px] text-[var(--text-secondary)]">
            {activeColor.name}
          </span>
        </div>
      </div>

      {/* Action */}
      <div className="mt-5">
        <Link
          href={podiumHref}
          className="btn-editorial inline-flex w-full items-center justify-center gap-1.5 rounded-lg py-2.5 text-xs font-semibold uppercase tracking-wider"
        >
          Enter Podium
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  );
}
