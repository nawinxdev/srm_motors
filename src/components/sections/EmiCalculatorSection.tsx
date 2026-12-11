"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail } from "lucide-react";
import { useTheme } from "@/components/layout/ThemeContext";
import { useContactModal } from "@/components/modals/ContactModalContext";
import StarBorder from "@/components/ui/StarBorder";
import { Card, CardContent } from "@/components/ui/card";

gsap.registerPlugin(ScrollTrigger);

export default function EmiCalculatorSection() {
  const { theme } = useTheme();
  const { openContact } = useContactModal();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".quote-desk-card", {
        y: 28,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 82%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="quote"
      ref={sectionRef}
      className="relative border-t border-[var(--border-hud)] bg-[var(--bg-surface)] py-24 transition-colors duration-300"
    >
      <div className="mx-auto max-w-5xl px-6 sm:px-10 lg:px-16">
        <Card className="quote-desk-card rounded-3xl [--card-spacing:--spacing(8)] sm:[--card-spacing:--spacing(10)]">
          <CardContent>
            <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <h2 className="font-condensed text-4xl font-bold tracking-tight text-[var(--text-primary)] uppercase sm:text-5xl">
                  Contact Us
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  Reach out to our showroom sales desk directly for color
                  availability, exchange valuation, and customized finance
                  options.
                </p>
              </div>

              <div className="w-full lg:w-auto">
                <StarBorder
                  onClick={() => openContact()}
                  theme={theme}
                  color="#3b82f6"
                  trailColor="#0033ff"
                  duration={4}
                  thickness={1.25}
                  radius={10}
                  glow={0.65}
                  hover="lap"
                  clickPulse
                  className="w-full px-7 py-3.5 text-xs font-semibold uppercase tracking-wider lg:w-auto"
                >
                  <Mail className="h-4 w-4" />
                  Contact Us
                </StarBorder>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
