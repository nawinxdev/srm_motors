"use client";

import { CheckCircle2, Clock, Wrench, Sparkles } from "lucide-react";
import { useBooking } from "@/components/modals/BookingContext";

interface ServiceSectionProps {
  onBookService?: (packageName?: string) => void;
}

const PACKAGES = [
  {
    name: "Express 45-Min Service",
    badge: "Fast Bay",
    icon: Clock,
    items: [
      "Yamalube genuine oil change & filter check",
      "Chain tension, lubrication & brake pad inspection",
      "21-point safety & electrical telemetry scan",
      "Foam wash & quick polish",
    ],
  },
  {
    name: "Full Synthetic Periodic Care",
    badge: "Most Popular",
    featured: true,
    icon: Wrench,
    items: [
      "Yamalube RS4GP / Full Synthetic oil replacement",
      "Yamaha FI ECU diagnostic health report",
      "Air filter, spark plug & throttle body cleaning",
      "Clutch, suspension & coolant top-up",
    ],
  },
  {
    name: "R-Series Track Inspection",
    badge: "Supersport",
    icon: Sparkles,
    items: [
      "Fork oil & rear monoshock rebound check",
      "Brake fluid bleed & dual-channel ABS calibration",
      "Quick-shifter & traction control sensor check",
      "Ceramic detail coat & chain deep-clean",
    ],
  },
];

export default function ServiceSection({ onBookService }: ServiceSectionProps) {
  const { openService } = useBooking();
  const triggerService = onBookService ?? openService;

  return (
    <section
      id="service"
      className="relative border-t border-[var(--border-hud)] bg-[var(--bg-obsidian)]/45 py-24 backdrop-blur-[2px] transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] tracking-[0.25em] text-[var(--text-muted)] uppercase">
              Authorized Care
            </span>
            <h2 className="mt-2 font-condensed text-4xl font-bold tracking-tight text-[var(--text-primary)] uppercase sm:text-5xl">
              Factory-Grade Yamaha Service Center
            </h2>
            <p className="mt-3 text-sm text-[var(--text-secondary)] sm:text-base">
              Genuine Yamalube oils, 100% original spare parts, digital FI
              diagnostics, and doorstep pickup & drop available.
            </p>
          </div>
          <button
            type="button"
            onClick={() => triggerService()}
            className="btn-editorial inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-xs font-semibold uppercase tracking-wider"
          >
            <Wrench className="h-3.5 w-3.5" />
            Schedule Service Bay
          </button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PACKAGES.map((pkg) => {
            const Icon = pkg.icon;
            return (
              <div
                key={pkg.name}
                className={`glass-hud flex flex-col justify-between rounded-2xl p-6 transition hover:border-[var(--border-active)] ${
                  pkg.featured ? "border-[var(--border-active)]" : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-hud)] bg-[var(--bg-surface)] text-[var(--text-primary)]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-[var(--border-hud)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
                      {pkg.badge}
                    </span>
                  </div>
                  <h3 className="mt-5 font-condensed text-2xl font-bold tracking-wide text-[var(--text-primary)] uppercase">
                    {pkg.name}
                  </h3>

                  <ul className="mt-6 space-y-3">
                    {pkg.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-primary)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => triggerService(pkg.name)}
                  className={`mt-8 w-full rounded-lg py-3 text-xs font-semibold uppercase tracking-wider transition ${
                    pkg.featured
                      ? "btn-editorial"
                      : "border border-[var(--border-hud)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-active)]"
                  }`}
                >
                  Book {pkg.badge}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
