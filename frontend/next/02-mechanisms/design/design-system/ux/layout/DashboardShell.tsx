import type { ReactNode } from "react";

/** DashboardShell — the fixed dashboard frame (aside + body). */
export function DashboardShell({ aside, children }: { aside?: ReactNode; children?: ReactNode }) {
  return (
    <div className="grid min-h-dvh grid-cols-[16rem_1fr]">
      <aside className="border-r border-neutral-200 p-4 dark:border-neutral-700">{aside}</aside>
      <div className="p-4">{children}</div>
    </div>
  );
}
