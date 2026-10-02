import type { ReactNode } from "react";

export function DsField({ label, children }: { label: string; children?: ReactNode }) {
  return (
    <label className="ds-field">
      <span className="ds-field__label">{label}</span>
      {children}
    </label>
  );
}
