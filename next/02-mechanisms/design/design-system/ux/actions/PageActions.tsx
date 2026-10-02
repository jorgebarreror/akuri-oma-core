import type { ReactNode } from "react";

/** PageActions — the page's primary action slot (compose DsButton children). */
export function PageActions({ children }: { children?: ReactNode }) {
  return <div className="ux-page-actions">{children}</div>;
}
