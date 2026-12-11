"use client";

import { useState } from "react";
import { BIKES, BIKE_CATEGORIES, type BikeCategory } from "@/data/bikes";
import BikeCard from "@/components/bike/BikeCard";

export default function LineupSection() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | BikeCategory
  >("All");

  const filtered =
    selectedCategory === "All"
      ? BIKES
      : BIKES.filter((b) => b.category === selectedCategory);

  return (
    <section
      id="lineup"
      className="relative border-t border-[var(--border-hud)] bg-[var(--bg-surface)]/55 py-24 transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <span className="font-mono text-[11px] tracking-[0.25em] text-[var(--text-muted)] uppercase">
              Showroom Collection
            </span>
            <h2 className="mt-2 font-condensed text-4xl font-bold tracking-tight text-[var(--text-primary)] uppercase sm:text-5xl">
              The Yamaha Lineup
            </h2>
            <p className="mt-3 text-sm text-[var(--text-secondary)] sm:text-base">
              Switch finishes live and click any motorcycle to step onto its
              dedicated 3D Podium.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {BIKE_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    active
                      ? "bg-[var(--yamaha-blue)] text-white shadow-[0_0_18px_rgba(37,99,235,0.4)]"
                      : "border border-[var(--border-hud)] bg-[var(--bg-glass)] text-[var(--text-secondary)] hover:border-[var(--border-active)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((bike) => (
            <BikeCard key={bike.slug} bike={bike} />
          ))}
        </div>
      </div>
    </section>
  );
}
