import type { ReactNode } from "react";

export function DsFormActions({ children }: { children?: ReactNode }) {
  return <div className="flex items-center justify-end gap-2 pt-2">{children}</div>;
}
