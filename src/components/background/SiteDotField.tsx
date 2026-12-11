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
        gradientFrom={isLight ? "#18181b" : "#000000"}
        gradientTo={isLight ? "#3b82f6" : "#3b82f6"}
        dotRadius={1.5}
        dotSpacing={14}
        cursorRadius={240}
        bulgeStrength={0.6}
        glowRadius={160}
        glowColor={isLight ? "#18181b" : "#000000"}
        lightMode={isLight}
      />
    </div>
  );
}
