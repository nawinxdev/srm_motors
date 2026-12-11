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
    subject: `On-Road Price & Finance Quote — ${selectedBike.name}`,
    body: [
      `Hello ${SHOWROOM.brand} Team,`,
      "",
      `Please share the latest on-road price breakdown, available finance plans, and delivery timeline for the ${selectedBike.name} (${selectedBike.code}).`,
      "",
      "Thank you.",
    ].join("\n"),
  });

  return (
    <section
      id="quote"
      className="relative border-t border-white/10 bg-[#05070B] py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="glass-hud hud-corners rounded-3xl p-8 sm:p-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-[#00E5FF]">
                <FileText className="h-4 w-4" />
                TAILORED SHOWROOM QUOTE
              </div>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Request on-road price & finance options
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
                Pick any Yamaha model below and email our sales desk directly
                for the latest on-road quote, exchange valuation, and customized
                finance plans.
              </p>
            </div>

            <div className="space-y-4 lg:col-span-5">
              <div>
                <label
                  htmlFor="quote-bike"
                  className="block text-xs font-medium text-slate-300"
                >
                  Select Yamaha Model
                </label>
                <select
                  id="quote-bike"
                  value={selectedSlug}
                  onChange={(e) => setSelectedSlug(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-white/15 bg-[#0B0F17] px-4 py-3 text-sm text-white outline-none focus:border-[#00E5FF]"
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
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0033FF] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(0,51,255,0.45)] transition hover:bg-[#1D4ED8]"
              >
                <Mail className="h-4 w-4" />
                Email Sales for Quote
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
