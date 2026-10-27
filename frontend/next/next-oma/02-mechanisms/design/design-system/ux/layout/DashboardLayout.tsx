import type { ReactNode } from "react";

/** DashboardLayout — the dashboard shell (header + main). */
export function DashboardLayout({ header, children }: { header?: ReactNode; children?: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      {header}
      <main className="flex-1 p-4">{children}</main>
    </div>
  );
}
