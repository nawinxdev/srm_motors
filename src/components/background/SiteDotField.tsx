"use client";

import DotField from "@/components/background/DotField";
import { useTheme } from "@/components/layout/ThemeContext";

export default function SiteDotField() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-screen w-screen"
    >
      <DotField
        gradientFrom={isLight ? "#111827" : "#1e3a8a"}
        gradientTo={isLight ? "#0033ff" : "#2563eb"}
        dotRadius={1.5}
        dotSpacing={14}
        cursorRadius={240}
        bulgeStrength={0.6}
        glowRadius={160}
        glowColor={isLight ? "#0033ff" : "#60a5fa"}
        glowIntensity={0.85}
        baseOpacity={isLight ? 0.5 : 0.55}
        lightMode={isLight}
      />
    </div>
  );
}
