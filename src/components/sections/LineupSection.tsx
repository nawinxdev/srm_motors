"use client";

import { useState } from "react";
import {
  BIKES,
  BIKE_CATEGORIES,
  type BikeCategory,
  type BikeModel,
} from "@/data/bikes";
import BikeCard from "@/components/bike/BikeCard";
import { useBooking } from "@/components/modals/BookingContext";

interface LineupSectionProps {
  onBookTestRide?: (bike: BikeModel, colorName: string) => void;
}

export default function LineupSection({ onBookTestRide }: LineupSectionProps) {
  const { openTestRide } = useBooking();
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | BikeCategory
  >("All");

  const filtered =
    selectedCategory === "All"
      ? BIKES
      : BIKES.filter((b) => b.category === selectedCategory);

  return (
    <section id="lineup" className="relative bg-[#05070B] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              The Yamaha showroom lineup
            </h2>
            <p className="mt-3 text-base text-slate-400">
              Switch colors live, inspect technical telemetry, and book a test
              ride straight from the floor.
            </p>
          </div>

          {/* Category Filter Pills */}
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
                      ? "bg-[#0033FF] text-white shadow-[0_0_20px_rgba(0,51,255,0.45)]"
                      : "border border-white/12 bg-white/5 text-slate-300 hover:border-white/25 hover:text-white"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((bike) => (
            <BikeCard
              key={bike.slug}
              bike={bike}
              onBookTestRide={onBookTestRide ?? openTestRide}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
