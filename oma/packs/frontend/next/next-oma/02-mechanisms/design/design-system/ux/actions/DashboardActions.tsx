import type { ReactNode } from "react";

export function DashboardActions({ children }: { children?: ReactNode }) {
  return <div className="flex flex-wrap items-center gap-2">{children}</div>;
}
