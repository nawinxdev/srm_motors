import { Award, ShieldCheck, Users } from "lucide-react";
import { SHOWROOM } from "@/config/showroom";

const PILLARS = [
  {
    icon: Award,
    title: "Authorized Blue Square",
    body: "Experience Yamaha's flagship global retail standard with digital bike bays, riding gear lounge, and transparent showroom guidance.",
  },
  {
    icon: ShieldCheck,
    title: "Factory-Trained Specialists",
    body: "Every technician is certified by the Yamaha Technical Academy (YTA) and works with official FI diagnostic tools and genuine parts.",
  },
  {
    icon: Users,
    title: "Call of the Blue Community",
    body: "Join weekend track days, Sunday breakfast rides, and exclusive owner clinics hosted straight out of SRM Motors.",
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-t border-[var(--border-hud)] bg-[var(--bg-surface)]/55 py-24 backdrop-blur-[2px] transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <span className="font-mono text-[11px] tracking-[0.25em] text-[var(--text-muted)] uppercase">
              About SRM Motors
            </span>
            <h2 className="mt-2 font-condensed text-4xl font-bold tracking-tight text-[var(--text-primary)] uppercase sm:text-5xl">
              Built for Riders Who Demand Yamaha Precision
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {SHOWROOM.description}
            </p>

            {/* Stats Grid */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              {SHOWROOM.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="glass-hud rounded-2xl p-5 transition hover:border-[var(--border-active)]"
                >
                  <p className="font-condensed text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Pillars */}
          <div className="space-y-4 lg:col-span-6">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="glass-hud rounded-2xl p-6 transition hover:border-[var(--border-active)]"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-hud)] bg-[var(--bg-obsidian)] text-[var(--text-primary)]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-condensed text-xl font-bold tracking-wide text-[var(--text-primary)] uppercase">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {pillar.body}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
