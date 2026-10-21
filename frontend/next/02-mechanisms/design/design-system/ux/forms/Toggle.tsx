"use client";

export function Toggle({
  options,
  value,
  onChange,
}: {
  options: { value: string; label: string }[];
  value: string;
  onChange?: (value: string) => void;
}) {
  return (
    <div className="inline-flex gap-1 rounded-lg border border-neutral-300 p-1 dark:border-neutral-700">
      {options.map((o) => (
        <button
          key={o.value}
          onClick={() => onChange?.(o.value)}
          className={`rounded-md px-3 py-1 text-sm ${o.value === value ? "bg-brand-500 text-white" : "text-gray-600 dark:text-gray-300"}`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
