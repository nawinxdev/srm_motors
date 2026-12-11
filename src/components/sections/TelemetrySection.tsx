"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Cpu, Flame, Wind, Disc } from "lucide-react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

gsap.registerPlugin(ScrollTrigger);

const TELEMETRY_PILLARS = [
  {
    icon: Wind,
    title: "Aero-Sculpted Fairing",
    metric: "0.29 Cd",
    description:
      "Wind-tunnel profiled cowling channels high-velocity airflow around the rider for rock-solid highway stability.",
    score: 94,
  },
  {
    icon: Flame,
    title: "Liquid-Cooled Performance",
    metric: "12,000 RPM",
    description:
      "High-revving DOHC & VVA architectures engineered for instant throttle response from urban traffic to open sweepers.",
    score: 91,
  },
  {
    icon: Cpu,
    title: "Y-Connect TFT Telemetry",
    metric: "Bluetooth 5.0",
    description:
      "Track lap timers, gear-shift indicators, call alerts, and real-time maintenance diagnostics right on the cockpit.",
    score: 96,
  },
  {
    icon: Disc,
    title: "Dual-Channel ABS + TCS",
    metric: "Active Safety",
    description:
      "Confidence-inspiring braking modulation paired with switchable Traction Control for wet roads and aggressive corners.",
    score: 93,
  },
];

export default function TelemetrySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".telemetry-card", {
        y: 32,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          once: true,
        },
      });

      gsap.from(".telemetry-bar-fill", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 0.9,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 75%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="telemetry"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[var(--border-hud)] bg-[var(--bg-obsidian)] py-24 transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <div className="max-w-2xl">
          <span className="font-mono text-[11px] tracking-[0.25em] text-[var(--text-muted)] uppercase">
            Engineering Precision
          </span>
          <h2 className="mt-2 font-condensed text-4xl font-bold tracking-tight text-[var(--text-primary)] uppercase sm:text-5xl">
            Track Telemetry Built for Every Ride
          </h2>
          <p className="mt-3 text-sm text-[var(--text-secondary)] sm:text-base">
            Every Yamaha machine on the SRM Motors floor carries race-bred
            aerodynamics, digital cockpit intelligence, and chassis precision.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TELEMETRY_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <Card
                key={item.title}
                className="telemetry-card h-full justify-between [--card-spacing:--spacing(5)] transition-colors hover:ring-[var(--border-active)]"
              >
                <CardHeader>
                  <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-hud)] bg-[var(--bg-obsidian)] text-[var(--text-primary)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <CardAction>
                    <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                      {item.metric}
                    </span>
                  </CardAction>
                  <CardTitle className="font-condensed text-xl font-bold tracking-wide text-[var(--text-primary)] uppercase">
                    {item.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="mb-auto">
                  <CardDescription className="text-sm leading-relaxed">
                    {item.description}
                  </CardDescription>
                </CardContent>

                <CardFooter className="flex-col items-stretch gap-1.5 border-[var(--border-hud)]">
                  <div className="flex items-center justify-between font-mono text-[11px] text-[var(--text-muted)]">
                    <span>Index</span>
                    <span className="text-[var(--text-primary)]">
                      {item.score}/100
                    </span>
                  </div>
                  <div className="h-1 w-full overflow-hidden rounded-full bg-[var(--border-hud)]">
                    <div
                      className="telemetry-bar-fill h-full rounded-full bg-gradient-to-r from-[#0033FF] to-[#60A5FA]"
                      style={{ width: `${item.score}%` }}
                    />
                  </div>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
