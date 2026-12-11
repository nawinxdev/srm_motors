"use client";

import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin, Phone, X } from "lucide-react";
import { BIKES, type BikeModel } from "@/data/bikes";
import { SHOWROOM } from "@/config/showroom";
import { useTheme } from "@/components/layout/ThemeContext";
import { useContactModal } from "@/components/modals/ContactModalContext";
import BikeStageImage from "@/components/bike/BikeStageImage";
import StarBorder from "@/components/ui/StarBorder";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

// Exclude all Electric EV models per showroom lucky charm rules
const NON_EV_BIKES: BikeModel[] = BIKES.filter(
  (b) => b.category !== "Electric EV" && b.powertrain !== "EV"
);

function pickRandomBike(excludeSlug?: string): BikeModel {
  const pool =
    NON_EV_BIKES.length > 1 && excludeSlug
      ? NON_EV_BIKES.filter((b) => b.slug !== excludeSlug)
      : NON_EV_BIKES;
  return pool[Math.floor(Math.random() * pool.length)] ?? NON_EV_BIKES[0];
}

export default function LuckyDangle({ inline = false }: { inline?: boolean }) {
  const { theme } = useTheme();
  const { openContact } = useContactModal();
  const [open, setOpen] = useState(false);
  const [luckyBike, setLuckyBike] = useState<BikeModel | null>(null);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const handleOpenLucky = useCallback(() => {
    setLuckyBike((prev) => pickRandomBike(prev?.slug));
    setOpen(true);
  }, []);

  const activeColor = luckyBike?.colors[0] ?? null;

  const modalMarkup =
    open && luckyBike && activeColor && typeof document !== "undefined"
      ? createPortal(
          <div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label="Your Lucky Yamaha Pick and Contact Us"
            onClick={() => setOpen(false)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[var(--border-hud)] bg-[var(--bg-obsidian)] p-4 shadow-2xl sm:p-6"
            >
              {/* Modal Top Header (no icon logo) */}
              <div className="mb-4 flex items-center justify-between gap-3 px-1">
                <span className="font-mono text-xs tracking-[0.2em] text-[var(--text-secondary)] uppercase">
                  SRM Motors · Lucky Bike Pick
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close lucky pick modal"
                  className="rounded-lg border border-[var(--border-hud)] bg-[var(--bg-surface)] p-2 text-[var(--text-secondary)] transition hover:border-[var(--border-active)] hover:text-[var(--text-primary)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
                {/* Left Card: Randomly Selected Non-EV Yamaha Bike */}
                <Card className="pt-0 [--card-spacing:--spacing(5)] md:col-span-7">
                  <div className="relative aspect-[16/10] w-full border-b border-[var(--border-hud)] bg-[var(--bg-obsidian)]/60 p-3">
                    <BikeStageImage
                      bike={luckyBike}
                      color={activeColor}
                      priority
                      sizes="(max-width: 768px) 92vw, 480px"
                    />
                  </div>

                  <CardHeader>
                    <CardTitle className="font-condensed text-3xl font-bold tracking-wide text-[var(--text-primary)] uppercase">
                      {luckyBike.name}
                    </CardTitle>
                    <CardDescription className="text-xs">
                      {luckyBike.tagline}
                    </CardDescription>
                    <CardAction>
                      <span className="rounded-full border border-[var(--border-hud)] bg-[var(--bg-obsidian)] px-2.5 py-1 font-mono text-[10px] text-[var(--text-secondary)]">
                        {luckyBike.badgeStat}
                      </span>
                    </CardAction>
                  </CardHeader>

                  <CardContent className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-secondary)]">
                    <span className="rounded-md border border-[var(--border-hud)] bg-[var(--bg-obsidian)] px-2.5 py-1 font-mono text-[11px]">
                      {luckyBike.category}
                    </span>
                    <span className="rounded-md border border-[var(--border-hud)] bg-[var(--bg-obsidian)] px-2.5 py-1 font-mono text-[11px]">
                      {luckyBike.specs.maxPower}
                    </span>
                  </CardContent>

                  <CardFooter className="border-[var(--border-hud)]">
                    <StarBorder
                      as={Link}
                      href={`/bikes/${luckyBike.slug}`}
                      onClick={() => setOpen(false)}
                      theme={theme}
                      color="#3b82f6"
                      trailColor="#0033ff"
                      duration={4}
                      thickness={1.2}
                      radius={10}
                      glow={0.6}
                      hover="lap"
                      clickPulse
                      className="w-full py-2.5 text-xs font-semibold uppercase tracking-wider"
                    >
                      Enter Podium
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </StarBorder>
                  </CardFooter>
                </Card>

                {/* Right Card: Contact Us Card */}
                <Card className="flex flex-col justify-between [--card-spacing:--spacing(5)] md:col-span-5">
                  <CardHeader>
                    <CardTitle className="font-condensed text-2xl font-bold tracking-wide text-[var(--text-primary)] uppercase">
                      Contact Us
                    </CardTitle>
                    <CardDescription className="text-xs">
                      {SHOWROOM.fullName}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-4 text-sm">
                    <a
                      href={SHOWROOM.contact.phoneHref}
                      className="flex items-start gap-3 rounded-xl border border-[var(--border-hud)] bg-[var(--bg-obsidian)] p-3 transition hover:border-[var(--border-active)]"
                    >
                      <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[var(--yamaha-blue)]" />
                      <div>
                        <span className="block font-mono text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
                          Showroom Desk
                        </span>
                        <span className="font-mono text-sm font-semibold text-[var(--text-primary)]">
                          {SHOWROOM.contact.phoneDisplay}
                        </span>
                      </div>
                    </a>

                    <a
                      href={SHOWROOM.location.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-3 rounded-xl border border-[var(--border-hud)] bg-[var(--bg-obsidian)] p-3 transition hover:border-[var(--border-active)]"
                    >
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--yamaha-blue)]" />
                      <div>
                        <span className="block font-mono text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
                          Blue Square Pavilion
                        </span>
                        <span className="block text-xs leading-relaxed text-[var(--text-secondary)]">
                          {SHOWROOM.location.line1},{" "}
                          {SHOWROOM.location.cityState}
                        </span>
                      </div>
                    </a>

                    <div className="flex items-start gap-3 rounded-xl border border-[var(--border-hud)] bg-[var(--bg-obsidian)] p-3">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--yamaha-blue)]" />
                      <div className="space-y-0.5 text-xs text-[var(--text-secondary)]">
                        <span className="block font-mono text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
                          Showroom Hours
                        </span>
                        <p>
                          {SHOWROOM.hours[0].days}: {SHOWROOM.hours[0].time}
                        </p>
                        <p>
                          {SHOWROOM.hours[1].days}: {SHOWROOM.hours[1].time}
                        </p>
                      </div>
                    </div>
                  </CardContent>

                  <CardFooter className="border-[var(--border-hud)]">
                    <StarBorder
                      onClick={() => {
                        const pickedName = luckyBike.name;
                        setOpen(false);
                        openContact(pickedName);
                      }}
                      theme={theme}
                      color="#3b82f6"
                      trailColor="#0033ff"
                      duration={3.8}
                      thickness={1.25}
                      radius={10}
                      glow={0.65}
                      hover="lap"
                      clickPulse
                      className="w-full py-2.5 text-xs font-semibold uppercase tracking-wider"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Contact Us
                    </StarBorder>
                  </CardFooter>
                </Card>
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <div
        className={
          inline
            ? "inline-flex flex-col items-center"
            : "fixed top-1/2 left-2 z-40 -translate-y-1/2 sm:left-3"
        }
      >
        <button
          type="button"
          onClick={handleOpenLucky}
          aria-label="Click the Lucky Charm to discover a random Yamaha bike"
          className="lucky-pendulum group relative flex cursor-pointer flex-col items-center focus:outline-none"
        >
          {/* Hanging cord + brass knot attached directly to MENU + */}
          <span
            aria-hidden="true"
            className="h-5 w-[2px] bg-gradient-to-b from-[var(--yamaha-blue)]/60 via-[var(--yamaha-blue)] to-amber-400/90 sm:h-7"
          />
          <span
            aria-hidden="true"
            className="-mt-1 h-2 w-2 rounded-full border border-amber-300/80 bg-[var(--bg-obsidian)]"
          />

          {/* Clean Omamori-inspired Lucky Charm Tag */}
          <span className="relative -mt-0.5 flex flex-col items-center gap-1.5 rounded-b-2xl rounded-t-md border border-[var(--border-active)] bg-[var(--card)] px-2 py-2.5 shadow-lg transition-colors duration-200 group-hover:border-[var(--yamaha-blue)] sm:px-2.5 sm:py-3">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-1 rounded-b-xl rounded-t-sm border border-[var(--border-hud)]"
            />
            <span className="[writing-mode:vertical-rl] font-condensed text-[10px] font-bold tracking-[0.22em] text-[var(--text-primary)] uppercase sm:text-[11px]">
              Lucky Pick
            </span>
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[var(--yamaha-blue)]"
            />
          </span>

          {/* Bottom tassel */}
          <span
            aria-hidden="true"
            className="mt-0.5 h-2.5 w-[2px] rounded-full bg-gradient-to-b from-[var(--yamaha-blue)] to-transparent"
          />
        </button>
      </div>

      {modalMarkup}
    </>
  );
}
