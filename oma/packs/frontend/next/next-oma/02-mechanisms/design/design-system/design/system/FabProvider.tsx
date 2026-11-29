"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type PlaneId = "layout" | "page";

/** The canonical container levels; `content` is the innermost (non-container) level. */
export const DS_LEVELS = [
  "display",
  "page",
  "area",
  "row",
  "block",
  "section",
  "subsection",
  "content",
] as const;

export type DsLevel = (typeof DS_LEVELS)[number];

type LevelMap = Record<DsLevel, boolean>;

export interface FabContextValue {
  designMode: boolean;
  fabVisible: boolean;
  activePlane: PlaneId;
  levels: Record<PlaneId, LevelMap>;
  showColors: boolean;
  showErrors: boolean;
  toggleDesignMode: () => void;
  toggleFabVisibility: () => void;
  setActivePlane: (plane: PlaneId) => void;
  toggleLevel: (plane: PlaneId, level: DsLevel) => void;
  toggleColors: () => void;
  toggleErrors: () => void;
}

const FabContext = createContext<FabContextValue | null>(null);

function emptyLevels(): LevelMap {
  return {
    display: false,
    page: false,
    area: false,
    row: false,
    block: false,
    section: false,
    subsection: false,
    content: false,
  };
}

/** FabProvider — the design-tools state (FAB + inspector overlays), applied to <html>. */
export function FabProvider({ children }: { children: ReactNode }) {
  const [designMode, setDesignMode] = useState(false);
  const [fabVisible, setFabVisible] = useState(true);
  const [activePlane, setActivePlane] = useState<PlaneId>("page");
  const [levels, setLevels] = useState<Record<PlaneId, LevelMap>>({
    layout: emptyLevels(),
    page: emptyLevels(),
  });
  const [showColors, setShowColors] = useState(false);
  const [showErrors, setShowErrors] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    const plane = levels[activePlane];
    const anyMarked = DS_LEVELS.some((level) => level !== "content" && plane[level]);
    html.classList.toggle("design-mode", designMode);
    html.classList.toggle("ds-inspector-dim-layout", designMode && anyMarked && activePlane === "page");
    html.classList.toggle("ds-inspector-dim-page", designMode && anyMarked && activePlane === "layout");
    for (const level of DS_LEVELS) {
      html.classList.toggle(`ds-inspector-layout-${level}`, designMode && levels.layout[level]);
      html.classList.toggle(`ds-inspector-page-${level}`, designMode && levels.page[level]);
    }
    html.classList.toggle("ds-inspector-colors", designMode && showColors);
    html.classList.toggle("ds-inspector-errors", designMode && showErrors);
  }, [designMode, activePlane, levels, showColors, showErrors]);

  const value = useMemo<FabContextValue>(
    () => ({
      designMode,
      fabVisible,
      activePlane,
      levels,
      showColors,
      showErrors,
      toggleDesignMode: () => setDesignMode((v) => !v),
      toggleFabVisibility: () => setFabVisible((v) => !v),
      setActivePlane,
      toggleLevel: (plane, level) =>
        setLevels((s) => ({ ...s, [plane]: { ...s[plane], [level]: !s[plane][level] } })),
      toggleColors: () => setShowColors((v) => !v),
      toggleErrors: () => setShowErrors((v) => !v),
    }),
    [designMode, fabVisible, activePlane, levels, showColors, showErrors],
  );

  return <FabContext.Provider value={value}>{children}</FabContext.Provider>;
}

export function useFab(): FabContextValue {
  const ctx = useContext(FabContext);
  if (!ctx) throw new Error("useFab must be used within FabProvider");
  return ctx;
}
