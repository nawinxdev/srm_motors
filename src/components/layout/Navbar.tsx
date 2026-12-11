"use client";

import Link from "next/link";
import { Moon, Sun, Volume2, VolumeX } from "lucide-react";
import { useTheme } from "@/components/layout/ThemeContext";
import { useSound } from "@/components/layout/SoundContext";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { muted, toggleMute } = useSound();

  return (
    <header className="fixed top-0 right-0 left-0 z-50 border-b border-[var(--border-hud)] bg-[var(--nav-bg)] backdrop-blur-xl transition-colors duration-300">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Clean text-only brand — no box logo, no nav links, no booking buttons */}
        <Link
          href="/"
          className="font-display text-lg font-extrabold tracking-[0.22em] text-[var(--text-primary)] transition-opacity hover:opacity-80 sm:text-xl"
        >
          SRM MOTORS
        </Link>

        {/* Right Controls: Sound Mute + Wave Theme Controller */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? "Unmute sound" : "Mute sound"}
            title={muted ? "Unmute sound" : "Mute sound"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-hud)] bg-[var(--bg-glass)] text-[var(--text-primary)] transition hover:border-[#00E5FF]/60 hover:text-[#00E5FF]"
          >
            {muted ? (
              <VolumeX className="h-4 w-4" />
            ) : (
              <Volume2 className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-[var(--border-hud)] bg-[var(--bg-glass)] px-3.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[#0033FF]/70"
          >
            {theme === "dark" ? (
              <>
                <Sun className="h-4 w-4 text-[#00E5FF]" />
                <span className="hidden sm:inline">Light</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-[#0033FF]" />
                <span className="hidden sm:inline">Dark</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
