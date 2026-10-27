import type { ReactNode } from "react";

/** DsMedia — a framed slot for an image or video. */
export function DsMedia({ children, caption }: { children?: ReactNode; caption?: string }) {
  return (
    <figure className="overflow-hidden rounded-lg border border-neutral-200 dark:border-neutral-700">
      <div className="bg-neutral-100 dark:bg-neutral-800">{children}</div>
      {caption ? <figcaption className="px-3 py-2 text-xs text-gray-500 dark:text-gray-400">{caption}</figcaption> : null}
    </figure>
  );
}
