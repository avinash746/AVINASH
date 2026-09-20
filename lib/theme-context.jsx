"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";

export const THEMES = [
  {
    id: "indigo",
    name: "Indigo",
    accent: "#6366f1",
    accent2: "#a855f7",
    glow: "rgba(99, 102, 241, 0.35)",
    soft: "rgba(99, 102, 241, 0.12)",
    badge: "AVAILABLE FOR HIRE",
  },
  {
    id: "teal",
    name: "Teal",
    accent: "#14b8a6",
    accent2: "#22d3ee",
    glow: "rgba(20, 184, 166, 0.35)",
    soft: "rgba(20, 184, 166, 0.12)",
    badge: "OPEN TO COLLABORATE",
  },
  {
    id: "rose",
    name: "Rose",
    accent: "#a855f7",
    accent2: "#ec4899",
    glow: "rgba(168, 85, 247, 0.35)",
    soft: "rgba(168, 85, 247, 0.12)",
    badge: "AVAILABLE FOR HIRE",
  },
];

const ThemeCtx = createContext(null);

export function ThemeProvider({ children }) {
  const [index, setIndex] = useState(0);
  const [auto, setAuto] = useState(true);

  const applyTheme = useCallback((theme) => {
    const root = document.documentElement;
    root.style.setProperty("--accent", theme.accent);
    root.style.setProperty("--accent2", theme.accent2);
    root.style.setProperty("--accent-glow", theme.glow);
    root.style.setProperty("--accent-soft", theme.soft);
  }, []);

  useEffect(() => {
    applyTheme(THEMES[index]);
  }, [index, applyTheme]);

  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % THEMES.length);
    }, 7000);
    return () => clearInterval(t);
  }, [auto]);

  const next = () => {
    setAuto(false);
    setIndex((i) => (i + 1) % THEMES.length);
  };
  const prev = () => {
    setAuto(false);
    setIndex((i) => (i - 1 + THEMES.length) % THEMES.length);
  };
  const goTo = (i) => {
    setAuto(false);
    setIndex(i);
  };

  return (
    <ThemeCtx.Provider value={{ theme: THEMES[index], index, next, prev, goTo, themes: THEMES }}>
      {children}
    </ThemeCtx.Provider>
  );
}

export function useThemeSwitcher() {
  const ctx = useContext(ThemeCtx);
  if (!ctx) throw new Error("useThemeSwitcher must be used within ThemeProvider");
  return ctx;
}
