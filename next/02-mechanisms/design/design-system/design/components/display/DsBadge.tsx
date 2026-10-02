import type { ReactNode } from "react";

export type DsBadgeTone = "neutral" | "brand" | "success" | "warning" | "danger" | "info" | "sand";
export type DsBadgeVariant = "solid" | "dot";

/** DsBadge — universal status badge; tones map to the status domain; `dot` adds a dot. */
export function DsBadge({
  tone = "neutral",
  variant = "solid",
  children,
}: {
  tone?: DsBadgeTone;
  variant?: DsBadgeVariant;
  children?: ReactNode;
}) {
  return (
    <span className={`ds-badge ds-badge--${tone}${variant === "dot" ? " ds-badge--dot" : ""}`}>
      {variant === "dot" ? <span className="ds-badge__dot" /> : null}
      {children}
    </span>
  );
}
