import type { ReactNode } from "react";

export function DsBanner({
  tone = "info",
  children,
}: {
  tone?: "info" | "success" | "danger";
  children?: ReactNode;
}) {
  return (
    <div className={`ds-banner ds-banner--${tone}`} role="status">
      {children}
    </div>
  );
}
