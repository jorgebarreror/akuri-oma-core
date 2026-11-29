export function ProgressItem({ label, value = 0, max = 100 }: { label?: string; value?: number; max?: number }) {
  const pct = Math.max(0, Math.min(100, (value / Math.max(1, max)) * 100));
  return (
    <div className="flex flex-col gap-1">
      {label ? <span className="text-xs text-gray-600 dark:text-gray-300">{label}</span> : null}
      <div className="h-2 w-full rounded-full bg-neutral-200 dark:bg-neutral-800">
        <div className="h-2 rounded-full bg-brand-500" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
