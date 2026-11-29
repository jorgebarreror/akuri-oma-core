import type { ReactNode } from "react";

export function DsHint({ tone = "default", children }: { tone?: "default" | "error" | "success"; children?: ReactNode }) {
  const cls =
    tone === "error" ? "text-danger-600" : tone === "success" ? "text-success-600" : "text-gray-500 dark:text-gray-400";
  return <p className={`text-xs ${cls}`}>{children}</p>;
}
