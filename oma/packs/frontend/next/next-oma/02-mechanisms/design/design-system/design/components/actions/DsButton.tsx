import type { ReactNode } from "react";

export type DsButtonVariant = "primary" | "secondary" | "danger";

export function DsButton({
  variant = "primary",
  type = "button",
  onClick,
  children,
}: {
  variant?: DsButtonVariant;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  children?: ReactNode;
}) {
  return (
    <button type={type} onClick={onClick} className={`ds-button ds-button--${variant}`}>
      {children}
    </button>
  );
}
