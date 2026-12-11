import { Award, ShieldCheck, Users } from "lucide-react";
import { SHOWROOM } from "@/config/showroom";

const PILLARS = [
  {
    icon: Award,
    title: "Authorized Blue Square",
    body: "Experience Yamaha's flagship global retail standard with digital bike bays, riding gear lounge, and transparent on-road pricing.",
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
      className="relative border-t border-white/10 bg-[#05070B] py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Built for riders who demand Yamaha precision
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              {SHOWROOM.description}
            </p>

            {/* Stats Grid */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              {SHOWROOM.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="glass-hud hud-corners rounded-2xl p-5"
                >
                  <p className="font-mono text-2xl font-bold text-[#00E5FF] sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">{stat.label}</p>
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
                  className="glass-hud rounded-2xl p-6 transition hover:border-[#00E5FF]/40"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0033FF]/20 text-[#00E5FF]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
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
