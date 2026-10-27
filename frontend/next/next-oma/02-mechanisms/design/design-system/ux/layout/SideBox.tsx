import type { ReactNode } from "react";

export function SideBox({ title, children }: { title?: string; children?: ReactNode }) {
  return (
    <section className="flex flex-col gap-2 rounded-lg border border-neutral-200 p-3 dark:border-neutral-700">
      {title ? <h3 className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">{title}</h3> : null}
      {children}
    </section>
  );
}
