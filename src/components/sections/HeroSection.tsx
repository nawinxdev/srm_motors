"use client";

import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Play, SkipForward, Volume2, VolumeX } from "lucide-react";
import { getHeroBikes } from "@/data/bikes";
import { useTheme } from "@/components/layout/ThemeContext";

const ShowroomStage = dynamic(
  () => import("@/components/three/ShowroomStage"),
  {
    ssr: false,
    loading: () => (
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,51,255,0.14)_0%,transparent_70%)]"
        aria-hidden="true"
      />
    ),
  }
);

export default function HeroSection() {
  const { theme } = useTheme();
  const heroBikes = getHeroBikes();

  // Default to Pearl White on Yamaha R2
  const whiteIdx = Math.max(
    0,
    heroBikes[0].colors.findIndex((c) => c.name.toLowerCase().includes("white"))
  );

  const [showIntro, setShowIntro] = useState(true);
  const [muted, setMuted] = useState(true);
  const [bikeIndex, setBikeIndex] = useState(0);
  const [colorIndex, setColorIndex] = useState(whiteIdx);
  const videoRef = useRef<HTMLVideoElement>(null);

  const activeBike = heroBikes[bikeIndex] ?? heroBikes[0];
  const activeColor = activeBike.colors[colorIndex] ?? activeBike.colors[0];

  const handleSelectBike = (idx: number) => {
    setBikeIndex(idx);
    setColorIndex(idx === 0 ? whiteIdx : 0);
  };

  const handleToggleMute = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
      if (!nextMuted && videoRef.current.paused) {
        videoRef.current.play().catch(() => {});
      }
    }
  };

  const handleReplayIntro = () => {
    setShowIntro(true);
    requestAnimationFrame(() => {
      if (videoRef.current) {
        videoRef.current.currentTime = 0;
        videoRef.current.muted = muted;
        videoRef.current.play().catch(() => {});
      }
    });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-between overflow-hidden bg-[var(--bg-obsidian)] px-4 pt-24 pb-8 transition-colors duration-300 sm:px-6 lg:px-8"
    >
      {/* Fullscreen Pure Cinematic Video Intro -> Seamless Crossfade into 3D Showroom */}
      <AnimatePresence>
        {showIntro && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 z-30 flex items-center justify-center bg-black"
          >
            <video
              ref={videoRef}
              src="/videos/r2-hero-intro.mp4"
              poster="/videos/r2-hero-poster.jpg"
              autoPlay
              muted={muted}
              playsInline
              preload="auto"
              onEnded={() => setShowIntro(false)}
              onError={() => setShowIntro(false)}
              className="h-full w-full object-cover"
            />

            {/* Sleek Bottom-Right Controls: Unmute Sound + Skip */}
            <div className="absolute right-6 bottom-6 flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleToggleMute}
                aria-label={muted ? "Unmute sound" : "Mute sound"}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/60 px-4 py-2 font-mono text-xs text-white backdrop-blur-md transition hover:border-[#00E5FF]"
              >
                {muted ? (
                  <>
                    <VolumeX className="h-3.5 w-3.5 text-[#00E5FF]" />
                    Unmute Sound
                  </>
                ) : (
                  <>
                    <Volume2 className="h-3.5 w-3.5 text-[#00E5FF]" />
                    Sound On
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setShowIntro(false)}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/55 px-4 py-2 font-mono text-xs text-white/85 backdrop-blur-md transition hover:border-[#00E5FF] hover:text-white"
              >
                Skip
                <SkipForward className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Live Blender-sculpted 3D Showroom Stage (.glb) */}
      <ShowroomStage accentHex={activeColor.hex} theme={theme} />

      {/* Subtle radial edge vignette */}
      <div
        className={`pointer-events-none absolute inset-0 z-[1] ${
          theme === "light"
            ? "bg-[radial-gradient(circle_at_50%_52%,transparent_30%,rgba(245,247,250,0.85)_88%)]"
            : "bg-[radial-gradient(circle_at_50%_52%,transparent_28%,rgba(5,7,11,0.84)_88%)]"
        }`}
        aria-hidden="true"
      />

      {/* Top Minimal Header */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="inline-flex rounded-full border border-[var(--border-hud)] bg-[var(--bg-glass)] p-1 backdrop-blur-md">
          {heroBikes.map((bike, idx) => {
            const active = idx === bikeIndex;
            return (
              <button
                key={bike.slug}
                type="button"
                onClick={() => handleSelectBike(idx)}
                className={`rounded-full px-4 py-1 font-mono text-xs font-semibold transition ${
                  active
                    ? "bg-[#0033FF] text-white shadow-[0_0_16px_rgba(0,51,255,0.5)]"
                    : "text-slate-400 hover:text-[var(--text-primary)]"
                }`}
              >
                {bike.code}
              </button>
            );
          })}
        </div>

        <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-6xl">
          {activeBike.name}
        </h1>
        <p className="mt-2 max-w-md text-sm text-[var(--text-secondary)] sm:text-base">
          {activeBike.tagline}
        </p>
      </div>

      {/* Centered Yamaha R2 Bike perched on the Blender 3D Podium */}
      <div className="relative z-10 my-auto w-full max-w-3xl">
        <div className="relative mx-auto aspect-[16/9] w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeBike.slug}-${activeColor.name}`}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative h-full w-full"
            >
              {activeColor.image && (
                <Image
                  src={activeColor.image}
                  alt={`${activeBike.name} in ${activeColor.name}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 768px"
                  className="object-contain drop-shadow-[0_28px_36px_rgba(0,0,0,0.85)]"
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Minimal Color Swatches, Replay & Scroll Cue */}
      <div className="relative z-10 flex flex-col items-center gap-4">
        <div className="glass-hud flex items-center gap-3.5 rounded-full px-5 py-2.5">
          <div className="flex items-center gap-2.5">
            {activeBike.colors.map((color, idx) => {
              const selected = idx === colorIndex;
              return (
                <button
                  key={color.name}
                  type="button"
                  onClick={() => setColorIndex(idx)}
                  aria-label={`Select ${color.name}`}
                  title={color.name}
                  className={`h-6 w-6 rounded-full border transition-transform ${
                    selected
                      ? "scale-115 border-[#00E5FF] ring-2 ring-[#00E5FF]/45"
                      : "border-white/30 hover:scale-105"
                  }`}
                  style={{ backgroundColor: color.hex }}
                />
              );
            })}
          </div>
          <span className="h-4 w-px bg-[var(--border-hud)]" />
          <span className="font-mono text-xs text-[var(--text-primary)]">
            {activeColor.name}
          </span>
          <span className="hidden h-4 w-px bg-[var(--border-hud)] sm:inline-block" />
          <Link
            href={`/bikes/${activeBike.slug}`}
            className="hidden text-xs font-semibold text-[#00E5FF] transition hover:underline sm:inline-block"
          >
            Specs
          </Link>
          <span className="h-4 w-px bg-[var(--border-hud)]" />
          <button
            type="button"
            onClick={handleReplayIntro}
            title="Replay intro video"
            aria-label="Replay intro video"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-secondary)] transition hover:text-[#00E5FF]"
          >
            <Play className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Replay</span>
          </button>
        </div>

        <a
          href="#lineup"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-secondary)] transition hover:text-[#00E5FF]"
        >
          Explore Lineup
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
