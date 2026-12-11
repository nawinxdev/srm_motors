"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowLeft,
  CheckCircle2,
  Gauge,
  Mail,
  Zap,
  ExternalLink,
  SlidersHorizontal,
} from "lucide-react";
import { type BikeModel } from "@/data/bikes";
import BikeStageImage from "@/components/bike/BikeStageImage";
import { useTheme } from "@/components/layout/ThemeContext";
import { useContactModal } from "@/components/modals/ContactModalContext";
import StarBorder from "@/components/ui/StarBorder";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

gsap.registerPlugin(ScrollTrigger);

const ShowroomStage = dynamic(
  () => import("@/components/three/ShowroomStage"),
  {
    ssr: false,
    loading: () => (
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.06)_0%,transparent_70%)]"
        aria-hidden="true"
      />
    ),
  }
);

interface BikeDetailClientProps {
  bike: BikeModel;
}

function getReadableAccent(hex: string, theme: "dark" | "light"): string {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return theme === "dark" ? "#3B82F6" : "#0033FF";
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  // Avoid near-black or near-white accents that vanish against dark/light themes
  if (luma < 45 || luma > 215) {
    return theme === "dark" ? "#3B82F6" : "#0033FF";
  }
  return hex;
}

export default function BikeDetailClient({ bike }: BikeDetailClientProps) {
  const { theme } = useTheme();
  const { openContact } = useContactModal();
  const searchParams = useSearchParams();
  const initialColorParam = searchParams.get("color");

  const pageRef = useRef<HTMLDivElement>(null);
  const specListRef = useRef<HTMLDListElement>(null);

  const [colorIdx, setColorIdx] = useState(0);
  const [activeSpecTab, setActiveSpecTab] = useState(0);

  useEffect(() => {
    if (!initialColorParam) return;
    const match = bike.colors.findIndex(
      (c) => c.name.toLowerCase() === initialColorParam.toLowerCase()
    );
    if (match >= 0) setColorIdx(match);
  }, [initialColorParam, bike.colors]);

  const activeColor = bike.colors[colorIdx] ?? bike.colors[0];
  const isEv = bike.powertrain === "EV";
  const accentHex = getReadableAccent(activeColor.hex, theme);
  const currentSpecSection =
    bike.specSections[activeSpecTab] ?? bike.specSections[0];

  // Cinematic GSAP Podium entrance + ScrollTrigger reveals
  useEffect(() => {
    const el = pageRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".podium-top-item", {
        y: 22,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
      })
        .from(
          ".podium-code-backdrop",
          {
            scale: 0.94,
            opacity: 0,
            duration: 0.85,
          },
          "-=0.45"
        )
        .from(
          ".podium-bike-stage",
          {
            y: 28,
            scale: 0.96,
            opacity: 0,
            duration: 0.75,
          },
          "-=0.55"
        )
        .from(
          ".podium-hud-pill",
          {
            y: 16,
            opacity: 0,
            duration: 0.5,
            stagger: 0.07,
          },
          "-=0.45"
        )
        .from(
          ".podium-bottom-bar",
          {
            y: 18,
            opacity: 0,
            duration: 0.55,
          },
          "-=0.35"
        );

      gsap.from(".podium-stat-card", {
        y: 24,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".podium-stats-section",
          start: "top 86%",
          once: true,
        },
      });

      gsap.from(".podium-detail-card", {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".podium-specs-section",
          start: "top 84%",
          once: true,
        },
      });

      gsap.from(".podium-telemetry-fill", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 0.9,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".podium-specs-section",
          start: "top 78%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [bike.slug]);

  // Smooth GSAP micro-transition when switching technical spec tabs
  useEffect(() => {
    const list = specListRef.current;
    if (!list) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        list.children,
        { opacity: 0, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: 0.32,
          stagger: 0.02,
          ease: "power2.out",
        }
      );
    }, list);

    return () => ctx.revert();
  }, [activeSpecTab]);

  const telemetryRows = [
    {
      label: isEv ? "Electric Drive Output" : "Power Delivery",
      value: bike.telemetry.power,
    },
    { label: "Torque Response", value: bike.telemetry.torque },
    { label: "Chassis Agility", value: bike.telemetry.agility },
    { label: "Cockpit & Safety Tech", value: bike.telemetry.tech },
  ];

  const quickStats = isEv
    ? [
        { label: "Battery", value: bike.specs.batteryCapacity || "Electric" },
        { label: "Range (IDC)", value: bike.specs.range || "—" },
        { label: "Peak Power", value: bike.specs.maxPower },
        { label: "Max Torque", value: bike.specs.maxTorque },
      ]
    : [
        { label: "Displacement", value: `${bike.specs.displacementCc} cc` },
        { label: "Max Power", value: bike.specs.maxPower },
        { label: "Max Torque", value: bike.specs.maxTorque },
        {
          label: "Kerb Weight",
          value: bike.specs.kerbWeightKg ? `${bike.specs.kerbWeightKg} kg` : "—",
        },
      ];

  const totalSpecCount = bike.specSections.reduce(
    (sum, s) => sum + s.rows.length,
    0
  );

  return (
    <div
      ref={pageRef}
      className="bg-[var(--bg-obsidian)] transition-colors duration-300"
    >
      {/* COLOR-REACTIVE RESPONSIVE 3D SHOWROOM PODIUM */}
      <section className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden px-4 pt-20 pb-8 sm:px-8 sm:pt-24 sm:pb-10 lg:min-h-[92vh] lg:px-16 lg:pb-12">
        <ShowroomStage theme={theme} accentColor={accentHex} />

        {/* Color-reactive radial studio aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] transition-all duration-700"
          style={{
            background:
              theme === "dark"
                ? `radial-gradient(ellipse 68% 48% at 50% 56%, ${accentHex}26 0%, transparent 68%)`
                : `radial-gradient(ellipse 68% 48% at 50% 56%, ${accentHex}1c 0%, transparent 68%)`,
          }}
        />

        {/* Subtle radial edge vignette */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-[1] ${
            theme === "light"
              ? "bg-[radial-gradient(circle_at_50%_52%,transparent_34%,rgba(245,247,250,0.9)_92%)]"
              : "bg-[radial-gradient(circle_at_50%_52%,transparent_30%,rgba(12,13,16,0.9)_92%)]"
          }`}
        />

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between gap-6 sm:gap-8">
          {/* Top Bar */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="podium-top-item">
              <Link
                href="/#lineup"
                className="inline-flex items-center gap-2 font-mono text-[11px] tracking-wider text-[var(--text-secondary)] uppercase transition hover:text-[var(--text-primary)] sm:text-xs"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to Showroom
              </Link>
              <h1 className="mt-3 font-condensed text-4xl leading-[0.94] font-bold tracking-tight text-[var(--text-primary)] uppercase sm:mt-4 sm:text-6xl lg:text-7xl">
                {bike.name}
              </h1>
              <p className="mt-2 max-w-lg text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                {bike.tagline}
              </p>
            </div>

            <div className="podium-top-item flex flex-wrap items-center gap-2 sm:flex-col sm:items-end">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hud)] bg-[var(--bg-glass)] px-3 py-1.5 font-mono text-[11px] tracking-[0.18em] text-[var(--text-primary)] uppercase backdrop-blur-md">
                {isEv ? (
                  <Zap
                    className="h-3.5 w-3.5"
                    style={{ color: accentHex }}
                    aria-hidden="true"
                  />
                ) : (
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: accentHex }}
                    aria-hidden="true"
                  />
                )}
                {bike.category} · {bike.badgeStat}
              </span>

              {bike.powertrain !== "ICE" ? (
                <span className="rounded-full border border-[var(--border-hud)] bg-[var(--bg-glass)] px-3 py-1 font-mono text-[10px] tracking-wider text-[var(--text-secondary)] uppercase backdrop-blur-md">
                  {bike.powertrain === "EV"
                    ? "100% Electric Powertrain"
                    : "Smart Motor Hybrid Assist"}
                </span>
              ) : null}
            </div>
          </div>

          {/* Center Podium Stage: Giant Model Code + Bike + Floating Spec HUD */}
          <div className="relative my-auto flex flex-col items-center justify-center py-2 sm:py-4">
            {/* Giant Faded Model Code */}
            <div
              aria-hidden="true"
              className="podium-code-backdrop pointer-events-none w-full select-none overflow-hidden text-center"
            >
              <span
                className={`block font-condensed text-[17vw] leading-[0.84] font-bold tracking-tight uppercase sm:text-[14vw] xl:text-[11.5rem] bg-clip-text text-transparent ${
                  theme === "dark"
                    ? "bg-gradient-to-b from-white/24 via-white/8 to-transparent"
                    : "bg-gradient-to-b from-slate-900/18 via-slate-900/6 to-transparent"
                }`}
              >
                {bike.code}
              </span>
            </div>

            {/* Responsive Bike Stage (zero overlap collision on mobile) */}
            <div className="podium-bike-stage relative z-10 mx-auto -mt-[8vw] aspect-[16/10] w-full max-w-[340px] sm:-mt-[7vw] sm:aspect-[16/9] sm:max-w-xl md:max-w-2xl lg:-mt-28 lg:max-w-3xl">
              {/* Color-reactive floor spotlight under bike */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 bottom-1 h-10 rounded-full blur-2xl transition-colors duration-500 sm:h-12"
                style={{ backgroundColor: `${accentHex}38` }}
              />
              <BikeStageImage
                bike={bike}
                color={activeColor}
                priority
                interactiveRotate
                sizes="(max-width: 640px) 92vw, (max-width: 1024px) 80vw, 768px"
              />
            </div>

            {/* Floating Quick-Spec HUD Pills (compact on mobile, sleek strip on desktop) */}
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2 sm:mt-4 sm:gap-3">
              {quickStats.slice(0, 3).map((stat) => (
                <div
                  key={stat.label}
                  className="podium-hud-pill inline-flex items-center gap-2 rounded-full border border-[var(--border-hud)] bg-[var(--bg-glass)] px-3 py-1.5 backdrop-blur-md"
                >
                  <span className="font-mono text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
                    {stat.label}
                  </span>
                  <span className="h-3 w-px bg-[var(--border-hud)]" />
                  <span className="font-mono text-[11px] font-semibold text-[var(--text-primary)]">
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Podium Dock: Color Swatches + StarBorder Request Quote */}
          <div className="podium-bottom-bar flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center sm:gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-hud)] bg-[var(--bg-glass)] px-4 py-2.5 backdrop-blur-md sm:justify-start sm:rounded-full sm:px-5">
              <div className="flex flex-wrap items-center gap-2">
                {bike.colors.map((c, idx) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setColorIdx(idx)}
                    aria-label={`Select ${c.name}`}
                    title={c.name}
                    className={`h-6 w-6 rounded-full border transition-transform ${
                      idx === colorIdx
                        ? "scale-115 border-[var(--text-primary)] ring-2 ring-[var(--text-primary)]/30"
                        : "border-white/25 hover:scale-105"
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
              <span className="hidden h-4 w-px bg-[var(--border-hud)] sm:block" />
              <span className="font-mono text-xs text-[var(--text-primary)]">
                {activeColor.name}
              </span>
            </div>

            <StarBorder
              onClick={() => openContact(`${bike.name} (${activeColor.name})`)}
              theme={theme}
              color={accentHex}
              trailColor="#0033ff"
              duration={4}
              thickness={1.25}
              radius={10}
              glow={0.65}
              hover="lap"
              clickPulse
              className="w-full text-xs font-semibold uppercase tracking-wider sm:w-auto"
            >
              <Mail className="h-3.5 w-3.5" />
              Contact Us
            </StarBorder>
          </div>
        </div>
      </section>

      {/* QUICK KEY STATS STRIP (shadcn Cards) */}
      <section className="podium-stats-section border-t border-[var(--border-hud)] bg-[var(--bg-obsidian)] py-8 sm:py-10">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-4 sm:gap-4 sm:px-8 lg:grid-cols-4 lg:px-16">
          {quickStats.map((stat) => (
            <Card
              key={stat.label}
              size="sm"
              className="podium-stat-card transition-colors hover:ring-[var(--border-active)]"
            >
              <CardHeader>
                <CardDescription className="font-mono text-[10px] tracking-wider uppercase">
                  {stat.label}
                </CardDescription>
                <CardTitle className="font-mono text-sm font-semibold text-[var(--text-primary)] sm:text-base">
                  {stat.value}
                </CardTitle>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* TELEMETRY & FULL CATEGORIZED TECHNICAL SPECS (shadcn Cards) */}
      <section className="podium-specs-section border-t border-[var(--border-hud)] bg-[var(--bg-surface)] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:gap-8 sm:px-8 lg:grid-cols-12 lg:px-16">
          {/* Left Column: Telemetry + Key Highlights */}
          <Card className="podium-detail-card [--card-spacing:--spacing(6)] lg:col-span-5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-condensed text-2xl font-bold tracking-wide text-[var(--text-primary)] uppercase">
                <Gauge className="h-5 w-5" style={{ color: accentHex }} />
                Performance Telemetry
              </CardTitle>
              <CardDescription className="text-xs">
                Factory chassis, output, and cockpit engineering index
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              <div className="space-y-5">
                {telemetryRows.map((row) => (
                  <div key={row.label}>
                    <div className="flex justify-between text-xs">
                      <span className="text-[var(--text-secondary)]">
                        {row.label}
                      </span>
                      <span className="font-mono text-[var(--text-primary)]">
                        {row.value}/100
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--border-hud)]">
                      <div
                        className="podium-telemetry-fill h-full rounded-full"
                        style={{
                          width: `${row.value}%`,
                          backgroundImage: `linear-gradient(to right, ${accentHex}, #60A5FA)`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-[var(--border-hud)] pt-6">
                <h3 className="font-condensed text-lg font-bold tracking-wide text-[var(--text-primary)] uppercase">
                  Key Highlights
                </h3>
                <ul className="mt-3 space-y-3">
                  {bike.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-primary)]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {bike.officialUrl ? (
                <div className="border-t border-[var(--border-hud)] pt-5">
                  <a
                    href={bike.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs tracking-wider text-[var(--text-secondary)] uppercase transition hover:text-[var(--text-primary)]"
                  >
                    Official Yamaha India Brochure
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              ) : null}
            </CardContent>
          </Card>

          {/* Right Column: Interactive Categorized Technical Specifications */}
          <Card className="podium-detail-card [--card-spacing:--spacing(6)] lg:col-span-7">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-condensed text-2xl font-bold tracking-wide text-[var(--text-primary)] uppercase">
                <SlidersHorizontal
                  className="h-5 w-5"
                  style={{ color: accentHex }}
                />
                Technical Specifications
              </CardTitle>
              <CardDescription className="text-xs">
                Complete factory specification sheet by subsystem
              </CardDescription>
              <CardAction>
                <span className="rounded-full border border-[var(--border-hud)] bg-[var(--bg-obsidian)] px-3 py-1 font-mono text-[11px] text-[var(--text-muted)]">
                  {totalSpecCount} specs
                </span>
              </CardAction>
            </CardHeader>

            <CardContent>
              {/* Category Tabs */}
              <div
                className="flex flex-wrap gap-2 border-b border-[var(--border-hud)] pb-4"
                role="tablist"
                aria-label="Specification categories"
              >
                {bike.specSections.map((section, idx) => {
                  const active = idx === activeSpecTab;
                  return (
                    <button
                      key={section.title}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveSpecTab(idx)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                        active
                          ? "bg-[var(--yamaha-blue)] text-white shadow-[0_0_14px_rgba(37,99,235,0.35)]"
                          : "border border-[var(--border-hud)] bg-[var(--bg-obsidian)] text-[var(--text-secondary)] hover:border-[var(--border-active)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      <span>{section.title}</span>
                      <span
                        className={`font-mono text-[10px] ${
                          active ? "text-white/80" : "text-[var(--text-muted)]"
                        }`}
                      >
                        {section.rows.length}
                      </span>
                    </button>
                  );
                })}
              </div>

              {currentSpecSection ? (
                <div role="tabpanel" aria-label={currentSpecSection.title}>
                  <dl
                    ref={specListRef}
                    className="mt-4 divide-y divide-[var(--border-hud)]"
                  >
                    {currentSpecSection.rows.map((spec) => (
                      <div
                        key={`${currentSpecSection.title}-${spec.label}`}
                        className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-12 sm:gap-4"
                      >
                        <dt className="text-xs text-[var(--text-secondary)] sm:col-span-5 sm:text-sm">
                          {spec.label}
                        </dt>
                        <dd className="font-mono text-xs text-[var(--text-primary)] sm:col-span-7 sm:text-sm">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ) : null}
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
