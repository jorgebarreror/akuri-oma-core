"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

export type SupportedLang = "en" | "es";

interface LanguageValue {
  lang: SupportedLang;
  setLanguage: (lang: SupportedLang) => void;
  toggle: () => void;
}

const LanguageContext = createContext<LanguageValue | null>(null);

/** LanguageProvider — the active language (twin of LanguageService). */
export function LanguageProvider({ initial = "en", children }: { initial?: SupportedLang; children: ReactNode }) {
  const [lang, setLanguage] = useState<SupportedLang>(initial);

  const value = useMemo<LanguageValue>(
    () => ({ lang, setLanguage, toggle: () => setLanguage((l) => (l === "en" ? "es" : "en")) }),
    [lang],
  );
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
