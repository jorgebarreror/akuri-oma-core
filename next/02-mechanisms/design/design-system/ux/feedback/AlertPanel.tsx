import type { ReactNode } from "react";

export function AlertPanel({ title, children }: { title?: string; children?: ReactNode }) {
  return (
    <section className="rounded-lg border border-neutral-200 p-4 dark:border-neutral-700">
      {title ? <h3 className="mb-2 text-sm font-semibold text-gray-800 dark:text-gray-100">{title}</h3> : null}
      {children}
    </section>
  );
}
