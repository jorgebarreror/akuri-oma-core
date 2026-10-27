import type { ReactNode } from "react";

export function DsEmptyState({ message, children }: { message?: string; children?: ReactNode }) {
  return (
    <div className="ds-empty-state">
      <div className="ds-empty-state__icon" aria-hidden="true">◦</div>
      {message ? <div>{message}</div> : null}
      {children}
    </div>
  );
}
