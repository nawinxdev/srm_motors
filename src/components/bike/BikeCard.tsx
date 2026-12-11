"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Zap } from "lucide-react";
import { type BikeModel } from "@/data/bikes";
import { useTheme } from "@/components/layout/ThemeContext";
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
import BikeStageImage from "./BikeStageImage";

interface BikeCardProps {
  bike: BikeModel;
}

export default function BikeCard({ bike }: BikeCardProps) {
  const { theme } = useTheme();
  const [colorIdx, setColorIdx] = useState(0);
  const activeColor = bike.colors[colorIdx] ?? bike.colors[0];
  const podiumHref = `/bikes/${bike.slug}?color=${encodeURIComponent(
    activeColor.name
  )}`;
  const isEv = bike.powertrain === "EV";

  return (
    <Card className="group/bike h-full justify-between pt-0 [--card-spacing:--spacing(5)] transition-all duration-200 hover:ring-[var(--border-active)]">
      {/* Top Edge-to-Edge Bike Visual -> Podium Page */}
      <Link
        href={podiumHref}
        aria-label={`Open ${bike.name} in ${activeColor.name} on the 3D Podium`}
        className="relative block aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-hud)] bg-[var(--bg-obsidian)]/60 p-3 transition-transform duration-300 group-hover/bike:scale-[1.01]"
      >
        <BikeStageImage bike={bike} color={activeColor} />
      </Link>

      <CardHeader>
        <CardTitle className="font-condensed text-2xl font-bold tracking-wide text-[var(--text-primary)] uppercase">
          <Link href={podiumHref} className="transition hover:opacity-80">
            {bike.name}
          </Link>
        </CardTitle>
        <CardDescription className="line-clamp-2 text-xs">
          {bike.tagline}
        </CardDescription>
        <CardAction>
          <span
            className={`inline-flex items-center gap-1 rounded-full border border-[var(--border-hud)] bg-[var(--bg-obsidian)] px-2.5 py-1 font-mono text-[10px] ${
              isEv ? "text-[var(--yamaha-blue)]" : "text-[var(--text-secondary)]"
            }`}
          >
            {isEv ? <Zap className="h-3 w-3" aria-hidden="true" /> : null}
            {bike.badgeStat}
          </span>
        </CardAction>
      </CardHeader>

      <CardContent className="mt-auto">
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {bike.colors.map((c, idx) => (
              <button
                key={c.name}
                type="button"
                onClick={() => setColorIdx(idx)}
                aria-label={`${bike.name} in ${c.name}`}
                title={c.name}
                className={`h-5 w-5 rounded-full border transition ${
                  idx === colorIdx
                    ? "scale-110 border-[var(--text-primary)] ring-2 ring-[var(--text-primary)]/25"
                    : "border-white/25 hover:scale-105"
                }`}
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
          <span className="shrink-0 font-mono text-[10px] text-[var(--text-muted)]">
            {bike.colors.length}{" "}
            {bike.colors.length === 1 ? "finish" : "finishes"}
          </span>
        </div>
        <p className="mt-2 truncate font-mono text-[11px] text-[var(--text-secondary)]">
          {activeColor.name}
        </p>
      </CardContent>

      <CardFooter className="border-[var(--border-hud)]">
        <StarBorder
          as={Link}
          href={podiumHref}
          theme={theme}
          color="#3b82f6"
          trailColor="#0033ff"
          duration={4.2}
          thickness={1.15}
          radius={10}
          glow={0.55}
          hover="lap"
          clickPulse
          className="w-full py-2.5 text-xs font-semibold uppercase tracking-wider"
        >
          Enter Podium
          <ArrowUpRight className="h-3.5 w-3.5" />
        </StarBorder>
      </CardFooter>
    </Card>
  );
}
