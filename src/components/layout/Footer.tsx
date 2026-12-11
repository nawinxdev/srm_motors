import Link from "next/link";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { SHOWROOM } from "@/config/showroom";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-white/10 bg-[#04060A] py-16 text-slate-400"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0033FF] font-display text-sm font-extrabold text-white">
                SRM
              </div>
              <div>
                <p className="font-display text-base font-bold text-white">
                  {SHOWROOM.fullName}
                </p>
                <p className="font-mono text-[11px] text-[#00E5FF]">
                  {SHOWROOM.tagline}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed">
              {SHOWROOM.description}
            </p>
          </div>

          {/* Showroom Contact */}
          <div className="space-y-3 md:col-span-4">
            <h3 className="font-display text-sm font-bold text-white">
              Showroom & Contact
            </h3>
            <p className="flex items-start gap-2.5 text-sm">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#00E5FF]" />
              <span>
                {SHOWROOM.location.line1}, {SHOWROOM.location.cityState}
              </span>
            </p>
            <p className="flex items-center gap-2.5 text-sm">
              <Phone className="h-4 w-4 shrink-0 text-[#00E5FF]" />
              <a
                href={SHOWROOM.contact.phoneHref}
                className="transition hover:text-white"
              >
                {SHOWROOM.contact.phoneDisplay}
              </a>
            </p>
            <p className="flex items-center gap-2.5 text-sm">
              <Mail className="h-4 w-4 shrink-0 text-[#00E5FF]" />
              <a
                href={`mailto:${SHOWROOM.contact.salesEmail}`}
                className="transition hover:text-white"
              >
                {SHOWROOM.contact.salesEmail}
              </a>
            </p>
            <p className="flex items-center gap-2.5 text-sm">
              <Mail className="h-4 w-4 shrink-0 text-[#00E5FF]" />
              <a
                href={`mailto:${SHOWROOM.contact.serviceEmail}`}
                className="transition hover:text-white"
              >
                {SHOWROOM.contact.serviceEmail}
              </a>
            </p>
          </div>

          {/* Hours */}
          <div className="space-y-3 md:col-span-3">
            <h3 className="font-display text-sm font-bold text-white">
              Opening Hours
            </h3>
            <ul className="space-y-2 text-sm">
              {SHOWROOM.hours.map((h) => (
                <li key={h.days} className="flex items-start gap-2">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#00E5FF]" />
                  <div>
                    <p className="text-slate-200">{h.days}</p>
                    <p className="font-mono text-xs text-slate-400">{h.time}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs sm:flex-row">
          <p>
            © {new Date().getFullYear()} {SHOWROOM.brand} Yamaha. All rights
            reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/#lineup" className="hover:text-white">
              Lineup
            </Link>
            <Link href="/#service" className="hover:text-white">
              Service
            </Link>
            <Link href="/#emi" className="hover:text-white">
              EMI Calculator
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
