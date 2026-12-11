"use client";

import { useMemo, useState } from "react";
import { Mail, Calculator } from "lucide-react";
import { BIKES, formatInr } from "@/data/bikes";
import { calculateEmi } from "@/lib/emi";
import { SHOWROOM } from "@/config/showroom";
import { buildMailtoUrl } from "@/config/mail";

const TENURES = [12, 24, 36, 48, 60];

export default function EmiCalculatorSection() {
  const [selectedSlug, setSelectedSlug] = useState(BIKES[0].slug);
  const [downPercent, setDownPercent] = useState(20);
  const [rate, setRate] = useState(9.99);
  const [months, setMonths] = useState(36);

  const selectedBike = useMemo(
    () => BIKES.find((b) => b.slug === selectedSlug) ?? BIKES[0],
    [selectedSlug]
  );

  const downPayment = Math.round(
    (selectedBike.exShowroomPrice * downPercent) / 100
  );

  const emi = useMemo(
    () =>
      calculateEmi(selectedBike.exShowroomPrice, downPayment, rate, months),
    [selectedBike.exShowroomPrice, downPayment, rate, months]
  );

  const quoteMailto = buildMailtoUrl({
    to: SHOWROOM.contact.salesEmail,
    subject: `Finance Quote Request — ${selectedBike.name}`,
    body: [
      `Hello ${SHOWROOM.brand} Team,`,
      "",
      `I would like an on-road finance quote for the ${selectedBike.name}:`,
      `- Ex-showroom Price: ${formatInr(selectedBike.exShowroomPrice)}`,
      `- Down Payment (${downPercent}%): ${formatInr(downPayment)}`,
      `- Tenure: ${months} months @ ${rate}% p.a.`,
      `- Estimated Monthly EMI: ${formatInr(emi.monthlyEmi)}`,
      "",
      "Please share the full on-road breakdown and required documents.",
    ].join("\n"),
  });

  return (
    <section
      id="emi"
      className="relative border-t border-white/10 bg-[#05070B] py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Instant EMI & finance estimator
          </h2>
          <p className="mt-3 text-base text-slate-400">
            Configure your down payment and tenure for any Yamaha model, then
            request a tailored on-road quote via email.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Controls */}
          <div className="glass-hud rounded-2xl p-6 sm:p-8 lg:col-span-7">
            {/* Bike Selector */}
            <div>
              <label
                htmlFor="emi-bike"
                className="block text-xs font-medium text-slate-300"
              >
                Select Yamaha Model
              </label>
              <select
                id="emi-bike"
                value={selectedSlug}
                onChange={(e) => setSelectedSlug(e.target.value)}
                className="mt-2 w-full rounded-xl border border-white/15 bg-[#0B0F17] px-4 py-3 text-sm text-white outline-none focus:border-[#00E5FF]"
              >
                {BIKES.map((b) => (
                  <option key={b.slug} value={b.slug}>
                    {b.name} — {formatInr(b.exShowroomPrice)}
                  </option>
                ))}
              </select>
            </div>

            {/* Down Payment Slider */}
            <div className="mt-6">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300">
                  Down Payment ({downPercent}%)
                </span>
                <span className="font-mono font-semibold text-[#00E5FF]">
                  {formatInr(downPayment)}
                </span>
              </div>
              <input
                type="range"
                min={10}
                max={60}
                step={5}
                value={downPercent}
                onChange={(e) => setDownPercent(Number(e.target.value))}
                className="mt-2.5 w-full accent-[#0033FF]"
              />
            </div>

            {/* Interest Rate Slider */}
            <div className="mt-6">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300">Interest Rate (p.a.)</span>
                <span className="font-mono font-semibold text-[#00E5FF]">
                  {rate.toFixed(2)}%
                </span>
              </div>
              <input
                type="range"
                min={7.5}
                max={15}
                step={0.25}
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="mt-2.5 w-full accent-[#0033FF]"
              />
            </div>

            {/* Tenure Pills */}
            <div className="mt-6">
              <span className="block text-xs text-slate-300">
                Loan Tenure (Months)
              </span>
              <div className="mt-2.5 flex flex-wrap gap-2.5">
                {TENURES.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setMonths(t)}
                    className={`rounded-xl px-4 py-2 font-mono text-xs font-semibold transition ${
                      months === t
                        ? "bg-[#0033FF] text-white shadow-[0_0_16px_rgba(0,51,255,0.45)]"
                        : "border border-white/15 bg-white/5 text-slate-300 hover:border-white/30"
                    }`}
                  >
                    {t} mo
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Live Readout Card */}
          <div className="glass-hud hud-corners flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#00E5FF]">
                <Calculator className="h-4 w-4" />
                <span className="font-mono">ESTIMATED MONTHLY EMI</span>
              </div>
              <p className="mt-3 font-mono text-4xl font-bold text-white sm:text-5xl">
                {formatInr(emi.monthlyEmi)}
                <span className="text-base font-normal text-slate-400">
                  /mo
                </span>
              </p>

              {/* Visual Principal vs Interest Bar */}
              <div className="mt-6">
                <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="bg-[#0033FF] transition-all duration-300"
                    style={{ width: `${emi.principalPercent}%` }}
                  />
                  <div
                    className="bg-[#00E5FF] transition-all duration-300"
                    style={{ width: `${100 - emi.principalPercent}%` }}
                  />
                </div>
                <div className="mt-2 flex justify-between font-mono text-[11px] text-slate-400">
                  <span>Principal ({emi.principalPercent}%)</span>
                  <span>Interest ({100 - emi.principalPercent}%)</span>
                </div>
              </div>

              <dl className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-slate-400">Loan Principal</dt>
                  <dd className="font-mono text-white">
                    {formatInr(emi.principal)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-400">Total Interest</dt>
                  <dd className="font-mono text-white">
                    {formatInr(emi.totalInterest)}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-white/10 pt-3">
                  <dt className="font-semibold text-slate-200">
                    Total Amount Payable
                  </dt>
                  <dd className="font-mono font-bold text-[#00E5FF]">
                    {formatInr(emi.totalPayable)}
                  </dd>
                </div>
              </dl>
            </div>

            <a
              href={quoteMailto}
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0033FF] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(0,51,255,0.45)] transition hover:bg-[#1D4ED8]"
            >
              <Mail className="h-4 w-4" />
              Email Finance Quote
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
