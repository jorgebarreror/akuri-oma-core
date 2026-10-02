import type { ReactNode } from "react";

/** MainLayout — the app shell (chrome + body). A page never reimplements it; a module's
 *  `layout.tsx` applies it. */
export function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div className="ds-shell" data-ds="shell">
      <header className="ds-shell__header">
        <span className="ds-shell__brand">Akuri-OMA</span>
      </header>
      <div className="ds-shell__body">{children}</div>
    </div>
  );
}
