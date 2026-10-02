import type { ReactNode } from "react";

/** Header — the app header row (title left, actions right). */
export function Header({ title, actions }: { title?: ReactNode; actions?: ReactNode }) {
  return (
    <header className="flex items-center justify-between gap-4 border-b border-neutral-200 px-4 py-3 dark:border-neutral-700">
      <div className="text-base font-semibold text-gray-800 dark:text-gray-100">{title}</div>
      <div className="flex items-center gap-2">{actions}</div>
    </header>
  );
}
