import type { ReactNode } from "react";

export function DsFilterBar({ children }: { children?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end gap-3 border-b border-neutral-200 pb-3 dark:border-neutral-700">{children}</div>
  );
}
