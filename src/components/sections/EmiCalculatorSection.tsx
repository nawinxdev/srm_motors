"use client";

import { useState } from "react";
import { Mail, FileText } from "lucide-react";
import { BIKES } from "@/data/bikes";
import { SHOWROOM } from "@/config/showroom";
import { buildMailtoUrl } from "@/config/mail";

export default function EmiCalculatorSection() {
  const [selectedSlug, setSelectedSlug] = useState(BIKES[0].slug);
  const selectedBike =
    BIKES.find((b) => b.slug === selectedSlug) ?? BIKES[0];

  const quoteMailto = buildMailtoUrl({
    to: SHOWROOM.contact.salesEmail,
    subject: `Showroom Inquiry & Finance Options — ${selectedBike.name}`,
    body: [
      `Hello ${SHOWROOM.brand} Team,`,
      "",
      `Please share full availability, finance plans, and delivery timeline for the ${selectedBike.name} (${selectedBike.code}).`,
      "",
      "Thank you.",
    ].join("\n"),
  });

  return (
    <section
      id="quote"
      className="relative border-t border-[var(--border-hud)] bg-[var(--bg-surface)]/55 py-24 backdrop-blur-[2px] transition-colors duration-300"
    >
      <div className="mx-auto max-w-5xl px-6 sm:px-10 lg:px-16">
        <div className="glass-hud rounded-3xl p-8 sm:p-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-[var(--text-muted)] uppercase">
                <FileText className="h-3.5 w-3.5" />
                Direct Showroom Desk
              </div>
              <h2 className="mt-3 font-condensed text-4xl font-bold tracking-tight text-[var(--text-primary)] uppercase sm:text-5xl">
                Request Availability & Finance Options
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                Pick any Yamaha model below and email our sales desk directly
                for color availability, exchange valuation, and customized
                finance options.
              </p>
            </div>

            <div className="space-y-4 lg:col-span-5">
              <div>
                <label
                  htmlFor="quote-bike"
                  className="block font-mono text-[11px] tracking-wider text-[var(--text-secondary)] uppercase"
                >
                  Select Yamaha Model
                </label>
                <select
                  id="quote-bike"
                  value={selectedSlug}
                  onChange={(e) => setSelectedSlug(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-[var(--border-hud)] bg-[var(--bg-obsidian)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--border-active)]"
                >
                  {BIKES.map((b) => (
                    <option key={b.slug} value={b.slug}>
                      {b.name} ({b.category})
                    </option>
                  ))}
                </select>
              </div>

              <a
                href={quoteMailto}
                className="btn-editorial inline-flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3.5 text-xs font-semibold uppercase tracking-wider"
              >
                <Mail className="h-4 w-4" />
                Email Sales Desk
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
