"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export type ThemeMode = "dark" | "light";

interface ThemeContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "dark",
  toggleTheme: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [waveActive, setWaveActive] = useState(false);
  const [waveColor, setWaveColor] = useState("#F5F7FA");

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("dark", "light");
    root.classList.add(theme);
    root.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = useCallback(() => {
    const next: ThemeMode = theme === "dark" ? "light" : "dark";
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void> };
    };

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!reducedMotion && typeof doc.startViewTransition === "function") {
      const transition = doc.startViewTransition(() => {
        setTheme(next);
      });

      transition.ready.then(() => {
        const maxRadius = Math.hypot(window.innerWidth, window.innerHeight);
        // Diagonal wave expanding from top-right (100% 0%) toward bottom-left
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at 100% 0%)`,
              `circle(${maxRadius}px at 100% 0%)`,
            ],
          },
          {
            duration: 750,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            pseudoElement: "::view-transition-new(root)",
          }
        );
      });
    } else if (!reducedMotion) {
      // Fallback diagonal wave overlay for browsers without View Transitions
      setWaveColor(next === "light" ? "#F5F7FA" : "#05070B");
      setWaveActive(true);
      setTimeout(() => setTheme(next), 280);
      setTimeout(() => setWaveActive(false), 760);
    } else {
      setTheme(next);
    }
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
      {waveActive && (
        <div
          aria-hidden="true"
          className="theme-wave-fallback pointer-events-none fixed inset-0 z-[100]"
          style={{ backgroundColor: waveColor }}
        />
      )}
    </ThemeContext.Provider>
  );
}
