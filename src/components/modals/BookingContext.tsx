"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { X, CheckCircle2, Mail, Wrench } from "lucide-react";
import { BIKES } from "@/data/bikes";
import { buildMailtoUrl } from "@/config/mail";
import { useTheme } from "@/components/layout/ThemeContext";
import StarBorder from "@/components/ui/StarBorder";
import { Card, CardContent } from "@/components/ui/card";

interface BookingContextValue {
  openService: (packageName?: string) => void;
}

const BookingContext = createContext<BookingContextValue>({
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
  const { theme } = useTheme();
  const [open, setOpen] = useState(false);
  const [bikeModel, setBikeModel] = useState(BIKES[0].name);
  const [servicePackage, setServicePackage] = useState(
    "Full Synthetic Periodic Care"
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

  const openService = useCallback((packageName?: string) => {
    setError(null);
    setConfirmation(null);
    setBikeModel(BIKES[0].name);
    setServicePackage(packageName || "Full Synthetic Periodic Care");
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
          type: "service",
          name,
          email,
          phone,
          bikeModel,
          colorOrPackage: servicePackage,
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
    <BookingContext.Provider value={{ openService }}>
      {children}

      {open && (
        <div
          className="fixed inset-0 z-[60] flex justify-end bg-black/70 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Schedule Yamaha Service"
        >
          <div className="relative flex h-full w-full max-w-md flex-col overflow-y-auto border-l border-[var(--border-hud)] bg-[var(--bg-carbon)] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[var(--border-hud)] pb-4">
              <div className="flex items-center gap-2.5">
                <Wrench className="h-5 w-5 text-[var(--text-primary)]" />
                <h2 className="font-condensed text-2xl font-bold tracking-wide text-[var(--text-primary)] uppercase">
                  Schedule Service Bay
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close service drawer"
                className="rounded-lg border border-[var(--border-hud)] p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {confirmation ? (
              <div className="mt-8 space-y-6">
                <Card className="[--card-spacing:--spacing(6)]">
                  <CardContent className="text-center">
                    <CheckCircle2 className="mx-auto h-10 w-10 text-[var(--text-primary)]" />
                    <h3 className="mt-4 font-condensed text-2xl font-bold text-[var(--text-primary)] uppercase">
                      Service Request Registered
                    </h3>
                    <p className="mt-1 font-mono text-sm text-[var(--text-secondary)]">
                      Ref: {confirmation.referenceId}
                    </p>
                    <p className="mt-3 text-sm text-[var(--text-secondary)]">
                      {confirmation.mailDelivered
                        ? "Your request has been emailed directly to the SRM Motors service desk."
                        : "Mail credentials are not yet configured on the server. Use the button below to open your email app with all details pre-filled."}
                    </p>
                  </CardContent>
                </Card>

                <StarBorder
                  as="a"
                  href={buildMailtoUrl({
                    to: confirmation.recipientEmail,
                    subject: confirmation.subject,
                    body: confirmation.textBody,
                  })}
                  theme={theme}
                  color="#3b82f6"
                  trailColor="#0033ff"
                  duration={4}
                  thickness={1.25}
                  radius={10}
                  glow={0.65}
                  hover="lap"
                  clickPulse
                  className="w-full text-xs font-semibold uppercase tracking-wider"
                >
                  <Mail className="h-4 w-4" />
                  Send via Email App
                </StarBorder>

                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="w-full rounded-lg border border-[var(--border-hud)] bg-[var(--bg-surface)] py-3 text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[var(--text-secondary)]">
                    Full Name
                  </label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="mt-1.5 w-full rounded-xl border border-[var(--border-hud)] bg-[var(--bg-obsidian)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--border-active)]"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium text-[var(--text-secondary)]">
                      Email Address
                    </label>
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-xl border border-[var(--border-hud)] bg-[var(--bg-obsidian)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--border-active)]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[var(--text-secondary)]">
                      Mobile Number
                    </label>
                    <input
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98400 00000"
                      className="mt-1.5 w-full rounded-xl border border-[var(--border-hud)] bg-[var(--bg-obsidian)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--border-active)]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[var(--text-secondary)]">
                    Yamaha Model
                  </label>
                  <select
                    value={bikeModel}
                    onChange={(e) => setBikeModel(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[var(--border-hud)] bg-[var(--bg-obsidian)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--border-active)]"
                  >
                    {BIKES.map((b) => (
                      <option key={b.slug} value={b.name}>
                        {b.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[var(--text-secondary)]">
                    Service Package
                  </label>
                  <input
                    type="text"
                    value={servicePackage}
                    onChange={(e) => setServicePackage(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[var(--border-hud)] bg-[var(--bg-obsidian)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--border-active)]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[var(--text-secondary)]">
                    Preferred Date
                  </label>
                  <input
                    required
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[var(--border-hud)] bg-[var(--bg-obsidian)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--border-active)]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[var(--text-secondary)]">
                    Additional Notes (optional)
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Registration number, pickup/drop request..."
                    className="mt-1.5 w-full rounded-xl border border-[var(--border-hud)] bg-[var(--bg-obsidian)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--border-active)]"
                  />
                </div>

                {error && (
                  <p className="rounded-lg border border-red-500/35 bg-red-500/10 px-3 py-2 text-xs text-red-400">
                    {error}
                  </p>
                )}

                <StarBorder
                  type="submit"
                  disabled={submitting}
                  theme={theme}
                  color="#3b82f6"
                  trailColor="#0033ff"
                  duration={4}
                  thickness={1.25}
                  radius={10}
                  glow={0.65}
                  hover="lap"
                  clickPulse
                  className="mt-2 w-full text-xs font-semibold uppercase tracking-wider"
                >
                  <Mail className="h-4 w-4" />
                  {submitting ? "Submitting..." : "Confirm Service Slot"}
                </StarBorder>
              </form>
            )}
          </div>
        </div>
      )}
    </BookingContext.Provider>
  );
}
