"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Cpu, Flame, Wind, Disc } from "lucide-react";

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
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 78%",
          once: true,
        },
      });

      gsap.from(".telemetry-bar-fill", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 1.0,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 72%",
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
      className="relative overflow-hidden border-y border-white/10 bg-[#070B12] py-24 bg-hud-grid"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Track telemetry engineered for every ride
          </h2>
          <p className="mt-4 text-base text-slate-400">
            Every Yamaha machine on the SRM Motors floor carries race-bred
            aerodynamics, digital cockpit intelligence, and chassis precision.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TELEMETRY_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="telemetry-card glass-hud hud-corners flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0033FF]/20 text-[#00E5FF]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#00E5FF]">
                      {item.metric}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6">
                  <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
                    <span>Index</span>
                    <span className="text-white">{item.score}/100</span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="telemetry-bar-fill h-full rounded-full bg-gradient-to-r from-[#0033FF] to-[#00E5FF]"
                      style={{ width: `${item.score}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
