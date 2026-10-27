import type { ReactNode } from "react";

/** DashboardDesigner — the dashboard authoring frame (sidebox + canvas). */
export function DashboardDesigner({ sidebox, children }: { sidebox?: ReactNode; children?: ReactNode }) {
  return (
    <div className="flex gap-4">
      {sidebox}
      <section className="flex-1 rounded-lg border border-dashed border-neutral-300 p-4 dark:border-neutral-700">
        {children}
      </section>
    </div>
  );
}
