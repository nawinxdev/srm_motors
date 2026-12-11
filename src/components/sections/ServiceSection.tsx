"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle2, Clock, Wrench, Gauge } from "lucide-react";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

gsap.registerPlugin(ScrollTrigger);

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
    icon: Gauge,
    items: [
      "Fork oil & rear monoshock rebound check",
      "Brake fluid bleed & dual-channel ABS calibration",
      "Quick-shifter & traction control sensor check",
      "Ceramic detail coat & chain deep-clean",
    ],
  },
];

export default function ServiceSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".service-pkg-card", {
        y: 30,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="service"
      ref={sectionRef}
      className="relative border-t border-[var(--border-hud)] bg-[var(--bg-obsidian)] py-24 transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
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

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PACKAGES.map((pkg) => {
            const Icon = pkg.icon;
            return (
              <Card
                key={pkg.name}
                className={`service-pkg-card h-full [--card-spacing:--spacing(6)] transition-colors hover:ring-[var(--border-active)] ${
                  pkg.featured ? "ring-[var(--border-active)]" : ""
                }`}
              >
                <CardHeader>
                  <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-hud)] bg-[var(--bg-obsidian)] text-[var(--text-primary)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <CardAction>
                    <span className="rounded-full border border-[var(--border-hud)] bg-[var(--bg-obsidian)] px-3 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
                      {pkg.badge}
                    </span>
                  </CardAction>
                  <CardTitle className="font-condensed text-2xl font-bold tracking-wide text-[var(--text-primary)] uppercase">
                    {pkg.name}
                  </CardTitle>
                </CardHeader>

                <CardContent>
                  <ul className="space-y-3">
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
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
