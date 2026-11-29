import type { ReactNode } from "react";

export type DsToastTone = "info" | "success" | "warning" | "danger";

export function DsToast({ tone = "info", children }: { tone?: DsToastTone; children?: ReactNode }) {
  return <div className={`ds-toast ds-toast--${tone}`}>{children}</div>;
}
