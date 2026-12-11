"use client";

import { CheckCircle2, Clock, Wrench, Sparkles } from "lucide-react";
import { useBooking } from "@/components/modals/BookingContext";

interface ServiceSectionProps {
  onBookService?: (packageName?: string) => void;
}

const PACKAGES = [
  {
    name: "Express 45-Min Service",
    price: "₹1,299",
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
    price: "₹2,499",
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
    price: "₹3,899",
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
      className="relative border-t border-white/10 bg-[#070B12] py-24 bg-hud-grid"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Factory-grade Yamaha service center
            </h2>
            <p className="mt-3 text-base text-slate-400">
              Genuine Yamalube oils, 100% original spare parts, digital FI
              diagnostics, and doorstep pickup & drop available.
            </p>
          </div>
          <button
            type="button"
            onClick={() => triggerService()}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0033FF] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(0,51,255,0.45)] transition hover:bg-[#1D4ED8]"
          >
            <Wrench className="h-4 w-4" />
            Schedule Service Bay
          </button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PACKAGES.map((pkg) => {
            const Icon = pkg.icon;
            return (
              <div
                key={pkg.name}
                className={`glass-hud hud-corners flex flex-col justify-between rounded-2xl p-6 ${
                  pkg.featured ? "border-[#00E5FF]/45 shadow-[0_0_40px_rgba(0,51,255,0.18)]" : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0033FF]/20 text-[#00E5FF]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] text-[#00E5FF]">
                      {pkg.badge}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-white">
                    {pkg.name}
                  </h3>
                  <p className="mt-2 font-mono text-2xl font-bold text-white">
                    {pkg.price}{" "}
                    <span className="font-sans text-xs font-normal text-slate-400">
                      starting
                    </span>
                  </p>

                  <ul className="mt-6 space-y-3">
                    {pkg.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00E5FF]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => triggerService(pkg.name)}
                  className={`mt-8 w-full rounded-xl py-3 text-sm font-semibold transition ${
                    pkg.featured
                      ? "bg-[#0033FF] text-white hover:bg-[#1D4ED8]"
                      : "border border-white/15 bg-white/5 text-white hover:border-[#00E5FF]/50 hover:bg-white/10"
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
