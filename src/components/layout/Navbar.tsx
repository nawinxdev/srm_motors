"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useTheme } from "@/components/layout/ThemeContext";

const MENU_LINKS = [
  { label: "Hero", href: "/#hero" },
  { label: "Explore Bikes", href: "/#lineup" },
  { label: "Telemetry", href: "/#telemetry" },
  { label: "About SRM Motors", href: "/#about" },
  { label: "Service Center", href: "/#service" },
  { label: "Request Quote", href: "/#quote" },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 right-0 left-0 z-50 bg-transparent">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 sm:px-10">
        {/* Clean Text-Only Brand */}
        <Link
          href="/"
          className="font-condensed text-lg leading-none font-bold tracking-[0.22em] text-[var(--text-primary)] uppercase transition-opacity hover:opacity-80 sm:text-xl"
        >
          SRM MOTORS
        </Link>

        {/* Right Reference Controls: Pill Theme Switch + Compact Menu Pill */}
        <div className="flex items-center gap-3">
          {/* Pill Theme Toggle Switch (top-right -> bottom-left wave) */}
          <button
            type="button"
            onClick={toggleTheme}
            role="switch"
            aria-checked={theme === "dark"}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            className={`relative inline-flex h-8 w-14 items-center rounded-full border p-1 transition-colors duration-300 ${
              theme === "dark"
                ? "border-white/20 bg-white/10"
                : "border-slate-900/20 bg-slate-900/10"
            }`}
          >
            <span
              className={`h-5 w-5 rounded-full transition-all duration-300 ${
                theme === "dark"
                  ? "translate-x-6 bg-[#60A5FA] shadow-[0_0_14px_rgba(37,99,235,0.9)]"
                  : "translate-x-0 bg-[#0033FF] shadow-[0_0_10px_rgba(0,51,255,0.45)]"
              }`}
            />
          </button>

          {/* Compact Menu Pill */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[var(--border-hud)] bg-[var(--bg-glass)] px-3.5 text-xs font-medium text-[var(--text-primary)] backdrop-blur-md transition hover:border-[var(--text-primary)]/40"
          >
            {menuOpen ? (
              <X className="h-3.5 w-3.5" />
            ) : (
              <Menu className="h-3.5 w-3.5" />
            )}
            <span>Menu</span>
          </button>
        </div>
      </div>

      {/* Minimal Slide-Down Menu Overlay */}
      {menuOpen && (
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <nav
            aria-label="Site navigation"
            className="glass-hud ml-auto w-60 rounded-2xl p-3 shadow-2xl"
          >
            <ul className="space-y-1">
              {MENU_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-xl px-3.5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition hover:bg-white/10"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
