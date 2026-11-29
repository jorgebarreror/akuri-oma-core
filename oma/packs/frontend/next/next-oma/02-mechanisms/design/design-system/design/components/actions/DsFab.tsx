"use client";

import { useState } from "react";

import { DS_LEVELS, useFab, type DsLevel } from "../../system/FabProvider";
import { useTheme } from "../../system/themes/ThemeProvider";

const LEVEL_LABELS: Record<DsLevel, string> = {
  display: "Display",
  page: "Page",
  area: "Areas",
  row: "Rows",
  block: "Blocks",
  section: "Sections",
  subsection: "Subsections",
  content: "Content",
};

/** DsFab — the floating design-tools button + inspector panel (theme · design mode ·
 *  plane · levels · globals). The design twin of Angular's `ds-fab`. */
export function DsFab() {
  const fab = useFab();
  const theme = useTheme();
  const [open, setOpen] = useState(false);

  if (!fab.fabVisible) return null;

  const togglePanel = () => {
    const next = !open;
    setOpen(next);
    if (fab.designMode !== next) fab.toggleDesignMode();
  };

  const levels = DS_LEVELS.filter(
    (level) => level !== "content" && !(fab.activePlane === "page" ? level === "display" : level === "page"),
  );

  return (
    <>
      <button className="ds-fab__trigger" onClick={togglePanel} aria-expanded={open} title="Design tools">
        ✦
      </button>
      {open ? (
        <div className="ds-fab__panel">
          <div className="ds-fab__header">
            <span className="ds-fab__title">Design tools</span>
            <button className="ds-fab__close" onClick={togglePanel} aria-label="Close">
              ✕
            </button>
          </div>

          <div className="ds-fab__col-title">Theme</div>
          <div className="ds-fab__toggle">
            <button className={theme.mode === "light" ? "active" : ""} onClick={() => theme.setMode("light")}>
              Light
            </button>
            <button className={theme.mode === "dark" ? "active" : ""} onClick={() => theme.setMode("dark")}>
              Dark
            </button>
          </div>

          <div className="ds-fab__col-title">Design mode</div>
          <div className="ds-fab__toggle">
            <button className={fab.designMode ? "active" : ""} onClick={fab.toggleDesignMode}>
              {fab.designMode ? "ON" : "OFF"}
            </button>
          </div>

          <div className="ds-fab__col-title">Plane</div>
          <div className="ds-fab__toggle">
            <button className={fab.activePlane === "layout" ? "active" : ""} onClick={() => fab.setActivePlane("layout")}>
              Layout
            </button>
            <button className={fab.activePlane === "page" ? "active" : ""} onClick={() => fab.setActivePlane("page")}>
              Page
            </button>
          </div>

          <div className="ds-fab__col-title">Levels</div>
          <div className="ds-fab__toggle ds-fab__toggle--stack">
            {levels.map((level) => (
              <button
                key={level}
                className={fab.levels[fab.activePlane][level] ? "active" : ""}
                onClick={() => fab.toggleLevel(fab.activePlane, level)}
              >
                {fab.levels[fab.activePlane][level] ? "✓ " : "○ "}
                {LEVEL_LABELS[level]}
              </button>
            ))}
            <button
              className={fab.levels[fab.activePlane].content ? "active" : ""}
              onClick={() => fab.toggleLevel(fab.activePlane, "content")}
            >
              {fab.levels[fab.activePlane].content ? "✓ " : "○ "}
              {LEVEL_LABELS.content}
            </button>
          </div>

          <div className="ds-fab__col-title">Globals</div>
          <div className="ds-fab__toggle ds-fab__toggle--stack">
            <button className={fab.showColors ? "active" : ""} onClick={fab.toggleColors}>
              {fab.showColors ? "✓ " : "○ "}With colors
            </button>
            <button className={fab.showErrors ? "active" : ""} onClick={fab.toggleErrors}>
              {fab.showErrors ? "✓ " : "○ "}Errors
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
