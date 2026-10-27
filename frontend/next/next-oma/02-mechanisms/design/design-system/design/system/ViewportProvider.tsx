"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type ViewportSize = "mobile" | "tablet" | "desktop";

interface ViewportValue {
  width: number;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  size: ViewportSize;
}

const ViewportContext = createContext<ViewportValue | null>(null);

function compute(width: number): ViewportValue {
  return {
    width,
    isMobile: width < 640,
    isTablet: width >= 640 && width < 1024,
    isDesktop: width >= 1024,
    size: width < 640 ? "mobile" : width < 1024 ? "tablet" : "desktop",
  };
}

/** ViewportProvider — the reactive viewport size (twin of ViewportService). */
export function ViewportProvider({ children }: { children: ReactNode }) {
  const [width, setWidth] = useState(1024);

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const value = useMemo(() => compute(width), [width]);
  return <ViewportContext.Provider value={value}>{children}</ViewportContext.Provider>;
}

export function useViewport(): ViewportValue {
  const ctx = useContext(ViewportContext);
  if (!ctx) throw new Error("useViewport must be used within ViewportProvider");
  return ctx;
}

export function useBreakpoint(): ViewportSize {
  return useViewport().size;
}
