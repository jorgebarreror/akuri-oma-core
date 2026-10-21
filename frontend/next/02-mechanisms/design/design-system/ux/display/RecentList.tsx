import type { ReactNode } from "react";

export function RecentList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="flex flex-col divide-y divide-neutral-100 dark:divide-neutral-800">
      {items.map((item, i) => (
        <li key={i} className="py-2 text-sm text-gray-700 dark:text-gray-200">
          {item}
        </li>
      ))}
    </ul>
  );
}
