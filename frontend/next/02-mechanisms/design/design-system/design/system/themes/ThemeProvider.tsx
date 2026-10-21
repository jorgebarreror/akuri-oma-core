"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import type { ThemeMode } from "./theme.model";

interface ThemeContextValue {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
  toggle: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

/** ThemeProvider — the app theme (light/dark); mirrors it to `<html data-theme-mode>`. */
export function ThemeProvider({ initial = "light", children }: { initial?: ThemeMode; children: ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>(initial);

  useEffect(() => {
    const html = document.documentElement;
    // Angular sets both: `data-theme` (the dark-variant/token hook) and `data-theme-mode`.
    html.setAttribute("data-theme", mode);
    html.setAttribute("data-theme-mode", mode);
  }, [mode]);

  const value = useMemo<ThemeContextValue>(
    () => ({ mode, setMode, toggle: () => setMode((m) => (m === "light" ? "dark" : "light")) }),
    [mode],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
