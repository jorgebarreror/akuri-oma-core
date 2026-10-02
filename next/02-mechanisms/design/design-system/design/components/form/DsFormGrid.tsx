import type { ReactNode } from "react";

export function DsFormGrid({ cols = 2, children }: { cols?: 1 | 2 | 3; children?: ReactNode }) {
  const cls = cols === 1 ? "grid-cols-1" : cols === 3 ? "grid-cols-1 md:grid-cols-3" : "grid-cols-1 md:grid-cols-2";
  return <div className={`grid gap-4 ${cls}`}>{children}</div>;
}
