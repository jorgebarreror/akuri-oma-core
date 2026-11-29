import type { ReactNode } from "react";

export function DsCard({ children }: { children?: ReactNode }) {
  return <div className="ds-card">{children}</div>;
}
