"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Award, ShieldCheck, Users } from "lucide-react";
import { SHOWROOM } from "@/config/showroom";
import { useTheme } from "@/components/layout/ThemeContext";
import ReflectiveCard from "@/components/ui/ReflectiveCard";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

gsap.registerPlugin(ScrollTrigger);

const PILLARS = [
  {
    icon: Award,
    title: "Authorized Blue Square",
    body: "Experience Yamaha's flagship global retail standard with digital bike bays, riding gear lounge, and transparent showroom guidance.",
  },
  {
    icon: ShieldCheck,
    title: "Factory-Trained Specialists",
    body: "Every technician is certified by the Yamaha Technical Academy (YTA) and works with official FI diagnostic tools and genuine parts.",
  },
  {
    icon: Users,
    title: "Call of the Blue Community",
    body: "Join weekend track days, Sunday breakfast rides, and exclusive owner clinics hosted straight out of SRM Motors.",
  },
];

export default function AboutSection() {
  const { theme } = useTheme();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".about-stat-card", {
        y: 24,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          once: true,
        },
      });

      gsap.from(".about-pillar-card", {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-pillars-grid",
          start: "top 84%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative border-t border-[var(--border-hud)] bg-[var(--bg-surface)] py-24 transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left: Story + Stats (shadcn Cards) */}
          <div className="lg:col-span-7">
            <span className="font-mono text-[11px] tracking-[0.25em] text-[var(--text-muted)] uppercase">
              About SRM Motors
            </span>
            <h2 className="mt-2 font-condensed text-4xl font-bold tracking-tight text-[var(--text-primary)] uppercase sm:text-5xl">
              Built for Riders Who Demand Yamaha Precision
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {SHOWROOM.description}
            </p>

            {/* Stats Grid */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              {SHOWROOM.stats.map((stat) => (
                <Card
                  key={stat.label}
                  className="about-stat-card [--card-spacing:--spacing(5)] transition-colors hover:ring-[var(--border-active)]"
                >
                  <CardHeader>
                    <CardTitle className="font-condensed text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
                      {stat.value}
                    </CardTitle>
                    <CardDescription className="text-xs">
                      {stat.label}
                    </CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>

          {/* Right: Interactive Metallic Blue Square Dealership Pass (kept) */}
          <div className="flex flex-col items-center justify-center lg:col-span-5">
            <ReflectiveCard
              name={SHOWROOM.brand}
              role="Authorized Yamaha Blue Square"
              badge="Blue Square Verified"
              status="Showroom Open"
              statusColor="#22c55e"
              idLabel="DEALER CREDENTIAL"
              idValue="YMI · BSQ · 621714"
              theme={theme}
              videoSrc="/videos/r2-hero-intro.mp4"
              webcam={false}
              tint={theme === "dark" ? "#dbeafe" : "#f8fafc"}
              metalness={1}
              roughness={0.3}
              blurStrength={6}
              grayscale={0.85}
              shine={1.1}
              glare={0.55}
              width={320}
              height={460}
              radius={24}
            />
          </div>
        </div>

        {/* Pillars Row (shadcn Cards) */}
        <div className="about-pillars-grid mt-14 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <Card
                key={pillar.title}
                className="about-pillar-card h-full [--card-spacing:--spacing(5)] transition-colors hover:ring-[var(--border-active)]"
              >
                <CardHeader>
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-hud)] bg-[var(--bg-obsidian)] text-[var(--text-primary)]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <CardTitle className="font-condensed text-xl font-bold tracking-wide text-[var(--text-primary)] uppercase">
                      {pillar.title}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm leading-relaxed">
                    {pillar.body}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
