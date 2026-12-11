"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { CheckCircle2, Mail, Send, X } from "lucide-react";
import { SHOWROOM } from "@/config/showroom";
import { buildMailtoUrl } from "@/config/mail";
import { useTheme } from "@/components/layout/ThemeContext";
import StarBorder from "@/components/ui/StarBorder";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface ContactModalContextValue {
  openContact: (subjectModel?: string) => void;
}

const ContactModalContext = createContext<ContactModalContextValue>({
  openContact: () => {},
});

export function useContactModal() {
  return useContext(ContactModalContext);
}

export function ContactModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { theme } = useTheme();
  const [open, setOpen] = useState(false);
  const [subjectModel, setSubjectModel] = useState<string | undefined>();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const openContact = useCallback((model?: string) => {
    setSubjectModel(model);
    setSubmitted(false);
    setOpen(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleResetClose = () => {
    setName("");
    setEmail("");
    setPhone("");
    setSubmitted(false);
    setOpen(false);
  };

  const mailtoHref = buildMailtoUrl({
    to: SHOWROOM.contact.salesEmail,
    subject: subjectModel
      ? `Showroom Inquiry — ${subjectModel}`
      : `Showroom Inquiry — ${name || SHOWROOM.brand}`,
    body: [
      `Hello ${SHOWROOM.brand} Team,`,
      "",
      ...(subjectModel ? [`Model: ${subjectModel}`] : []),
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      "",
      "Please get in touch regarding Yamaha models and showroom offers.",
    ].join("\n"),
  });

  return (
    <ContactModalContext.Provider value={{ openContact }}>
      {children}

      {open ? (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Contact SRM Motors"
          onClick={() => setOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md"
          >
            <Card className="rounded-2xl shadow-2xl [--card-spacing:--spacing(6)]">
              <CardHeader>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <CardTitle className="font-condensed text-2xl font-bold tracking-wide text-[var(--text-primary)] uppercase">
                      Contact Us
                    </CardTitle>
                    <CardDescription className="mt-1 text-xs">
                      {subjectModel
                        ? `Share your details for ${subjectModel} and our showroom team will reach out shortly.`
                        : "Share your details and our Yamaha showroom team will reach out shortly."}
                    </CardDescription>
                  </div>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close contact dialog"
                    className="rounded-lg border border-[var(--border-hud)] bg-[var(--bg-obsidian)] p-2 text-[var(--text-secondary)] transition hover:border-[var(--border-active)] hover:text-[var(--text-primary)]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </CardHeader>

              {submitted ? (
                <>
                  <CardContent className="space-y-3 py-2 text-center">
                    <CheckCircle2 className="mx-auto h-10 w-10 text-[var(--yamaha-blue)]" />
                    <h3 className="font-condensed text-2xl font-bold text-[var(--text-primary)] uppercase">
                      Thank You, {name}
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)]">
                      We&apos;ve received your inquiry ({phone} · {email}). Our
                      sales advisor will contact you soon.
                    </p>
                  </CardContent>
                  <CardFooter className="flex flex-col gap-2.5 border-[var(--border-hud)]">
                    <StarBorder
                      as="a"
                      href={mailtoHref}
                      theme={theme}
                      color="#3b82f6"
                      trailColor="#0033ff"
                      duration={4}
                      thickness={1.25}
                      radius={10}
                      glow={0.65}
                      hover="lap"
                      clickPulse
                      className="w-full py-2.5 text-xs font-semibold uppercase tracking-wider"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Send via Email App
                    </StarBorder>
                    <button
                      type="button"
                      onClick={handleResetClose}
                      className="w-full rounded-lg border border-[var(--border-hud)] bg-[var(--bg-obsidian)] py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)] transition hover:border-[var(--border-active)]"
                    >
                      Done
                    </button>
                  </CardFooter>
                </>
              ) : (
                <form onSubmit={handleSubmit}>
                  <CardContent className="space-y-4">
                    <div>
                      <label
                        htmlFor="global-contact-name"
                        className="block font-mono text-[11px] tracking-wider text-[var(--text-secondary)] uppercase"
                      >
                        Name
                      </label>
                      <input
                        id="global-contact-name"
                        required
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="mt-1.5 w-full rounded-xl border border-[var(--border-hud)] bg-[var(--bg-obsidian)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none transition focus:border-[var(--border-active)]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="global-contact-email"
                        className="block font-mono text-[11px] tracking-wider text-[var(--text-secondary)] uppercase"
                      >
                        Email
                      </label>
                      <input
                        id="global-contact-email"
                        required
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-xl border border-[var(--border-hud)] bg-[var(--bg-obsidian)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none transition focus:border-[var(--border-active)]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="global-contact-phone"
                        className="block font-mono text-[11px] tracking-wider text-[var(--text-secondary)] uppercase"
                      >
                        Phone Number
                      </label>
                      <input
                        id="global-contact-phone"
                        required
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="078259 14040"
                        className="mt-1.5 w-full rounded-xl border border-[var(--border-hud)] bg-[var(--bg-obsidian)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none transition focus:border-[var(--border-active)]"
                      />
                    </div>
                  </CardContent>

                  <CardFooter className="mt-5 border-[var(--border-hud)]">
                    <StarBorder
                      type="submit"
                      theme={theme}
                      color="#3b82f6"
                      trailColor="#0033ff"
                      duration={4}
                      thickness={1.25}
                      radius={10}
                      glow={0.65}
                      hover="lap"
                      clickPulse
                      className="w-full py-2.5 text-xs font-semibold uppercase tracking-wider"
                    >
                      <Send className="h-3.5 w-3.5" />
                      Submit
                    </StarBorder>
                  </CardFooter>
                </form>
              )}
            </Card>
          </div>
        </div>
      ) : null}
    </ContactModalContext.Provider>
  );
}
