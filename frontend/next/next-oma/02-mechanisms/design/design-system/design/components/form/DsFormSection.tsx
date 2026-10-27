import type { ReactNode } from "react";

export function DsFormSection({ title, children }: { title?: string; children?: ReactNode }) {
  return (
    <fieldset className="flex flex-col gap-4">
      {title ? <legend className="text-sm font-semibold text-gray-700 dark:text-gray-200">{title}</legend> : null}
      {children}
    </fieldset>
  );
}
