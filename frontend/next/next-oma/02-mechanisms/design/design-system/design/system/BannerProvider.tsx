"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

export type BannerType = "error" | "warning" | "info" | "success";

export interface BannerMessage {
  id: string;
  type: BannerType;
  message: string;
}

interface BannerValue {
  banners: BannerMessage[];
  push: (type: BannerType, message: string) => void;
  dismiss: (id: string) => void;
}

const BannerContext = createContext<BannerValue | null>(null);

/** BannerProvider — the page banner channel (twin of BannerService / DsPageBannerService). */
export function BannerProvider({ children }: { children: ReactNode }) {
  const [banners, setBanners] = useState<BannerMessage[]>([]);

  const push = useCallback((type: BannerType, message: string) => {
    setBanners((b) => [...b, { id: `${Date.now()}-${Math.random()}`, type, message }]);
  }, []);
  const dismiss = useCallback((id: string) => setBanners((b) => b.filter((x) => x.id !== id)), []);

  const value = useMemo<BannerValue>(() => ({ banners, push, dismiss }), [banners, push, dismiss]);
  return <BannerContext.Provider value={value}>{children}</BannerContext.Provider>;
}

export function useBanner(): BannerValue {
  const ctx = useContext(BannerContext);
  if (!ctx) throw new Error("useBanner must be used within BannerProvider");
  return ctx;
}
