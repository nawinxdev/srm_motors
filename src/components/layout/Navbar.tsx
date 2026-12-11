"use client";

import Link from "next/link";
import { useTheme } from "@/components/layout/ThemeContext";
import { SHOWROOM } from "@/config/showroom";
import StaggeredMenu, {
  type StaggeredMenuItem,
  type StaggeredMenuSocialItem,
} from "@/components/layout/StaggeredMenu";

const MENU_ITEMS: StaggeredMenuItem[] = [
  { label: "Home", ariaLabel: "Go to home", link: "/#hero" },
  { label: "Lineup", ariaLabel: "Explore Yamaha lineup", link: "/#lineup" },
  { label: "Telemetry", ariaLabel: "Performance telemetry", link: "/#telemetry" },
  { label: "About", ariaLabel: "About SRM Motors", link: "/#about" },
  { label: "Service", ariaLabel: "Yamaha service center", link: "/#service" },
  { label: "Contact Us", ariaLabel: "Contact SRM Motors", link: "/#quote" },
];

const SOCIAL_ITEMS: StaggeredMenuSocialItem[] = [
  { label: "Instagram", link: SHOWROOM.socials.instagram },
  { label: "YouTube", link: SHOWROOM.socials.youtube },
  { label: "Facebook", link: SHOWROOM.socials.facebook },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <StaggeredMenu
      position="right"
      isFixed
      items={MENU_ITEMS}
      socialItems={SOCIAL_ITEMS}
      displaySocials
      displayItemNumbering
      colors={isDark ? ["#0f172a", "#0033ff"] : ["#dbeafe", "#0033ff"]}
      panelBg={isDark ? "#101217" : "#ffffff"}
      panelFg={isDark ? "#f4f7fc" : "#111214"}
      accentColor={isDark ? "#60a5fa" : "#0033ff"}
      closeOnClickAway
      brandSlot={
        <Link
          href="/"
          className="font-condensed text-lg leading-none font-bold tracking-[0.22em] text-[var(--text-primary)] uppercase transition-opacity hover:opacity-80 sm:text-xl"
        >
          SRM MOTORS
        </Link>
      }
      headerRightSlot={
        <button
          type="button"
          onClick={toggleTheme}
          role="switch"
          aria-checked={isDark}
          aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
          title={`Switch to ${isDark ? "light" : "dark"} theme`}
          className={`relative inline-flex h-8 w-14 items-center rounded-full border p-1 transition-colors duration-300 ${
            isDark
              ? "border-white/20 bg-white/10"
              : "border-slate-900/20 bg-slate-900/10"
          }`}
        >
          <span
            className={`h-5 w-5 rounded-full transition-all duration-300 ${
              isDark
                ? "translate-x-6 bg-[#60A5FA] shadow-[0_0_14px_rgba(37,99,235,0.9)]"
                : "translate-x-0 bg-[#0033FF] shadow-[0_0_10px_rgba(0,51,255,0.45)]"
            }`}
          />
        </button>
      }
    />
  );
}
