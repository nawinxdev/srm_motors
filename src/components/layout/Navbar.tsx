"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, CalendarCheck, Wrench } from "lucide-react";
import { SHOWROOM } from "@/config/showroom";
import { useBooking } from "@/components/modals/BookingContext";

interface NavbarProps {
  onBookTestRide?: () => void;
  onBookService?: () => void;
}

const NAV_LINKS = [
  { label: "Lineup", href: "/#lineup" },
  { label: "Telemetry", href: "/#telemetry" },
  { label: "About", href: "/#about" },
  { label: "Service", href: "/#service" },
  { label: "EMI", href: "/#emi" },
];

export default function Navbar({ onBookTestRide, onBookService }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openTestRide, openService } = useBooking();
  const handleTestRide = () => (onBookTestRide ? onBookTestRide() : openTestRide());
  const handleService = () => (onBookService ? onBookService() : openService());

  return (
    <header className="fixed top-0 right-0 left-0 z-50 border-b border-white/10 bg-[#05070B]/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0033FF] font-display text-sm font-extrabold tracking-tight text-white shadow-[0_0_20px_rgba(0,51,255,0.55)] transition-transform group-hover:scale-105">
            SRM
          </div>
          <div className="leading-tight">
            <span className="block font-display text-sm font-bold tracking-wide text-white">
              {SHOWROOM.brand}
            </span>
            <span className="block font-mono text-[10px] tracking-widest text-[#00E5FF]">
              YAMAHA BLUE SQUARE
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Main">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-300 transition-colors hover:text-[#00E5FF]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={handleService}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:border-[#00E5FF]/50 hover:text-white"
          >
            <Wrench className="h-3.5 w-3.5 text-[#00E5FF]" />
            Book Service
          </button>
          <button
            type="button"
            onClick={handleTestRide}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0033FF] px-4 py-2 text-xs font-semibold text-white shadow-[0_0_24px_rgba(0,51,255,0.45)] transition hover:bg-[#1D4ED8]"
          >
            <CalendarCheck className="h-3.5 w-3.5" />
            Book Test Ride
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-slate-200 md:hidden"
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#05070B]/95 px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 hover:bg-white/5"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  handleService();
                }}
                className="rounded-lg border border-white/15 bg-white/5 py-2.5 text-xs font-semibold text-white"
              >
                Book Service
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  handleTestRide();
                }}
                className="rounded-lg bg-[#0033FF] py-2.5 text-xs font-semibold text-white"
              >
                Book Test Ride
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
