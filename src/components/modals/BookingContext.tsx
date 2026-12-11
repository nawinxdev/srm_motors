"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { X, CheckCircle2, Mail, CalendarCheck, Wrench } from "lucide-react";
import { BIKES, type BikeModel } from "@/data/bikes";
import { buildMailtoUrl } from "@/config/mail";

type DrawerMode = "test-ride" | "service";

interface BookingContextValue {
  openTestRide: (bike?: BikeModel, colorName?: string) => void;
  openService: (packageName?: string) => void;
}

const BookingContext = createContext<BookingContextValue>({
  openTestRide: () => {},
  openService: () => {},
});

export function useBooking() {
  return useContext(BookingContext);
}

interface ConfirmationState {
  referenceId: string;
  mailDelivered: boolean;
  recipientEmail: string;
  subject: string;
  textBody: string;
}

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<DrawerMode>("test-ride");
  const [bikeModel, setBikeModel] = useState(BIKES[0].name);
  const [colorOrPackage, setColorOrPackage] = useState(
    BIKES[0].colors[0].name
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<ConfirmationState | null>(
    null
  );

  const resetFeedback = () => {
    setError(null);
    setConfirmation(null);
  };

  const openTestRide = useCallback((bike?: BikeModel, colorName?: string) => {
    resetFeedback();
    setMode("test-ride");
    setBikeModel(bike ? bike.name : BIKES[0].name);
    setColorOrPackage(
      colorName || (bike ? bike.colors[0].name : BIKES[0].colors[0].name)
    );
    setOpen(true);
  }, []);

  const openService = useCallback((packageName?: string) => {
    resetFeedback();
    setMode("service");
    setBikeModel(BIKES[0].name);
    setColorOrPackage(packageName || "Full Synthetic Periodic Care");
    setOpen(true);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: mode,
          name,
          email,
          phone,
          bikeModel,
          colorOrPackage,
          preferredDate,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Please check all required fields.");
      } else {
        setConfirmation(data);
      }
    } catch {
      setError("Network error while submitting. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <BookingContext.Provider value={{ openTestRide, openService }}>
      {children}

      {open && (
        <div
          className="fixed inset-0 z-[60] flex justify-end bg-black/70 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={
            mode === "test-ride" ? "Book a Test Ride" : "Book Yamaha Service"
          }
        >
          <div className="relative flex h-full w-full max-w-md flex-col overflow-y-auto border-l border-white/15 bg-[#090D16] p-6 shadow-2xl">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2.5">
                {mode === "test-ride" ? (
                  <CalendarCheck className="h-5 w-5 text-[#00E5FF]" />
                ) : (
                  <Wrench className="h-5 w-5 text-[#00E5FF]" />
                )}
                <h2 className="font-display text-xl font-bold text-white">
                  {mode === "test-ride"
                    ? "Book a Test Ride"
                    : "Schedule Service Bay"}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close booking drawer"
                className="rounded-lg border border-white/15 p-2 text-slate-300 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {confirmation ? (
              <div className="mt-8 space-y-6">
                <div className="glass-hud hud-corners rounded-2xl p-6 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#00E5FF]" />
                  <h3 className="mt-4 font-display text-xl font-bold text-white">
                    Booking Registered
                  </h3>
                  <p className="mt-1 font-mono text-sm text-[#00E5FF]">
                    Ref: {confirmation.referenceId}
                  </p>
                  <p className="mt-3 text-sm text-slate-300">
                    {confirmation.mailDelivered
                      ? "Your request has been emailed directly to the SRM Motors team."
                      : "Mail credentials are not yet configured on the server. Use the button below to open your email app with all details pre-filled."}
                  </p>
                </div>

                <a
                  href={buildMailtoUrl({
                    to: confirmation.recipientEmail,
                    subject: confirmation.subject,
                    body: confirmation.textBody,
                  })}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0033FF] py-3.5 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
                >
                  <Mail className="h-4 w-4" />
                  Send via Email App
                </a>

                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="w-full rounded-xl border border-white/15 bg-white/5 py-3 text-sm font-semibold text-slate-200 hover:bg-white/10"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    Full Name
                  </label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#05070B] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#00E5FF]"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium text-slate-300">
                      Email Address
                    </label>
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#05070B] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#00E5FF]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300">
                      Mobile Number
                    </label>
                    <input
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98400 00000"
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#05070B] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#00E5FF]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    Yamaha Model
                  </label>
                  <select
                    value={bikeModel}
                    onChange={(e) => setBikeModel(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#05070B] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#00E5FF]"
                  >
                    {BIKES.map((b) => (
                      <option key={b.slug} value={b.name}>
                        {b.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    {mode === "test-ride"
                      ? "Preferred Color"
                      : "Service Package"}
                  </label>
                  <input
                    type="text"
                    value={colorOrPackage}
                    onChange={(e) => setColorOrPackage(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#05070B] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#00E5FF]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    Preferred Date
                  </label>
                  <input
                    required
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#05070B] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#00E5FF]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300">
                    Additional Notes (optional)
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={
                      mode === "test-ride"
                        ? "Preferred time slot or finance question..."
                        : "Registration number, pickup/drop request..."
                    }
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#05070B] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#00E5FF]"
                  />
                </div>

                {error && (
                  <p className="rounded-lg border border-red-500/35 bg-red-500/10 px-3 py-2 text-xs text-red-300">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0033FF] py-3.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(0,51,255,0.45)] transition hover:bg-[#1D4ED8] disabled:opacity-60"
                >
                  <Mail className="h-4 w-4" />
                  {submitting
                    ? "Submitting..."
                    : mode === "test-ride"
                      ? "Confirm Test Ride"
                      : "Confirm Service Slot"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </BookingContext.Provider>
  );
}
