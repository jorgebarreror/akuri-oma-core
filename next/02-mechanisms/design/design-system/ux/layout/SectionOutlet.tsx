import type { ReactNode } from "react";

/** SectionOutlet — the slot where page sections are composed. */
export function SectionOutlet({ children }: { children?: ReactNode }) {
  return <div className="flex flex-col gap-4">{children}</div>;
}
