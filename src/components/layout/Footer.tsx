import Link from "next/link";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { SHOWROOM } from "@/config/showroom";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-[var(--border-hud)] bg-[var(--bg-obsidian)]/70 py-16 text-[var(--text-secondary)] backdrop-blur-sm transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <div>
              <p className="font-condensed text-2xl font-bold tracking-[0.2em] text-[var(--text-primary)] uppercase">
                SRM MOTORS
              </p>
              <p className="mt-1 font-mono text-[11px] tracking-wider text-[var(--text-muted)] uppercase">
                {SHOWROOM.tagline}
              </p>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed">
              {SHOWROOM.description}
            </p>
          </div>

          {/* Showroom Contact */}
          <div className="space-y-3 md:col-span-4">
            <h3 className="font-condensed text-base font-bold tracking-wider text-[var(--text-primary)] uppercase">
              Showroom & Contact
            </h3>
            <p className="flex items-start gap-2.5 text-sm">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-primary)]" />
              <span>
                {SHOWROOM.location.line1}, {SHOWROOM.location.cityState}
              </span>
            </p>
            <p className="flex items-center gap-2.5 text-sm">
              <Phone className="h-4 w-4 shrink-0 text-[var(--text-primary)]" />
              <a
                href={SHOWROOM.contact.phoneHref}
                className="transition hover:text-[var(--text-primary)]"
              >
                {SHOWROOM.contact.phoneDisplay}
              </a>
            </p>
            <p className="flex items-center gap-2.5 text-sm">
              <Mail className="h-4 w-4 shrink-0 text-[var(--text-primary)]" />
              <a
                href={`mailto:${SHOWROOM.contact.salesEmail}`}
                className="transition hover:text-[var(--text-primary)]"
              >
                {SHOWROOM.contact.salesEmail}
              </a>
            </p>
            <p className="flex items-center gap-2.5 text-sm">
              <Mail className="h-4 w-4 shrink-0 text-[var(--text-primary)]" />
              <a
                href={`mailto:${SHOWROOM.contact.serviceEmail}`}
                className="transition hover:text-[var(--text-primary)]"
              >
                {SHOWROOM.contact.serviceEmail}
              </a>
            </p>
          </div>

          {/* Hours */}
          <div className="space-y-3 md:col-span-3">
            <h3 className="font-condensed text-base font-bold tracking-wider text-[var(--text-primary)] uppercase">
              Opening Hours
            </h3>
            <ul className="space-y-2 text-sm">
              {SHOWROOM.hours.map((h) => (
                <li key={h.days} className="flex items-start gap-2">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-primary)]" />
                  <div>
                    <p className="text-[var(--text-primary)]">{h.days}</p>
                    <p className="font-mono text-xs text-[var(--text-muted)]">
                      {h.time}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[var(--border-hud)] pt-8 text-xs sm:flex-row">
          <p>
            © {new Date().getFullYear()} {SHOWROOM.brand} Yamaha. All rights
            reserved.
          </p>
          <div className="flex gap-6">
            <Link
              href="/#lineup"
              className="transition hover:text-[var(--text-primary)]"
            >
              Lineup
            </Link>
            <Link
              href="/#service"
              className="transition hover:text-[var(--text-primary)]"
            >
              Service
            </Link>
            <Link
              href="/#quote"
              className="transition hover:text-[var(--text-primary)]"
            >
              Request Quote
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
