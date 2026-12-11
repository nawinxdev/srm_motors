"use client";

import CursorGrid from "@/components/background/CursorGrid";
import { useTheme } from "@/components/layout/ThemeContext";

export default function SiteCursorGrid() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-screen w-screen"
    >
      <CursorGrid
        cellSize={60}
        highlight="area"
        gridStyle="lines"
        radius={140}
        holdTime={400}
        fadeDuration={800}
        fillOpacity={0.06}
        gridOpacity={0.08}
        spotlight={0.6}
        clickPulse
        lightMode={isLight}
      />
    </div>
  );
}
