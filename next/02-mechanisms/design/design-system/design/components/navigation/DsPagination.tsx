"use client";

export function DsPagination({ page, total, onChange }: { page: number; total: number; onChange?: (page: number) => void }) {
  return (
    <nav className="flex items-center gap-2">
      <button
        disabled={page <= 1}
        onClick={() => onChange?.(page - 1)}
        className="rounded-md border border-neutral-300 px-3 py-1 text-sm disabled:opacity-50 dark:border-neutral-700"
      >
        Prev
      </button>
      <span className="px-2 text-sm text-gray-600 dark:text-gray-300">
        {page} / {total}
      </span>
      <button
        disabled={page >= total}
        onClick={() => onChange?.(page + 1)}
        className="rounded-md border border-neutral-300 px-3 py-1 text-sm disabled:opacity-50 dark:border-neutral-700"
      >
        Next
      </button>
    </nav>
  );
}
