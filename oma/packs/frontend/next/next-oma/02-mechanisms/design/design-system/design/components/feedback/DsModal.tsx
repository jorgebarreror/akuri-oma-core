"use client";

import type { ReactNode } from "react";

export function DsModal({ open, title, onClose, children }: { open: boolean; title?: string; onClose?: () => void; children?: ReactNode }) {
  if (!open) return null;
  return (
    <div className="ds-modal__backdrop" onClick={onClose}>
      <div className="ds-modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        {title ? <strong>{title}</strong> : null}
        <div>{children}</div>
      </div>
    </div>
  );
}
