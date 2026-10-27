import type { ReactNode } from "react";

export function DsSurface({ children }: { children?: ReactNode }) {
  return <div className="ds-surface">{children}</div>;
}
