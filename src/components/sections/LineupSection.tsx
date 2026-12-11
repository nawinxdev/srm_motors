"use client";

import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Search, X } from "lucide-react";
import { BIKES, BIKE_CATEGORIES, type BikeCategory } from "@/data/bikes";
import BikeCard from "@/components/bike/BikeCard";
import { useTheme } from "@/components/layout/ThemeContext";
import StarBorder from "@/components/ui/StarBorder";
import { Card, CardContent } from "@/components/ui/card";

gsap.registerPlugin(ScrollTrigger);

const CATEGORY_COUNTS: Record<BikeCategory, number> = {
  Supersport: BIKES.filter((b) => b.category === "Supersport").length,
  "Hyper Naked & Street": BIKES.filter(
    (b) => b.category === "Hyper Naked & Street"
  ).length,
  Scooters: BIKES.filter((b) => b.category === "Scooters").length,
  "Electric EV": BIKES.filter((b) => b.category === "Electric EV").length,
};

export default function LineupSection() {
  const { theme } = useTheme();
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [selectedCategory, setSelectedCategory] =
    useState<BikeCategory>("Supersport");
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query.trim().toLowerCase());
  const isSearching = deferredQuery.length > 0;

  const filtered = useMemo(() => {
    if (isSearching) {
      return BIKES.filter((bike) => {
        const haystack =
          `${bike.name} ${bike.code} ${bike.category} ${bike.powertrain} ${bike.tagline} ${bike.badgeStat}`.toLowerCase();
        return haystack.includes(deferredQuery);
      });
    }
    return BIKES.filter((bike) => bike.category === selectedCategory);
  }, [selectedCategory, deferredQuery, isSearching]);

  // Smooth GSAP stagger whenever category or search results change
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        grid.children,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    }, grid);

    return () => ctx.revert();
  }, [selectedCategory, deferredQuery]);

  return (
    <section
      id="lineup"
      ref={sectionRef}
      className="relative border-t border-[var(--border-hud)] bg-[var(--bg-surface)] py-24 transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <span className="font-mono text-[11px] tracking-[0.25em] text-[var(--text-muted)] uppercase">
              2026 Showroom Collection · {BIKES.length} Models
            </span>
            <h2 className="mt-2 font-condensed text-4xl font-bold tracking-tight text-[var(--text-primary)] uppercase sm:text-5xl">
              The Yamaha Lineup
            </h2>
            <p className="mt-3 text-sm text-[var(--text-secondary)] sm:text-base">
              Pick a category, switch finishes live, and click any model to step
              onto its dedicated 3D Podium.
            </p>
          </div>

          {/* Live Search Input */}
          <div className="relative w-full lg:w-80">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search R15, MT-15, Hybrid, EV..."
              aria-label="Search Yamaha models"
              className="w-full rounded-xl border border-[var(--border-hud)] bg-[var(--bg-obsidian)] py-2.5 pr-9 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none transition focus:border-[var(--border-active)]"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-1 text-[var(--text-muted)] transition hover:text-[var(--text-primary)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : null}
          </div>
        </div>

        {/* Category Filter Pills (No "All" tab to keep the lineup concise) */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-hud)] pb-6">
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter lineup by category"
          >
            {BIKE_CATEGORIES.map((category) => {
              const active = !isSearching && selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(category);
                    if (query) setQuery("");
                  }}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
                    active
                      ? "bg-[var(--yamaha-blue)] text-white shadow-[0_0_18px_rgba(37,99,235,0.4)]"
                      : "border border-[var(--border-hud)] bg-[var(--bg-glass)] text-[var(--text-secondary)] hover:border-[var(--border-active)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`font-mono text-[10px] ${
                      active ? "text-white/80" : "text-[var(--text-muted)]"
                    }`}
                  >
                    {CATEGORY_COUNTS[category]}
                  </span>
                </button>
              );
            })}
          </div>

          <span className="font-mono text-[11px] text-[var(--text-muted)]">
            {isSearching
              ? `Found ${filtered.length} matching models`
              : `Showing ${filtered.length} ${selectedCategory} models`}
          </span>
        </div>

        {filtered.length > 0 ? (
          <div
            ref={gridRef}
            className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((bike) => (
              <BikeCard key={bike.slug} bike={bike} />
            ))}
          </div>
        ) : (
          <Card className="mt-10 [--card-spacing:--spacing(10)]">
            <CardContent className="flex flex-col items-center justify-center text-center">
              <p className="font-condensed text-2xl font-bold text-[var(--text-primary)] uppercase">
                No models match &ldquo;{query}&rdquo;
              </p>
              <p className="mt-2 max-w-md text-sm text-[var(--text-secondary)]">
                Try searching by model name (R15, MT-15, Aerox, Fascino) or pick
                a category tab above.
              </p>
              <StarBorder
                onClick={() => setQuery("")}
                theme={theme}
                color="#3b82f6"
                trailColor="#0033ff"
                duration={4}
                thickness={1.2}
                radius={10}
                glow={0.55}
                hover="lap"
                clickPulse
                className="mt-6 text-xs font-semibold uppercase tracking-wider"
              >
                Clear Search
              </StarBorder>
            </CardContent>
          </Card>
        )}
      </div>
    </section>
  );
}
